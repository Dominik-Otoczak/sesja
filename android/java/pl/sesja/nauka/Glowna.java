package pl.sesja.nauka;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.OutputStream;

/** Jeden ekran z aplikacją wczytaną z pliku w APK. */
public class Glowna extends Activity {
    private static final int ZAPIS = 1, WYBOR = 2;
    private static final String START = "file:///android_asset/sesja.html";
    private WebView web;
    private ValueCallback<Uri[]> wybor;
    private String doZapisu;

    @Override
    protected void onCreate(Bundle stan) {
        super.onCreate(stan);
        web = new WebView(this);
        web.setBackgroundColor(getResources().getColor(R.color.tlo, getTheme()));
        WebSettings u = web.getSettings();
        u.setJavaScriptEnabled(true);
        u.setDomStorageEnabled(true); // localStorage z postępem
        u.setAllowFileAccess(false);  // zasoby z APK działają mimo to
        u.setAllowContentAccess(false);
        web.addJavascriptInterface(new Most(), "AndroidSesja");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView w, String url) {
                if (url.startsWith(START)) return false;
                if (url.startsWith("https://")) otworz(new Intent(Intent.ACTION_VIEW, Uri.parse(url)), 0);
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> wynik, FileChooserParams p) {
                if (wybor != null) wybor.onReceiveValue(null);
                wybor = wynik;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                if (!otworz(i, WYBOR)) { wybor = null; return false; }
                return true;
            }
        });
        setContentView(web);
        if (stan == null || web.restoreState(stan) == null) web.loadUrl(START);
    }

    private boolean otworz(Intent i, int kod) {
        try {
            if (kod == 0) startActivity(i); else startActivityForResult(i, kod);
            return true;
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "Brak aplikacji, która to otworzy", Toast.LENGTH_LONG).show();
            return false;
        }
    }

    /** Funkcje dla strony: trwały zapis postępu i eksport (WebView nie pobiera plików blob). */
    private class Most {
        /** commit() zapisuje na dysk przed powrotem, więc zamknięcie aplikacji nie gubi oceny. */
        @JavascriptInterface
        public boolean zachowaj(String json) {
            return getSharedPreferences("postep", MODE_PRIVATE).edit().putString("json", json).commit();
        }

        @JavascriptInterface
        public String wczytaj() {
            return getSharedPreferences("postep", MODE_PRIVATE).getString("json", "");
        }

        @JavascriptInterface
        public void zapisz(final String nazwa, final String tresc) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    doZapisu = tresc;
                    otworz(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                            .setType("application/json").putExtra(Intent.EXTRA_TITLE, nazwa), ZAPIS);
                }
            });
        }
    }

    @Override
    protected void onActivityResult(int kod, int wynik, Intent dane) {
        Uri uri = wynik == RESULT_OK && dane != null ? dane.getData() : null;
        if (kod == WYBOR && wybor != null) {
            wybor.onReceiveValue(uri == null ? null : new Uri[] {uri});
            wybor = null;
        } else if (kod == ZAPIS && uri != null && doZapisu != null) {
            String info = "Zapisano";
            try (OutputStream o = getContentResolver().openOutputStream(uri, "wt")) {
                o.write(doZapisu.getBytes("UTF-8"));
            } catch (Exception e) {
                info = "Nie udało się zapisać pliku";
            }
            doZapisu = null;
            Toast.makeText(this, info, Toast.LENGTH_LONG).show();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle stan) {
        super.onSaveInstanceState(stan);
        web.saveState(stan);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
