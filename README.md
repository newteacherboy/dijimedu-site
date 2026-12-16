# dijimedu-site
## Blog

- Yazılar `blog/<adres>/index.html` altında durur.
- Yeni yazı ekledikten sonra arama ve "Tüm yazılar" menüsünü güncellemek için:
  `python3 tools/build-blog-index.py`
  Bu komut `assets/blog-index.json` dosyasını yeniden oluşturur ve yeni sayfalara menü dosyalarını (`assets/blog-nav.css`, `assets/blog-nav.js`) ekler.
- Kategoriler yazının adresine göre belirlenir (`tools/build-blog-index.py` içindeki `category`).


## Akıllı tahta sunuları

Özgün ücretsiz sunu kaynağı `assets/public-board-catalog.json`. Öğretmen paneli ve blog aynı web sunularını kullanır; korumalı kitap sunumları uygulamanın öğretmen erişimiyle açılır.

`python -m pip install Pillow` ve `python tools/build-public-board.py` ile statik HTML, kapaklar, arama dizini ve sitemap oluşturulur. Katalog revizyon tarihini yalnızca içerik değiştiğinde güncelleyin. Blogdaki sunu sayfalarını doğrudan düzenlemek yerine kataloğu düzenleyin. Kitap taramaları, sesleri, öğretmen erişim bilgileri yayımlanmaz.
