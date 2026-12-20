# Misafir Var! 🎈

Misafir ağırlarken yapılacakları zamanında hatırlatan, misafirlere de gelmeden önce parti konsepti seçtiren telefon uygulaması.

**Uygulama:** https://gnogutle-coder.github.io/misafir-var/

## Telefona yükleme

- **Android (Chrome):** Linki aç → sağ üstteki ⋮ menü → **Uygulamayı yükle** (ya da "Ana ekrana ekle").
- **iPhone (Safari):** Linki Safari'de aç → alttaki **Paylaş** düğmesi → **Ana Ekrana Ekle**. Bildirimler iPhone'da yalnızca bu şekilde eklenince çalışır.


**Birden fazla davet:** Ana sayfanın üstündeki **🎉 Etkinliklerim** düğmesinden yeni davet oluşturabilir, davetler arasında geçebilirsin. Her davetin kendi listesi, oyları ve hatırlatmaları var; Ayarlar'daki sil düğmesi yalnızca açık olan daveti siler.

## Ne yapar?

- "Gelmeden önce" ve "Geldiklerinde" yapılacaklar listesi; görev eklenip silinebilir.
- Her görevin saati gelince bildirim. Misafirler gelince "Misafirler geldi!" düğmesi sonraki saatleri gerçek gelişe göre kaydırır.
- Telefon kilitliyken de kesin hatırlatma için görevler takvime (.ics) aktarılabilir.
- Misafirler davet linkini açıp konsepte oy verir; oy ev sahibinin uygulamasına kendiliğinden düşer ve bildirim gelir.
- Ev sahibi konsepti seçince misafirler davetiyede görür.

Yapılacaklar listesi ve hatırlatmalar yalnızca ev sahibinin telefonunda durur. Davet bilgileri (ad, tarih, not, konseptler) ve oylar (misafir adı, seçimi, notu) Firebase'te saklanır; şifre, telefon ya da e-posta tutulmaz.

## Firebase

- Proje: `misafir-var`. Bağlantı bilgileri `bulut.js` dosyasının başında; bunlar gizli değildir.
- Her cihaz şifresiz (anonim) bir kimlik alır. Daveti sadece oluşturan cihaz değiştirip silebilir, oyları sadece ev sahibi görür, her misafir sadece kendi oyunu yazar.
- Güvenlik kuralları `firestore.rules` dosyasında. Değiştirilirse Firebase'te **Firestore → Rules** bölümüne yapıştırılıp **Publish** edilmelidir.
- Bulut kullanılamazsa uygulama eski yönteme döner: misafirin oyu ev sahibine mesajla giden bir linkle iletilir.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Uygulamanın iskeleti |
| `app.css` | Tasarım; renkler ve yazı tipleri dosyanın başındaki `:root` içinde |
| `app.js` | Tüm davranış; konseptler ve hazır görev listesi dosyanın başında |
| `bulut.js` | Firebase bağlantısı (davetler ve oylar) |
| `firestore.rules` | Firebase güvenlik kuralları |
| `sw.js` | Çevrimdışı çalışma ve bildirime dokununca uygulamayı açma |
| `manifest.webmanifest`, ikonlar | Telefona uygulama olarak yüklenmesi için |

Uygulama internet varken her açılışta en yeni sürümü yükler; internet yoksa son kayıtlı kopyayla açılır. Kod değiştiğinde `sw.js` içindeki `CACHE` sürüm numarasını da bir artır.

## Yerelde deneme

```bash
python3 -m http.server 8000
```

Sonra `http://localhost:8000` adresini aç.

## Bilinen sınırlar

- Tarayıcılar, uygulama tamamen kapalıyken zamanlı bildirim göndermeye izin vermiyor; uygulama açıkken ya da arka plandayken bildirim gelir.
- iPhone, linkleri ana ekrana eklenmiş uygulamada değil Safari'de açar. Misafir oyunu Safari'den de verebilir; daveti uygulamasında görmek isterse "Daveti kopyala" ile uygulamaya taşır.
