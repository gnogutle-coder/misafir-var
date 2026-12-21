/* Misafir Var! — tüm uygulama mantığı.
   Veriler yalnızca bu cihazda (localStorage) tutulur; sunucu yoktur.
   Misafir daveti ve misafirin cevabı, linkin içine gömülü olarak taşınır. */

'use strict';

/* ---------- Konseptler ----------
   DİKKAT: Sıralamayı değiştirme, yeni konsepti en sona ekle. Davet linkleri konseptleri sıra numarasıyla taşır. */
const KONSEPTLER = [
  { id: 'disko', ad: "80'ler Disko", emo: '🪩', renk: '#FF4D8D', aciklama: 'Parlak kıyafetler, retro şarkılar, dans pisti',
    ipucu: 'Simli bir şey giy, en sevdiğin 80ler şarkısını getir!',
    gorevler: [['Retro çalma listesi hazırla', -2880, 'once'], ['Disko topu / renkli ışıkları kur', -180, 'once'], ['Dans pistini aç, ilk şarkıyı başlat', 60, 'gelince']] },
  { id: 'pijama', ad: 'Pijama Partisi', emo: '🛌', renk: '#B89CFF', aciklama: 'Pijamalar, battaniyeler, bol sohbet',
    ipucu: 'En rahat pijamanı ve terliklerini unutma.',
    gorevler: [['Battaniye ve minderleri topla', -1440, 'once'], ['Sıcak çikolata malzemelerini hazırla', -180, 'once'], ['Sıcak çikolata servisi', 90, 'gelince']] },
  { id: 'akdeniz', ad: 'Akdeniz Akşamı', emo: '🫒', renk: '#6EF0B4', aciklama: 'Mezeler, zeytinyağlılar, mavi-beyaz masa',
    ipucu: 'Beyaz ya da mavi giy, iştahını getir.',
    gorevler: [['Meze listesini çıkar', -4320, 'once'], ['Zeytinyağlıları hazırla (bir gün önceden daha lezzetli)', -1440, 'once'], ['Mezeleri servis et', 15, 'gelince']] },
  { id: 'film', ad: 'Film Gecesi', emo: '🍿', renk: '#FF8FC4', aciklama: 'Patlamış mısır, loş ışık, iyi bir film',
    ipucu: 'Önermek istediğin bir film varsa aklında tut!',
    gorevler: [['3 film adayı seç, oylamaya sun', -1440, 'once'], ['Projeksiyon / TV ve sesi test et', -120, 'once'], ['Patlamış mısırı patlat, filmi başlat', 45, 'gelince']] },
  { id: 'oyun', ad: 'Kutu Oyunu Gecesi', emo: '🎲', renk: '#9B7BFF', aciklama: 'Kutu oyunları, rekabet, kahkaha',
    ipucu: 'Evinde sevdiğin bir kutu oyunu varsa getir.',
    gorevler: [['Oyunların parçalarını kontrol et', -1440, 'once'], ['Oyun masasını boşalt', -90, 'once'], ['İlk oyunu kur', 40, 'gelince']] },
  { id: 'kahvalti', ad: 'Serpme Kahvaltı', emo: '🍳', renk: '#FFC2DE', aciklama: 'Peynirler, reçeller, sıcacık simit',
    ipucu: 'Aç gel, çay demlenmiş olacak.',
    gorevler: [['Fırından sıcak ekmek / simit siparişi ver', -720, 'once'], ['Çayı demle', -20, 'once'], ['Sıcak yumurtalı yemeği ocağa koy', 10, 'gelince']] },
  { id: 'pizza', ad: 'Kendin Yap Pizza', emo: '🍕', renk: '#FF6F9C', aciklama: 'Hamur hazır, malzemeler senden',
    ipucu: 'Pizzana koymak istediğin özel bir malzeme getirebilirsin.',
    gorevler: [['Pizza hamurunu yoğur ve mayala', -300, 'once'], ['Malzemeleri doğrayıp kaselere koy', -90, 'once'], ['Pizza atölyesini başlat, fırını yak', 30, 'gelince']] },
  { id: 'bahce', ad: 'Bahçe & Mangal', emo: '🔥', renk: '#C6F432', aciklama: 'Açık hava, mangal, akşam serinliği',
    ipucu: 'Akşam serin olabilir, yanına hırka al.',
    gorevler: [['Eti marine et', -1440, 'once'], ['Kömürü ve mangalı hazırla', -60, 'once'], ['Mangalı yak', 20, 'gelince']] },
];

/* Herkes için temel hazırlık listesi (dk: gelişe göre dakika) */
/* ---------- Hazırlık listesi ---------- */
const TURLER = [
  { id: 'cay', emo: '🫖', ad: 'Çay daveti', aciklama: 'Öğleden sonra 2–3 saat, tuzlu ve tatlı ikram, bol çay.' },
  { id: 'aperatif', emo: '🥂', ad: 'Aperatif (apéro, aperitivo)', aciklama: 'Akşam yemeğinden önce 1–2 saatlik içki ve atıştırmalık buluşması.' },
  { id: 'aksam', emo: '🍽️', ad: 'Akşam yemeği', aciklama: 'Ana yemek, tatlı, sonra çay ya da kahve. 3–4 saat.' },
  { id: 'kahvalti', emo: '🍳', ad: 'Kahvaltı', aciklama: 'Hafta sonu sabahı, uzun ve kalabalık sofra.' },
  { id: 'brunch', emo: '🥞', ad: 'Brunch', aciklama: 'Hafta sonu öğlene doğru, kahvaltı ve öğle yemeği arası.' },
  { id: 'potluck', emo: '🧺', ad: 'Herkesin bir şey getirdiği davet (potluck)', aciklama: '' },
  { id: 'ziyaret', emo: '🍬', ad: 'Kısa ziyaret', aciklama: 'Hal hatır, bayram, yeni ev, geçmiş olsun: kolonya, şeker ya da lokum, çay veya kahve.' },
  { id: 'yilbasi', emo: '🎄', ad: 'Noel ve yılbaşı daveti', aciklama: '' },
];
const GECE_ACIKLAMA = 'Gece kalan misafir: bunlara ek olarak yatak, banyo ve kahvaltı.';
const tur = id => TURLER.find(t => t.id === id);

/* Her bölüm: varsayılan zaman (dk, gelişe göre) ve maddeler.
   Madde: 'metin' ya da ['metin', dk, aşama]. { alt, tur, m } bir alt başlık; tur verilirse yalnız o misafirlik türlerinde çıkar. */
const BOLUMLER = [
  { id: 'plan', emo: '🗓️', ad: 'Plan', not: '1–2 hafta önce', asama: 'once', dk: -10080, m: [
    'Tarih ve saati belirle; akşam yemeğinde misafirin geç yola çıkmayacağı bir saat seç.',
    'Kişi sayısını belirle, birkaç kişi fazlasına hazırlan.',
    'Misafirlik türünü seç.',
    'Daveti gönder: tarih, başlangıç ve bitiş saati (ör. 19:00–23:00), adres, park bilgisi.',
    'Cevap için son tarih koy; gelemeyecekler haber versin.',
    'Eşlerin ve çocukların davetli olup olmadığını açıkça yaz.',
    'Varsa kıyafet kuralını belirt.',
    'Herkese alerji, diyet (vegan, laktozsuz, kuruyemiş alerjisi, helal, koşer), yemediği şey ve alkol durumunu sor.',
    'Çocuk geliyor mu, yaşları kaç öğren. Yaşlı misafir için merdiven, alçak koltuk, sıcaklık düşün.',
    'Bütçeyi belirle.',
    'Menüye karar ver, alışveriş listesinden birkaç gün önce kesinleştir.',
    'Tabak, çay bardağı, kahve fincanı, sandalye yeterli mi bak; eksikse ödünç al ya da al.',
    'Komşulara önceden haber ver; çoğu yerde 22:00\'den sonra sessizlik saati var.',
  ] },
  { id: 'alisveris', emo: '🛒', ad: 'Alışveriş', not: '3–5 gün önce, tazeler 1 gün önce', asama: 'once', dk: -4320, m: [
    { alt: 'Misafir dolabı', m: ['Şeker', 'Kolonya', 'Çerez', 'Terlik'] },
    { alt: 'Yiyecek ve içecek', m: ['Menü malzemeleri', ['Ekmek', -1440], 'Su, maden suyu, meyve suyu, gazlı içecek', 'Alkolsüz içecek seçenekleri, alkollülerle aynı özenle', ['Meyve', -1440], 'Buz; alkol içilecekse rakı ya da şarap', 'Çocuklara ayrı atıştırmalık ve içecek'] },
    { alt: 'Ev malzemesi', m: ['Kâğıt ve kumaş peçete, kâğıt havlu', 'Tuvalet kâğıdı, sıvı sabun, temiz el havlusu', 'Çöp poşeti, streç film, saklama kabı', 'Mum, çiçek ya da oda kokusu', 'Şarap açacağı, şarap kadehi, ayrı su bardağı', 'Bardak altlığı', 'Gerekirse yer kartı'] },
  ] },
  { id: 'ev', emo: '🏠', ad: 'Ev', not: '1–2 gün önce', asama: 'once', dk: -1440, m: [
    ['Genel temizlik: salon, antre, tuvalet öncelikli.', -2880],
    'Tuvalet: temiz havlu, sabun, yedek kâğıt, boş çöp kutusu.',
    'Giriş: ayakkabı yeri, terlikler, montlar için askı ya da oda, şemsiyelik.',
    ['Ayakkabı konusunu baştan belirle; Avrupa\'da çoğu misafir ayakkabıyla girer, çıkarılacaksa davette söyle.', -10080],
    'Oturma yerini say.',
    'Tabak, çatal, bıçak, kaşık, çay bardağı, fincan, su bardağı, servis tabaklarını say ve yıka.',
    'Masa örtüsü ve peçeteyi hazırla, ütüle.',
    'Çay tepsisi, şekerlik, kahve tepsisi ve kolonya hazır.',
    'Wi-fi şifresini görünür bir yere koy.',
    ['Evi havalandır.', -180],
  ] },
  { id: 'yemek', emo: '🍲', ad: 'Yemek ve ikram', asama: 'once', dk: -4320, m: [
    ['Sıcak yemeklerin pişme sırasını saatiyle kâğıda yaz.', -1440],
    'Yemekleri sırayla planla: başlangıç, ana yemek, tatlı.',
    'Servis şeklini seç: masaya servis ya da açık büfe.',
    'Porsiyonu kişi başına hesapla.',
    ['Alerjen içeren yemeklerin yanına küçük not koy.', -120],
    ['Gelişte bir karşılama içeceği.', -30],
    { alt: 'Çay daveti', tur: ['cay'], dk: -240, m: ['2–3 tuzlu', '1–2 tatlı', 'Bol çay: demlik, bardak, şekerlik, limon', 'Meyve tabağı'] },
    { alt: 'Akşam yemeği', tur: ['aksam', 'yilbasi'], dk: -240, m: ['Ana yemek', 'Vejetaryene en az bir doyurucu yemek', 'Tatlı', 'Sonra çay ya da Türk kahvesi ve meyve'] },
    { alt: 'Kahvaltı', tur: ['kahvalti', 'brunch'], dk: -120, m: ['Yumurta', 'Sıcak bir şey', 'Ekmek', 'Bol çay, isteyene Türk kahvesi'] },
    { alt: 'Kısa ziyaret ve bayram', tur: ['ziyaret'], dk: -240, m: ['Kolonya, şeker ya da lokum, çikolata', 'Çay ya da Türk kahvesi', 'Tatlı'] },
  ] },
  { id: 'son', emo: '⏱️', ad: 'Son 2 saat', asama: 'once', dk: -120, m: [
    'Masayı ya da ikram masasını kur.',
    'İçecekleri soğut, buzu hazırla.',
    ['Çayı demle, kahve malzemelerini bir arada tut.', -30],
    ['Sıcak yemekleri listedeki sırayla ocağa ya da fırına koy.', -90],
    'Çöpü boşalt, mutfağı topla, bulaşık makinesini boşalt.',
    ['Terlik ve kolonyayı kapının yanına koy.', -30],
    ['Müzik ve ışığı ayarla.', -20],
    ['Kendin hazırlan, en az 15 dakika önce hazır ol.', -60],
  ] },
  { id: 'gelince', emo: '🚪', ad: 'Misafir gelince', asama: 'gelince', dk: 0, m: [
    'Getirilen tatlı çoğu evde ikramla açılır; getirilen şarabı o akşam açmak zorunlu değil.',
    'Birbirini tanımayan misafirleri tanıştır.',
    ['İlk ikram: çay ya da Türk kahvesi.', 5],
    ['Kahvenin şekerini sor (sade, az, orta, şekerli).', 5],
  ] },
  { id: 'sofra', emo: '🪑', ad: 'Sofrada ve ziyaret boyunca', asama: 'gelince', dk: 15, m: [
    ['Oturma düzeni planla.', -1440, 'once'],
    ['Çocuklara bir köşe ya da oyuncak ayır.', -120, 'once'],
    'Saat yerine sırayı izle: ilk ikram, yemek, tatlı, çay ya da kahve, meyve.',
  ] },
  { id: 'ugurlama', emo: '👋', ad: 'Uğurlama ve sonrası', asama: 'gelince', dk: 150, m: [
    'Taksi ya da toplu taşıma bilgisini hazır tut.',
    'Artan yemekten paket yap, özellikle yalnız yaşayanlara ve çocuklu ailelere.',
    ['Artanları kaldır, bulaşığı yıka, çöpü çıkar.', 240],
    ['Ertesi gün kısa bir teşekkür mesajı at.', 1440],
    ['Tabakla yemek getirdilerse tabağı boş verme, kendi yaptığın bir şeyle doldur.', 1440],
  ] },
  { id: 'gece', emo: '🛏️', ad: 'Gece kalan misafir', gece: true, asama: 'once', dk: -1440, m: [
    'Yatak ya da çekyat, temiz çarşaf, nevresim, yastık',
    'Yedek battaniye',
    'Her misafire bir büyük, bir küçük havlu',
    'Yeni diş fırçası, şampuan, sabun, kâğıt mendil',
    'Şarj aleti ve çoklu priz',
    'Wi-fi şifresi',
    'Dolapta yer ve boş askı',
    'Odada ayna, küçük bir su şişesi',
    'Kulak tıkacı',
    'Kapı anahtarı ya da kapı kodu',
    ['Banyo, mutfak ve ışık düğmelerinin yerini göster', 30, 'gelince'],
    ['Kahvaltı saati ve ev kuralları', 30, 'gelince'],
    'Sabah için kahvaltı malzemesi',
    'Gece yola çıkmak yerine kalmayı teklif et, hazırlıklı ol.',
  ] },
  { id: 'bayram', emo: '🍬', ad: 'Bayram ziyareti', tur: ['ziyaret'], asama: 'once', dk: -1440, m: [
    'Kolonya ve bol şeker ya da lokum',
    'Tatlı',
    'Çay ve Türk kahvesi',
    'Kapıya gelen çocuklara şeker ya da çikolata',
  ] },
];
const HABERSIZ = ['Çayı koy ya da kahve yap.', 'Misafir dolabından şeker, çerez ya da lokum çıkar.', 'Evde ne varsa sun. Önemli olan ikram etmek.'];
const ILK_KEZ_NOTLAR = ['Her şeyi sen yapmak zorunda değilsin, tatlıyı hazır almak ayıp değil.', 'Denemediğin yemeği ilk kez misafire yapma.', 'Az çeşit, bol miktar her zaman daha iyi.', 'Misafir gelmeden mutfağı topla, gece sonu iş yarıya iner.', 'En önemlisi güler yüz ve sohbet.'];
const bolum = id => BOLUMLER.find(b => b.id === id);

