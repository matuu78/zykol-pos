/* zykol.POS – Datenschicht zum zykol ERP (v12.54; seit Kanu v13.28 / neutral v1.65 für die aktuelle Kasse):
   koppeln, PIN-Anmeldung am Server, offline verkaufen, TSE, Belegnummern, Storno, Kassentag, Abgleich, Module und Firmendaten.
   Verkäufe landen zuerst lokal (IndexedDB, Ausgang) und werden übertragen, sobald der Server erreichbar ist.
   Ohne Kopplung bleibt der Prototyp im Demo-Modus (keine Änderung am Verhalten).
   Zwei Schlüssel: Das Token der Kasse (Kopplung) verkauft und gleicht ab, das Token der Person (PIN) storniert, druckt
   Rechnungen und schließt den Tag ab. Beide prüft der Server; das Personen-Token steht nur in sessionStorage.
   Oberfläche dazu: Quellteil 149z-erp.js. Öffentlich: window.ZK_ERP (siehe Dateiende). */
(function () {
  'use strict';
  var LS_KOPPLUNG = 'zykolPOS.kopplung', LS_WARTET = 'zykolPOS.kopplungWartet', LS_MODULE = 'zykolPOS.module', LS_FIRMA = 'zykol.kasse.briefkopf.v2', LS_FIRMA_ALT = 'zykolPOS.briefkopfDemo', SS_PERSON = 'zykolPOS.person';
  var TSE_ZEIT_MS = 6000, API_ZEIT_MS = 15000, TAKT_MS = 20000, WARTEN_MS = 8000, PIN_VERSUCHE = 5;

  /* ---------- Texte (DE/EN/FR/ES/PT) ---------- */
  var T = {
    titel: ['Server & Offline', 'Server & offline', 'Serveur & hors ligne', 'Servidor y sin conexión', 'Servidor e offline'],
    demo: ['Demo-Modus – nicht mit dem Server verbunden', 'Demo mode – not connected to the server', 'Mode démo – non connecté au serveur', 'Modo demo – sin conexión al servidor', 'Modo demo – sem ligação ao servidor'],
    server: ['Server-Adresse', 'Server address', 'Adresse du serveur', 'Dirección del servidor', 'Endereço do servidor'],
    mandant: ['Firma (Mandanten-ID)', 'Company (tenant ID)', 'Société (ID client)', 'Empresa (ID de cliente)', 'Empresa (ID de cliente)'],
    code: ['Kopplungscode', 'Pairing code', 'Code d’appairage', 'Código de vinculación', 'Código de emparelhamento'],
    geraet: ['Name dieses Geräts', 'Name of this device', 'Nom de cet appareil', 'Nombre de este dispositivo', 'Nome deste dispositivo'],
    koppeln: ['Kasse verbinden', 'Connect register', 'Connecter la caisse', 'Conectar caja', 'Ligar caixa'],
    trennen: ['Kasse trennen', 'Disconnect register', 'Déconnecter la caisse', 'Desconectar caja', 'Desligar caixa'],
    jetzt: ['Jetzt abgleichen', 'Sync now', 'Synchroniser', 'Sincronizar ahora', 'Sincronizar agora'],
    schliessen: ['Schließen', 'Close', 'Fermer', 'Cerrar', 'Fechar'],
    online: ['Online', 'Online', 'En ligne', 'En línea', 'Online'],
    offline: ['Offline', 'Offline', 'Hors ligne', 'Sin conexión', 'Offline'],
    ungeprueft: ['Nicht abgeglichen', 'Not synced', 'Non synchronisé', 'Sin sincronizar', 'Não sincronizado'],
    synchron: ['Abgeglichen', 'Synced', 'Synchronisé', 'Sincronizado', 'Sincronizado'],
    ausstehend: ['ausstehend', 'pending', 'en attente', 'pendientes', 'pendentes'],
    abgelehnt: ['abgelehnt', 'rejected', 'refusés', 'rechazados', 'rejeitados'],
    letzter: ['Letzter Abgleich', 'Last sync', 'Dernière synchro', 'Última sincronización', 'Última sincronização'],
    kasse: ['Kasse', 'Register', 'Caisse', 'Caja', 'Caixa'],
    tse: ['TSE', 'TSE', 'TSE', 'TSE', 'TSE'],
    tseSim: ['Simulator – nur Testbetrieb', 'Simulator – test only', 'Simulateur – test uniquement', 'Simulador – solo pruebas', 'Simulador – apenas teste'],
    tseKeine: ['keine eingerichtet', 'not set up', 'non configurée', 'no configurada', 'não configurada'],
    warnTrennen: ['Es gibt noch nicht übertragene Verkäufe. Trotzdem trennen? Sie gehen auf diesem Gerät verloren.', 'There are sales not yet transferred. Disconnect anyway? They will be lost on this device.', 'Des ventes ne sont pas encore transférées. Déconnecter quand même ? Elles seront perdues sur cet appareil.', 'Hay ventas sin transferir. ¿Desconectar de todos modos? Se perderán en este dispositivo.', 'Há vendas ainda não transferidas. Desligar mesmo assim? Serão perdidas neste dispositivo.'],
    neuLaden: ['Verbunden. Die Kasse lädt jetzt die Daten des Servers.', 'Connected. The register is now loading the server data.', 'Connecté. La caisse charge maintenant les données du serveur.', 'Conectado. La caja carga ahora los datos del servidor.', 'Ligado. A caixa está a carregar os dados do servidor.'],
    keineVerbindung: ['Keine Verbindung zum Server', 'No connection to the server', 'Pas de connexion au serveur', 'Sin conexión con el servidor', 'Sem ligação ao servidor'],
    anmeldungOffline: ['Ohne Verbindung zum Server ist keine neue Anmeldung möglich. Wer angemeldet ist, kann weiter verkaufen.', 'No new sign-in without a connection to the server. Whoever is signed in can keep selling.', 'Pas de nouvelle connexion sans liaison avec le serveur. La personne connectée peut continuer à vendre.', 'Sin conexión con el servidor no es posible iniciar sesión. Quien ya la tiene iniciada puede seguir vendiendo.', 'Sem ligação ao servidor não é possível iniciar sessão. Quem já a iniciou pode continuar a vender.'],
    neuAnmelden: ['Bitte neu mit der PIN anmelden', 'Please sign in again with your PIN', 'Veuillez vous reconnecter avec votre code PIN', 'Vuelva a iniciar sesión con su PIN', 'Inicie sessão novamente com o PIN'],
    wartet: ['Wartet auf Freigabe', 'Waiting for approval', 'En attente d’autorisation', 'Pendiente de autorización', 'A aguardar autorização'],
    wartetInfo: ['Ein Admin gibt dieses Gerät an einer verbundenen Kasse frei: Einstellungen › Kassen & Geräte. Dort steht derselbe Prüfcode. Danach startet die Kasse hier von selbst.', 'An admin approves this device on a connected register: Settings › Registers & devices. The same check code is shown there. The register then starts here automatically.', 'Un admin autorise cet appareil sur une caisse connectée : Paramètres › Caisses et appareils. Le même code de contrôle y est affiché. La caisse démarre ensuite ici automatiquement.', 'Un admin autoriza este dispositivo en una caja conectada: Ajustes › Cajas y dispositivos. Allí aparece el mismo código de control. Después la caja se inicia aquí sola.', 'Um admin autoriza este dispositivo numa caixa ligada: Definições › Caixas e dispositivos. Aí aparece o mesmo código de controlo. Depois a caixa inicia aqui automaticamente.'],
    pruefcode: ['Prüfcode', 'Check code', 'Code de contrôle', 'Código de control', 'Código de controlo'],
    abgelehntGeraet: ['Ein Admin hat dieses Gerät abgelehnt.', 'An admin declined this device.', 'Un admin a refusé cet appareil.', 'Un admin ha rechazado este dispositivo.', 'Um admin recusou este dispositivo.'],
    abgelaufenGeraet: ['Die Anfrage ist abgelaufen. Bitte mit einem neuen Code verbinden.', 'The request has expired. Please connect with a new code.', 'La demande a expiré. Veuillez vous connecter avec un nouveau code.', 'La solicitud ha caducado. Conecte con un código nuevo.', 'O pedido expirou. Ligue com um novo código.'],
    abbrechen: ['Anfrage abbrechen', 'Cancel request', 'Annuler la demande', 'Cancelar solicitud', 'Cancelar pedido'],
    zertifikat: ['Zertifikat', 'Certificate', 'Certificat', 'Certificado', 'Certificado'],
    zertBis: ['gültig bis', 'valid until', 'valable jusqu’au', 'válido hasta', 'válido até'],
    zertKeins: ['keins', 'none', 'aucun', 'ninguno', 'nenhum'],
    gesperrt: ['Dieses Gerät wurde gesperrt', 'This device has been locked', 'Cet appareil a été bloqué', 'Este dispositivo ha sido bloqueado', 'Este dispositivo foi bloqueado'],
    gesperrtInfo: ['Es hat keinen Zugang zum ERP mehr. Zum Wiederverbinden braucht es einen neuen Code von einem Admin: hier „Kasse trennen“ und danach neu verbinden.', 'It no longer has access to the ERP. To reconnect, it needs a new code from an admin: choose “Disconnect register” here, then connect again.', 'Il n’a plus accès à l’ERP. Pour le reconnecter, il faut un nouveau code d’un admin : choisissez ici « Déconnecter la caisse », puis reconnectez-la.', 'Ya no tiene acceso al ERP. Para volver a conectarlo hace falta un código nuevo de un admin: elija aquí «Desconectar caja» y conéctela de nuevo.', 'Já não tem acesso ao ERP. Para voltar a ligar, é preciso um novo código de um admin: escolha aqui «Desligar caixa» e ligue de novo.'],
    fehlerKopplung: ['Verbinden fehlgeschlagen', 'Connection failed', 'Échec de la connexion', 'Error al conectar', 'Falha na ligação'],
  };
  var SPR = ['de', 'en', 'fr', 'es', 'pt'];
  function t(k) { var i = SPR.indexOf((document.documentElement.lang || 'de').slice(0, 2)); return (T[k] || [k])[i < 0 ? 0 : i] || T[k][0]; }

  /* ---------- IndexedDB ---------- */
  var idb = null;
  function oeffnen() {
    return new Promise(function (ok, nein) {
      if (!window.indexedDB) return nein(new Error('Kein IndexedDB'));
      var r = indexedDB.open('zykol-pos', 1);
      r.onupgradeneeded = function () {
        var d = r.result;
        d.createObjectStore('ausgang', {keyPath: 'op_id'});   // noch nicht übertragene Operationen
        d.createObjectStore('daten', {keyPath: 'key'});       // Server-Stand: objekt:typ:id, beleg:id, bestand:artikel@ort
        d.createObjectStore('meta', {keyPath: 'k'});          // stand, zaehler, abgelehnt
      };
      r.onsuccess = function () { ok(r.result); };
      r.onerror = function () { nein(r.error); };
    });
  }
  function tx(stores, modus, fn) {
    return new Promise(function (ok, nein) {
      var x = idb.transaction(stores, modus);
      var erg = fn(x);
      x.oncomplete = function () { ok(erg); };
      x.onerror = x.onabort = function () { nein(x.error); };
    });
  }
  function alle(store) {
    return new Promise(function (ok, nein) {
      var r = idb.transaction(store).objectStore(store).getAll();
      r.onsuccess = function () { ok(r.result || []); };
      r.onerror = function () { nein(r.error); };
    });
  }
  function metaSetzen(k, v) { S.meta[k] = v; return tx(['meta'], 'readwrite', function (x) { x.objectStore('meta').put({k: k, v: v}); }); }

  /* ---------- Zustand ---------- */
  var S = {kopplung: null, meta: {}, daten: new Map(), ausgang: [], online: navigator.onLine, geprueft: false, gesperrt: false, letzter: null, fehler: null, tse: null, hoerer: [], ergebnisse: {}, lauf: null, person: null, stand: 0};
  try { S.kopplung = JSON.parse(localStorage.getItem(LS_KOPPLUNG) || 'null'); } catch (e) { S.kopplung = null; }

  try { S.person = S.kopplung ? JSON.parse(sessionStorage.getItem(SS_PERSON) || 'null') : null; } catch (e) { S.person = null; }

  // grund: 'daten' (neue Daten vom Server), 'person' (Anmeldung abgelaufen oder Rechte geändert), sonst nur der Verbindungsstand
  function melden(grund) { S.hoerer.forEach(function (f) { try { f(status(), grund || ''); } catch (e) { console.error(e); } }); }
  function status() {
    return {gekoppelt: !!S.kopplung, online: S.online, geprueft: S.geprueft, gesperrt: S.gesperrt, ausstehend: S.ausgang.length, abgelehnt: (S.meta.abgelehnt || []).length,
      letzter: S.letzter, fehler: S.fehler, kasse: S.kopplung && S.kopplung.kasse, mandant: S.kopplung && S.kopplung.mandant, server: S.kopplung && S.kopplung.server || '', geraet: S.kopplung && S.kopplung.geraet, tse: S.tse, pruefcode: S.geraet && S.geraet.pruefcode, zertifikatBis: S.geraet && S.geraet.zertifikat ? S.geraet.bis : null};
  }

  /* ---------- Gerätezertifikat (ab ERP 0.16) ---------- */
  // Eigene kleine Datenbank: Der private Schlüssel ist nicht auslesbar (extractable: false) und verlässt diesen Browser nie.
  // Mit ihm unterschreibt die Kasse jede Anfrage; ein kopiertes Token ist auf einem anderen Rechner wertlos.
  var ZEIT_GRUND = 'geraet_zeit', SIGN = {name: 'ECDSA', namedCurve: 'P-256'};
  function geraetDb(modus, fn) {
    return new Promise(function (ok, nein) {
      if (!window.indexedDB) return nein(new Error('Kein IndexedDB'));
      var r = indexedDB.open('zykol-geraet', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('geraet', {keyPath: 'k'}); };
      r.onerror = function () { nein(r.error); };
      r.onsuccess = function () {
        var d = r.result, x = d.transaction('geraet', modus), erg = {};
        fn(x.objectStore('geraet'), erg);
        x.oncomplete = function () { d.close(); ok(erg.v || null); };
        x.onerror = x.onabort = function () { d.close(); nein(x.error); };
      };
    });
  }
  function b64(b) { return btoa(String.fromCharCode.apply(null, new Uint8Array(b))); }
  function sha(text) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(text || '')).then(hex); }
  // Schlüssel dieses Geräts oder null; anlegen: true erzeugt ihn, falls er fehlt. Zwei offene Fenster einigen sich auf denselben.
  function geraetSchluessel(anlegen) {
    if (S.geraet || !(window.crypto && crypto.subtle)) return Promise.resolve(S.geraet || null); // ohne https gibt es kein Zertifikat
    return geraetDb('readonly', function (o, erg) { o.get('aktuell').onsuccess = function (e) { erg.v = e.target.result; }; }).then(function (g) {
      if (g || !anlegen) return g;
      return crypto.subtle.generateKey(SIGN, false, ['sign', 'verify']).then(function (p) {
        return crypto.subtle.exportKey('spki', p.publicKey).then(function (o) { return {k: 'aktuell', privat: p.privateKey, oeffentlich: b64(o), zertifikat: null, bis: null}; });
      }).then(function (neu) {
        return geraetDb('readwrite', function (o, erg) { o.get('aktuell').onsuccess = function (e) { erg.v = e.target.result || neu; if (!e.target.result) o.put(neu); }; });
      });
    }).then(function (g) {
      if (!g) return null;
      return crypto.subtle.digest('SHA-256', Uint8Array.from(atob(g.oeffentlich), function (c) { return c.charCodeAt(0); })).then(function (h) {
        g.pruefcode = hex(h).slice(0, 12).toUpperCase().match(/.{4}/g).join('-'); S.geraet = g; return g;
      });
    }).catch(function () { return null; }); // z. B. privates Fenster ohne Speicher
  }
  function geraetVergessen() { S.geraet = null; return new Promise(function (ok) { if (!window.indexedDB) return ok(); var r = indexedDB.deleteDatabase('zykol-geraet'); r.onsuccess = r.onerror = r.onblocked = function () { ok(); }; }); }
  function zertifikatMerken(z) {
    if (!S.geraet || !z || !z.zertifikat) return Promise.resolve();
    S.geraet.zertifikat = z.zertifikat; S.geraet.bis = z.gueltig_bis; S.geraetGeholt = Date.now();
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); // Browser soll nicht aufräumen
    return geraetDb('readwrite', function (o) { o.put(S.geraet); }).catch(function () {});
  }
  // Einmal am Tag nachsehen: Das ERP erneuert rechtzeitig, und früher verbundene Kassen bekommen so ihr erstes Zertifikat
  function zertifikatHolen() {
    if (S.geraetGeholt && Date.now() - S.geraetGeholt < 864e5) return Promise.resolve();
    return geraetSchluessel(true).then(function (g) {
      return g && api('POST', '/geraete/zertifikat', {schluessel: g.oeffentlich, system: geraetSystem()}).then(zertifikatMerken);
    }).catch(function (e) { if (e.status === 404) S.geraetGeholt = Date.now(); }); // ERP vor 0.16
  }
  function geraetSystem() {
    var u = navigator.userAgent;
    return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows-PC' : /Macintosh/.test(u) ? 'Mac' : /Linux|CrOS/.test(u) ? 'Linux' : '';
  }

  // Anfrage ans ERP, unterschrieben, sobald dieses Gerät einen Schlüssel hat. Geht die Uhr falsch, zählt danach die Zeit des Servers.
  function anfrage(server, methode, pfad, body, token, signal) {
    var basis = server.replace(/\/$/, ''), inhalt = body ? JSON.stringify(body) : '';
    function senden(zweiter) {
      return geraetSchluessel(false).then(function (g) {
        if (!g) return null;
        var u = new URL(basis + '/api' + pfad, location.href), vor = new URL(basis + '/', location.href).pathname.replace(/\/$/, ''), zeit = String(Date.now() + (S.versatz || 0));
        return Promise.all([sha(token), sha(inhalt)]).then(function (h) {
          return crypto.subtle.sign({name: 'ECDSA', hash: 'SHA-256'}, g.privat, new TextEncoder().encode([methode, u.pathname.slice(vor.length) + u.search, zeit, h[0], h[1]].join('\n')));
        }).then(function (s) { return zeit + '.' + b64(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); });
      }).then(function (unterschrift) {
        return fetch(basis + '/api' + pfad, {method: methode, signal: signal, body: inhalt || undefined,
          headers: Object.assign({}, token ? {'authorization': 'Bearer ' + token} : {}, unterschrift ? {'x-geraet': unterschrift} : {}, inhalt ? {'content-type': 'application/json'} : {})})
          .then(function (r) {
            if (r.status !== 403 || zweiter) return r;
            return r.clone().json().then(function (j) {
              var d = j && j.details || {};
              if (d.grund === ZEIT_GRUND && d.zeit) { S.versatz = d.zeit - Date.now(); return senden(true); }
              return !unterschrift && S.geraet ? senden(true) : r; // Zertifikat kam während der Anfrage
            }, function () { return r; });
          });
      });
    }
    return senden(false);
  }

  /* ---------- Server ---------- */
  // opt: {ms, person: true (Token der angemeldeten Person), blob: true (Datei statt JSON)}
  function api(methode, pfad, body, opt) {
    var k = S.kopplung; opt = opt || {};
    if (!k) return Promise.reject(new Error('Nicht gekoppelt'));
    if (opt.person && !S.person) return Promise.reject(new Error(t('neuAnmelden')));
    var token = opt.person ? S.person.token : k.token;
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = ctl && setTimeout(function () { ctl.abort(); }, opt.ms || API_ZEIT_MS);
    var ende = function () { clearTimeout(timer); };
    return anfrage(k.server, methode, pfad, body, token, ctl ? ctl.signal : undefined)
      .then(function (r) {
        if (r.ok && opt.blob) return r.blob();
        return r.text().then(function (txt) {
          var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { j = null; }
          if (r.ok) return j;
          if (r.status === 401 && opt.person && S.person && S.person.token === token) { personSetzen(null); melden('person'); }
          else if (r.status === 401 && !opt.person && j && pfad !== '/anmelden/pin') { if (!S.gesperrt) setTimeout(dialog, 0); S.gesperrt = true; if (S.person) { personSetzen(null); melden('person'); } }
          var f = new Error((j && j.fehler) || ('HTTP ' + r.status)); f.status = r.status; f.details = j && j.details; throw f;
        });
      }).then(function (x) { ende(); return x; }, function (e) {
        ende();
        if (!e.status) e = new Error(t('keineVerbindung'));
        throw e;
      });
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16)); b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return (x + 256).toString(16).slice(1); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  /* ---------- Start ---------- */
  var bereitP = null;
  function bereit() {
    if (bereitP) return bereitP;
    // Link zum Koppeln: index.html?koppeln=<mandant>:<code> (z. B. als QR-Code an der Kasse)
    var km = /[?&]koppeln=([a-z0-9-]+):([A-Za-z0-9]{8})/.exec(location.search);
    if (km) {
      history.replaceState(null, '', location.pathname);
      if (!S.kopplung) {
        bereitP = koppeln(apiStandard(), km[1], km[2], geraetSystem() || 'Kasse')
          .then(function (j) { if (j.status === 'wartet') { bereitP = null; return bereit(); } return starten(); })
          .then(function (x) { return x; },
            function (e) { alert(t('fehlerKopplung') + ': ' + e.message); bereitP = null; return bereit(); });
        return bereitP;
      }
    }
    bereitP = (S.kopplung ? oeffnen().then(function (d) {
      idb = d;
      return Promise.all([alle('meta'), alle('daten'), alle('ausgang')]);
    }).then(function (r) {
      r[0].forEach(function (m) { S.meta[m.k] = m.v; });
      moduleUebernehmen(S.meta.module);
      r[1].forEach(function (x) { S.daten.set(x.key, x.v); });
      S.ausgang = r[2].sort(function (a, b) { return a.zeit < b.zeit ? -1 : 1; });
      firmaUebernehmen(S.meta.firma);
    }).catch(function (e) { S.fehler = 'Lokaler Speicher: ' + e.message; }) : Promise.resolve())
      .then(function () {
        if (S.kopplung) {
          window.addEventListener('online', function () { S.online = true; S.geprueft = false; melden(); abgleichen(); });
          window.addEventListener('offline', function () { S.online = false; S.geprueft = false; melden(); });
          document.addEventListener('visibilitychange', function () { if (!document.hidden) abgleichen(); });
          setInterval(abgleichen, TAKT_MS);
          setTimeout(abgleichen, 500);
        }
        if (S.kopplung) swRegistrieren();
        if (/[?&]koppeln(&|$)/.test(location.search)) { history.replaceState(null, '', location.pathname); dialog({trennen: true}); }
        else if (!S.kopplung && wartendes()) dialog();
      });
    return bereitP;
  }

  // Module des Mandanten (vom Server) in den Speicher schreiben, den ZK_MODUL liest
  function moduleUebernehmen(m) {
    if (!m || typeof m !== 'object') return;
    try { localStorage.setItem(LS_MODULE, JSON.stringify(m)); } catch (e) { /* Speicher voll oder gesperrt */ }
    if (window.zkModulNeu) window.zkModulNeu();
  }

  // Firmenangaben des Servers für Bon und Kopfzeilen; die Demo-Angaben kommen nach dem Trennen zurück
  function firmaUebernehmen(f) {
    if (!f) return;
    try {
      var alt = localStorage.getItem(LS_FIRMA);
      if (localStorage.getItem(LS_FIRMA_ALT) === null) localStorage.setItem(LS_FIRMA_ALT, alt || '');
      var g = JSON.parse(alt || '{}');
      g.daten = Object.assign({}, g.daten || {}, {firma: f.name, zusatz: '', gesellschaft: f.name, strasse: f.strasse, ort: [f.plz, f.ort].filter(Boolean).join(' '), land: f.land === 'DE' ? 'Deutschland' : f.land,
        telefon: f.telefon, email: f.email, website: f.web, ustid: f.ustid, steuernr: f.steuernummer, register: f.register, gf: f.geschaeftsfuehrung,
        kontoinhaber: f.name, bankname: f.bank, iban: f.iban, bic: f.bic, barRundung: false});
      localStorage.setItem(LS_FIRMA, JSON.stringify(g));
    } catch (e) { /* Speicher voll oder gesperrt */ }
  }

  function swRegistrieren() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register('sw.js', {updateViaCache: 'none'}).catch(function () { /* z. B. Vorschau ohne eigene Herkunft */ });
  }

  /* ---------- Koppeln ---------- */
  function koppeln(server, mandant, code, name) {
    server = String(server || '').trim().replace(/\/$/, '');
    return geraetSchluessel(true).then(function (g) {
      return anfrage(server, 'POST', '/geraete/koppeln', Object.assign({mandant: String(mandant).trim(), code: String(code).trim().toUpperCase(), name: name, system: geraetSystem()}, g ? {schluessel: g.oeffentlich} : {})); })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.fehler || ('HTTP ' + r.status)); return j; }); })
      .then(function (j) {
        var k = {server: server, mandant: j.mandant, kasse: j.kasse, token: j.token, geraet: j.geraet};
        if (j.status === 'wartet') { localStorage.setItem(LS_WARTET, JSON.stringify(k)); return j; }
        return uebernehmen(k, j).then(function () { return j; });
      });
  }
  function uebernehmen(k, j) {
    S.kopplung = k;
    localStorage.setItem(LS_KOPPLUNG, JSON.stringify(k)); localStorage.removeItem(LS_WARTET);
    return zertifikatMerken(j);
  }
  // Verbunden und freigegeben: Daten holen, dann neu laden, damit die Oberfläche mit den Server-Daten startet
  function starten() {
    var neu = function () { location.reload(); return new Promise(function () {}); };
    return oeffnen().then(function (d) { idb = d; return abgleichenErzwingen(); }).then(neu, neu);
  }

  /* ---------- Auf die Freigabe durch einen Admin warten ---------- */
  function wartendes() { try { return JSON.parse(localStorage.getItem(LS_WARTET) || 'null'); } catch (e) { return null; } }
  function warteEnde() { localStorage.removeItem(LS_WARTET); return geraetVergessen(); }
  // Liefert wartet, freigegeben (dann ist die Kopplung schon gespeichert), abgelehnt, abgelaufen oder null (gerade nicht erreichbar)
  function nachfragen(k) {
    return anfrage(k.server, 'POST', '/geraete/antrag', null, k.token).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j) return null;
      if (j.status === 'freigegeben') { k.geraet = j.geraet; return uebernehmen(k, j).then(function () { return j.status; }); }
      return j.status === 'wartet' ? j.status : warteEnde().then(function () { return j.status; });
    }, function () { return null; });
  }
  function entkoppeln() {
    var k = S.kopplung;
    localStorage.removeItem(LS_KOPPLUNG);
    localStorage.removeItem(LS_MODULE);
    Object.keys(localStorage).filter(function (x) { return x.indexOf('zykolPOS.erp.') === 0; }).forEach(function (x) { localStorage.removeItem(x); });
    var demo = localStorage.getItem(LS_FIRMA_ALT);
    if (demo !== null) { if (demo) localStorage.setItem(LS_FIRMA, demo); else localStorage.removeItem(LS_FIRMA); localStorage.removeItem(LS_FIRMA_ALT); }
    personSetzen(null);
    if (idb) idb.close();
    if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) navigator.serviceWorker.getRegistration().then(function (x) { if (x) x.unregister(); }, function () {});
    S.kopplung = null;
    if (window.indexedDB) indexedDB.deleteDatabase('zykol-pos');
    return geraetVergessen().then(function () { return k; });
  }

  /* ---------- Personen (PIN) ---------- */
  function hex(b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }
  function pinHash(pin, salz) {
    var e = new TextEncoder();
    return crypto.subtle.importKey('raw', e.encode(pin), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(salz), iterations: 300000}, k, 256); }).then(hex);
  }
  function personSetzen(p) {
    S.person = p;
    try { if (p) sessionStorage.setItem(SS_PERSON, JSON.stringify(p)); else sessionStorage.removeItem(SS_PERSON); } catch (e) { /* nur im Speicher */ }
  }
  function personAktualisieren(x) { if (S.person) personSetzen(Object.assign({}, S.person, x)); }

  // Der Server prüft die PIN. Zum Entsperren ohne Internet merkt sich die Kasse nur einen gesalzenen Hash, bis zur Abmeldung.
  function anmelden(benutzer, pin) {
    var alt = S.person, neu;
    return api('POST', '/anmelden/pin', {benutzer: benutzer, pin: pin}).then(function (r) {
      neu = {token: r.token, benutzer: r.benutzer, rechte: [], menue: null, gesperrt: false, fehlversuche: 0};
      S.person = neu;
      return api('GET', '/ich', null, {person: true});
    }).then(function (ich) {
      neu.rechte = ich.rechte || []; neu.menue = ich.menue || null; neu.rolle = ich.rolle;
      if (!(window.crypto && crypto.subtle)) return neu; // ohne sichere Verbindung (http) kein lokales Entsperren
      neu.salz = hex(crypto.getRandomValues(new Uint8Array(16)));
      return pinHash(pin, neu.salz).then(function (h) { neu.hash = h; return neu; });
    }).then(function (p) { personSetzen(p); return p; }, function (e) {
      S.person = alt;
      if (e.status === 401) abgleichen();
      if (!e.status) e = new Error(t('anmeldungOffline'));
      throw e;
    });
  }
  function abmelden() {
    var weg = S.person ? api('POST', '/abmelden', null, {person: true, ms: 4000}).catch(function () {}) : Promise.resolve();
    personSetzen(null);
    return weg;
  }
  // true = entsperrt, false = falsche PIN; nach fünf Fehlversuchen ist die Person abgemeldet
  function entsperren(pin) {
    var p = S.person;
    if (!p || !p.hash) return Promise.resolve(null);
    return pinHash(pin, p.salz).then(function (h) {
      if (S.person !== p) return null;
      if (h === p.hash) { personAktualisieren({gesperrt: false, fehlversuche: 0}); return true; }
      if (p.fehlversuche + 1 >= PIN_VERSUCHE) { abmelden(); return null; }
      personAktualisieren({fehlversuche: p.fehlversuche + 1});
      return false;
    });
  }

  /* ---------- Verkauf ---------- */
  // Vorläufige Nummer je Kasse und Belegart, z. B. B-K1-000123 (auch offline, kollisionsfrei je Kasse). Die endgültige vergibt der Server.
  function praefix(art) { return (S.meta.praefixe || {})[art] || (art === 'rechnung' ? 'R' : 'B'); }
  function naechsteNummer(art) {
    var key = 'zaehler_' + art;
    var n = (S.meta[key] || 0) + 1;
    return metaSetzen(key, n).then(function () { return praefix(art) + '-' + S.kopplung.kasse + '-' + String(n).padStart(6, '0'); });
  }
  function einreihen(op) {
    return tx(['ausgang'], 'readwrite', function (x) { x.objectStore('ausgang').put(op); }).then(function () { S.ausgang.push(op); melden(); });
  }
  function ortsDatum(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  // Wartet, bis der Server die Operation verarbeitet hat; null, wenn er nicht rechtzeitig antwortet (sie bleibt im Ausgang)
  function ergebnisAbwarten(opId, ms) {
    var ab = Date.now() + ms, naechster = 0;
    return new Promise(function (ok) {
      (function sehen() {
        var e = S.ergebnisse[opId], jetzt = Date.now();
        if (e || !S.online && !S.lauf || jetzt >= ab) return ok(e || null);
        if (!S.lauf && jetzt >= naechster) { naechster = jetzt + 700; abgleichen(); }
        setTimeout(sehen, 60);
      })();
    });
  }

  // d = {art: 'kassenbon'|'rechnung', positionen: [{artikel, text, menge, preis (Cent), ust, rabatt, variante, sn}], zahlungen: [{art, betrag}],
  //      partner_id, daten: {...}}. Liefert {id, nummer (vorläufig), tse (Signatur oder {ausfall: true}), beleg (vom Server, null = noch nicht übertragen), fehler}.
  function verkauf(d) {
    if (!S.kopplung) return Promise.reject(new Error('Nicht gekoppelt'));
    var id = uuid(), art = d.art || 'kassenbon', opId = 'op-' + id, jetzt = new Date();
    var zahlungen = art === 'rechnung' ? [] : (d.zahlungen || []);
    var signieren = S.online
      ? api('POST', '/tse/signieren', {beleg_id: id, positionen: d.positionen, zahlungen: zahlungen}, {ms: TSE_ZEIT_MS})
        .catch(function (e) { return {ausfall: true, grund: e.status ? 'TSE: ' + e.message : 'keine Verbindung', zeit: new Date().toISOString()}; })
      : Promise.resolve({ausfall: true, grund: 'offline', zeit: jetzt.toISOString()});
    return Promise.all([naechsteNummer(art), signieren]).then(function (r) {
      var tse = r[1];
      return einreihen({op_id: opId, zeit: jetzt.toISOString(), art: 'beleg', beleg: {id: id, art: art, nummer: r[0], datum: ortsDatum(jetzt),
        partner_id: d.partner_id || null, positionen: d.positionen,
        daten: Object.assign({}, d.daten || {}, {zahlungen: zahlungen, tse: tse, erfasst: jetzt.toISOString(), kassenplatz: S.kopplung.kasse})}})
        .then(function () { return ergebnisAbwarten(opId, WARTEN_MS); })
        .then(function (e) {
          var b = e && e.ergebnis || null;
          return {id: id, nummer: r[0], beleg: b, tse: b && b.daten.tse || tse, fehler: e && !b ? e.fehler || e.status : null};
        });
    });
  }

  // Kunde anlegen oder ändern, auch offline. Der Rabatt geht getrennt: Ihn darf nur eine Person mit dem Recht „Rabatt gewähren“ ändern.
  function kundeSpeichern(id, daten, rabatt) {
    id = id || uuid();
    var opId = 'op-' + uuid();
    return einreihen({op_id: opId, zeit: new Date().toISOString(), art: 'objekt', typ: 'kunde', id: id, teilweise: true, daten: daten})
      .then(function () { return ergebnisAbwarten(opId, WARTEN_MS); })
      .then(function (e) {
        if (e && e.fehler) return {id: id, fehler: e.fehler};
        if (rabatt === undefined) return {id: id, wartet: !e};
        if (!e) return {id: id, wartet: true, rabattOffen: true};
        return api('PATCH', '/objekte/kunde/' + encodeURIComponent(id), {daten: {rabatt: rabatt}}, {person: true}).then(abgleichen)
          .then(function () { return {id: id}; }, function (f) { return {id: id, fehler: f.message}; });
      });
  }

  /* ---------- Abgleich ---------- */
  var ENDGUELTIG = {ok: 1, doppelt: 1, fehler: 1, konflikt: 1};
  function hochladen() {
    if (!S.ausgang.length) return Promise.resolve();
    var paket = S.ausgang.slice(0, 100);
    return api('POST', '/sync', {ops: paket.map(function (o) { var c = Object.assign({}, o); delete c.zeit; return c; })}).then(function (r) {
      var weg = {}, abgelehnt = (S.meta.abgelehnt || []).slice();
      r.ergebnisse.forEach(function (e) {
        if (!ENDGUELTIG[e.status]) return;
        weg[e.op_id] = 1; S.ergebnisse[e.op_id] = e;
        if (e.status === 'fehler' || e.status === 'konflikt') {
          var op = paket.filter(function (o) { return o.op_id === e.op_id; })[0];
          abgelehnt.push({op: op, fehler: e.fehler, zeit: new Date().toISOString()});
        }
      });
      return tx(['ausgang', 'meta'], 'readwrite', function (x) {
        Object.keys(weg).forEach(function (k) { x.objectStore('ausgang').delete(k); });
        x.objectStore('meta').put({k: 'abgelehnt', v: abgelehnt.slice(-200)});
      }).then(function () {
        S.meta.abgelehnt = abgelehnt.slice(-200);
        S.ausgang = S.ausgang.filter(function (o) { return !weg[o.op_id]; });
        // Bis zum Abholen gilt schon die Antwort des Servers, damit kein Verkauf aus der Ansicht verschwindet
        r.ergebnisse.forEach(function (e) { var b = e.ergebnis; if (weg[e.op_id] && b && b.nummer && b.positionen) S.daten.set('beleg:' + b.id, b); });
        S.stand++;
        if (Object.keys(weg).length === paket.length && S.ausgang.length) return hochladen();
      });
    });
  }

  function schluessel(a) {
    var d = a.daten;
    return a.art === 'objekt' ? 'objekt:' + d.typ + ':' + d.id : a.art === 'beleg' ? 'beleg:' + d.id
      : a.art === 'bestand' ? 'bestand:' + d.artikel + '@' + d.lagerort : 'typ:' + d.typ;
  }
  function abholen() {
    var seit = S.meta.stand || 0;
    return api('GET', '/sync?seit=' + seit + '&limit=1000').then(function (r) {
      if (r.aenderungen.length) S.stand++;
      return tx(['daten', 'meta'], 'readwrite', function (x) {
        r.aenderungen.forEach(function (a) {
          var k = schluessel(a);
          S.daten.set(k, a.daten);
          x.objectStore('daten').put({key: k, v: a.daten});
          // Eigene Belegnummern nie doppelt vergeben (z. B. nach Löschen des Browserspeichers)
          var m = a.art === 'beleg' && S.kopplung && String(a.daten.nummer_vorlaeufig || '').match(new RegExp('-' + S.kopplung.kasse + '-(\\d+)$'));
          if (m) { var key = 'zaehler_' + a.daten.art; if ((S.meta[key] || 0) < +m[1]) { S.meta[key] = +m[1]; x.objectStore('meta').put({k: key, v: +m[1]}); } }
        });
        S.meta.stand = r.bis;
        x.objectStore('meta').put({k: 'stand', v: r.bis});
      }).then(function () { return r.mehr ? abholen() : null; });
    });
  }

  // Eigenschaft des Servers merken; true, wenn sie sich geändert hat
  function merken(k, v) { return JSON.stringify(v) === JSON.stringify(S.meta[k] === undefined ? null : S.meta[k]) ? Promise.resolve(false) : metaSetzen(k, v).then(function () { return true; }); }
  function rahmenHolen() {
    var p = S.person;
    return Promise.all([
      api('GET', '/ich').then(function (ich) {
        S.mandantName = ich.mandant && ich.mandant.name;
        return Promise.all([merken('module', ich.module).then(function (neu) { if (neu) moduleUebernehmen(ich.module); }), // wirkt sofort
          merken('mandant', ich.mandant), merken('firma', ich.firma || null).then(function (neu) { if (neu) firmaUebernehmen(ich.firma); })]);
      }, function () {}),
      api('GET', '/kassen/personen').then(function (l) { return merken('personen', l); }).then(function (neu) { if (neu) S.stand++; }, function () {}),
      S.meta.praefixe ? null : api('GET', '/belegarten').then(function (l) { var p = {}; l.forEach(function (a) { p[a.art] = a.praefix; }); return merken('praefixe', p); }).catch(function () {}),
      zertifikatHolen(),
      S.tse ? null : api('GET', '/tse/status').then(function (x) { S.tse = x; }, function () {}),
      p ? api('GET', '/ich', null, {person: true}).then(function (ich) {
        if (!S.person || S.person.token !== p.token) return;
        if (JSON.stringify([ich.rechte, ich.menue]) === JSON.stringify([S.person.rechte, S.person.menue])) return;
        personAktualisieren({rechte: ich.rechte || [], menue: ich.menue || null}); melden('person');
      }, function () {}) : null
    ]);
  }
  // Läuft schon ein Abgleich, wartet der Aufruf darauf und gleicht danach noch einmal ab: So ist ein gerade gespeicherter Verkauf sicher dabei
  function abgleichen() {
    if (!S.kopplung || !idb) return Promise.resolve(status());
    if (S.lauf) return S.folge || (S.folge = S.lauf.then(function () { S.folge = null; return abgleichen(); }));
    var vorher = S.stand;
    S.lauf = hochladen().then(abholen).then(function () {
      S.online = true; S.geprueft = true; S.gesperrt = false; S.fehler = null; S.letzter = new Date();
      return S.rahmen && Date.now() - S.rahmen < TAKT_MS - 2000 ? null : rahmenHolen().then(function () { S.rahmen = Date.now(); });
    }, function (e) {
      S.geprueft = false;
      if (!e.status || e.status >= 502 && e.status <= 504) S.online = false; // 502–504: Webserver da, ERP dahinter nicht
      S.fehler = e.message;
    }).then(function () { S.lauf = null; melden(S.stand !== vorher ? 'daten' : ''); return status(); });
    return S.lauf;
  }

  /* ---------- Stand des Servers für die Oberfläche (149z-erp.js) ---------- */
  // {objekte: {typ: [...]}, bestand: {artikel: menge}, varianten: {artikel: {variante: menge}}, belege: [...]}; Verkäufe und Kunden im Ausgang sind schon enthalten (lokal: true)
  function daten() {
    var objekte = {}, bestand = {}, varianten = {}, belege = new Map(), offen = new Map();
    var jeVariante = function (a, v, m) { var x = varianten[a] = varianten[a] || {}; x[v] = (x[v] || 0) + m; };
    S.daten.forEach(function (v, k) {
      if (k.indexOf('objekt:') === 0) { if (!v.geloescht) (objekte[v.typ] = objekte[v.typ] || []).push(v); }
      else if (k.indexOf('bestand:') === 0) {
        bestand[v.artikel] = (bestand[v.artikel] || 0) + v.menge;
        (v.varianten || []).forEach(function (x) { jeVariante(v.artikel, x.variante, x.menge); });
      } else if (k.indexOf('beleg:') === 0) belege.set(v.id, v);
    });
    S.ausgang.forEach(function (o) {
      if (o.art === 'objekt') { offen.set(o.id, Object.assign(offen.get(o.id) || {}, o.daten)); return; }
      if (o.art !== 'beleg' || belege.has(o.beleg.id)) return;
      var b = o.beleg, runden = function (x) { return Math.sign(x) * Math.round(Math.abs(x)) || 0; }, summe = 0;
      var pos = b.positionen.map(function (p) {
        if (p.artikel) { bestand[p.artikel] = (bestand[p.artikel] || 0) - p.menge; if (p.variante) jeVariante(p.artikel, p.variante, -p.menge); }
        var br = runden(p.menge * p.preis * (1 - (p.rabatt || 0) / 100)); summe += br;
        return Object.assign({}, p, {brutto: br});
      });
      belege.set(b.id, {id: b.id, art: b.art, nummer: b.nummer, nummer_vorlaeufig: b.nummer, status: 'gebucht', datum: b.datum, partner_id: b.partner_id,
        positionen: pos, daten: b.daten, summe_brutto: summe, offen: b.art === 'rechnung' ? summe : 0, lokal: true});
    });
    if (offen.size) {
      var l = objekte.kunde = (objekte.kunde || []).slice();
      offen.forEach(function (d, id) {
        var i = l.findIndex(function (k) { return k.id === id; });
        if (i < 0) l.push({typ: 'kunde', id: id, nummer: null, daten: d, lokal: true}); else l[i] = Object.assign({}, l[i], {daten: Object.assign({}, l[i].daten, d)});
      });
    }
    return {objekte: objekte, bestand: bestand, varianten: varianten, belege: Array.from(belege.values())};
  }

  /* ---------- Dialog: koppeln, Stand ansehen, trennen ---------- */
  var STIL = '.zk-erp-hg{position:fixed;inset:0;z-index:2147483001;background:rgba(16,16,16,.45);display:flex;align-items:center;justify-content:center;padding:16px}'
    + '.zk-erp-dlg{background:#fff;color:#101010;border-radius:14px;max-width:440px;width:100%;padding:22px;font:14px/1.45 Inter,Arial,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.25);max-height:90vh;overflow:auto}'
    + '.zk-erp-dlg h2{margin:0 0 4px;font:700 22px/1.2 Poppins,Inter,Arial,sans-serif;letter-spacing:.01em}'
    + '.zk-erp-dlg label{display:block;font-size:12.5px;font-weight:600;color:#303640;margin:12px 0 4px}'
    + '.zk-erp-dlg input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #d6d9de;border-radius:9px;font:15px Inter,Arial,sans-serif}'
    + '.zk-erp-dlg .zeile{display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid #f0f1f3;font-size:13.5px}'
    + '.zk-erp-dlg .zeile span:first-child{color:#646b76}.zk-erp-dlg .knoepfe{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}'
    + '.zk-erp-dlg button{border:0;border-radius:9px;padding:11px 14px;font:600 14px Inter,Arial,sans-serif;cursor:pointer;background:#e5e7eb;color:#101010}'
    + '.zk-erp-dlg button.haupt{background:#EF3D2F;color:#fff}.zk-erp-dlg .meldung{margin-top:10px;font-size:13px;color:#9b1520}'
    + '.zk-erp-dlg .code{font:700 26px/1.3 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;padding:10px 12px;background:#f4f4f4;border-radius:9px;text-align:center;margin-bottom:8px}'
    + '.zk-erp-dlg .hinweis{font-size:12.5px;color:#646b76;margin-top:2px}';

  function el(tag, attr, kinder) {
    var e = document.createElement(tag);
    Object.keys(attr || {}).forEach(function (k) { if (k === 'text') e.textContent = attr[k]; else e.setAttribute(k, attr[k]); });
    (kinder || []).forEach(function (c) { e.appendChild(c); });
    return e;
  }

  // Vorbelegte Server-Adresse: <meta name="zykol-api" content="https://api.…"> in index.html, sonst dieselbe Domain
  function apiStandard() {
    var m = document.querySelector('meta[name="zykol-api"]');
    var v = m && m.getAttribute('content');
    return v ? v.replace(/\/$/, '') : location.protocol === 'file:' ? 'https://' : location.origin;
  }

  // opt.trennen: Knopf „Kasse trennen“ zeigen
  function dialog(opt) {
    if (!document.getElementById('zk-erp-stil')) { var st = el('style', {id: 'zk-erp-stil', text: STIL}); document.head.appendChild(st); }
    var alt = document.querySelector('.zk-erp-hg'); if (alt) alt.remove();
    var hg = el('div', {'class': 'zk-erp-hg'});
    var d = el('div', {'class': 'zk-erp-dlg', role: 'dialog', 'aria-modal': 'true'});
    hg.appendChild(d);
    var takt = null, zu = function () { clearTimeout(takt); hg.remove(); };
    hg.addEventListener('click', function (e) { if (e.target === hg) zu(); });
    d.appendChild(el('h2', {text: t('titel')}));
    var s = status(), w = s.gekoppelt ? null : wartendes();
    if (w) {
      d.querySelector('h2').textContent = t('wartet');
      d.appendChild(el('div', {'class': 'hinweis', text: t('wartetInfo')}));
      var code = el('div', {'class': 'code', text: '…'});
      d.appendChild(el('label', {text: t('pruefcode')})); d.appendChild(code);
      d.appendChild(el('div', {'class': 'zeile'}, [el('span', {text: t('kasse')}), el('span', {text: w.kasse + ' · ' + w.mandant})]));
      var stand = el('div', {'class': 'meldung', role: 'status'});
      d.appendChild(stand);
      geraetSchluessel(false).then(function (g) { code.textContent = g ? g.pruefcode : '—'; });
      var weg = knopf(t('abbrechen'), function () { clearTimeout(takt); warteEnde().then(function () { zu(); dialog(opt); }); });
      d.appendChild(el('div', {'class': 'knoepfe'}, [weg, knopf(t('schliessen'), zu)]));
      (function fragen() {
        nachfragen(w).then(function (x) {
          if (!hg.isConnected && x !== 'freigegeben') return;
          if (x === 'freigegeben') { weg.disabled = true; stand.style.color = '#0d5f38'; stand.textContent = t('neuLaden'); return starten(); }
          if (x === 'abgelehnt' || x === 'abgelaufen') { code.textContent = '—'; weg.remove(); stand.textContent = t(x + 'Geraet'); return; }
          stand.textContent = x ? '' : t('keineVerbindung');
          takt = setTimeout(fragen, 4000);
        });
      })();
    } else if (!s.gekoppelt) {
      d.appendChild(el('div', {'class': 'hinweis', text: t('demo')}));
      var f = {};
      [['server', apiStandard()], ['mandant', ''], ['code', ''], ['geraet', geraetSystem() || 'Kasse']].forEach(function (x) {
        d.appendChild(el('label', {text: t(x[0])}));
        f[x[0]] = el('input', {value: x[1], autocomplete: 'off', autocapitalize: x[0] === 'code' ? 'characters' : 'off'});
        d.appendChild(f[x[0]]);
      });
      var meld = el('div', {'class': 'meldung'});
      d.appendChild(meld);
      var los = el('button', {'class': 'haupt', type: 'button', text: t('koppeln')});
      los.addEventListener('click', function () {
        los.disabled = true; meld.textContent = '';
        koppeln(f.server.value, f.mandant.value, f.code.value, f.geraet.value).then(function (j) {
          if (j.status === 'wartet') { zu(); return dialog(opt); }
          meld.style.color = '#1f9d55'; meld.textContent = t('neuLaden');
          return starten();
        }, function (e) { los.disabled = false; meld.textContent = t('fehlerKopplung') + ': ' + e.message; });
      });
      d.appendChild(el('div', {'class': 'knoepfe'}, [los, knopf(t('schliessen'), zu)]));
    } else {
      var z = function (a, b) { d.appendChild(el('div', {'class': 'zeile'}, [el('span', {text: a}), el('span', {text: b})])); };
      if (s.gesperrt) { d.querySelector('h2').textContent = t('gesperrt'); d.appendChild(el('div', {'class': 'hinweis', text: t('gesperrtInfo')})); }
      z(t('kasse'), s.kasse + ' · ' + s.mandant);
      z(t('zertifikat'), s.zertifikatBis ? t('zertBis') + ' ' + new Date(s.zertifikatBis).toLocaleDateString('de-DE') : t('zertKeins'));
      if (s.zertifikatBis) z(t('pruefcode'), s.pruefcode);
      z('Server', S.kopplung.server);
      z('Status', (!s.online ? t('offline') : s.geprueft ? t('online') : t('ungeprueft')) + (s.gesperrt ? ' – ' + t('gesperrt') : s.fehler ? ' – ' + s.fehler : ''));
      z(t('ausstehend'), String(s.ausstehend));
      if (s.abgelehnt) z(t('abgelehnt'), String(s.abgelehnt) + ' – ' + ((S.meta.abgelehnt || []).slice(-1)[0] || {}).fehler);
      z(t('letzter'), s.letzter ? s.letzter.toLocaleString('de-DE') : '—');
      z(t('tse'), !s.tse ? '—' : s.tse.adapter === 'simulator' ? t('tseSim') : s.tse.adapter === 'keine' ? t('tseKeine') : s.tse.adapter);
      var ab = knopf(t('jetzt'), function () { ab.disabled = true; abgleichen().then(function () { zu(); dialog(opt); }); }, true);
      var tr = knopf(t('trennen'), function () {
        if (S.ausgang.length && !confirm(t('warnTrennen'))) return;
        entkoppeln().then(function () { location.reload(); });
      });
      d.appendChild(el('div', {'class': 'knoepfe'}, [ab].concat(s.gesperrt || opt && opt.trennen ? [tr] : [], [knopf(t('schliessen'), zu)])));
    }
    document.body.appendChild(hg);
  }
  function knopf(text, fn, haupt) { var b = el('button', {type: 'button', 'class': haupt ? 'haupt' : '', text: text}); b.addEventListener('click', fn); return b; }
  function abgleichenErzwingen() { S.rahmen = 0; return abgleichen(); }

  window.ZK_ERP = {
    bereit: bereit, gekoppelt: function () { return !!S.kopplung; }, status: status, koppeln: koppeln, entkoppeln: entkoppeln,
    api: api, abgleichen: abgleichen, daten: daten, dialog: dialog, meta: function (k) { return S.meta[k]; },
    personen: function () { return S.meta.personen || []; }, person: function () { return S.person; },
    anmelden: anmelden, abmelden: abmelden, kasse: function () { return S.kopplung && S.kopplung.kasse; }, sperren: function () { personAktualisieren({gesperrt: true}); }, entsperren: entsperren,
    verkauf: verkauf, kundeSpeichern: kundeSpeichern, uuid: uuid,
    on: function (f) { S.hoerer.push(f); return function () { S.hoerer = S.hoerer.filter(function (x) { return x !== f; }); }; }
  };
})();
