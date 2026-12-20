/* Misafir Var! — Firebase bağlantısı (ortak veri merkezi).
   Firebase kütüphanesi yüklenmez; Google'ın REST adresleri doğrudan kullanılır.
   Buradaki bilgiler gizli değildir: her web uygulamasında açıkta durur.
   Verilere kimin ne yapabileceğini Firebase'teki güvenlik kuralları belirler (firestore.rules). */

'use strict';

const BULUT = {
  apiKey: 'AIzaSyBt515RHfCr9Jw17b2IKLzrYK7rgHqv6Jw',
  projectId: 'misafir-var',
};
const FS_ADRES = `https://firestore.googleapis.com/v1/projects/${BULUT.projectId}/databases/(default)/documents`;
const OTURUM_ANAHTAR = 'misafir-oturum';

const bulut = (() => {
  let bekleyen = null;

  const oku = () => { try { return JSON.parse(localStorage.getItem(OTURUM_ANAHTAR)); } catch { return null; } };
  const yaz = o => localStorage.setItem(OTURUM_ANAHTAR, JSON.stringify(o));

  async function postJson(url, govde, form = false) {
    const yanit = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
      body: form ? new URLSearchParams(govde) : JSON.stringify(govde),
    });
    const veri = await yanit.json().catch(() => ({}));
    if (!yanit.ok) throw Object.assign(new Error(veri.error?.message || 'oturum'), { durum: yanit.status });
    return veri;
  }

  /* Şifresiz (anonim) oturum: her cihaz kendine ait gizli bir kimlik alır */
  async function oturumAc(zorla = false) {
    const o = oku();
    if (!zorla && o?.token && o.bitis > Date.now() + 60000) return o;
    if (bekleyen) return bekleyen;
    bekleyen = (async () => {
      try {
        if (o?.yenile) {
          try {
            const v = await postJson(`https://securetoken.googleapis.com/v1/token?key=${BULUT.apiKey}`,
              { grant_type: 'refresh_token', refresh_token: o.yenile }, true);
            const yeni = { uid: v.user_id, token: v.id_token, yenile: v.refresh_token, bitis: Date.now() + v.expires_in * 1000 };
            yaz(yeni); return yeni;
          } catch (h) { if (h.durum && h.durum < 500 && o.uid) { /* oturum geçersiz: yenisini aç */ } else throw h; }
        }
        const v = await postJson(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${BULUT.apiKey}`, { returnSecureToken: true });
        const yeni = { uid: v.localId, token: v.idToken, yenile: v.refreshToken, bitis: Date.now() + v.expiresIn * 1000 };
        yaz(yeni); return yeni;
      } finally { bekleyen = null; }
    })();
    return bekleyen;
  }

  /* Firestore'un alan biçimine çevir / geri çevir */
  function deger(v) {
    if (v === null || v === undefined) return { nullValue: null };
    if (typeof v === 'string') return { stringValue: v };
    if (typeof v === 'boolean') return { booleanValue: v };
    if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
    if (Array.isArray(v)) return { arrayValue: { values: v.map(deger) } };
    return { mapValue: { fields: alanlar(v) } };
  }
  const alanlar = n => Object.fromEntries(Object.entries(n).map(([a, v]) => [a, deger(v)]));
  function coz(d) {
    if ('stringValue' in d) return d.stringValue;
    if ('integerValue' in d) return Number(d.integerValue);
    if ('doubleValue' in d) return d.doubleValue;
    if ('booleanValue' in d) return d.booleanValue;
    if ('nullValue' in d) return null;
    if ('arrayValue' in d) return (d.arrayValue.values || []).map(coz);
    if ('mapValue' in d) return belge(d.mapValue);
    return null;
  }
  const belge = b => Object.fromEntries(Object.entries(b.fields || {}).map(([a, v]) => [a, coz(v)]));

  async function istek(yol, { method = 'GET', govde, girisli = true } = {}, tekrar = true) {
    const basliklar = { 'Content-Type': 'application/json' };
    if (girisli) basliklar.Authorization = 'Bearer ' + (await oturumAc()).token;
    const yanit = await fetch(FS_ADRES + yol, { method, headers: basliklar, body: govde ? JSON.stringify(govde) : undefined });
    if (yanit.status === 401 && girisli && tekrar) { await oturumAc(true); return istek(yol, { method, govde, girisli }, false); }
    if (yanit.status === 404) return null;
    const veri = await yanit.json().catch(() => ({}));
    if (!yanit.ok) throw Object.assign(new Error(veri.error?.message || 'bulut'), { durum: yanit.status });
    return veri;
  }

  return {
    oturumAc,
    async kimim() { return (await oturumAc()).uid; },

    /* Ev sahibi: daveti oluştur ya da güncelle */
    async davetYaz(id, veri) {
      const uid = await this.kimim();
      await istek(`/davetler/${id}`, { method: 'PATCH', govde: { fields: alanlar({ ...veri, sahip: uid }) } });
    },
    async davetSil(id) { await istek(`/davetler/${id}`, { method: 'DELETE' }); },

    /* Herkes: linki bilinen daveti oku (oturum gerekmez) */
    async davetOku(id) {
      const b = await istek(`/davetler/${id}`, { girisli: false });
      return b ? belge(b) : null;
    },

    /* Misafir: kendi oyunu yaz (her cihazın tek oyu olur, değiştirilebilir) */
    async oyYaz(davetId, oy) {
      const uid = await this.kimim();
      await istek(`/davetler/${davetId}/oylar/${uid}`, { method: 'PATCH', govde: { fields: alanlar(oy) } });
    },

    /* Ev sahibi: davetin bütün oylarını al */
    async oylariOku(davetId) {
      const v = await istek(`/davetler/${davetId}/oylar?pageSize=300`);
      return (v?.documents || []).map(b => ({ uid: b.name.split('/').pop(), ...belge(b) }));
    },
  };
})();