/* Bir etkinliğin türüne göre hazır liste maddeleri (her birinin sabit bir anahtarı var) */
function hazirMaddeler(e) {
  const t = e.tur || 'aksam', cikti = [];
  const uygun = turlar => !turlar || turlar.includes(t);
  BOLUMLER.forEach(b => {
    if (!uygun(b.tur) || (b.gece && !e.gece)) return;
    const ekle = (madde, alt, dkVar, anahtar) => {
      const [ad, dk = dkVar, asama = dk >= 0 && b.asama === 'gelince' ? 'gelince' : b.asama] = Array.isArray(madde) ? madde : [madde];
      cikti.push({ anahtar, ad, dk, asama, bolum: b.id, alt: alt || null });
    };
    b.m.forEach((madde, i) => {
      if (madde && madde.alt) { if (uygun(madde.tur)) madde.m.forEach((m2, j) => ekle(m2, madde.alt, madde.dk ?? b.dk, `${b.id}.${i}.${j}`)); }
      else ekle(madde, null, b.dk, `${b.id}.${i}`);
    });
  });
  return cikti;
}
/* Etkinliğin hazır listesini türüne göre eşitle: yapılmamış ve artık uymayanları çıkar, eksikleri ekle */
function listeyiEsitle(x) {
  const yeni = hazirMaddeler(x.etkinlik), anahtarlar = new Set(yeni.map(m => m.anahtar));
  x.gorevler = x.gorevler.filter(g => !g.anahtar || g.bitti || anahtarlar.has(g.anahtar));
  const var_ = new Set(x.gorevler.map(g => g.anahtar).filter(Boolean));
  yeni.filter(m => !var_.has(m.anahtar)).forEach(m => {
    const g = Object.assign(gorevYap(m.ad, m.dk, m.asama), { anahtar: m.anahtar, bolum: m.bolum, alt: m.alt });
    x.gorevler.push(g);
  });
}
const eskiListeMi = x => !x.gorevler.some(g => g.anahtar);

/* Eski sürümlerin hazır görev adları (eski listeyi yenisiyle değiştirirken tanımak için) */
const ESKI_TEMEL = ["Menüyü belirle", "Alışveriş listesini çıkar", "Alışverişi yap", "Evi topla, misafir banyosuna temiz havlu koy", "Yemekleri hazırlamaya başla", "İçecekleri buzdolabına koy", "Masayı kur", "Müzik listesini aç", "Kendin hazırlan 💅", "Mumları yak, ışıkları ayarla, evi havalandır", "Kapıda karşıla, montları al", "Hoş geldin içeceği ikram et", "Atıştırmalıkları getir", "Ana yemeği servis et", "Tatlı ve çay / kahve", "Hep beraber bir fotoğraf çek 📸"];


/* ---------- Durum ---------- */
const SURUM = 13;
/* Birden fazla etkinlik tutulur; `durum` o an açık olan etkinliği gösterir */
const ESKI_ANAHTAR = 'misafir-var-v1';
const ANAHTAR = 'misafir-var-v2';
const bosEtkinlik = () => ({ etkinlik: null, gorevler: [], oylar: [] });
let kayit = kayitYukle();
let durum = kayit.liste.find(x => x.etkinlik.id === kayit.aktif) || kayit.liste[0] || bosEtkinlik();
let sekme = 'once';
let sayacZamani = null;

function kayitYukle() {
  try {
    const k = JSON.parse(localStorage.getItem(ANAHTAR));
    if (k && Array.isArray(k.liste)) return k;
    const eski = JSON.parse(localStorage.getItem(ESKI_ANAHTAR)); // tek etkinlikli eski sürümden taşı
    return eski?.etkinlik ? { liste: [eski], aktif: eski.etkinlik.id } : { liste: [], aktif: null };
  } catch { return { liste: [], aktif: null }; }
}
function kaydet() {
  if (durum.etkinlik && !kayit.liste.includes(durum)) kayit.liste.push(durum);
  if (durum.etkinlik) kayit.aktif = durum.etkinlik.id;
  localStorage.setItem(ANAHTAR, JSON.stringify(kayit));
}
function etkinligeGec(x) { durum = x || kayit.liste[0] || bosEtkinlik(); kayit.aktif = durum.etkinlik?.id || null; localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); }
const etkinlikBul = id => kayit.liste.find(x => x.etkinlik.id === id);
/* Bir işi her etkinlik için, o etkinlik açıkmış gibi çalıştır */
function herEtkinlikte(fn) {
  const onceki = durum;
  for (const x of kayit.liste) { durum = x; try { fn(x); } finally { durum = onceki; } }
}

/* ---------- Yardımcılar ---------- */
const $ = s => document.querySelector(s);
const kimlik = () => Math.random().toString(36).slice(2, 10);
function uzunKimlik() {
  const harf = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  return Array.from(crypto.getRandomValues(new Uint8Array(20)), b => harf[b % harf.length]).join('');
}
const kac = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const konsept = id => KONSEPTLER.find(k => k.id === id);
const DK = 60000;

function kodla(nesne) {
  const baytlar = new TextEncoder().encode(JSON.stringify(nesne));
  let ikili = ''; baytlar.forEach(b => { ikili += String.fromCharCode(b); });
  return btoa(ikili).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function coz(metin) {
  try {
    let b = metin.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    const ikili = atob(b);
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(ikili, c => c.charCodeAt(0))));
  } catch { return null; }
}

const planliGelis = () => new Date(durum.etkinlik.tarih).getTime();
const gelisZamani = () => durum.etkinlik.gelis || planliGelis();
function zamani(g) { return (g.asama === 'gelince' ? gelisZamani() : planliGelis()) + g.dk * DK; }

function tarihYaz(ms, gunlu = true) {
  const d = new Date(ms);
  const saat = d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
  if (!gunlu) return saat;
  return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' }) + ' · ' + saat;
}
function kisaTarih(ms) {
  const d = new Date(ms), bugun = new Date();
  const fark = Math.round((new Date(d.toDateString()) - new Date(bugun.toDateString())) / 864e5);
  const gun = fark === 0 ? 'Bugün' : fark === 1 ? 'Yarın' : fark === -1 ? 'Dün' : d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', weekday: 'short' });
  return gun + ' ' + tarihYaz(ms, false);
}
function sureYaz(dk) {
  dk = Math.abs(dk);
  if (dk >= 1440 && dk % 1440 === 0) return `${dk / 1440} gün`;
  if (dk >= 1440) return `${Math.floor(dk / 1440)} gün ${Math.round((dk % 1440) / 60)} saat`;
  if (dk >= 60) return dk % 60 ? `${Math.floor(dk / 60)} sa ${dk % 60} dk` : `${dk / 60} saat`;
  return `${dk} dk`;
}
function goreli(g) {
  if (g.asama === 'once') return g.dk === 0 ? 'Geliş saatinde' : `${sureYaz(g.dk)} önce`;
  return g.dk === 0 ? 'Geldikleri an' : `Gelişten ${sureYaz(g.dk)} sonra`;
}
function kalanYaz(ms) {
  const fark = ms - Date.now(), dk = Math.round(Math.abs(fark) / DK);
  if (dk < 1) return 'şimdi';
  return fark > 0 ? `${sureYaz(dk)} sonra` : `${sureYaz(dk)} geçti`;
}

function toast(metin) {
  const t = $('#toast');
  t.textContent = metin; t.classList.add('goster');
  clearTimeout(toast.z); toast.z = setTimeout(() => t.classList.remove('goster'), 3200);
}

