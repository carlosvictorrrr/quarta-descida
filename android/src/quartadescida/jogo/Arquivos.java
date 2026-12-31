package quartadescida.jogo;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.*;
import java.util.regex.*;

/**
 * Entrega os arquivos do jogo. Tudo vem dentro do aplicativo, então ele abre sem internet.
 * Com internet, baixa do site a versão nova inteira antes de avisar o jogo, e as logos e nomes publicados.
 */
final class Arquivos {
    interface Embutido { InputStream abre(String caminho) throws IOException; }

    static final class Resposta {
        final String tipo; final InputStream corpo;
        Resposta(String tipo, InputStream corpo) { this.tipo = tipo; this.corpo = corpo; }
    }

    private static final int LIMITE = 12 * 1024 * 1024;
    private static final Pattern REF = Pattern.compile("(?:src|href)=\"((?:css|js|img)/[\\w./-]+)\\?v=(\\w+)\"");
    private static final Pattern LOGO = Pattern.compile("\"(nuvem/[\\w./-]+\\?v=\\w+)\"");
    private final File pasta;
    private final Embutido dentro;
    private final String site;
    private final Object trava = new Object(), travaNuvem = new Object();
    private volatile File atual;   // versão baixada em uso; nulo quando vale a do aplicativo

    /** montagem: identifica este APK. Ao instalar um APK novo, o que o antigo baixou deixa de valer. */
    Arquivos(File pasta, Embutido dentro, String site, String montagem) {
        this.pasta = pasta; this.dentro = dentro; this.site = site;
        try {
            File m = new File(pasta, "montagem.txt");
            if (!m.exists() || !montagem.equals(texto(new FileInputStream(m)))) { apaga(pasta); pasta.mkdirs(); grava(m, montagem.getBytes("UTF-8")); }
            File a = new File(pasta, "atual.txt");
            if (a.exists()) { File d = new File(pasta, "v-" + texto(new FileInputStream(a))); if (new File(d, "index.html").exists()) atual = d; }
        } catch (IOException e) { atual = null; }
    }

    /** caminho relativo à pasta do jogo; consulta é o que vem depois de "?" (ou nulo). Devolve nulo se não existe. */
    Resposta atende(String caminho, String consulta) {
        if (caminho.isEmpty()) caminho = "index.html";
        if (caminho.contains("..") || caminho.contains("\\") || caminho.startsWith("/")) return null;
        try {
            if (caminho.equals("versao.json")) { try { prepara(); } catch (IOException e) { /* sem internet: segue com a versão que tem */ } return de(caminho, abre(caminho)); }
            if (caminho.equals("nuvem/base.json")) return de(caminho, new ByteArrayInputStream(base()));
            if (caminho.startsWith("nuvem/")) return de(caminho, daNuvem(caminho, consulta));
            return de(caminho, abre(caminho));
        } catch (IOException e) { return null; }
    }

    private InputStream abre(String caminho) throws IOException {
        File d = atual; if (d != null) { File f = new File(d, caminho); if (f.isFile()) return new FileInputStream(f); }
        return dentro.abre(caminho);
    }

    // ---- versão nova do jogo ----
    private void prepara() throws IOException {
        synchronized (trava) {
            String nova = valor(new String(baixa("versao.json?t=" + System.currentTimeMillis(), 3500), "UTF-8")), tenho = valor(texto(abre("versao.json")));
            if (nova == null || nova.equals(tenho)) return;
            String html = new String(baixa("index.html?t=" + System.currentTimeMillis(), 8000), "UTF-8");
            if (!html.contains("name=\"versao\" content=\"" + nova + "\"")) return;   // o site ainda está trocando os arquivos
            File t = new File(pasta, "baixando"); apaga(t);
            Matcher m = REF.matcher(html); int n = 0;
            while (m.find()) { if (!nova.equals(m.group(2))) return; grava(new File(t, m.group(1)), baixa(m.group(1) + "?v=" + nova, 15000)); n++; }
            if (n < 5) return;
            grava(new File(t, "versao.json"), ("{\"v\":\"" + nova + "\"}").getBytes("UTF-8")); grava(new File(t, "index.html"), html.getBytes("UTF-8"));
            File d = new File(pasta, "v-" + nova), velho = atual; apaga(d); if (!t.renameTo(d)) return;
            grava(new File(pasta, "atual.txt"), nova.getBytes("UTF-8")); atual = d;
            File[] L = pasta.listFiles(); if (L != null) for (File f : L) if (f.getName().startsWith("v-") && !f.equals(d) && !f.equals(velho)) apaga(f);
        }
    }
    private static String valor(String json) { Matcher m = Pattern.compile("\"v\"\\s*:\\s*\"(\\w{6,20})\"").matcher(json); return m.find() ? m.group(1) : null; }

