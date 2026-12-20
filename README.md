# Misafir Var! 🎈

Misafir ağırlarken yapılacakları zamanında hatırlatan, misafirlere de gelmeden önce parti konsepti seçtiren telefon uygulaması.

**Uygulama:** https://gnogutle-coder.github.io/misafir-var/

## Telefona yükleme

- **Android (Chrome):** Linki aç → sağ üstteki ⋮ menü → **Uygulamayı yükle** (ya da "Ana ekrana ekle").
- **iPhone (Safari):** Linki Safari'de aç → alttaki **Paylaş** düğmesi → **Ana Ekrana Ekle**. Bildirimler iPhone'da yalnızca bu şekilde eklenince çalışır.

## Ne yapar?

- "Gelmeden önce" ve "Geldiklerinde" yapılacaklar listesi; görev eklenip silinebilir.
- Her görevin saati gelince bildirim. Misafirler gelince "Misafirler geldi!" düğmesi sonraki saatleri gerçek gelişe göre kaydırır.
- Telefon kilitliyken de kesin hatırlatma için görevler takvime (.ics) aktarılabilir.
- Misafirler davet linkini açıp konsepte oy verir; seçimleri ev sahibine bir cevap linkiyle döner.

Veriler yalnızca kullanıldığı telefonda saklanır; sunucu yoktur.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Uygulamanın iskeleti |
| `app.css` | Tasarım; renkler ve yazı tipleri dosyanın başındaki `:root` içinde |
| `app.js` | Tüm davranış; konseptler ve hazır görev listesi dosyanın başında |
| `sw.js` | Çevrimdışı çalışma ve bildirime dokununca uygulamayı açma |
| `manifest.webmanifest`, ikonlar | Telefona uygulama olarak yüklenmesi için |

Kod değiştiğinde `sw.js` içindeki `CACHE` adındaki sürüm numarasını bir artır; böylece telefona yüklenmiş uygulamalar yeni sürümü alır.

## Yerelde deneme

```bash
python3 -m http.server 8000
```

Sonra `http://localhost:8000` adresini aç.

## Bilinen sınırlar

- Tarayıcılar, uygulama tamamen kapalıyken zamanlı bildirim göndermeye izin vermiyor; uygulama açıkken ya da arka plandayken bildirim gelir.
- Oylar kendiliğinden gelmez; misafirin gönderdiği cevap linkine dokunmak gerekir.