function vurguRengi() {
  const k = durum.etkinlik && konsept(durum.etkinlik.secilen);
  document.documentElement.style.setProperty('--vurgu', k ? k.renk : '#FF4D8D');
}

/* ---------- Bildirimler ---------- */
async function bildir(baslik, govde) {
  toast(`🔔 ${govde}`);
  if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const ayar = { body: govde, icon: 'icon.svg', badge: 'icon.svg', tag: 'misafir-' + Date.now(), vibrate: [120, 60, 120] };
  try {
    const kayit = await navigator.serviceWorker?.getRegistration();
    if (kayit) return kayit.showNotification(baslik, ayar);
  } catch { /* yedek yola geç */ }
  try { new Notification(baslik, ayar); } catch { /* bazı tarayıcılar desteklemez */ }
}

async function bildirimIzni() {
  if (!('Notification' in window)) { toast('Bu tarayıcı bildirimleri desteklemiyor. Takvime ekle seçeneğini kullan.'); return; }
  const sonuc = await Notification.requestPermission();
  if (sonuc === 'granted') { toast('Harika! Hatırlatmalar açık 🔔'); bildir('Misafir Var!', 'Hatırlatmalar böyle görünecek 🎉'); }
  else toast('Bildirim izni verilmedi. Ayarlardan tekrar açabilirsin.');
  ciz();
}

function zamanlayici() {
  const simdi = Date.now(), cok = kayit.liste.length > 1, gruplar = {};
  let degisti = false;
  herEtkinlikte(x => {
    for (const g of x.gorevler) {
      if (g.bitti || g.bildirildi) continue;
      const z = zamani(g);
      if (z <= simdi) {
        g.bildirildi = true; degisti = true;
        if (simdi - z < 6 * 60 * DK) (gruplar[g.bolum ? g.bolum + '|' + g.asama : g.id] ||= { x, g, adlar: [] }).adlar.push(g.ad);
      }
    }
  });
  Object.values(gruplar).forEach(({ x, g, adlar }) => {
    const b = bolum(g.bolum), ek = cok ? ' · ' + x.etkinlik.baslik : '';
    if (b && adlar.length > 1) bildir(`${b.emo} ${b.ad}: ${adlar.length} madde${ek}`, adlar.slice(0, 3).join(' · ') + (adlar.length > 3 ? ' …' : ''));
    else bildir((g.asama === 'once' ? '⏰ Hazırlık zamanı' : '🎉 Misafirler burada') + ek, adlar[0]);
  });
  if (degisti) { kaydet(); if (['ana', 'liste', 'etkinlikler'].includes(sayfa())) ciz(); }
}

/* Geçmişte kalmış görevler için toplu bildirim gelmesin */
function gecmisleriSustur() {
  const simdi = Date.now();
  durum.gorevler.forEach(g => { g.bildirildi = zamani(g) <= simdi; });
}

