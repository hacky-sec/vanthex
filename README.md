# Vanthex Security — kurumsal site

Statik site (HTML/CSS/JS), GitHub Pages ile yayınlanır. Her sayfa iki adreste bulunur:
İngilizce (`/`, `/services/…`) ve Türkçe (`/tr/`, `/tr/hizmetler/…`).

## Nerede düzenlenir
- `index.html` — ana sayfanın İngilizce metni ve Türkçe sözlüğü (`/*TR-START*/…/*TR-END*/`)
- `_build/services.js` — hizmet sayfalarının metni (EN + TR)
- `_build/site.config.js` — site adresi, Türkçe dosya adları, arama sonucunda görünen başlık ve açıklamalar
- `services/`, `tr/`, `sitemap.xml`, `robots.txt` **üretilir**, elle düzenlenmez

## Üretme ve kontrol
    node _build/build.js     # bütün sayfalar + sitemap
    node _build/check.js     # bağlantılar, dil etiketleri, eksik çeviri
    node _build/og.js        # paylaşım görselleri (yalnızca slogan/logo değişince)

Alan adı değişince `_build/site.config.js` içindeki `base` değiştirilir ve `build.js` çalıştırılır.

- `downloads/` — hizmet kataloğu PDF'leri (katalog üreticisi buraya kopyalar)
- `assets/`, `logo/` — stil, betik, logo
