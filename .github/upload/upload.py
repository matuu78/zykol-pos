#!/usr/bin/env python3
"""zykol.POS: Version aus dem Git-Stand per FTPS auf den Webspace laden.

Läuft in GitHub Actions (.github/workflows/upload.yml), im Kanu- und im
neutralen Repo mit derselben Datei.

  upload.py probelauf --adresse https://pos.zykol.de/ [--ordner app] [--stand REF]
  upload.py hochladen --adresse … [--ordner app] [--stand REF] [--rueckfall]

Zugang nur aus der Umgebung: FTP_HOST, FTP_BENUTZER, FTP_PASSWORT.

Regeln
- Nur FTPS mit geprüftem Zertifikat, kein Ausweichen auf unverschlüsseltes FTP.
- Übertragen wird nur, was in ERLAUBT steht und sich vom Server unterscheidet.
- api/dhl-konfig.php (Zugangsdaten) wird nie gelesen, geschrieben oder gelöscht.
- Gelöscht werden nur Dateien unter assets/, die aus einer früheren Version im
  Repo stammen. Alles andere auf dem Server bleibt liegen.
- Vor dem Überschreiben liegt der alte Stand im Arbeitsspeicher. Stimmt die
  Seite danach nicht, wird er zurückgespielt.
"""
import argparse
import ftplib
import io
import os
import re
import ssl
import subprocess
import sys
import time
import urllib.error
import urllib.request

ERLAUBT = re.compile(
    r"^(index\.html|dokumentvorlage\.html|einrichtung\.html|sw\.js|rss\.php|\.htaccess"
    r"|assets/.+|api/\.htaccess|api/dhl\.php|api/dhl-konfig\.beispiel\.php)$")
GESPERRT = re.compile(r"(^|/)dhl-konfig\.php$")
# Auf dem Server von Hand geänderte Fassungen davon werden nicht überschrieben.
SERVERDATEI = re.compile(r"(^|/)\.htaccess$|\.php$")
VERSUCHE = 3


class Abbruch(Exception):
    pass


# ---------- Git ----------

def git(*args):
    return subprocess.run(("git",) + args, check=True, capture_output=True).stdout


def stand_lesen(ref, ordner):
    """Dateien der Version: {Pfad auf dem Server: Inhalt}."""
    vor = ordner + "/" if ordner else ""
    dateien = {}
    for zeile in git("ls-tree", "-r", "-z", ref).split(b"\0"):
        if not zeile:
            continue
        kopf, pfad = zeile.split(b"\t", 1)
        pfad = pfad.decode("utf-8")
        if not pfad.startswith(vor):
            continue
        rel = pfad[len(vor):]
        if ERLAUBT.match(rel) and not GESPERRT.search(rel) and ".." not in rel:
            dateien[rel] = git("cat-file", "blob", kopf.split()[2].decode())
    for pflicht in ("index.html", "dokumentvorlage.html"):
        if pflicht not in dateien:
            raise Abbruch("%s fehlt in %s." % (pflicht, ref))
    if not any(p.startswith("assets/app/") for p in dateien):
        raise Abbruch("assets/app/ fehlt in %s." % ref)
    return dateien


def fruehere_assets(ordner):
    vor = ordner + "/" if ordner else ""
    aus = git("-c", "core.quotepath=off", "log", "HEAD", "-m", "--format=", "--name-only", "--", vor + "assets")
    return {p[len(vor):] for p in aus.decode("utf-8").splitlines() if p}


def aus_dem_repo(rel, inhalt, ordner):
    """Stammt diese Fassung der Datei aus irgendeinem Stand im Repo?"""
    pfad = (ordner + "/" if ordner else "") + rel
    blob = subprocess.run(["git", "hash-object", "--stdin"], input=inhalt, check=True, capture_output=True).stdout.decode().strip()
    verlauf = git("log", "HEAD", "-m", "--format=", "--raw", "--no-abbrev", "--", pfad).decode("utf-8", "replace")
    return blob in verlauf


# ---------- Version und Webseite ----------

def version_aus(inhalt):
    m = re.search(rb"ZK_V\s*=\s*'([0-9]+(?:\.[0-9]+)+)'", inhalt or b"")
    return m.group(1).decode() if m else None


def vkey(v):
    return tuple(int(x) for x in v.split("."))


