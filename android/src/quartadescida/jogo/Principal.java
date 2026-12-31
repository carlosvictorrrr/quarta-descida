package quartadescida.jogo;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.DialogInterface;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;

/** Tela única: o jogo dentro de um WebView, no mesmo endereço do site. */
public class Principal extends Activity {
    static final String CASA = "carlosvictorrrr.github.io", RAIZ = "/quarta-descida/", SITE = "https://" + CASA + RAIZ;
    private static final int ABRIR = 1, SALVAR = 2;
    private WebView web;
    private Arquivos arquivos;
    private ValueCallback<Uri[]> escolha;
    private byte[] paraSalvar;
    private long voltou;
    private boolean conferido;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);   // a partida anda sozinha: a tela não pode apagar no meio
        arquivos = new Arquivos(new File(getFilesDir(), "jogo"), new Arquivos.Embutido() { public InputStream abre(String c) throws IOException { return getAssets().open("site/" + c); } }, SITE, getString(R.string.montagem));
        web = new WebView(this); web.setBackgroundColor(0xFF143322); setContentView(web);
        WebSettings s = web.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setDatabaseEnabled(true); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100); s.setMediaPlaybackRequiresUserGesture(false);
        web.addJavascriptInterface(new Ponte(), "QDApp"); web.setWebViewClient(new Cliente()); web.setWebChromeClient(new Janela()); web.loadUrl(SITE);
    }

    private WebResourceResponse resposta(Arquivos.Resposta r) {
        Map<String, String> h = new HashMap<String, String>(); h.put("Access-Control-Allow-Origin", "*"); h.put("Cache-Control", "no-store");
        if (r == null) return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", h, new ByteArrayInputStream(new byte[0]));
        return new WebResourceResponse(r.tipo, r.tipo.startsWith("text/") || r.tipo.contains("json") || r.tipo.contains("svg") ? "utf-8" : null, 200, "OK", h, r.corpo);
    }
    private Arquivos.Resposta fonte(String nome) { try { return new Arquivos.Resposta(Arquivos.tipo(nome), getAssets().open("fontes/" + nome)); } catch (IOException e) { return null; } }

    private final class Cliente extends WebViewClient {
        @Override public WebResourceResponse shouldInterceptRequest(WebView w, WebResourceRequest q) {
            Uri u = q.getUrl(); String h = u.getHost(), c = u.getPath(); if (h == null || c == null || !"GET".equals(q.getMethod())) return null;
            if (h.equals(CASA)) return resposta(c.startsWith(RAIZ) ? arquivos.atende(c.substring(RAIZ.length()), u.getEncodedQuery()) : null);
            if (h.equals("fonts.googleapis.com")) return resposta(fonte("fontes.css"));
            if (h.equals("fonts.gstatic.com")) return resposta(fonte(u.getLastPathSegment()));
            return null;
        }
        @SuppressWarnings("deprecation") @Override public boolean shouldOverrideUrlLoading(WebView w, String url) {
            if (url.startsWith(SITE)) return false; if (url.startsWith("http")) fora(url); return true;
        }
        @Override public void onPageFinished(WebView w, String url) {
            if (conferido) return; conferido = true;
            w.evaluateJavascript("CSS.supports('color','light-dark(#fff,#000)')", new ValueCallback<String>() { public void onReceiveValue(String v) { if ("false".equals(v)) pedeWebView(); } });
        }
    }
    private void pedeWebView() {
        new AlertDialog.Builder(this).setTitle("Atualize o Android System WebView").setMessage("Este celular está com uma versão antiga da peça que mostra o jogo, e as cores podem sair erradas. Atualize na Play Store e abra o jogo de novo.")
            .setPositiveButton("Abrir a Play Store", new DialogInterface.OnClickListener() { public void onClick(DialogInterface d, int i) { fora("https://play.google.com/store/apps/details?id=com.google.android.webview"); } }).setNegativeButton("Agora não", null).show();
    }
    private void fora(String url) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (ActivityNotFoundException e) { avisa("Nenhum navegador encontrado."); } }
    private void avisa(String t) { Toast.makeText(this, t, Toast.LENGTH_SHORT).show(); }

    // ---- arquivos: exportar e abrir ----
    private final class Ponte {
        @JavascriptInterface public void salva(final String nome, final String tipo, final String texto) {
            runOnUiThread(new Runnable() { public void run() {
                try { paraSalvar = texto.getBytes("UTF-8"); startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(tipo).putExtra(Intent.EXTRA_TITLE, nome), SALVAR); }
                catch (ActivityNotFoundException e) { avisa("Este celular não tem um aplicativo de arquivos."); } catch (UnsupportedEncodingException e) { avisa("O arquivo não foi salvo."); }
            } });
        }
        /** Imagem em base64: manda = true abre a folha de compartilhar, false pergunta onde guardar. */
        @JavascriptInterface public void imagem(final String nome, final String b64, final boolean manda) {
            final String n = nome.replaceAll("[^A-Za-z0-9._-]", "").replaceAll("^\\.+", ""); if (n.isEmpty()) return;
            final byte[] d; try { d = Base64.decode(b64, Base64.DEFAULT); } catch (IllegalArgumentException e) { return; }
            if (d.length == 0) return;
            runOnUiThread(new Runnable() { public void run() {
                try {
                    if (!manda) { paraSalvar = d; startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/png").putExtra(Intent.EXTRA_TITLE, n), SALVAR); return; }
                    File p = Envio.pasta(Principal.this), v[] = p.listFiles(); if (v != null) for (File f : v) f.delete(); p.mkdirs();
                    OutputStream o = new FileOutputStream(new File(p, n)); try { o.write(d); } finally { o.close(); }
                    Uri u = Uri.parse("content://" + Envio.DONO + "/" + n); Intent i = new Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(ClipData.newRawUri("", u));
                    startActivity(Intent.createChooser(i, "Compartilhar a temporada"));
                } catch (ActivityNotFoundException e) { avisa("Nenhum aplicativo encontrado para isso."); } catch (IOException e) { avisa("A imagem não foi criada."); }
            } });
        }
    }
    private final class Janela extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> volta, FileChooserParams p) {
            if (escolha != null) escolha.onReceiveValue(null); escolha = volta; boolean img = false; for (String t : p.getAcceptTypes()) img |= t.startsWith("image/");
            try { startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType(img ? "image/*" : "*/*").putExtra(Intent.EXTRA_ALLOW_MULTIPLE, p.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE), ABRIR); return true; }
            catch (ActivityNotFoundException e) { escolha = null; avisa("Este celular não tem um aplicativo de arquivos."); return false; }
        }
    }
    @Override protected void onActivityResult(int pedido, int res, Intent d) {
        if (pedido == ABRIR && escolha != null) {
            List<Uri> L = new ArrayList<Uri>(); if (res == RESULT_OK && d != null) { ClipData c = d.getClipData(); if (c != null) for (int i = 0; i < c.getItemCount(); i++) L.add(c.getItemAt(i).getUri()); else if (d.getData() != null) L.add(d.getData()); }
            escolha.onReceiveValue(L.isEmpty() ? null : L.toArray(new Uri[0])); escolha = null;
        } else if (pedido == SALVAR) {
            if (res == RESULT_OK && d != null && d.getData() != null && paraSalvar != null) try { OutputStream o = getContentResolver().openOutputStream(d.getData()); try { o.write(paraSalvar); } finally { o.close(); } avisa("Arquivo salvo."); } catch (Exception e) { avisa("O arquivo não foi salvo."); }
            paraSalvar = null;
        }
    }

    // ---- botão voltar e ciclo de vida ----
    @SuppressWarnings("deprecation") @Override public void onBackPressed() {
        web.evaluateJavascript("typeof voltaTela==='function'?voltaTela():0", new ValueCallback<String>() { public void onReceiveValue(String v) {
            if ("1".equals(v)) return; long t = System.currentTimeMillis(); if (t - voltou < 2500) { moveTaskToBack(true); return; } voltou = t; avisa("Toque de novo para sair.");
        } });
    }
    @Override protected void onPause() { web.evaluateJavascript("typeof G!=='undefined'&&G&&!P&&salva(),0", null); web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
