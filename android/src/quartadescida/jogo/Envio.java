package quartadescida.jogo;

import android.content.*;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.*;

/** Entrega, só para leitura, a imagem que a pessoa escolheu compartilhar. */
public class Envio extends ContentProvider {
    static final String DONO = "quartadescida.jogo.envio";
    static File pasta(Context c) { return new File(c.getCacheDir(), "envio"); }
    private File arquivo(Uri u) throws FileNotFoundException {
        String n = u.getLastPathSegment(); if (n == null || !n.matches("[A-Za-z0-9_-][A-Za-z0-9._-]*")) throw new FileNotFoundException();
        File f = new File(pasta(getContext()), n); if (!f.isFile()) throw new FileNotFoundException(); return f;
    }
    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri u) { return "image/png"; }
    @Override public ParcelFileDescriptor openFile(Uri u, String modo) throws FileNotFoundException { if (!"r".equals(modo)) throw new FileNotFoundException(); return ParcelFileDescriptor.open(arquivo(u), ParcelFileDescriptor.MODE_READ_ONLY); }
    @Override public Cursor query(Uri u, String[] c, String s, String[] a, String o) {
        String[] k = c == null ? new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE} : c; MatrixCursor r = new MatrixCursor(k, 1);
        try { File f = arquivo(u); Object[] v = new Object[k.length]; for (int i = 0; i < k.length; i++) v[i] = OpenableColumns.DISPLAY_NAME.equals(k[i]) ? f.getName() : OpenableColumns.SIZE.equals(k[i]) ? (Object) f.length() : null; r.addRow(v); } catch (FileNotFoundException e) { /* sem linha */ }
        return r;
    }
    @Override public Uri insert(Uri u, ContentValues v) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri u, String s, String[] a) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { throw new UnsupportedOperationException(); }
}