def web_holen(adresse, rel=""):
    url = "%s%s?nocache=%d" % (adresse, rel, time.time_ns())
    req = urllib.request.Request(url, headers={"User-Agent": "zykol-upload", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, timeout=30, context=ssl.create_default_context()) as r:
        return r.read()


def web_pruefen(adresse, soll):
    """Liefert die Seite genau diese Dateien aus? Rückgabe: Fehlertext oder None."""
    grund = None
    for versuch in range(VERSUCHE):
        if versuch:
            time.sleep(5)
        grund = None
        for rel, inhalt in soll.items():
            try:
                da = web_holen(adresse, "" if rel == "index.html" else rel)
            except (urllib.error.URLError, OSError) as e:
                grund = "%s nicht abrufbar (%s)" % (rel, e)
                break
            if da != inhalt:
                grund = "%s wird anders ausgeliefert als hochgeladen" % rel
                break
        if grund is None:
            return None
    return grund


# ---------- FTPS ----------

class Server:
    def __init__(self):
        fehlt = [n for n in ("FTP_HOST", "FTP_BENUTZER", "FTP_PASSWORT") if not os.environ.get(n)]
        if fehlt:
            raise Abbruch("Zugang fehlt: %s als Secret eintragen." % ", ".join(fehlt))
        self.ftp = None
        self.ordner = set()

    def verbinden(self):
        self.trennen()
        ftp = ftplib.FTP_TLS(context=ssl.create_default_context(), timeout=60)
        try:
            ftp.connect(os.environ["FTP_HOST"], int(os.environ.get("FTP_PORT") or 21))
            ftp.auth()
            ftp.login(os.environ["FTP_BENUTZER"], os.environ["FTP_PASSWORT"])
            ftp.prot_p()
        except ssl.SSLError as e:
            raise Abbruch("Verschlüsselung oder Zertifikat fehlgeschlagen (%s). Kein Ausweichen auf FTP." % (e.reason or e))
        except ftplib.error_perm as e:
            raise Abbruch("Anmeldung abgelehnt: %s" % str(e).split("\n")[0])
        except (OSError, EOFError, ftplib.Error) as e:
            raise Abbruch("Keine Verbindung zum FTP-Server (%s)." % e)
        self.ftp = ftp

    def trennen(self):
        if self.ftp:
            try:
                self.ftp.close()
            except OSError:
                pass
        self.ftp = None

    def _mit_wiederholung(self, tun):
        for versuch in range(VERSUCHE):
            try:
                if self.ftp is None:
                    self.verbinden()
                return tun()
            except ftplib.error_perm:
                raise
            except (OSError, EOFError, ftplib.Error):
                self.trennen()
                if versuch == VERSUCHE - 1:
                    raise
                time.sleep(2 * (versuch + 1))

    def holen(self, rel):
        """Inhalt der Datei, None wenn es sie nicht gibt."""
        self._erlaubt(rel)

        def tun():
            teile = []
            try:
                self.ftp.retrbinary("RETR /" + rel, teile.append)
            except ftplib.error_perm as e:
                if str(e).startswith("550"):
                    return None
                raise
            return b"".join(teile)
        return self._mit_wiederholung(tun)

    def legen(self, rel, inhalt):
        self._erlaubt(rel)

        def tun():
            self._ordner_anlegen(rel)
            self.ftp.storbinary("STOR /" + rel, io.BytesIO(inhalt))
        self._mit_wiederholung(tun)

    def loeschen(self, rel):
        if not rel.startswith("assets/"):
            raise Abbruch("Löschen außerhalb von assets/ ist gesperrt: %s" % rel)
        self._mit_wiederholung(lambda: self.ftp.delete("/" + rel))

    def assets(self):
        """Alle Dateien unter assets/ auf dem Server."""
        aus = set()

        def lauf(pfad):
            for name, fakten in list(self.ftp.mlsd("/" + pfad, facts=["type"])):
                if name in (".", ".."):
                    continue
                if fakten.get("type") == "dir":
                    lauf(pfad + "/" + name)
                elif fakten.get("type") == "file":
                    aus.add(pfad + "/" + name)

        def tun():
            aus.clear()
            lauf("assets")
        self._mit_wiederholung(tun)
        return aus

    @staticmethod
    def _erlaubt(rel):
        if GESPERRT.search(rel) or not ERLAUBT.match(rel) or ".." in rel:
            raise Abbruch("Zugriff auf %s ist gesperrt." % rel)

    def _ordner_anlegen(self, rel):
        teile = rel.split("/")[:-1]
        for i in range(len(teile)):
            d = "/" + "/".join(teile[:i + 1])
            if d in self.ordner:
                continue
            try:
                self.ftp.mkd(d)
            except ftplib.error_perm:
                pass  # gibt es schon; fehlt er doch, scheitert gleich STOR
            self.ordner.add(d)


# ---------- Ablauf ----------

def rang(rel):
    """assets zuerst, dann der Rest, index.html, zuletzt sw.js.

    sw.js nach index.html: der Service Worker legt beim Einrichten die
    index.html in seinen Speicher, sie muss dann schon die neue sein."""
    return (0 if rel.startswith("assets/") else 3 if rel == "sw.js" else 2 if rel == "index.html" else 1, rel)


def zurueckspielen(server, alt, geschrieben):
    print("ZURÜCK: spiele den vorigen Stand zurück …")
    for rel in sorted(geschrieben, key=rang):
        if alt[rel] is not None:
            server.legen(rel, alt[rel])
    for rel in sorted(geschrieben):
        if alt[rel] is None and rel.startswith("assets/"):
            server.loeschen(rel)


def lauf(a):
    adresse = a.adresse.rstrip("/") + "/"
    neu = stand_lesen(a.stand, a.ordner)
    neu_v = version_aus(neu["index.html"])
    if not neu_v:
        raise Abbruch("Keine Versionsnummer in index.html gefunden.")

    server = Server()
    server.verbinden()
    print("Anmeldung am Webspace: ok (verschlüsselt)")

    # Gehört dieser FTP-Zugang wirklich zu dieser Adresse?
    index = server.holen("index.html")
    if index is None or b"zykol" not in index.lower():
        raise Abbruch("Im Startordner des FTP-Benutzers liegt keine zykol-Kasse. Zeigt der Benutzer auf den Ordner von %s?" % adresse)
    try:
        live = web_holen(adresse)
    except (urllib.error.URLError, OSError) as e:
        raise Abbruch("%s ist nicht abrufbar (%s)." % (adresse, e))
    if live != index:
        raise Abbruch("%s zeigt eine andere index.html als der Ordner des FTP-Benutzers. Falscher Ordner?" % adresse)
    alt_v = version_aus(index)
    print("Live: v%s | Repo: v%s" % (alt_v or "unbekannt", neu_v))
    if alt_v and vkey(neu_v) < vkey(alt_v) and not a.rueckfall:
        raise Abbruch("v%s ist älter als live v%s. Nur über „rueckfall“." % (neu_v, alt_v))

    # Unterschiede; der alte Inhalt bleibt für den Rückweg im Speicher
    alt, aendern, behalten = {}, [], []
    for rel in sorted(neu, key=rang):
        da = server.holen(rel)
        if da == neu[rel]:
            continue
        if da is not None and SERVERDATEI.search(rel) and not aus_dem_repo(rel, da, a.ordner):
            behalten.append(rel)
            continue
        alt[rel] = da
        aendern.append(rel)
    veraltet = sorted((server.assets() - set(neu)) & fruehere_assets(a.ordner))

    print("Zu übertragen: %d von %d Dateien" % (len(aendern), len(neu)))
    for rel in aendern:
        print("  %s %s" % ("neu     " if alt[rel] is None else "geändert", rel))
    for rel in veraltet:
        print("  veraltet %s" % rel)
    for rel in behalten:
        print("::warning::%s wurde auf dem Server von Hand geändert und bleibt, wie sie ist." % rel)

    if a.befehl == "probelauf":
        print("PROBELAUF: nichts geändert.")
        return
    if not aendern and not veraltet:
        print("FERTIG: %s ist schon auf dem Stand v%s." % (adresse, neu_v))
        return

    geschrieben = []
    try:
        for rel in aendern:
            geschrieben.append(rel)
            server.legen(rel, neu[rel])
        soll = {r: neu[r] for r in ["index.html"] + aendern if not SERVERDATEI.search(r)}
        grund = web_pruefen(adresse, soll)
    except (OSError, EOFError, ftplib.Error, Abbruch) as e:
        grund = "Übertragung abgebrochen (%s)" % str(e).split("\n")[0]
    if grund:
        print("FEHLER: %s" % grund)
        try:
            zurueckspielen(server, alt, geschrieben)
        except (OSError, EOFError, ftplib.Error, Abbruch) as e:
            raise Abbruch("Zurückspielen unvollständig (%s). Bitte sofort ansehen: %s" % (str(e).split("\n")[0], adresse))
        nach = web_pruefen(adresse, {"index.html": index})
        if nach:
            raise Abbruch("%s. Alter Stand zurückgespielt, aber die Seite stimmt nicht: %s" % (grund, nach))
        raise Abbruch("%s. v%s ist wieder live." % (grund, alt_v or "?"))

    # Aufräumen erst, wenn die neue Version nachweislich läuft
    for rel in veraltet:
        try:
            server.loeschen(rel)
        except (OSError, EOFError, ftplib.Error) as e:
            print("::warning::%s ließ sich nicht löschen (%s)." % (rel, str(e).split("\n")[0]))
    server.trennen()
    print("FERTIG: %s liefert v%s." % (adresse, neu_v))


def main():
    p = argparse.ArgumentParser(description="zykol.POS per FTPS hochladen")
    p.add_argument("befehl", choices=("probelauf", "hochladen"))
    p.add_argument("--adresse", required=True)
    p.add_argument("--ordner", default="", help="Ordner der App im Repo (neutral: app)")
    p.add_argument("--stand", default="HEAD", help="Commit oder Tag")
    p.add_argument("--rueckfall", action="store_true", help="ältere Version erlauben")
    a = p.parse_args()
    a.ordner = a.ordner.strip("/")
    try:
        lauf(a)
    except Abbruch as e:
        print("::error::%s" % e)
        sys.exit(1)
    except (OSError, EOFError, ftplib.Error) as e:
        print("::error::Verbindung abgebrochen, nichts geändert (%s)." % str(e).split("\n")[0])
        sys.exit(1)


if __name__ == "__main__":
    main()
