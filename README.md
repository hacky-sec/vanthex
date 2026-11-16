# Vanthex Security — kurumsal site

Statik site (HTML/CSS/JS), GitHub Pages ile yayınlanır.

- `index.html` — ana sayfa (EN varsayılan, TR/EN geçişi; TR sözlüğü `/*TR-START*/…/*TR-END*/` arasında)
- `services/*.html` — **üretilir**: metni `_build/services.js` içinde düzenleyip `node _build/build.js` çalıştırın
- `downloads/` — hizmet kataloğu PDF'leri (katalog üreticisi `node build.js` çalışınca buraya kopyalar)
- `assets/`, `logo/` — stil, betik, logo