/* ---------- Takvim (.ics) dışa aktarma ---------- */
function takvimeEkle() {
  const e = durum.etkinlik;
  const utc = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const satir = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Misafir Var//TR', 'CALSCALE:GREGORIAN'];
  const temiz = t => t.replace(/[,;\\]/g, ' ');
  const kume = {};
  durum.gorevler.filter(g => !g.bitti && zamani(g) > Date.now()).forEach(g => { (kume[(g.bolum || g.id) + '@' + zamani(g)] ||= []).push(g); });
  Object.values(kume).forEach(gs => {
    const g = gs[0], z = zamani(g), b = bolum(g.bolum);
    const baslik = gs.length > 1 && b ? `${b.ad}: ${gs.length} madde` : g.ad;
    satir.push('BEGIN:VEVENT', `UID:${g.id}@misafir-var`, `DTSTAMP:${utc(Date.now())}`, `DTSTART:${utc(z)}`, `DTEND:${utc(z + 10 * DK)}`,
      `SUMMARY:${temiz(baslik)}`, `DESCRIPTION:${temiz(gs.map(x => '- ' + x.ad).join('\\n'))}\\n${temiz(e.baslik)} - Misafir Var!`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${temiz(baslik)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  });
  satir.push('END:VCALENDAR');
  const url = URL.createObjectURL(new Blob([satir.join('\r\n')], { type: 'text/calendar' }));
  const a = document.createElement('a'); a.href = url; a.download = 'misafir-hatirlatmalari.ics'; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast('Takvim dosyası indirildi — açınca hatırlatmalar takvimine eklenir 📅');
}

/* ---------- Davet ve cevap linkleri ---------- */
const temelAdres = () => eskiAdres() ? YENI_ADRES : location.href.split('#')[0];
function davetVerisi() {
  const e = durum.etkinlik;
  return { i: e.id, t: e.baslik, h: e.evSahibi, d: e.tarih, n: e.not, k: e.konseptler };
}
/* Linkler kısa olsun diye veri sıkıştırılmış dizi olarak taşınır */
const sira = id => KONSEPTLER.findIndex(k => k.id === id).toString(36);
const siradanId = c => KONSEPTLER[parseInt(c, 36)]?.id;
function davetKodu() {
  const d = davetVerisi();
  const dizi = [d.i, d.t, d.h || '', Math.round(new Date(d.d).getTime() / DK).toString(36), d.k.map(sira).join('')];
  if (d.n) dizi.push(d.n);
  return kodla(dizi);
}
function davetCoz(v) {
  if (Array.isArray(v)) {
    const [i, t, h, z, k, n] = v;
    return { i, t, h, d: parseInt(z, 36) * DK, n: n || '', k: [...(k || '')].map(siradanId).filter(Boolean) };
  }
  return v; // eski uzun biçim
}
function cevapCoz(v) {
  if (Array.isArray(v)) { const [i, g, k, m] = v; return { i, g, k: siradanId(k), m: m || '' }; }
  return v;
}
/* Misafir olarak açılan davetler bu cihazda saklanır, uygulamada listelenir */
const DAVETLER = 'misafir-davetler';
const gelenDavetler = () => { try { return JSON.parse(localStorage.getItem(DAVETLER)) || []; } catch { return []; } };
function davetSakla(d, kod) {
  const liste = gelenDavetler().filter(x => x.i !== d.i);
  liste.unshift({ i: d.i, t: d.t, h: d.h, d: new Date(d.d).getTime(), kod });
  localStorage.setItem(DAVETLER, JSON.stringify(liste.slice(0, 20)));
}
function linkAc(metin) {
  const m = String(metin || '').match(/#(davet|cevap|d|tasi)=([A-Za-z0-9_-]+)/);
  if (!m) { toast('Bunda bir davet ya da cevap linki bulamadım 🤔'); return; }
  if (m[1] === 'tasi') { tasiIsle(m[2]); ciz(); return; }
  location.hash = `${m[1]}=${m[2]}`;
}
/* ---------- Yeni adrese taşınma (misafirvar.com) ---------- */
const YENI_ADRES = 'https://misafirvar.com/';
const eskiAdres = () => location.hostname.endsWith('github.io');
function tasimaLinki() {
  let oturum = null; try { oturum = JSON.parse(localStorage.getItem('misafir-oturum')); } catch {}
  return YENI_ADRES + '#tasi=' + kodla({ k: kayit, d: gelenDavetler(), o: oturum });
}
function tasiIsle(kod) {
  const v = coz(kod);
  if (!v || !v.k || !Array.isArray(v.k.liste)) { toast('Taşıma kodu okunamadı 🤔'); return; }
  const benimBulut = kayit.liste.some(x => x.etkinlik.bulut);
  v.k.liste.forEach(x => { if (x?.etkinlik?.id && !etkinlikBul(x.etkinlik.id)) kayit.liste.push(x); });
  if (!kayit.aktif) kayit.aktif = v.k.aktif;
  localStorage.setItem(ANAHTAR, JSON.stringify(kayit));
  const davetler = gelenDavetler(); (v.d || []).forEach(x => { if (!davetler.some(y => y.i === x.i)) davetler.push(x); });
  localStorage.setItem(DAVETLER, JSON.stringify(davetler.slice(0, 20)));
  if (v.o?.yenile && !benimBulut) localStorage.setItem('misafir-oturum', JSON.stringify(v.o));
  durum = etkinlikBul(kayit.aktif) || kayit.liste[0] || bosEtkinlik();
  toast(`Taşındı! ${v.k.liste.length} davetin burada 🎉`);
  history.replaceState(null, '', '#' + (durum.etkinlik ? 'etkinlikler' : 'giris'));
}
const tasinmaKarti = () => !eskiAdres() || (!kayit.liste.length && !gelenDavetler().length) ? '' : `<div class="kart renkli tasin">
  <h3>🏡 Yeni adresimiz: misafirvar.com</h3>
  <p>Uygulama yeni adrese taşındı. Davetlerini, listelerini ve oylarını tek dokunuşla yanına al:</p>
  ${iphone() ? `<ol class="adimlar">
    <li>Aşağıdaki düğmeye bas, taşıma kodun kopyalansın.</li>
    <li>Safari'de <b>misafirvar.com</b>'u aç, <b>Paylaş → Ana Ekrana Ekle</b>.</li>
    <li>Yeni uygulamayı aç, yeşil <b>“Davetimi ekle”</b> düğmesine bas.</li></ol>
    <button class="btn tam" data-eylem="tasi-kopyala">📋 Taşıma kodunu kopyala</button>`
  : `<a class="btn tam" href="${tasimaLinki()}" target="_blank" rel="noopener">🚚 Davetlerimi taşı ve geç</a>
    <p class="soluk" style="margin-top:10px">Açılan sayfada ⋮ menüsünden <b>Uygulamayı yükle</b>'ye bas. Sonra bu eski uygulamayı silebilirsin.</p>`}
</div>`;

async function panodanAc() {
  try { linkAc(await navigator.clipboard.readText()); }
  catch { toast('Panoya erişilemedi. Linki kutuya yapıştırıp “Aç”a bas.'); $('#yapistir')?.focus(); }
}
const ekleSeridi = () => !uygulamada() ? '' : (!durum.etkinlik && !gelenDavetler().length)
  ? `<div class="kart renkli hosgeldin"><h3>💌 Davet linkiyle mi geldin?</h3><p>Kopyaladığın daveti ya da eski uygulamadan aldığın taşıma kodunu buraya ekle.</p><button class="btn tam" data-eylem="pano">📋 Davetimi ekle</button></div>`
  : `<button class="serit" data-eylem="pano">📋 Kopyaladığın davet ya da oy linkini ekle</button>`;

/* ---------- Uygulamayı yükleme ---------- */
let yuklemeIstegi = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); yuklemeIstegi = e; if (location.hash.startsWith('#d=') || location.hash.startsWith('#davet=')) ciz(); });
window.addEventListener('appinstalled', () => { yuklemeIstegi = null; toast('Misafir Var! yüklendi 🎉 Davetin uygulamada seni bekliyor'); });
const iphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const safariDegil = () => /CriOS|FxiOS|EdgiOS|Instagram|FBAN|FBAV|Line\//.test(navigator.userAgent);

function yuklemeKarti(davetsiz = false) {
  const link = kac(location.href);
  let govde;
  if (davetsiz) {
    if (iphone()) govde = `<p class="kart-yazi">Hazırlık listen ve hatırlatmaların ana ekranında dursun:</p>
      <ol class="adimlar">
        <li>Alttaki <b>Paylaş</b> simgesine <span class="simge">⬆️</span> bas, <b>“Ana Ekrana Ekle”</b>yi seç</li>
        <li>Ana ekrandaki <b>Misafir Var!</b>'ı aç</li>
      </ol>
      ${safariDegil() ? '<p class="kart-yazi">⚠️ Bu adımlar için sayfayı <b>Safari</b>\'de açman gerekiyor.</p>' : ''}`;
    else if (yuklemeIstegi) govde = `<p class="kart-yazi">Hazırlık listen ve hatırlatmaların ana ekranında dursun.</p>
      <button class="btn pembe tam" data-eylem="yukle-android">📲 Uygulamayı yükle</button>`;
    else govde = `<p class="kart-yazi">Tarayıcının menüsünden <b>⋮ → “Uygulamayı yükle”</b> (ya da “Ana ekrana ekle”) seç.</p>`;
    return `<div class="kart lila yukle"><h3>📲 Misafir Var!'ı telefonuna ekle</h3>${govde}
    <p class="kart-yazi" style="margin:12px 0 0;font-size:13px">Ücretsiz, kayıt istemez.</p></div>`;
  }
  if (iphone()) {
    govde = `<p class="kart-yazi">Davetin ve hatırlatmaların ana ekranında dursun. 3 adım:</p>
      <ol class="adimlar">
        <li>Aşağıdaki düğmeye bas, davetin kopyalansın</li>
        <li>Alttaki <b>Paylaş</b> simgesine <span class="simge">⬆️</span> bas, <b>“Ana Ekrana Ekle”</b>yi seç</li>
        <li>Ana ekrandaki <b>Misafir Var!</b>'ı aç, <b>“Davetimi ekle”</b>ye bas</li>
      </ol>
      ${safariDegil() ? '<p class="kart-yazi">⚠️ Bu adımlar için sayfayı <b>Safari</b>\'de açman gerekiyor.</p>' : ''}
      <button class="btn pembe tam" data-eylem="yukle-iphone" data-link="${link}">📋 Davetimi kopyala ve başla</button>`;
  } else if (yuklemeIstegi) {
    govde = `<p class="kart-yazi">Davetin ve hatırlatmaların ana ekranında dursun. Davet uygulamada kendiliğinden görünür.</p>
      <button class="btn pembe tam" data-eylem="yukle-android">📲 Uygulamayı yükle</button>`;
  } else {
    govde = `<p class="kart-yazi">Tarayıcının menüsünden <b>⋮ → “Uygulamayı yükle”</b> (ya da “Ana ekrana ekle”) seç. Uygulama zaten yüklüyse daveti kopyalayıp uygulamada <b>“Kopyaladığın linki ekle”</b>ye bas.</p>
      <button class="btn kucuk" data-eylem="kopru-kopyala" data-link="${link}">📋 Daveti kopyala</button>`;
  }
  return `<div class="kart lila yukle"><h3>📲 Misafir Var!'ı telefonuna ekle</h3>${govde}
    <p class="kart-yazi" style="margin:12px 0 0;font-size:13px">Oy vermek için yüklemen gerekmez. Ücretsiz, kayıt istemez.</p></div>`;
}
function yapistirKarti(baslik, aciklama) {
  return `<div class="kart">
    <h3 style="margin-bottom:6px">${baslik}</h3>
    <p class="soluk" style="font-size:14px;line-height:1.45;margin-bottom:12px">${aciklama}</p>
    <div class="link-kutu"><input id="yapistir" placeholder="Linki buraya yapıştır" autocomplete="off" aria-label="Link"><button class="btn kucuk" data-eylem="link-ac">Aç</button></div>
    <button class="btn limon kucuk" style="margin-top:10px" data-eylem="pano">📋 Kopyaladığım linki aç</button>
  </div>`;
}
function gelenDavetlerHtml() {
  const sinir = Date.now() - 2 * 864e5;
  const liste = gelenDavetler().filter(x => x.d > sinir && !etkinlikBul(x.i)).sort((a, b) => a.d - b.d);
  if (!liste.length) return '';
  return `<h3 style="margin:24px 4px 12px">💌 Davet edildiğin etkinlikler</h3>` + liste.map(x => {
    const oy = JSON.parse(localStorage.getItem('misafir-cevap-' + x.i) || 'null'), k = oy && konsept(oy.k);
    return `<a class="kart gelen" href="#${kac(x.kod.includes('=') ? x.kod : 'davet=' + x.kod)}">
      <div style="flex:1;min-width:0"><b>${kac(x.t)}</b><p class="soluk" style="font-size:13.5px;margin-top:3px">${x.h ? kac(x.h) + ' · ' : ''}${kisaTarih(x.d)}</p></div>
      <span class="etiket ${k ? '' : 'acik'}">${k ? k.emo + ' Oy verdin' : 'Oy ver →'}</span></a>`;
  }).join('');
}
const davetLinki = () => durum.etkinlik.bulut ? `${temelAdres()}#d=${durum.etkinlik.id}` : `${temelAdres()}#davet=${davetKodu()}`;

/* ---------- Bulut eşitleme ---------- */
async function davetiBuluta(x = durum) {
  const e = x.etkinlik;
  if (!e) return;
  try {
    await bulut.davetYaz(e.id, { baslik: e.baslik, evSahibi: e.evSahibi || '', tarih: e.tarih, not: e.not || '', konseptler: e.konseptler, secilen: e.secilen || '', guncelleme: Date.now() });
    if (!e.bulut) { e.bulut = true; kaydet(); if (x === durum && sayfa() === 'konsept') ciz(); }
    oylariGuncelle();
  } catch (h) { console.warn('Davet buluta yazılamadı', h); }
}

let oyCekiliyor = false;
async function oylariGuncelle() {
  if (oyCekiliyor || document.hidden) return;
  oyCekiliyor = true;
  try { for (const x of kayit.liste.filter(x => x.etkinlik.bulut)) await oylariCek(x); }
  finally { oyCekiliyor = false; }
}
async function oylariCek(x) {
  const e = x.etkinlik;
  try {
    const gelen = await bulut.oylariOku(e.id);
    if (!kayit.liste.includes(x)) return;
    const eski = new Map(x.oylar.filter(o => o.uid).map(o => [o.uid, o]));
    const yeniler = gelen.filter(o => { const y = eski.get(o.uid); return !y || y.zaman !== o.zaman; });
    const adlar = new Set(gelen.map(o => o.ad.toLocaleLowerCase('tr')));
    x.oylar = [...x.oylar.filter(o => !o.uid && !adlar.has(o.ad.toLocaleLowerCase('tr'))), ...gelen];
    if (yeniler.length || eski.size !== gelen.length) {
      localStorage.setItem(ANAHTAR, JSON.stringify(kayit));
      if (['ana', 'konsept', 'etkinlikler'].includes(sayfa())) ciz();
      const ek = kayit.liste.length > 1 ? ' · ' + e.baslik : '';
      yeniler.forEach(o => { const k = konsept(o.konsept); bildir('🗳️ Yeni oy' + ek, `${o.ad}: ${k ? k.emo + ' ' + k.ad : ''}${o.mesaj ? ' · ' + o.mesaj : ''}`); });
    }
  } catch (h) { console.warn('Oylar alınamadı', h); }
}
async function paylas(baslik, metin, url) {
  if (navigator.share) {
    try { await navigator.share({ title: baslik, text: `${metin}\n${url}` }); return; } catch (h) { if (h.name === 'AbortError') return; }
  }
  kopyala(url);
}
function kopyala(metin) {
  (navigator.clipboard?.writeText(metin) || Promise.reject()).then(() => toast('Link kopyalandı 📋'), () => {
    const i = document.createElement('textarea'); i.value = metin; document.body.append(i); i.select();
    document.execCommand('copy'); i.remove(); toast('Link kopyalandı 📋');
  });
}
const whatsapp = metin => window.open('https://wa.me/?text=' + encodeURIComponent(metin), '_blank');

/* ---------- Etkinlik oluşturma ---------- */
function gorevYap(ad, dk, asama, konseptId) {
  return { id: kimlik(), ad, dk, asama, bitti: false, bildirildi: false, konsept: konseptId || null };
}

function etkinlikKaydet(form) {
  const v = Object.fromEntries(new FormData(form));
  const secilen = [...document.querySelectorAll('.konsept.secili')].map(b => b.dataset.k);
  if (!v.baslik.trim()) return toast('Davete bir isim ver ✍️');
  if (!v.tarih || !v.saat) return toast('Tarih ve saati seç 📅');
  if (secilen.length < 2) return toast('Misafirlerin seçebilmesi için en az 2 konsept işaretle');
  const yeni = !durum.etkinlik;
  const e = durum.etkinlik || { id: uzunKimlik(), secilen: null, gelis: null };
  const turDegisti = !yeni && (e.tur !== v.tur || !!e.gece !== !!v.gece);
  Object.assign(e, { baslik: v.baslik.trim(), evSahibi: v.evSahibi.trim(), tarih: `${v.tarih}T${v.saat}`, kisi: +v.kisi || null, not: v.not.trim(), konseptler: secilen, tur: v.tur || 'aksam', gece: !!v.gece });
  durum.etkinlik = e;
  if (yeni) { durum.gorevler = []; durum.oylar = []; listeyiEsitle(durum); }
  else if (turDegisti && !eskiListeMi(durum)) listeyiEsitle(durum);
  if (e.secilen && !secilen.includes(e.secilen)) konseptUygula(null);
  gecmisleriSustur();
  kaydet();
  toast(yeni ? 'Davetin hazır! Şimdi misafirlerine gönder 💌' : 'Değişiklikler kaydedildi ✨');
  location.hash = yeni ? 'konsept' : 'ana';
  davetiBuluta();
}

function konseptUygula(id) {
  const e = durum.etkinlik;
  durum.gorevler = durum.gorevler.filter(g => !g.konsept || g.bitti);
  e.secilen = id;
  const k = konsept(id);
  if (k) {
    k.gorevler.forEach(([a, d, s]) => {
      const g = gorevYap(a, d, s, k.id);
      g.bildirildi = zamani(g) <= Date.now();
      durum.gorevler.push(g);
    });
  }
  kaydet(); vurguRengi();
  davetiBuluta();
}

/* ---------- Oy sayımı ---------- */
function oySayilari() {
  const sayi = {};
  durum.etkinlik.konseptler.forEach(id => { sayi[id] = 0; });
  durum.oylar.forEach(o => { if (o.konsept in sayi) sayi[o.konsept]++; });
  return sayi;
}
function onde() {
  const s = oySayilari(); let en = null;
  for (const id in s) if (s[id] > 0 && (!en || s[id] > s[en])) en = id;
  return en;
}

/* ---------- Sayfalar ---------- */
function sayfa() {
  const h = location.hash.slice(1);
  if (h.startsWith('davet=') || h.startsWith('d=')) return 'davet';
  if (h.startsWith('cevap=')) return 'cevap';
  if (h === 'habersiz') return 'habersiz';
  if (h.startsWith('tasi=')) { tasiIsle(h.slice(5)); return sayfa(); }
  if (!durum.etkinlik) {
    if (h === 'yeni') return 'yeni';
    if (!kayit.liste.length) return 'giris';
    etkinligeGec(kayit.liste[0]);
  }
  return ['ana', 'liste', 'konsept', 'ayar', 'yeni', 'onizle', 'etkinlikler'].includes(h) ? h : 'ana';
}

const ust = (sag = '') => `<header class="ust"><div class="logo"><i>🎈</i>Misafir Var!</div>${sag}</header>`;

function sGiris() {
  return `<section class="giris gir">
    ${ust()}
    ${tasinmaKarti()}
    ${ekleSeridi()}
    <p class="ust-yazi">Ev sahibinin en iyi arkadaşı</p>
    <h1 class="dev">Kapı çalmadan <span class="vurgulu">her şey</span> hazır.</h1>
    <p class="lead">Hazırlık listen, tam zamanında gelen hatırlatmalar ve misafirlerinin oyladığı bir parti konsepti. Hepsi tek yerde.</p>
    <div class="ozellik">
      <div><b>📝</b>Önceden ve misafir gelince yapılacaklar</div>
      <div><b>🔔</b>Her adım için zamanında hatırlatma</div>
      <div><b>🗳️</b>Misafirler gelmeden konsepti seçsin</div>
    </div>
    <a class="btn pembe tam" href="#yeni">Yeni davet oluştur ✨</a>
    ${habersizDugmesi}
    ${uygulamaPaylasDugmesi}
    ${!uygulamada() ? `<div style="height:16px"></div>${yuklemeKarti(true)}` : ''}
    ${gelenDavetlerHtml()}
    <div style="height:18px"></div>
    ${yapistirKarti('📩 Sana bir davet mi geldi?', 'WhatsApp’ta gelen davet linkini kopyala, sonra aşağıdaki düğmeye bas. Davet bir kez açılınca burada listede kalır.')}
  </section>`;
}

function sYeni() {
  const e = durum.etkinlik || {};
  const [tarih, saat] = (e.tarih || '').split('T');
  const secili = e.konseptler || ['disko', 'film', 'akdeniz'];
  const yarin = new Date(Date.now() + 864e5); const vars = yarin.toISOString().slice(0, 10);
  return `<section class="gir">
    ${ust(durum.etkinlik ? '<a class="btn beyaz kucuk" href="#ayar">Vazgeç</a>' : '<button class="btn beyaz kucuk" data-eylem="yeni-vazgec">Vazgeç</button>')}
    <p class="ust-yazi">${durum.etkinlik ? 'Daveti düzenle' : 'Adım 1 / 2'}</p>
    <h2 style="margin:6px 0 18px">Ne kutluyoruz? 🥳</h2>
    <form id="form-etkinlik" class="kart">
      <div class="alan"><label for="baslik">Davetin adı</label><input id="baslik" name="baslik" maxlength="60" placeholder="Cumartesi akşam yemeği" value="${kac(e.baslik)}"></div>
      <div class="alan"><label for="evSahibi">Senin adın</label><input id="evSahibi" name="evSahibi" maxlength="30" placeholder="Misafirler kimden geldiğini görsün" value="${kac(e.evSahibi)}"></div>
      <div class="yan-yana">
        <div class="alan"><label for="tarih">Tarih</label><input id="tarih" type="date" name="tarih" value="${kac(tarih || vars)}"></div>
        <div class="alan"><label for="saat">Geliş saati</label><input id="saat" type="time" name="saat" value="${kac(saat || '19:30')}"></div>
      </div>
      <div class="alan"><label for="kisi">Kaç kişi geliyor?</label><input id="kisi" type="number" min="1" max="200" name="kisi" placeholder="6" value="${kac(e.kisi)}"></div>
      <div class="alan"><label>Misafirlik türü</label>
        <div class="turler">${TURLER.map(t => `<label class="tur-sec"><input type="radio" name="tur" value="${t.id}" ${(e.tur || 'aksam') === t.id ? 'checked' : ''}><span><b>${t.emo} ${t.ad}</b>${t.aciklama ? `<small>${t.aciklama}</small>` : ''}</span></label>`).join('')}</div>
        <label class="tur-sec gece"><input type="checkbox" name="gece" value="1" ${e.gece ? 'checked' : ''}><span><b>🛏️ Gece kalan misafir var</b><small>${GECE_ACIKLAMA}</small></span></label>
        <p class="soluk" style="font-size:13px;margin-top:6px">Hazırlık listen bu seçime göre oluşur.</p>
      </div>
      <div class="alan"><label for="not">Misafirlere not <span class="soluk">(isteğe bağlı)</span></label><textarea id="not" name="not" maxlength="200" placeholder="Adres, park yeri, getirmeleri gereken bir şey…">${kac(e.not)}</textarea></div>
    </form>
    <p class="ust-yazi">${durum.etkinlik ? 'Konseptler' : 'Adım 2 / 2'}</p>
    <h2 style="margin:6px 0 6px">Misafirler hangi konseptlerden seçsin?</h2>
    <p class="soluk" style="margin-bottom:16px">En az 2 tane işaretle. Davet linkini açan misafirler bunlar arasından oy verecek.</p>
    <div class="konseptler">
      ${KONSEPTLER.map(k => `<button type="button" class="konsept ${secili.includes(k.id) ? 'secili' : ''}" style="--k:${k.renk}" data-eylem="konsept-sec" data-k="${k.id}">
        <span class="emo">${k.emo}</span><b>${k.ad}</b><small>${k.aciklama}</small></button>`).join('')}
    </div>
    <button class="btn pembe tam" data-eylem="etkinlik-kaydet">${durum.etkinlik ? 'Kaydet' : 'Davetiyeyi oluştur ✨'}</button>
  </section>`;
}

function sAna() {
  const e = durum.etkinlik, k = konsept(e.secilen);
  const toplam = durum.gorevler.length, biten = durum.gorevler.filter(g => g.bitti).length;
  const yuzde = toplam ? Math.round(biten / toplam * 100) : 0;
  const siradaki = durum.gorevler.filter(g => !g.bitti).sort((a, b) => zamani(a) - zamani(b))[0];
  const gelisYakin = !e.gelis && Date.now() > planliGelis() - 3 * 60 * DK;
  const izinYok = 'Notification' in window && Notification.permission !== 'granted';
  const oySayisi = durum.oylar.length, ondeki = konsept(onde());

  const sayacKart = e.gelis
    ? `<div class="kart renkli"><p class="ust-yazi" style="color:var(--murekkep)">Misafirler burada 🎉</p>
        <h2 style="margin:6px 0">${kac(e.baslik)}</h2><p><b id="gecen">${kalanYaz(e.gelis).replace(' geçti', '')}</b> önce geldiler. Keyfini çıkar!</p></div>`
    : `<div class="kart renkli">
        <div class="kart-ust"><p class="ust-yazi" style="color:var(--murekkep)">Misafirlerin gelmesine</p>${k ? `<span class="etiket">${k.emo} ${k.ad}</span>` : ''}</div>
        <h2>${kac(e.baslik)}</h2>
        <div class="sayac" id="sayac">${sayacHtml()}</div>
        <p style="margin-top:12px;font-weight:600">📅 ${tarihYaz(planliGelis())}${e.kisi ? ` · 👥 ${e.kisi} kişi` : ''}</p>
        ${gelisYakin ? '<button class="btn tam" style="margin-top:14px" data-eylem="geldiler">🚪 Misafirler geldi!</button>' : ''}
      </div>`;

  return `<section class="gir">
    ${ust(`<a class="etiket acik" href="#etkinlikler">🎉 Etkinliklerim${kayit.liste.length > 1 ? ` (${kayit.liste.length})` : ''} ▾</a>`)}
    ${tasinmaKarti()}
    ${ekleSeridi()}
    ${sayacKart}
    ${izinYok ? `<div class="kart lila uyari"><span class="emo">🔔</span><div style="flex:1"><p><b>Hatırlatmaları aç</b><br>Her adımın zamanı geldiğinde haber verelim.</p></div><button class="btn kucuk" data-eylem="izin">Aç</button></div>` : ''}
    <div class="kart">
      <div class="ilerleme">
        <div class="halka" style="--p:${yuzde}"><span>%${yuzde}</span></div>
        <div style="flex:1;min-width:0">
          <p class="ust-yazi">Sıradaki</p>
          ${siradaki ? `<h3 style="margin:4px 0">${kac(siradaki.ad)}</h3><p class="soluk" style="font-size:14px">${kisaTarih(zamani(siradaki))} · <b style="color:var(--pembe)">${kalanYaz(zamani(siradaki))}</b></p>`
                     : `<h3 style="margin:4px 0">Her şey tamam! 🙌</h3><p class="soluk">${biten}/${toplam} görev bitti</p>`}
        </div>
      </div>
      ${siradaki ? `<div class="btn-sira" style="margin-top:14px"><button class="btn limon kucuk" data-eylem="tamamla" data-id="${siradaki.id}">✓ Yaptım</button><a class="btn beyaz kucuk" href="#liste">Tüm liste (${biten}/${toplam})</a></div>` : ''}
    </div>
    <div class="kart ${k ? '' : 'mor'}">
      ${k ? `<p class="ust-yazi">Konsept belli</p><h3 style="margin:6px 0">${k.emo} ${k.ad}</h3><p class="soluk">${oySayisi} misafir oy verdi. Konsepte özel görevler listene eklendi.</p>`
          : `<p class="ust-yazi" style="color:rgba(255,255,255,.75)">Konsept oylaması</p>
             <h3 style="margin:6px 0">${oySayisi ? `${oySayisi} kişi oy verdi${ondeki ? ` · önde: ${ondeki.emo} ${ondeki.ad}` : ''}` : 'Henüz oy yok'}</h3>
             <p style="opacity:.85;margin-bottom:14px">Davet linkini gönder, misafirlerin gelmeden konsepti seçsin.</p>
             <div class="btn-sira"><button class="btn limon kucuk" data-eylem="davet-paylas">💌 Daveti paylaş</button><a class="btn beyaz kucuk" href="#konsept">Oyları gör</a></div>`}
    </div>
    ${gelenDavetlerHtml()}
  </section>`;
}

function sHabersiz() {
  return `<section class="gir">
    ${ust(`<a class="btn beyaz kucuk" href="#${durum.etkinlik ? 'etkinlikler' : 'giris'}">Kapat</a>`)}
    <p class="ust-yazi">Kapı çaldı, kimse haber vermemişti</p>
    <h2 style="margin:6px 0 16px">Habersiz misafir için 15 dakika ⚡</h2>
    ${HABERSIZ.map((m, i) => `<label class="gorev habersiz"><input type="checkbox" aria-label="Yapıldı"><span class="gorev-ad">${i + 1}. ${m}</span></label>`).join('')}
  </section>`;
}
const uygulamaPaylasDugmesi = `<button class="btn limon tam" style="margin-top:12px" data-eylem="uygulama-paylas">📲 Uygulamayı arkadaşına gönder</button>`;
const habersizDugmesi = `<a class="btn beyaz tam" href="#habersiz" style="margin-top:12px">⚡ Habersiz misafir mi geldi?</a>`;

function sEtkinlikler() {
  const simdi = Date.now(), gun = 864e5;
  const kart = x => {
    const e = x.etkinlik, z = new Date(e.tarih).getTime(), k = konsept(e.secilen);
    const biten = x.gorevler.filter(g => g.bitti).length, yuzde = x.gorevler.length ? Math.round(biten / x.gorevler.length * 100) : 0;
    return `<button class="kart etkinlik-kart ${x === durum ? 'aktif' : ''}" data-eylem="etkinlik-sec" data-id="${kac(e.id)}">
      <div class="halka kucuk" style="--p:${yuzde}"><span>%${yuzde}</span></div>
      <div style="flex:1;min-width:0;text-align:left"><b>${kac(e.baslik)}</b>
        <p class="soluk" style="font-size:13.5px;margin-top:3px">${kisaTarih(z)} · ${z > simdi ? kalanYaz(z) : 'geçti'}</p>
        <p style="font-size:13px;margin-top:6px">${k ? `${k.emo} ${k.ad}` : `🗳️ ${x.oylar.length} oy`}</p></div>
      ${x === durum ? '<span class="etiket">Açık</span>' : '<span class="ok">›</span>'}</button>`;
  };
  const sirali = [...kayit.liste].sort((a, b) => new Date(a.etkinlik.tarih) - new Date(b.etkinlik.tarih));
  const gelecek = sirali.filter(x => new Date(x.etkinlik.tarih).getTime() > simdi - gun);
  const gecmis = sirali.filter(x => new Date(x.etkinlik.tarih).getTime() <= simdi - gun).reverse();
  return `<section class="gir">
    ${ust('<a class="btn beyaz kucuk" href="#ana">Kapat</a>')}
    ${tasinmaKarti()}
    <h2 style="margin-bottom:16px">Etkinliklerim 🎉</h2>
    ${gelecek.map(kart).join('') || '<div class="kart bos"><b>📭</b>Yaklaşan etkinlik yok.</div>'}
    <button class="btn pembe tam" style="margin:6px 0 8px" data-eylem="yeni-etkinlik">＋ Yeni davet oluştur</button>
    ${habersizDugmesi}
    ${uygulamaPaylasDugmesi}
    ${gecmis.length ? `<h3 style="margin:24px 4px 12px">Geçmiş</h3>${gecmis.map(kart).join('')}` : ''}
    ${gelenDavetlerHtml()}
  </section>`;
}

function sayacHtml() {
  let fark = Math.max(0, planliGelis() - Date.now());
  const g = Math.floor(fark / 864e5); fark %= 864e5;
  const s = Math.floor(fark / 36e5); fark %= 36e5;
  const d = Math.floor(fark / DK); const sn = Math.floor((fark % DK) / 1000);
  return [[g, 'gün'], [s, 'saat'], [d, 'dakika'], [sn, 'saniye']].map(([n, e]) => `<div><b>${String(n).padStart(2, '0')}</b><span>${e}</span></div>`).join('');
}

function sListe() {
  const liste = durum.gorevler.filter(g => g.asama === sekme);
  const simdi = Date.now();
  const sira = new Map(BOLUMLER.map((b, i) => [b.id, i]));
  const grupAnahtari = g => g.bolum && bolum(g.bolum) ? g.bolum : g.konsept ? 'konsept' : g.ozel ? 'ozel' : 'diger';
  const grupBilgi = { konsept: { emo: '✨', ad: 'Konsepte özel' }, ozel: { emo: '📝', ad: 'Eklediklerin' }, diger: { emo: '📋', ad: 'Diğer görevler' } };
  const gruplar = {};
  liste.forEach(g => (gruplar[grupAnahtari(g)] ||= []).push(g));
  const sirali = Object.entries(gruplar).sort(([a], [b]) => (sira.get(a) ?? 50 + ['konsept', 'diger', 'ozel'].indexOf(a)) - (sira.get(b) ?? 50 + ['konsept', 'diger', 'ozel'].indexOf(b)));
  const biten = liste.filter(g => g.bitti).length;
  const satir = g => {
    const z = zamani(g), k = konsept(g.konsept);
    const cls = g.bitti ? 'bitti' : (z <= simdi && simdi - z < 30 * DK) ? 'simdi' : z < simdi ? 'gecikti' : '';
    return `<div class="gorev ${cls}">
        <button class="kutu" data-eylem="tamamla" data-id="${g.id}" aria-label="${g.bitti ? 'Geri al' : 'Tamamlandı işaretle'}">${g.bitti ? '✓' : ''}</button>
        <div class="gorev-govde"><div class="gorev-ad">${kac(g.ad)}${k ? `<span class="cip" style="--k:${k.renk}">${k.emo} ${k.ad}</span>` : ''}</div>
          <div class="gorev-zaman">${goreli(g)} · ${tarihYaz(z, false)}${!g.bitti ? ` · <em>${kalanYaz(z)}</em>` : ''}</div></div>
        <button class="sil" data-eylem="sil" data-id="${g.id}" aria-label="Sil">✕</button>
      </div>`;
  };
  const grupHtml = ([anahtar, gs]) => {
    const b = bolum(anahtar) || grupBilgi[anahtar];
    gs.sort((x, y) => x.dk - y.dk || (x.anahtar || '').localeCompare(y.anahtar || '', undefined, { numeric: true }));
    const tamam = gs.filter(g => g.bitti).length;
    let govde = '', sonAlt = null;
    gs.forEach(g => { if (g.alt && g.alt !== sonAlt) govde += `<p class="alt-baslik">${kac(g.alt)}</p>`; sonAlt = g.alt || null; govde += satir(g); });
    return `<details class="bolum" ${tamam < gs.length ? 'open' : ''}>
      <summary><span>${b.emo} ${b.ad}${b.not ? `<small>${b.not}</small>` : ''}</span><em>${tamam}/${gs.length}</em></summary>
      ${govde}
    </details>`;
  };
  const yeniListeKarti = eskiListeMi(durum) ? `<div class="kart renkli" style="margin-bottom:18px">
      <h3>📋 Yeni, ayrıntılı hazırlık listesi</h3>
      <p style="margin:6px 0 12px">Plan, alışveriş, ev, yemek, son 2 saat, uğurlama ve gece kalan misafir için hazır maddeler. Misafirlik türünü seç, listene eklensin. İşaretlediğin görevler ve konsept görevlerin kalır.</p>
      <form id="form-yeni-liste">
        <select name="tur" aria-label="Misafirlik türü" style="width:100%;margin-bottom:10px">${TURLER.map(t => `<option value="${t.id}" ${(durum.etkinlik.tur || 'aksam') === t.id ? 'selected' : ''}>${t.emo} ${t.ad}</option>`).join('')}</select>
        <label class="tur-sec gece" style="margin-bottom:12px"><input type="checkbox" name="gece" value="1"><span><b>🛏️ Gece kalan misafir var</b></span></label>
        <button class="btn tam">Listeme ekle</button>
      </form>
    </div>` : '';

  return `<section class="gir">
    ${ust(`<span class="etiket">${biten}/${liste.length}</span>`)}
    <h2 style="margin-bottom:16px">Yapılacaklar</h2>
    ${yeniListeKarti}
    <div class="sekmeler">
      <button class="${sekme === 'once' ? 'aktif' : ''}" data-eylem="sekme" data-s="once">⏳ Gelmeden önce</button>
      <button class="${sekme === 'gelince' ? 'aktif' : ''}" data-eylem="sekme" data-s="gelince">🚪 Geldiklerinde</button>
    </div>
    ${sekme === 'gelince' && !durum.etkinlik.gelis ? `<p class="soluk" style="font-size:14px;margin:-4px 4px 8px">Saatler planlanan gelişe göre. Misafirler gelince ana sayfadaki <b>“Misafirler geldi!”</b> düğmesine bas, saatler gerçek gelişe göre kaysın.</p>` : ''}
    ${liste.length ? sirali.map(grupHtml).join('') : '<div class="bos"><b>🫧</b>Bu listede görev yok.</div>'}
    <div class="kart" style="margin-top:20px">
      <h3 style="margin-bottom:10px">＋ Görev ekle</h3>
      <form id="form-gorev" class="ekle">
        <input name="ad" maxlength="80" placeholder="${sekme === 'once' ? 'Ör. Çiçek al' : 'Ör. Meyve tabağı getir'}" style="grid-column:1/-1">
        <div class="tam-satir">
          <input name="sure" type="number" min="0" max="999" value="${sekme === 'once' ? 2 : 45}" aria-label="Süre">
          <select name="birim" aria-label="Birim"><option value="1">dakika</option><option value="60" ${sekme === 'once' ? 'selected' : ''}>saat</option><option value="1440">gün</option></select>
        </div>
        <p class="soluk" style="grid-column:1/-1;font-size:13px">${sekme === 'once' ? 'Gelişten ne kadar önce?' : 'Geldikten ne kadar sonra?'}</p>
        <button class="btn pembe" style="grid-column:1/-1">Ekle</button>
      </form>
    </div>
    <details class="kart notlar" style="margin-top:16px"><summary><b>💡 İlk kez ağırlayana notlar</b></summary><ul>${ILK_KEZ_NOTLAR.map(n => `<li>${n}</li>`).join('')}</ul></details>
  </section>`;
}

function sKonsept() {
  const e = durum.etkinlik, sayi = oySayilari(), en = Math.max(1, ...Object.values(sayi)), ondeki = onde();
  const link = davetLinki();
  return `<section class="gir">
    ${ust()}
    ${ekleSeridi()}
    <h2 style="margin-bottom:16px">Konsept 🎉</h2>
    <div class="kart renkli">
      <h3>💌 Davet linki</h3>
      <p style="margin:6px 0 12px">${e.bulut ? 'Misafirlerin bu linki açınca davetiyeni görür ve konsept seçer. Oyları buraya kendiliğinden gelir, yeni oy gelince haber veririz 🔔' : 'Misafirlerin bu linki açınca davetiyeni görür ve konsept seçer. Seçimlerini sana bir cevap linkiyle gönderirler; o linke dokunduğunda oy buraya kaydolur.'}</p>
      <div class="link-kutu"><input readonly value="${kac(link)}" aria-label="Davet linki"><button class="btn kucuk" data-eylem="kopyala">Kopyala</button></div>
      <div class="btn-sira" style="margin-top:12px">
        <button class="btn beyaz kucuk" data-eylem="davet-paylas">📤 Paylaş</button>
        <button class="btn beyaz kucuk" data-eylem="davet-whatsapp">💬 WhatsApp</button>
        <a class="btn beyaz kucuk" href="#onizle">👀 Önizle</a>
      </div>
    </div>
    <div class="kart">
      <div class="kart-ust"><h3>🗳️ Oylar</h3><span class="etiket">${durum.oylar.length} oy</span></div>
      ${e.konseptler.map(id => { const k = konsept(id); return `<div class="oy-satiri"><span class="emo">${k.emo}</span>
        <div><b>${k.ad}</b>${id === ondeki ? ' <span class="cip" style="--k:var(--limon)">önde</span>' : ''}<div class="bar"><i style="--k:${k.renk};width:${sayi[id] / en * 100}%"></i></div></div><b>${sayi[id]}</b></div>`; }).join('')}
      ${durum.oylar.length ? `<div class="ayrac"></div><div class="kisiler">${durum.oylar.map(o => `<span class="kisi" title="${kac(o.mesaj || '')}"><i>${konsept(o.konsept)?.emo || '❓'}</i>${kac(o.ad)}</span>`).join('')}</div>
        ${durum.oylar.filter(o => o.mesaj).map(o => `<p class="soluk" style="font-size:14px;margin-top:10px">💬 <b>${kac(o.ad)}:</b> ${kac(o.mesaj)}</p>`).join('')}` : '<p class="soluk">Henüz kimse oy vermedi. Linki paylaş, oylar burada belirsin.</p>'}
    </div>
    ${e.bulut ? '' : yapistirKarti('📥 Misafirden cevap mı geldi?', 'Misafirin gönderdiği cevap linkine dokununca oy kaydolur. iPhone’da link tarayıcıda açılırsa oy uygulamaya geçmez: linki kopyala ve buraya yapıştır.')}
    <h3 style="margin:24px 4px 6px">Konsepti belirle</h3>
    <p class="soluk" style="margin:0 4px 14px">Oylamayı bekleyebilir ya da istediğin an kendin seçebilirsin. Seçtiğin konsepte özel görevler listene eklenir.</p>
    <div class="konseptler">
      ${e.konseptler.map(id => { const k = konsept(id); return `<button class="konsept ${e.secilen === id ? 'secili' : ''}" style="--k:${k.renk}" data-eylem="konsept-uygula" data-k="${id}">
        ${e.secilen !== id && sayi[id] ? `<span class="oy">${sayi[id]}</span>` : ''}<span class="emo">${k.emo}</span><b>${k.ad}</b><small>${k.aciklama}</small></button>`; }).join('')}
    </div>
    ${e.secilen ? '<button class="btn beyaz tam" data-eylem="konsept-uygula" data-k="">Seçimi kaldır</button>' : ''}
  </section>`;
}

function sAyar() {
  const izin = !('Notification' in window) ? 'desteklenmiyor' : Notification.permission;
  const izinYazi = { granted: 'Açık ✅', denied: 'Engelli 🚫', default: 'Kapalı', desteklenmiyor: 'Bu tarayıcıda yok' }[izin];
  return `<section class="gir">
    ${ust()}
    <h2 style="margin-bottom:16px">Ayarlar</h2>
    <div class="kart">
      <h3 style="margin-bottom:6px">📲 Uygulamayı paylaş</h3>
      <p class="soluk" style="font-size:14px;line-height:1.5;margin-bottom:12px">Misafir Var!'ı arkadaşlarına gönder; linki açınca telefonlarına ekleyebilirler.</p>
      <button class="btn limon kucuk" data-eylem="uygulama-paylas">Arkadaşına gönder</button>
    </div>
    <div class="kart">
      <div class="kart-ust"><h3>🔔 Hatırlatmalar</h3><span class="etiket acik">${izinYazi}</span></div>
      <p class="soluk" style="font-size:14px;line-height:1.5;margin-bottom:12px">Uygulama açıkken (arka planda da olsa) her görevin saati gelince bildirim gelir. Telefon kilitliyken de garanti hatırlatma için görevleri takvimine ekle.</p>
      ${izin === 'denied' ? '<p style="font-size:14px;margin-bottom:12px">Bildirimler tarayıcı ayarlarından engellenmiş. Site ayarlarından izin verip sayfayı yenile.</p>' : ''}
      <div class="btn-sira">
        ${izin === 'default' ? '<button class="btn pembe kucuk" data-eylem="izin">Bildirimleri aç</button>' : ''}
        ${izin === 'granted' ? '<button class="btn beyaz kucuk" data-eylem="test">Deneme bildirimi</button>' : ''}
        <button class="btn limon kucuk" data-eylem="takvim">📅 Takvime ekle</button>
      </div>
    </div>
    <div class="kart">
      <h3 style="margin-bottom:12px">✏️ Davet</h3>
      <div class="btn-sira">
        <a class="btn beyaz kucuk" href="#yeni">Daveti düzenle</a>
        ${durum.etkinlik.gelis ? '<button class="btn beyaz kucuk" data-eylem="gelis-geri">Geliş saatini sıfırla</button>' : ''}
      </div>
    </div>
    <div class="kart">
      <h3 style="margin-bottom:6px">🗑️ Bu daveti sil</h3>
      <p class="soluk" style="font-size:14px;margin-bottom:12px">“${kac(durum.etkinlik.baslik)}” davetinin listesi ve oyları silinir. Diğer davetlerin etkilenmez.</p>
      <button class="btn kucuk" style="background:#E0344B" data-eylem="sifirla">Daveti sil</button>
    </div>
    <p class="soluk" style="text-align:center;font-size:13px">Yapılacaklar listen yalnızca bu telefonda durur. Davet bilgileri ve oylar misafirlerinle paylaşılmak için Firebase'te saklanır.<br>Sürüm ${SURUM}${durum.etkinlik.bulut ? ' · ☁️ Bulut bağlı' : ' · ☁️ Bulut bağlı değil'}</p>
  </section>`;
}

/* Misafirin gördüğü sayfa */
const bulutDavetleri = {};
function buluttanDavet(id) {
  const kayit = bulutDavetleri[id];
  if (kayit && (kayit.yukleniyor || kayit.yenileniyor || Date.now() - kayit.zaman < 15000)) return kayit;
  if (kayit) kayit.yenileniyor = true; else bulutDavetleri[id] = { yukleniyor: true };
  const once = JSON.stringify(kayit?.d || null);
  bulut.davetOku(id).then(b => {
    bulutDavetleri[id] = b ? { d: { i: id, t: b.baslik, h: b.evSahibi, d: b.tarih, n: b.not, k: b.konseptler || [], s: b.secilen }, zaman: Date.now() } : { yok: true, zaman: Date.now() };
  }).catch(() => { bulutDavetleri[id] = kayit?.d ? { ...kayit, yenileniyor: false, zaman: Date.now() } : { hata: true, zaman: Date.now() }; })
    .finally(() => { if (location.hash === '#d=' + id && JSON.stringify(bulutDavetleri[id].d || null) !== once) ciz(); });
  return kayit || bulutDavetleri[id];
}

function sDavet(onizleme = false) {
  const h = location.hash.slice(1);
  let d;
  if (onizleme) d = { ...davetVerisi(), s: durum.etkinlik.secilen };
  else if (h.startsWith('d=')) {
    const id = h.slice(2), kayit = buluttanDavet(id);
    if (kayit.yukleniyor) return `<section class="gir">${ust()}<div class="kart bos"><b>💌</b>Davetiye açılıyor…</div></section>`;
    if (kayit.yok) return `<section class="gir">${ust()}<div class="kart bos"><b>🫥</b>Bu davet artık yok. Ev sahibi silmiş olabilir.</div></section>`;
    if (kayit.hata) return `<section class="gir">${ust()}<div class="kart bos"><b>📶</b>Davete ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.<br><br><button class="btn kucuk" data-eylem="davet-tekrar" data-id="${kac(id)}">Tekrar dene</button></div></section>`;
    d = kayit.d;
  } else d = davetCoz(coz(h.slice(6)));
  if (!d || !Array.isArray(d.k)) return `<section class="gir">${ust()}<div class="kart bos"><b>🤔</b>Bu davet linki bozuk görünüyor. Ev sahibinden linki tekrar iste.</div></section>`;
  const onceki = JSON.parse(localStorage.getItem('misafir-cevap-' + d.i) || 'null') || {};
  const tarih = new Date(d.d).getTime();
  const kendi = onizleme || !!etkinlikBul(d.i);
  if (!kendi) davetSakla(d, h);
  return `<section class="gir" id="davet" data-i="${kac(d.i)}" data-onizleme="${kendi ? 1 : ''}">
    ${kendi ? `<div class="onizle-bar"><span>👀 ${onizleme ? 'Misafir görünümü' : 'Bu senin davetin'}</span><a class="btn kucuk" href="#konsept">✕ Kapat</a></div>` : ust('<a class="btn beyaz kucuk" href="#ana">🏠 Uygulama</a>')}
    <div class="kart davetiye">
      <span class="konfeti" style="top:14px;left:16px;transform:rotate(-18deg)">🎊</span>
      <span class="konfeti" style="top:18px;right:18px;transform:rotate(14deg)">🥂</span>
      <p class="ust-yazi" style="color:var(--murekkep)">${d.h ? `${kac(d.h)} seni davet ediyor` : 'Davetlisin!'}</p>
      <h1 class="dev">${kac(d.t)}</h1>
      <span class="tarih">📅 ${isNaN(tarih) ? '' : tarihYaz(tarih)}</span>
      ${d.n ? `<p>${kac(d.n)}</p>` : ''}
    </div>
    ${konsept(d.s) ? `<div class="kart limon" style="text-align:center"><p class="ust-yazi" style="color:var(--murekkep)">Konsept belli oldu</p><h2 style="margin:8px 0 4px">${konsept(d.s).emo} ${konsept(d.s).ad}</h2><p>💡 ${kac(konsept(d.s).ipucu)}</p></div>` : ''}
    <h2 style="margin:26px 4px 6px">Konsepti sen seç! 🗳️</h2>
    <p class="soluk" style="margin:0 4px 16px">Hangisi olsun? Birini seç, en çok oyu alan konsept olur.</p>
    <div class="konseptler">
      ${d.k.map(id => { const k = konsept(id); if (!k) return ''; return `<button class="konsept ${onceki.k === id ? 'secili' : ''}" style="--k:${k.renk}" data-eylem="misafir-sec" data-k="${id}">
        <span class="emo">${k.emo}</span><b>${k.ad}</b><small>${k.aciklama}</small></button>`; }).join('')}
    </div>
    <div class="kart">
      <div class="alan"><label for="g-ad">Adın</label><input id="g-ad" maxlength="30" placeholder="Ev sahibi kimin seçtiğini görsün" value="${kac(onceki.g)}"></div>
      <div class="alan"><label for="g-mesaj">Bir not bırak <span class="soluk">(isteğe bağlı)</span></label><input id="g-mesaj" maxlength="120" placeholder="Tatlıyı ben getiririm 🍰" value="${kac(onceki.m)}"></div>
      <p id="ipucu" class="soluk" style="font-size:14px;margin-bottom:14px">${onceki.k ? '💡 ' + kac(konsept(onceki.k)?.ipucu) : ''}</p>
      <button class="btn pembe tam" data-eylem="misafir-gonder" data-h="${kac(d.h || 'Ev sahibi')}">Seçimimi gönder 🚀</button>
      <p class="soluk" style="font-size:13px;margin-top:10px;text-align:center">${onceki.gonderildi ? '✅ Oyun iletildi. İstersen değiştirip tekrar gönderebilirsin.' : 'Seçimin ev sahibinin uygulamasına anında düşer.'}</p>
    </div>
    ${!kendi && !uygulamada() ? yuklemeKarti() : ''}
  </section>`;
}

/* Ev sahibinin açtığı cevap linki */
const uygulamada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/* iPhone linkleri her zaman Safari'de açar; Safari ana ekrandaki uygulamanın verisini göremez.
   Bu durumda kullanıcıya linki uygulamaya taşıması için yol gösteririz. */
function sKopru(link, c) {
  const k = konsept(c.k);
  return `<section class="gir">
    ${ust()}
    <div class="kart renkli" style="text-align:center">
      <p class="ust-yazi" style="color:var(--murekkep)">Yeni oy geldi</p>
      <h2 style="margin:8px 0 6px">${kac(c.g || 'Misafir')}</h2>
      <p style="font-size:18px;font-weight:700">${k ? k.emo + ' ' + k.ad : ''}</p>
      ${c.m ? `<p style="margin-top:8px">💬 ${kac(c.m)}</p>` : ''}
    </div>
    <div class="kart">
      <h3 style="margin-bottom:10px">Oyu uygulamana kaydet</h3>
      <p class="soluk" style="font-size:14px;line-height:1.5;margin-bottom:14px">Telefonun bu linki uygulamada değil tarayıcıda açtı. 2 adımda uygulamana taşı:</p>
      <ol class="adimlar"><li>Aşağıdaki düğmeye bas</li><li>Ana ekrandaki <b>Misafir Var!</b> uygulamasını aç, üstteki <b>“Kopyaladığın linki ekle”</b> düğmesine bas</li></ol>
      <button class="btn pembe tam" data-eylem="kopru-kopyala" data-link="${kac(link)}">📋 Oyu kopyala</button>
    </div>
  </section>`;
}

function cevapIsle() {
  const link = location.href;
  const c = cevapCoz(coz(location.hash.slice(7)));
  const hedef = c && etkinlikBul(c.i);
  if (c && c.k && !uygulamada() && !hedef) return sKopru(link, c);
  history.replaceState(null, '', temelAdres() + '#konsept');
  if (!c || !c.k) { toast('Bu cevap linki okunamadı 🤔'); return; }
  if (!hedef) { toast('Bu cevabın davetini bu telefonda bulamadım. Cevabı daveti oluşturduğun telefonda aç.'); return; }
  etkinligeGec(hedef);
  const ad = (c.g || 'Misafir').trim();
  const varolan = durum.oylar.find(o => o.ad.toLocaleLowerCase('tr') === ad.toLocaleLowerCase('tr'));
  if (varolan) Object.assign(varolan, { konsept: c.k, mesaj: c.m || '', zaman: Date.now() });
  else durum.oylar.push({ ad, konsept: c.k, mesaj: c.m || '', zaman: Date.now() });
  kaydet();
  const k = konsept(c.k);
  setTimeout(() => toast(`🎉 ${ad} oy verdi: ${k ? k.emo + ' ' + k.ad : ''}`), 300);
}

/* ---------- Çizim ---------- */
function ciz() {
  let s = sayfa();
  if (s === 'cevap') {
    const kopru = cevapIsle();
    if (kopru) { $('#app').innerHTML = kopru; $('#nav').hidden = true; window.scrollTo(0, 0); return; }
    s = sayfa();
  }
  vurguRengi();
  const sayfalar = { giris: sGiris, yeni: sYeni, ana: sAna, liste: sListe, konsept: sKonsept, ayar: sAyar, etkinlikler: sEtkinlikler, habersiz: sHabersiz, davet: () => sDavet(), onizle: () => sDavet(true) };
  if (s !== ciz.son) { window.scrollTo(0, 0); ciz.son = s; }
  $('#app').innerHTML = sayfalar[s]();
  const misafirModu = ['giris', 'yeni', 'davet', 'onizle', 'habersiz'].includes(s);
  $('#nav').hidden = misafirModu;
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('aktif', b.dataset.go === s));
  if (s === 'davet' || s === 'onizle') document.documentElement.style.setProperty('--vurgu', '#C6F432');
  clearInterval(sayacZamani);
  if (s === 'ana' && !durum.etkinlik.gelis) sayacZamani = setInterval(() => { const el = $('#sayac'); if (el) el.innerHTML = sayacHtml(); }, 1000);
}

/* ---------- Etkileşimler ---------- */
document.addEventListener('click', e => {
  const nav = e.target.closest('[data-go]');
  if (nav) { location.hash = nav.dataset.go; return; }
  const b = e.target.closest('[data-eylem]');
  if (!b) return;
  const eylem = b.dataset.eylem;
  const g = b.dataset.id && durum.gorevler.find(x => x.id === b.dataset.id);

  switch (eylem) {
    case 'konsept-sec': b.classList.toggle('secili'); break;
    case 'etkinlik-kaydet': etkinlikKaydet($('#form-etkinlik')); break;
    case 'tamamla':
      if (!g) break;
      g.bitti = !g.bitti; kaydet();
      if (g.bitti) { toast(['Süpersin! ✨', 'Bir tane daha bitti 💪', 'Harika gidiyor 🎉', 'Tik! ✅'][Math.floor(Math.random() * 4)]); if (navigator.vibrate) navigator.vibrate(30); }
      ciz(); break;
    case 'sil':
      if (!g) break;
      durum.gorevler = durum.gorevler.filter(x => x !== g); kaydet(); ciz(); toast('Görev silindi'); break;
    case 'sekme': sekme = b.dataset.s; ciz(); break;
    case 'izin': bildirimIzni(); break;
    case 'test': bildir('Misafir Var!', 'Hatırlatmalar çalışıyor 🎉'); break;
    case 'takvim': takvimeEkle(); break;
    case 'geldiler': {
      durum.etkinlik.gelis = Date.now();
      durum.gorevler.forEach(x => { if (x.asama === 'gelince') x.bildirildi = x.dk <= 0; });
      kaydet(); toast('Hoş geldiler! 🎉 Saatler gerçek gelişe göre ayarlandı'); sekme = 'gelince'; location.hash = 'liste'; ciz(); break;
    }
    case 'gelis-geri': durum.etkinlik.gelis = null; gecmisleriSustur(); kaydet(); ciz(); toast('Geliş saati planlanan saate döndü'); break;
    case 'davet-paylas': {
      const ev = durum.etkinlik;
      paylas(ev.baslik, `${ev.evSahibi || 'Ben'} seni “${ev.baslik}” davetine çağırıyor! 🎉 Konsepti sen seç:`, davetLinki()); break;
    }
    case 'davet-whatsapp': {
      const ev = durum.etkinlik;
      whatsapp(`🎉 “${ev.baslik}” davetine bekliyorum!\n📅 ${tarihYaz(planliGelis())}\n\nGelmeden konsepti seç 👇\n${davetLinki()}`); break;
    }
    case 'kopyala': kopyala(davetLinki()); break;
    case 'link-ac': linkAc($('#yapistir').value); break;
    case 'pano': panodanAc(); break;
    case 'tasi-kopyala': navigator.clipboard.writeText(tasimaLinki()).then(() => toast('Kopyalandı ✅ Şimdi Safari’de misafirvar.com’u aç'), () => toast('Kopyalanamadı, tekrar dene')); break;
    case 'uygulama-paylas': paylas('Misafir Var!', 'Misafir ağırlarken hazırlık listesi, hatırlatmalar ve konsept oylaması tek uygulamada. Ücretsiz, kayıt istemiyor:', YENI_ADRES); break;
    case 'yukle-android':
      if (yuklemeIstegi) { yuklemeIstegi.prompt(); yuklemeIstegi.userChoice.finally(() => { yuklemeIstegi = null; ciz(); }); }
      break;
    case 'yukle-iphone':
      kopyala(b.dataset.link);
      setTimeout(() => toast('Davetin kopyalandı ✅ Şimdi alttaki Paylaş ⬆️ → “Ana Ekrana Ekle”'), 1200);
      break;
    case 'kopru-kopyala':
      kopyala(b.dataset.link);
      setTimeout(() => toast('Kopyalandı! Şimdi Misafir Var! uygulamasını aç 📲'), 1200); break;
    case 'konsept-uygula': {
      const id = b.dataset.k || null;
      konseptUygula(durum.etkinlik.secilen === id ? null : id);
      const k = konsept(durum.etkinlik.secilen);
      toast(k ? `${k.emo} ${k.ad} seçildi! Özel görevler listene eklendi` : 'Konsept seçimi kaldırıldı');
      ciz(); break;
    }
    case 'misafir-sec': {
      document.querySelectorAll('[data-eylem="misafir-sec"]').forEach(x => x.classList.toggle('secili', x === b));
      b.querySelector('.emo').classList.remove('zipla'); void b.offsetWidth; b.querySelector('.emo').classList.add('zipla');
      $('#ipucu').textContent = '💡 ' + konsept(b.dataset.k).ipucu; break;
    }
    case 'misafir-gonder': {
      const secili = document.querySelector('[data-eylem="misafir-sec"].secili');
      const ad = $('#g-ad').value.trim(), mesaj = $('#g-mesaj').value.trim();
      if ($('#davet').dataset.onizleme) { toast('Bu bir önizleme: misafirlerin oyunu buradan gönderecek 🙂'); break; }
      if (!secili) { toast('Önce bir konsept seç 👆'); break; }
      if (!ad) { toast('Adını yazar mısın? ✍️'); $('#g-ad').focus(); break; }
      const i = $('#davet').dataset.i, k = konsept(secili.dataset.k);
      const cevap = { i, g: ad, k: k.id, m: mesaj };
      b.disabled = true; b.textContent = 'Gönderiliyor…';
      bulut.oyYaz(i, { ad, konsept: k.id, mesaj, zaman: Date.now() }).then(() => {
        localStorage.setItem('misafir-cevap-' + i, JSON.stringify({ ...cevap, gonderildi: true }));
        toast(`Oyun ${b.dataset.h} tarafına iletildi 🎉`); ciz();
      }).catch(() => {
        b.disabled = false; b.textContent = 'Seçimimi gönder 🚀';
        yedekCevap(b, i, ad, k, mesaj, cevap);
      });
      break;
    }
    case 'yeni-etkinlik': durum = bosEtkinlik(); location.hash = 'yeni'; ciz(); break;
    case 'yeni-vazgec': etkinligeGec(etkinlikBul(kayit.aktif)); location.hash = kayit.liste.length ? 'etkinlikler' : ''; ciz(); break;
    case 'etkinlik-sec': etkinligeGec(etkinlikBul(b.dataset.id)); location.hash = 'ana'; ciz(); break;
    case 'davet-tekrar': delete bulutDavetleri[b.dataset.id]; ciz(); break;
    case 'sifirla':
      if (confirm(`“${durum.etkinlik.baslik}” daveti, listesi ve oyları silinsin mi?`)) {
        if (durum.etkinlik?.bulut) bulut.davetSil(durum.etkinlik.id).catch(() => {});
        kayit.liste = kayit.liste.filter(x => x !== durum);
        etkinligeGec(kayit.liste[0]);
        toast('Davet silindi');
        location.hash = kayit.liste.length ? 'etkinlikler' : ''; ciz();
      }
      break;
  }
});

/* Bulut yoksa (eski davetler, bağlantı sorunu) oy, ev sahibine mesajla giden bir linkle iletilir */
function yedekCevap(b, i, ad, k, mesaj, cevap) {
  const kod = kodla(mesaj ? [i, ad, sira(k.id), mesaj] : [i, ad, sira(k.id)]);
  localStorage.setItem('misafir-cevap-' + i, JSON.stringify(cevap));
  const url = `${temelAdres()}#cevap=${kod}`;
  const metin = `Merhaba ${b.dataset.h}! Ben ${ad}, oyum ${k.emo} ${k.ad} 🎉${mesaj ? ` — ${mesaj}` : ''}\nOyumu kaydetmek için dokun:`;
  if (navigator.share) paylas('Konsept seçimim', metin, url);
  else whatsapp(`${metin} ${url}`);
}

document.addEventListener('submit', e => {
  if (e.target.id !== 'form-yeni-liste') return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  Object.assign(durum.etkinlik, { tur: v.tur || 'aksam', gece: !!v.gece });
  durum.gorevler = durum.gorevler.filter(g => g.bitti || g.konsept || !ESKI_TEMEL.includes(g.ad));
  durum.gorevler.forEach(g => { if (!g.konsept && !ESKI_TEMEL.includes(g.ad)) g.ozel = true; });
  listeyiEsitle(durum);
  const simdi = Date.now(); durum.gorevler.forEach(g => { if (g.anahtar) g.bildirildi = zamani(g) <= simdi; });
  kaydet(); ciz(); toast('Yeni hazırlık listen eklendi 📋');
});

document.addEventListener('submit', e => {
  if (e.target.id !== 'form-gorev') return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(e.target));
  if (!v.ad.trim()) return toast('Görevin adını yaz ✍️');
  const dk = Math.round((+v.sure || 0) * +v.birim) * (sekme === 'once' ? -1 : 1);
  const g = gorevYap(v.ad.trim(), dk, sekme); g.ozel = true;
  g.bildirildi = zamani(g) <= Date.now();
  durum.gorevler.push(g); kaydet(); ciz(); toast('Görev eklendi ✨');
});

window.addEventListener('hashchange', ciz);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { zamanlayici(); oylariGuncelle(); if (['ana', 'liste'].includes(sayfa())) ciz(); if (location.hash.startsWith('#d=')) ciz(); } });

/* ---------- Başlat ---------- */
/* Yeni sürüm yayınlanınca uygulama kendini bir kez yeniler */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  const oncedenVardi = !!navigator.serviceWorker.controller;
  let yenilendi = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!oncedenVardi || yenilendi) return;
    yenilendi = true; location.reload();
  });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(kayit => {
    kayit.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) kayit.update().catch(() => {}); });
  }).catch(() => {});
}
ciz();
zamanlayici();
setInterval(zamanlayici, 15000);
kayit.liste.filter(x => !x.etkinlik.bulut).forEach(x => davetiBuluta(x));
oylariGuncelle();
setInterval(oylariGuncelle, 20000);
