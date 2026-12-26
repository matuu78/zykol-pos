#!/usr/bin/env python3
"""Test für upload.py mit nachgebautem FTPS-Server und Webserver.

  pip install pyftpdlib pyOpenSSL
  python3 .github/upload/test_upload.py          (braucht openssl)
"""
import functools
import http.server
import logging
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest

from pyftpdlib.authorizers import DummyAuthorizer
from pyftpdlib.handlers import TLS_FTPHandler
from pyftpdlib.servers import ThreadedFTPServer

SKRIPT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "upload.py")
logging.basicConfig(level=logging.ERROR)


class Web(http.server.SimpleHTTPRequestHandler):
    verfaelschen = None  # (Pfad, erst wenn die Datei diesen Text enthält)

    def do_GET(self):
        if Web.verfaelschen and self.path.split("?")[0] == Web.verfaelschen[0]:
            with open(os.path.join(self.directory, self.path.split("?")[0].lstrip("/")), "rb") as f:
                if Web.verfaelschen[1] in f.read():
                    return self.send_error(500)
        super().do_GET()

    def log_message(self, *a):
        pass


class Ftp(TLS_FTPHandler):
    sperre = None  # STOR auf diesen Dateinamen scheitert

    def ftp_STOR(self, datei, mode="w"):
        if Ftp.sperre and datei.endswith(Ftp.sperre):
            self.respond("552 Speicher voll.")
            return None
        return super().ftp_STOR(datei, mode)


