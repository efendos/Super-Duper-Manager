# Super Duper Manager

Tarayıcıda çalışan bir futbol menajerlik simülasyonu. Trendyol Süper Lig 2026-27 sezonu
takım, kadro ve oyuncu verileriyle çalışır; kurulum gerektirmez.

## Çalıştırma

`index.html` dosyasını bir tarayıcıda açman yeterli. Yerel sunucu tercih edersen:

```powershell
python -m http.server 5500
```

Ardından `http://localhost:5500` adresine git.

## Klasör yapısı

| Klasör | İçerik |
| --- | --- |
| `index.html` | Ana uygulama (tek sayfa) |
| `css/` | Stil dosyaları |
| `js/` | Oyun mantığı, maç motoru, haber/fikstür sistemleri, veritabanı JS dosyaları |
| `veritabani/` | Takım, kadro ve oyuncu verileri (JSON + görseller) |
| `kaynaklar/` | Taktik tahtası, fikstür, ipucu, bayrak ve ses varlıkları |
| `araclar/` | Veritabanı üretme, tek HTML'e derleme gibi yardımcı betikler |

`SuperDuperManager-tek.html` tüm varlıkları içeren tek dosyalık sürümdür; paylaşmak için uygundur.
