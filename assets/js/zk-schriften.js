/* zykol.POS – Schriften (seit Kanu v13.03 / neutral v1.42)
 * Betreiber laden eigene Schriftdateien hoch (WOFF2, WOFF, TTF, OTF) und legen fest, welche Schrift wo erscheint:
 * Oberfläche, Überschriften, Artikelnummern, Preise und Summen, Statusanzeigen, Eingabefelder, Bons.
 * Prototyp: Dateien liegen im Browser (IndexedDB), die Zuordnung in localStorage zykolPOS.schriften.
 * Im Betrieb liegen beide auf dem Server und gelten für alle Kassen des Betreibers.
 * Läuft in index.html (alle Bereiche) und in dokumentvorlage.html (data-nur="bon": nur Bons).
 */
(function () {
  'use strict';
  var KEY = 'zykolPOS.schriften', DB_NAME = 'zykolPOS-schriften', STORE = 'dateien';
  var MAX_BYTES = 3 * 1024 * 1024, MAX_DATEIEN = 24;
  var skript = document.currentScript, NUR = skript && skript.getAttribute('data-nur');

  var EINGEBAUT = [
    {id: 'inter', name: 'Inter', css: "'Inter'"},
    {id: 'poppins', name: 'Poppins', css: "'Poppins'"},
    {id: 'barlow', name: 'Barlow', css: "'Barlow'"},
    {id: 'barlow-condensed', name: 'Barlow Condensed', css: "'Barlow Condensed'"},
    {id: 'source-serif', name: 'Source Serif 4', css: "'Source Serif 4'"},
    {id: 'libertad', name: 'Libertad Mono', css: "'Libertad Mono'"},
    {id: 'system', name: 'Systemschrift', css: "system-ui, -apple-system, 'Segoe UI', Roboto"},
    {id: 'mono', name: 'Monospace (System)', css: 'ui-monospace, Menlo, Consolas'}
  ];
  var MONO = 'ui-monospace, Menlo, Consolas, monospace';
  // var: Bereich hat eine feste Regel in 01-stile.html mit var(--zkf-…) und Libertad Mono als Vorgabe
  var BEREICHE = [
    {id: 'ui', name: 'Oberfläche', text: 'Menüs, Beschriftungen, Fließtext', std: 'inter', rest: "'Inter', sans-serif", probe: 'Kasse · Artikel · Kunden · Bestellungen'},
    {id: 'titel', name: 'Überschriften', text: 'Seiten-, Karten- und Dialogtitel', std: 'poppins', rest: "'Inter', sans-serif", probe: 'Tagesumsatz Dezember'},
    {id: 'sku', name: 'Artikelnummern', text: 'SKU in Listen, Kasse und Bestellungen', std: 'libertad', rest: MONO, var: true, probe: 'ART-10023 · KJ-450-RT'},
    {id: 'preis', name: 'Preise und Summen', text: 'Beträge, Mengen, Kennzahlen', std: 'libertad', rest: MONO, var: true, probe: '1.249,00 € · Summe 3.870,50 €'},
    {id: 'status', name: 'Statusanzeigen', text: 'Status-Pillen und Statusleiste', std: 'libertad', rest: MONO, var: true, probe: 'Bezahlt · Offen · Versendet'},
    {id: 'eingabe', name: 'Eingabefelder', text: 'Textfelder, Auswahllisten, Suche', std: 'libertad', rest: MONO, var: true, probe: 'Suche: Paddel 210 cm'},
    {id: 'bon', name: 'Bons', text: 'Kassenbon, Z-Bon und Bon-PDF', std: 'libertad', rest: "'Inter', sans-serif", probe: 'BON 2026-004711 · 2 × 24,90 €'}
  ];

  // ---------- Speicher ----------
  function cfgLaden() { try { var c = JSON.parse(localStorage.getItem(KEY) || '{}'); return c && typeof c === 'object' ? c : {}; } catch (e) { return {}; } }
  function cfgSichern(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  var cfg = cfgLaden();
  if (!cfg.zuordnung) cfg.zuordnung = {};
  if (!cfg.namen) cfg.namen = {};

  var dbP = null, ohneDb = false, speicher = [];   // speicher: Liste der Dateien (mit daten)
  function db() {
    if (dbP) return dbP;
    dbP = new Promise(function (ok, nein) {
      if (!window.indexedDB) return nein(new Error('kein IndexedDB'));
      var r;
      try { r = indexedDB.open(DB_NAME, 1); } catch (e) { return nein(e); }
      r.onupgradeneeded = function () { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE, {keyPath: 'id'}); };
      r.onsuccess = function () { ok(r.result); };
      r.onerror = function () { nein(r.error); };
      r.onblocked = function () { nein(new Error('blockiert')); };
    });
    return dbP;
  }
  function tx(modus, fn) {
    return db().then(function (d) {
      return new Promise(function (ok, nein) {
        var t = d.transaction(STORE, modus), s = t.objectStore(STORE), erg = fn(s);
        t.oncomplete = function () { ok(erg && erg.result !== undefined ? erg.result : erg); };
        t.onerror = function () { nein(t.error); };
        t.onabort = function () { nein(t.error || new Error('abgebrochen')); };
      });
    });
  }
  function alleLaden() {
    return tx('readonly', function (s) { return s.getAll(); }).then(function (l) { return l || []; }, function () { ohneDb = true; return speicher; });
  }

  // ---------- Schriftdatei lesen (TTF/OTF: Name, Schnitt, Einbettungsrecht, PDF-tauglich) ----------
  var GEWICHTE = [[/(thin|hairline)/i, 100], [/(extra|ultra)[\s_-]?light/i, 200], [/light/i, 300], [/(semi|demi)[\s_-]?bold/i, 600],
    [/(extra|ultra)[\s_-]?bold/i, 800], [/(black|heavy)/i, 900], [/bold/i, 700], [/medium/i, 500], [/(regular|book|normal|roman)/i, 400]];
  var SCHNITT_NAMEN = {100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black'};
  function gewichtAusText(t) { for (var i = 0; i < GEWICHTE.length; i++) if (GEWICHTE[i][0].test(t)) return GEWICHTE[i][1]; return 400; }
  function familieAusDateiname(n) {
    var s = n.replace(/\.(woff2?|ttf|otf)$/i, '').replace(/[-_]?(web(font)?|variable|vf)$/i, '');
    s = s.replace(/[-_ ]*((extra|ultra|semi|demi)?[\s_-]?(thin|hairline|light|regular|book|normal|roman|medium|bold|black|heavy))?[\s_-]*(italic|oblique)?$/i, '');
    s = s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
    return s || 'Eigene Schrift';
  }
  function sfntLesen(buf) {
    var d = new DataView(buf), info = {};
    if (buf.byteLength < 12) return null;
    var tag = d.getUint32(0);
    if (tag !== 0x00010000 && tag !== 0x74727565 && tag !== 0x4F54544F) return null;   // TrueType, 'true', 'OTTO'
    var n = d.getUint16(4), T = {};
    for (var i = 0; i < n; i++) {
      var o = 12 + i * 16; if (o + 16 > buf.byteLength) break;
      T[String.fromCharCode(d.getUint8(o), d.getUint8(o + 1), d.getUint8(o + 2), d.getUint8(o + 3))] = {off: d.getUint32(o + 8), len: d.getUint32(o + 12)};
    }
    info.glyf = !!(T.glyf && T.loca);
    info.cff = !!(T['CFF '] || T.CFF2);
    if (T['OS/2'] && T['OS/2'].len >= 64) {
      var b = T['OS/2'].off;
      info.gewicht = d.getUint16(b + 4); info.fsType = d.getUint16(b + 8);
      info.kursiv = !!(d.getUint16(b + 62) & 1);
    }
    if (T.name) {
      var nb = T.name.off, cnt = d.getUint16(nb + 2), so = nb + d.getUint16(nb + 4), N = {};
      for (var j = 0; j < cnt; j++) {
        var r = nb + 6 + j * 12, pl = d.getUint16(r), en = d.getUint16(r + 2), id = d.getUint16(r + 6), len = d.getUint16(r + 8), off = d.getUint16(r + 10);
        if ([1, 2, 16, 17].indexOf(id) < 0 || so + off + len > buf.byteLength) continue;
        var txt = '';
        if (pl === 3 || pl === 0) { for (var k = 0; k + 1 < len; k += 2) txt += String.fromCharCode(d.getUint16(so + off + k)); }
        else if (pl === 1 && en === 0) { for (var m = 0; m < len; m++) txt += String.fromCharCode(d.getUint8(so + off + m)); }
        else continue;
        if (!N[id] || pl === 3) N[id] = txt;
      }
      info.familie = (N[16] || N[1] || '').trim();
      info.schnitt = (N[17] || N[2] || '').trim();
    }
    return info;
  }
  function formatVon(buf, name) {
    var t = new DataView(buf).getUint32(0);
    if (t === 0x774F4632) return 'woff2';
    if (t === 0x774F4646) return 'woff';
    if (t === 0x4F54544F) return 'otf';
    if (t === 0x00010000 || t === 0x74727565) return 'ttf';
    return '';   // Endung allein reicht nicht: Inhalt muss eine Schrift sein
  }
  var CSS_FORMAT = {woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype'};
  function slug(s) {
    return String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'schrift';
  }

  // ---------- Familien und CSS ----------
  function familien() {
    var F = {};
    speicher.forEach(function (x) {
      var f = F[x.slug] || (F[x.slug] = {id: 'u:' + x.slug, slug: x.slug, name: cfg.namen[x.slug] || x.familie, css: "'zkf-" + x.slug + "'", dateien: [], pdf: false, sperre: false, bytes: 0});
      f.dateien.push(x); f.bytes += x.groesse || 0;
      if (x.pdf) f.pdf = true;
      if (x.fsType & 2) f.sperre = true;
    });
    return Object.keys(F).sort().map(function (k) {
      F[k].dateien.sort(function (a, b) { return a.gewicht - b.gewicht || (a.kursiv ? 1 : 0) - (b.kursiv ? 1 : 0); });
      return F[k];
    });
  }
  function schrift(id) {
    if (!id) return null;
    if (id.indexOf('u:') === 0) { var s = id.slice(2); return familien().filter(function (f) { return f.slug === s; })[0] || null; }
    return EINGEBAUT.filter(function (e) { return e.id === id; })[0] || null;
  }
  function bereich(id) { return BEREICHE.filter(function (b) { return b.id === id; })[0]; }
  // Gewählte Schrift eines Bereichs (fehlt eine hochgeladene Schrift, gilt die Vorgabe)
  function wahl(bid) { var b = bereich(bid), w = cfg.zuordnung[bid]; return (w && schrift(w)) ? w : b.std; }
  function stapel(bid) { var b = bereich(bid); return schrift(wahl(bid)).css + ', ' + b.rest; }
  function istStd(bid) { return wahl(bid) === bereich(bid).std; }

  var urls = {};   // Blob-URLs je Datei
  function faceCss(x) {
    if (!urls[x.id]) urls[x.id] = URL.createObjectURL(new Blob([x.daten], {type: 'font/' + x.format}));
    var src = urls[x.id];
    return "@font-face{font-family:'zkf-" + x.slug + "';font-weight:" + x.gewicht + ';font-style:' + (x.kursiv ? 'italic' : 'normal')
      + ";font-display:swap;src:url(" + src + ") format('" + CSS_FORMAT[x.format] + "')}";
  }
  function benutzte(bids) {
    var slugs = {};
    bids.forEach(function (b) { var w = wahl(b); if (w.indexOf('u:') === 0) slugs[w.slice(2)] = 1; });
    return speicher.filter(function (x) { return slugs[x.slug]; });
  }
  function styleEl(id) {
    var el = document.getElementById(id);
    if (!el) { el = document.createElement('style'); el.id = id; (document.head || document.documentElement).appendChild(el); }
    return el;
  }
  var PROBE = ':not(.zk-sf-probe)';
  function regeln() {
    var r = [], vars = [];
    if (NUR !== 'bon') {
      BEREICHE.forEach(function (b) { if (b.var && !istStd(b.id)) vars.push('--zkf-' + b.id + ':' + schrift(wahl(b.id)).css); });
      if (vars.length) r.push(':root{' + vars.join(';') + '}');
      // Oberfläche und Überschriften: nur wenn geändert (sonst gelten die Schriften aus den Vorlagen)
      if (!istStd('ui') || !istStd('titel')) {
        r.push(':where(body *' + PROBE + '){font-family:' + stapel('ui') + ' !important}');
        r.push('[style*="Poppins"]' + PROBE + ',.zk-titel' + PROBE + '{font-family:' + stapel('titel') + ' !important}');
        // Kinder der übrigen Bereiche erben deren Schrift (sonst träfe sie die Oberflächen-Regel)
        r.push(':where(.zk-mono, .zk-chip, [style*="border-radius:999px"], [style*="tabular-nums"], [style*="Poppins"], .zk-titel, .bon) :where(*:not([style*="font-family"])){font-family:inherit !important}');
      }
    }
    if (!istStd('bon') || (NUR !== 'bon' && !istStd('ui'))) r.push('.bon,.bon *' + PROBE + '{font-family:' + stapel('bon') + ' !important}');
    return r.join('\n');
  }
  function anwenden() {
    var alle = NUR === 'bon' ? benutzte(['bon']) : speicher;
    styleEl('zk-schriften-faces').textContent = alle.map(function (x) { return faceCss(x); }).join('\n');
    styleEl('zk-schriften-regeln').textContent = regeln();
    var fams = {};
    benutzte(NUR === 'bon' ? ['bon'] : BEREICHE.map(function (b) { return b.id; })).forEach(function (x) { fams[x.slug + '|' + x.gewicht] = x; });
    var laden = Object.keys(fams).map(function (k) { var x = fams[k]; return document.fonts && document.fonts.load ? document.fonts.load(x.gewicht + " 16px 'zkf-" + x.slug + "'").catch(function () {}) : 0; });
    return Promise.all(laden);
  }
  function melden() { try { window.dispatchEvent(new CustomEvent('zk-schriften')); } catch (e) {} }

  // ---------- Hochladen ----------
  function dateiLesen(file) {
    return new Promise(function (ok, nein) {
      if (file.arrayBuffer) return file.arrayBuffer().then(ok, nein);
      var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { nein(r.error); }; r.readAsArrayBuffer(file);
    });
  }
  function pruefen(file, buf) {
    var fmt = formatVon(buf, file.name);
    if (!fmt) return Promise.reject(new Error(file.name + ': keine Schriftdatei (erlaubt sind WOFF2, WOFF, TTF, OTF)'));
    var info = (fmt === 'ttf' || fmt === 'otf') ? (sfntLesen(buf) || {}) : {};
    var fam = info.familie || familieAusDateiname(file.name);
    var gew = info.gewicht ? Math.min(900, Math.max(100, Math.round(info.gewicht / 100) * 100)) : gewichtAusText((info.schnitt || '') + ' ' + file.name);
    var kursiv = info.kursiv != null ? info.kursiv : /(italic|oblique)/i.test((info.schnitt || '') + ' ' + file.name);
    var x = {id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), datei: file.name, familie: fam, slug: slug(fam),
      gewicht: gew, kursiv: !!kursiv, format: fmt, groesse: buf.byteLength, fsType: info.fsType || 0,
      pdf: fmt === 'ttf' && !!info.glyf && !((info.fsType || 0) & 2), datum: new Date().toISOString().slice(0, 10), daten: buf};
    if (typeof FontFace === 'undefined') return Promise.resolve(x);
    var probe = new FontFace('zkf-probe-' + x.id, buf);
    return probe.load().then(function () { return x; }, function () { throw new Error(file.name + ': Die Datei lässt sich nicht als Schrift laden (beschädigt oder falsches Format)'); });
  }
  function hinzufuegen(files) {
    files = Array.prototype.slice.call(files || []);
    var ok = [], fehler = [];
    var kette = Promise.resolve();
    files.forEach(function (file) {
      kette = kette.then(function () {
        if (file.size > MAX_BYTES) { fehler.push(file.name + ': größer als 3 MB'); return; }
        if (speicher.length >= MAX_DATEIEN) { fehler.push(file.name + ': höchstens ' + MAX_DATEIEN + ' Schriftdateien'); return; }
        return dateiLesen(file).then(function (buf) { return pruefen(file, buf); }).then(function (x) {
          // gleicher Schnitt derselben Familie: ersetzen
          var alt = speicher.filter(function (y) { return y.slug === x.slug && y.gewicht === x.gewicht && y.kursiv === x.kursiv; })[0];
          var weg = alt ? tx('readwrite', function (s) { s.delete(alt.id); }).catch(function () {}) : Promise.resolve();
          return weg.then(function () { return ohneDb ? null : tx('readwrite', function (s) { s.put(x); }); }).then(function () {
            if (alt) { speicher = speicher.filter(function (y) { return y !== alt; }); if (urls[alt.id]) { URL.revokeObjectURL(urls[alt.id]); delete urls[alt.id]; } }
            speicher.push(x); ok.push(x);
          }, function () { ohneDb = true; speicher.push(x); ok.push(x); });
        }).catch(function (e) { fehler.push(e && e.message || String(e)); });
      });
    });
    return kette.then(function () { return anwenden(); }).then(function () { melden(); return {ok: ok, fehler: fehler, ohneDb: ohneDb}; });
  }
  function entfernen(ids) {
    ids = [].concat(ids);
    return tx('readwrite', function (s) { ids.forEach(function (id) { s.delete(id); }); }).catch(function () {}).then(function () {
      ids.forEach(function (id) { if (urls[id]) { URL.revokeObjectURL(urls[id]); delete urls[id]; } });
      speicher = speicher.filter(function (x) { return ids.indexOf(x.id) < 0; });
      // Zuordnungen auf eine nicht mehr vorhandene Familie fallen auf die Vorgabe zurück
      Object.keys(cfg.zuordnung).forEach(function (b) { var w = cfg.zuordnung[b]; if (w && w.indexOf('u:') === 0 && !schrift(w)) delete cfg.zuordnung[b]; });
      cfgSichern(cfg); return anwenden();
    }).then(melden);
  }
  function familieEntfernen(slugWert) {
    return entfernen(speicher.filter(function (x) { return x.slug === slugWert; }).map(function (x) { return x.id; }));
  }
  function setzen(bid, id) {
    if (!bereich(bid)) return;
    if (!id || id === bereich(bid).std) delete cfg.zuordnung[bid]; else cfg.zuordnung[bid] = id;
    cfgSichern(cfg); anwenden(); melden();
  }
  function umbenennen(slugWert, name) {
    name = String(name || '').trim();
    if (name) cfg.namen[slugWert] = name.slice(0, 60); else delete cfg.namen[slugWert];
    cfgSichern(cfg); melden();
  }
  function zuruecksetzen() { cfg.zuordnung = {}; cfgSichern(cfg); anwenden(); melden(); }

  // ---------- Z-Bon (eigenes HTML-Dokument im selben Ursprung): Schriften über die Blob-URLs dieser Seite ----------
  function bonCss() {
    if (istStd('bon')) return '';
    return benutzte(['bon']).map(function (x) { return faceCss(x); }).join('') + '.bon{font-family:' + stapel('bon') + ' !important}';
  }

  // ---------- Bon-PDF: eigene TrueType-Schriften einbetten (zk-pdf.js) ----------
  function pdfSchluessel(fam, w) {
    var m = /zkf-([a-z0-9-]+)/.exec(fam || ''); if (!m) return null;
    var l = speicher.filter(function (x) { return x.slug === m[1] && x.pdf && !x.kursiv; });
    if (!l.length) return null;
    l.sort(function (a, b) { return Math.abs(a.gewicht - w) - Math.abs(b.gewicht - w) || b.gewicht - a.gewicht; });
    return 'u' + l[0].id;
  }
  function pdfPuffer(k) {
    var id = String(k).replace(/^u/, ''), x = speicher.filter(function (y) { return y.id === id; })[0];
    return x ? Promise.resolve(x.daten.slice(0)) : Promise.reject(new Error('Schrift fehlt'));
  }
  function pdfName(k) { return 'ZKEigen' + String(k).replace(/^u/, '').replace(/[^A-Za-z0-9]/g, ''); }

  var bereit = alleLaden().then(function (l) { speicher = l; return anwenden(); }).catch(function () {}).then(function () { melden(); });
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    cfg = cfgLaden(); if (!cfg.zuordnung) cfg.zuordnung = {}; if (!cfg.namen) cfg.namen = {};
    alleLaden().then(function (l) { speicher = l; return anwenden(); }).then(melden);
  });

  window.ZK_SCHRIFTEN = {
    bereit: bereit, BEREICHE: BEREICHE, EINGEBAUT: EINGEBAUT, SCHNITT_NAMEN: SCHNITT_NAMEN, MAX_BYTES: MAX_BYTES,
    familien: familien, schrift: schrift, wahl: wahl, stapel: stapel, istStd: istStd,
    hinzufuegen: hinzufuegen, entfernen: entfernen, familieEntfernen: familieEntfernen, setzen: setzen, umbenennen: umbenennen, zuruecksetzen: zuruecksetzen,
    bonCss: bonCss, pdfSchluessel: pdfSchluessel, pdfPuffer: pdfPuffer, pdfName: pdfName,
    ohneSpeicher: function () { return ohneDb; }
  };
})();