class UploadTest(unittest.TestCase):
    ORDNER = ""

    @classmethod
    def setUpClass(cls):
        cls.tls = tempfile.mkdtemp()
        cls.pem = os.path.join(cls.tls, "s.pem")
        subprocess.run(["openssl", "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-days", "2", "-subj", "/CN=localhost",
                        "-addext", "subjectAltName=DNS:localhost", "-keyout", cls.pem, "-out", cls.pem + ".crt"], check=True, capture_output=True)
        with open(cls.pem, "a") as f, open(cls.pem + ".crt") as z:
            f.write(z.read())

    def setUp(self):
        Web.verfaelschen = Ftp.sperre = None
        self.tmp = tempfile.mkdtemp()
        self.web, self.repo = os.path.join(self.tmp, "web"), os.path.join(self.tmp, "repo")
        os.makedirs(self.web)
        os.makedirs(self.repo)
        self.git("init", "-q", "-b", "main")
        self.version("1.9", {"assets/app/alt.js": "alt"})
        self.git("tag", "v1.9")
        self.auf_server()
        self.server_datei("api/dhl-konfig.php", "GEHEIM")
        self.server_datei("beleg.zykol.de/b/1.pdf", "Beleg")
        self.server_datei("assets/eigenes.png", "von Marko")
        self.version("1.10", {"assets/app/neu/x.js": "neu", "api/dhl-konfig.php": "aus dem Repo"}, weg=["assets/app/alt.js"])

        rechte = DummyAuthorizer()
        rechte.add_user("u", "p", self.web, perm="elradfmwMT")
        handler = type("H", (Ftp,), {"authorizer": rechte, "certfile": self.pem, "tls_control_required": True, "tls_data_required": True})
        self.ftpd = ThreadedFTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=self.ftpd.serve_forever, kwargs={"timeout": 0.1}, daemon=True).start()
        self.httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Web, directory=self.web))
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        self.ftpd.close_all()
        shutil.rmtree(self.tmp)

    # ---- Helfer ----
    def git(self, *a):
        subprocess.run(["git", "-c", "user.name=t", "-c", "user.email=t@t"] + list(a), cwd=self.repo, check=True, capture_output=True)

    def version(self, v, dateien, weg=()):
        basis = {"index.html": "<title>zykol.POS</title><script>window.ZK_V = '%s';</script>" % v, "dokumentvorlage.html": "Vorlage",
                 "sw.js": "sw " + v, ".htaccess": "# " + v, "api/dhl.php": "<?php // " + v, "assets/app/01.js": "app " + v, "README.md": "nicht hochladen"}
        for rel, text in {**basis, **dateien}.items():
            p = os.path.join(self.repo, self.ORDNER, rel)
            os.makedirs(os.path.dirname(p), exist_ok=True)
            with open(p, "w") as f:
                f.write(text)
        for rel in weg:
            os.remove(os.path.join(self.repo, self.ORDNER, rel))
        self.git("add", "-A")
        self.git("commit", "-qm", "v" + v)

    def auf_server(self):
        shutil.copytree(os.path.join(self.repo, self.ORDNER), self.web, dirs_exist_ok=True, ignore=shutil.ignore_patterns(".git", "README.md"))

    def server_datei(self, rel, text):
        p = os.path.join(self.web, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w") as f:
            f.write(text)

    def bestand(self):
        aus = {}
        for w, _, ds in os.walk(self.web):
            for d in ds:
                with open(os.path.join(w, d)) as f:
                    aus[os.path.relpath(os.path.join(w, d), self.web)] = f.read()
        return aus

    def starten(self, *args, **umgebung):
        env = {**os.environ, "FTP_HOST": "localhost", "FTP_PORT": str(self.ftpd.address[1]), "FTP_BENUTZER": "u", "FTP_PASSWORT": "p",
               "SSL_CERT_FILE": self.pem + ".crt", "no_proxy": "*", **umgebung}
        r = subprocess.run([sys.executable, SKRIPT, *args, "--adresse", "http://127.0.0.1:%d" % self.httpd.server_address[1], "--ordner", self.ORDNER],
                           cwd=self.repo, env=env, capture_output=True, text=True)
        self.assertNotIn("Traceback", r.stderr, r.stderr)
        return r.returncode, r.stdout

    # ---- Fälle ----
    def test_probelauf_aendert_nichts(self):
        vorher = self.bestand()
        code, aus = self.starten("probelauf")
        self.assertEqual(code, 0, aus)
        self.assertIn("geändert index.html", aus)
        self.assertIn("veraltet assets/app/alt.js", aus)
        self.assertEqual(self.bestand(), vorher)

    def test_hochladen(self):
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 0, aus)
        da = self.bestand()
        self.assertIn("1.10", da["index.html"])
        self.assertEqual(da["assets/app/neu/x.js"], "neu")
        self.assertEqual(da[".htaccess"], "# 1.10")
        self.assertNotIn("assets/app/alt.js", da)
        self.assertEqual(da["api/dhl-konfig.php"], "GEHEIM")
        self.assertEqual(da["beleg.zykol.de/b/1.pdf"], "Beleg")
        self.assertEqual(da["assets/eigenes.png"], "von Marko")
        self.assertNotIn("README.md", da)
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 0, aus)
        self.assertIn("schon auf dem Stand", aus)

    def test_seite_kaputt_kommt_zurueck(self):
        vorher = self.bestand()
        Web.verfaelschen = ("/assets/app/01.js", b"1.10")
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 1, aus)
        self.assertIn("v1.9 ist wieder live", aus)
        self.assertEqual(self.bestand(), vorher)

    def test_abbruch_mitten_im_upload_kommt_zurueck(self):
        vorher = self.bestand()
        Ftp.sperre = "sw.js"
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 1, aus)
        Ftp.sperre = None
        self.assertEqual(self.bestand()["index.html"], vorher["index.html"], aus)

    def test_von_hand_geaenderte_htaccess_bleibt(self):
        self.server_datei(".htaccess", "# von All-Inkl")
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 0, aus)
        self.assertIn("::warning::.htaccess", aus)
        self.assertEqual(self.bestand()[".htaccess"], "# von All-Inkl")

    def test_aelter_nur_als_rueckfall(self):
        self.starten("hochladen")
        code, aus = self.starten("hochladen", "--stand", "refs/tags/v1.9")
        self.assertEqual(code, 1, aus)
        self.assertIn("älter als live", aus)
        code, aus = self.starten("hochladen", "--stand", "refs/tags/v1.9", "--rueckfall")
        self.assertEqual(code, 0, aus)
        da = self.bestand()
        self.assertIn("1.9", da["index.html"])
        self.assertEqual(da["assets/app/alt.js"], "alt")
        self.assertNotIn("assets/app/neu/x.js", da)

    def test_falscher_zugang(self):
        code, aus = self.starten("probelauf", FTP_PASSWORT="falsch")
        self.assertEqual(code, 1)
        self.assertIn("Anmeldung abgelehnt", aus)
        code, aus = self.starten("probelauf", FTP_PASSWORT="")
        self.assertIn("FTP_PASSWORT als Secret", aus)
        code, aus = self.starten("probelauf", SSL_CERT_FILE="/etc/ssl/certs/ca-certificates.crt")
        self.assertEqual(code, 1)
        self.assertIn("Zertifikat", aus)

    def test_falscher_ordner(self):
        anderer = os.path.join(self.tmp, "anders")
        shutil.copytree(self.web, anderer)
        with open(os.path.join(anderer, "index.html"), "a") as f:
            f.write("andere Seite")
        self.httpd.RequestHandlerClass = functools.partial(Web, directory=anderer)
        vorher = self.bestand()
        code, aus = self.starten("hochladen")
        self.assertEqual(code, 1)
        self.assertIn("Falscher Ordner", aus)
        self.assertEqual(self.bestand(), vorher)


class NeutralTest(UploadTest):
    ORDNER = "app"


if __name__ == "__main__":
    unittest.main()