    // ---- logos, nomes e estádios publicados ----
    private byte[] base() throws IOException {
        File f = new File(pasta, "nuvem/base.json");
        try {
            byte[] b = baixa("nuvem/base.json?t=" + System.currentTimeMillis(), 3500); final String s = new String(b, "UTF-8"); if (!s.trim().startsWith("{")) throw new IOException("resposta estranha");
            grava(f, b); Thread t = new Thread(new Runnable() { public void run() { guardaLogos(s); } }, "logos"); t.setDaemon(true); t.start(); return b;
        } catch (IOException e) { return bytes(f.exists() ? new FileInputStream(f) : dentro.abre("nuvem/base.json")); }
    }
    // deixa as logos no aparelho, para a próxima vez sem internet
    private void guardaLogos(String json) {
        synchronized (travaNuvem) { Matcher m = LOGO.matcher(json); while (m.find()) { String[] p = m.group(1).split("\\?", 2); try { daNuvem(p[0], p[1]).close(); } catch (IOException e) { return; } } }
    }
    private InputStream daNuvem(String caminho, String consulta) throws IOException {
        String v = consulta == null ? "" : consulta.replaceAll("\\W", "_"); File f = new File(pasta, caminho + "@" + v);
        if (f.isFile()) return new FileInputStream(f);
        if (!v.isEmpty() && texto(dentro.abre("nuvem/base.json")).contains("\"" + caminho + "?" + consulta + "\"")) return dentro.abre(caminho);
        try {
            byte[] b = baixa(caminho + (consulta == null ? "" : "?" + consulta), 8000); File[] L = f.getParentFile().listFiles(); String ini = new File(caminho).getName() + "@";
            if (L != null) for (File x : L) if (x.getName().startsWith(ini)) x.delete(); grava(f, b); return new ByteArrayInputStream(b);
        } catch (IOException e) { return dentro.abre(caminho); }
    }

    // ---- apoio ----
    private byte[] baixa(String caminho, int espera) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(site + caminho).openConnection(); c.setConnectTimeout(3000); c.setReadTimeout(espera); c.setUseCaches(false);
        try { if (c.getResponseCode() != 200) throw new IOException("resposta " + c.getResponseCode()); return bytes(c.getInputStream()); } finally { c.disconnect(); }
    }
    static String tipo(String n) { return n.endsWith(".html") ? "text/html" : n.endsWith(".js") ? "text/javascript" : n.endsWith(".css") ? "text/css" : n.endsWith(".json") ? "application/json" : n.endsWith(".svg") ? "image/svg+xml" : n.endsWith(".png") ? "image/png" : n.endsWith(".woff2") ? "font/woff2" : n.endsWith(".csv") ? "text/csv" : "application/octet-stream"; }
    private static Resposta de(String caminho, InputStream i) { return new Resposta(tipo(caminho), i); }
    static byte[] bytes(InputStream i) throws IOException { try { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[16384]; int n; while ((n = i.read(b)) > 0) { o.write(b, 0, n); if (o.size() > LIMITE) throw new IOException("grande demais"); } return o.toByteArray(); } finally { i.close(); } }
    static String texto(InputStream i) throws IOException { return new String(bytes(i), "UTF-8").trim(); }
    // grava ao lado e troca de uma vez, para nunca ficar arquivo pela metade
    private static void grava(File f, byte[] b) throws IOException { File p = f.getParentFile(); if (!p.isDirectory() && !p.mkdirs() && !p.isDirectory()) throw new IOException("sem pasta"); File t = File.createTempFile("tmp", null, p); FileOutputStream o = new FileOutputStream(t); try { o.write(b); } finally { o.close(); } if (!t.renameTo(f)) { t.delete(); throw new IOException("não gravou"); } }
    private static void apaga(File f) { File[] L = f.listFiles(); if (L != null) for (File x : L) apaga(x); f.delete(); }
}
