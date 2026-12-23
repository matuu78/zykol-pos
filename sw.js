/* zykol.POS – Service Worker: hält die App offline verfügbar.
   App-Dateien: aus dem Cache (Fassung im Parameter ?v=). Seite: erst Netz, sonst Cache.
   /api/ wird nie zwischengespeichert – Verkäufe laufen über den Ausgang in zk-erp.js.
   Dateiliste und Version setzt werkzeug/zk_app.py beim Bauen. */
const VERSION = /*zk-version*/'13.28-29d35bd147'/*/zk-version*/;
const DATEIEN = /*zk-dateien*/["assets/app/01-stile.js?v=f9d9f8be14", "assets/app/02-anmeldung-navigation.js?v=0571606b68", "assets/app/03-kasse-bis-boote.js?v=7688e7021b", "assets/app/03b-opliste.js?v=8ba9a5ad13", "assets/app/03c-eingangsrechnung.js?v=aea46b5d51", "assets/app/03d-liquiditaet.js?v=65060d78cc", "assets/app/03e-rueckstellungen.js?v=6db89b883b", "assets/app/03f-rechnungen.js?v=8497633680", "assets/app/04-dashboard-kalender-angebote.js?v=a9e688dcec", "assets/app/045-werkstatt.js?v=c956892679", "assets/app/046-ausschreibungen.js?v=271ad5cd51", "assets/app/047-versand.js?v=77a2eb77ba", "assets/app/048-kassenabschluss.js?v=f60d4aed3c", "assets/app/049-inventur.js?v=8b7ef79480", "assets/app/05-einstellungen.js?v=b2857cad26", "assets/app/05a-einstellungen-personal.js?v=399e900823", "assets/app/06-dialoge.js?v=105a80cab2", "assets/app/07-fusszeile-overlays.js?v=84c836d9a3", "assets/app/11-daten-artikel-lieferanten.js?v=ce37eb70ad", "assets/app/12-daten-transaktionen.js?v=f14fa8ac7b", "assets/app/13-daten-kunden-kalender-rechte.js?v=42a01b4d74", "assets/app/14-umsatz-dashboard.js?v=460f95ce8c", "assets/app/145-werkstatt.js?v=9805e391cc", "assets/app/146-versand.js?v=3350c08404", "assets/app/147-erechnung.js?v=53b9c9d69c", "assets/app/148-ausschreibungen.js?v=fe2e10dca1", "assets/app/149-urlaub.js?v=8d930724fa", "assets/app/149b-brevo.js?v=0380242db5", "assets/app/149d-mailserver.js?v=f954a97711", "assets/app/149e-einkauf.js?v=48a85ba97f", "assets/app/149f-faktura.js?v=35cb58d674", "assets/app/149i-inventur.js?v=821e3e878e", "assets/app/149k-kassenabschluss.js?v=94e8cee4b3", "assets/app/149l-liquiditaet.js?v=52088d1e9e", "assets/app/149m-module.js?v=4c9b592d57", "assets/app/149n-news.js?v=00c6f18cca", "assets/app/149o-opliste.js?v=2635fa3f7a", "assets/app/149p-personal.js?v=94bbc7f42f", "assets/app/149r-eingangsrechnung.js?v=08a5ad8eb7", "assets/app/149s-schriften.js?v=fae338b117", "assets/app/149w-wetter.js?v=a63f0367f5", "assets/app/149z-erp.js?v=12b0da7bc6", "assets/app/15-komponente.js?v=42a41edb3d", "assets/app/16-ansichtswerte.js?v=6b45e5dc1c", "assets/app/16b-ansichtswerte.js?v=da6893a7e7", "assets/fonts/barlow-400-italic.woff2", "assets/fonts/barlow-400.woff2", "assets/fonts/barlow-500.woff2", "assets/fonts/barlow-600.woff2", "assets/fonts/barlow-700.woff2", "assets/fonts/barlow-condensed-400.woff2", "assets/fonts/barlow-condensed-600-latin-ext.woff2", "assets/fonts/barlow-condensed-600-latin.woff2", "assets/fonts/barlow-condensed-600-vietnamese.woff2", "assets/fonts/barlow-condensed-700-latin-ext.woff2", "assets/fonts/barlow-condensed-700-latin.woff2", "assets/fonts/barlow-condensed-700-vietnamese.woff2", "assets/fonts/barlow-condensed-700.woff2", "assets/fonts/barlow-condensed-800-latin-ext.woff2", "assets/fonts/barlow-condensed-800-latin.woff2", "assets/fonts/barlow-condensed-800-vietnamese.woff2", "assets/fonts/inter-400-cyrillic-ext.woff2", "assets/fonts/inter-400-cyrillic.woff2", "assets/fonts/inter-400-greek-ext.woff2", "assets/fonts/inter-400-greek.woff2", "assets/fonts/inter-400-latin-ext.woff2", "assets/fonts/inter-400-latin.woff2", "assets/fonts/inter-400-vietnamese.woff2", "assets/fonts/libertad-mono-100.woff2", "assets/fonts/libertad-mono-300.woff2", "assets/fonts/libertad-mono-400.woff2", "assets/fonts/libertad-mono-500.woff2", "assets/fonts/libertad-mono-700.woff2", "assets/fonts/libertad-mono-900.woff2", "assets/fonts/pdf/ZKInterBold.ttf", "assets/fonts/pdf/ZKInterMedium.ttf", "assets/fonts/pdf/ZKInterRegular.ttf", "assets/fonts/pdf/ZKInterSemiBold.ttf", "assets/fonts/pdf/ZKLibertadBold.ttf", "assets/fonts/pdf/ZKLibertadRegular.ttf", "assets/fonts/pdf/ZKPoppinsSemiBold.ttf", "assets/fonts/poppins-600-devanagari.woff2", "assets/fonts/poppins-600-latin-ext.woff2", "assets/fonts/poppins-600-latin.woff2", "assets/fonts/source-serif-4-400-italic.woff2", "assets/fonts/source-serif-4-400.woff2", "assets/fonts/source-serif-4-600.woff2", "assets/fonts/source-serif-4-700.woff2", "assets/img/flagge-de.svg", "assets/img/flagge-es.svg", "assets/img/flagge-fr.svg", "assets/img/flagge-gb.svg", "assets/img/flagge-pt.svg", "assets/img/zykol-logo-weiss.png", "assets/img/zykol-logo.png", "assets/js/bedienungsanleitung.js?v=e62ff32f57", "assets/js/dc-runtime.js?v=ee4a33f0ac", "assets/js/doc-page.js", "assets/js/html2canvas.min.js", "assets/js/pdf-lib.min.js", "assets/js/qrcode.js", "assets/js/react-dom.production.min.js?v=feb8ddc9d0", "assets/js/react.production.min.js?v=aa77ae4c49", "assets/js/sprachen.js?v=428a9b639c", "assets/js/zk-dokument.js", "assets/js/zk-dsfinvk.js?v=e2a2e2e06b", "assets/js/zk-erp.js?v=4b8acb81a9", "assets/js/zk-pdf-schriften.js", "assets/js/zk-pdf.js?v=51fe669bca", "assets/js/zk-schriften.js?v=57ce0e12f6", "assets/js/zk-tse.js?v=cad68ccc76", "dokumentvorlage.html", "index.html"]/*/zk-dateien*/;
const CACHE = 'zykol-pos-' + VERSION;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./'].concat(DATEIEN))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((k) => Promise.all(k.filter((n) => n.startsWith('zykol-pos-') && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/api/')) return;
  // Seiten ohne ihre Parameter ablegen: In der Adresse eines Bons stehen Positionen und Kunde
  const merken = (r, als) => { if (r.ok) { const kopie = r.clone(); caches.open(CACHE).then((c) => c.put(als, kopie)); } return r; };
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((r) => merken(r, url.pathname))
      .catch(() => caches.match(url.pathname).then((r) => r || caches.match('./'))));
    return;
  }
  // Nur die genaue Fassung (?v=) aus dem Cache; eine andere Fassung erst, wenn das Netz fehlt
  e.respondWith(caches.match(req).then((treffer) => treffer
    || fetch(req).then((r) => merken(r, req)).catch((f) => caches.match(req, {ignoreSearch: true}).then((r) => { if (r) return r; throw f; }))));
});
