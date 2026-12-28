# zykol.POS Kanu – Änderungen je Version

Stand: 28.12.2026 · Version v13.56 · neueste Version oben

Diese Liste beschreibt, was sich für die Bedienung geändert hat. Quellen sind die Git-Historie und die Pull-Requests von `matuu78/zykol-pos` sowie die Projektnotizen.

**Zeichen in dieser Liste**

- ⚠️ steht an Stellen, die nicht sicher belegt sind, etwa weil eine Version nie einzeln eingecheckt wurde oder der Commit keine Beschreibung hat.
- „Simuliert“ heißt: Die Funktion ist im Prototyp nachgebildet. Zahlung, TSE (fiskaly), ERP und Offline-Betrieb sind im Prototyp nicht echt angebunden.

---

## Dezember 2026

### v13.56 · 28.12.2026 · Paddellängen überall sichtbar
- **Kachel, Artikelliste und Bestand** nennen die Paddellängen, zum Beispiel „Paddellänge 207,5–217,5 cm · Schaft (4)“. Bei Booten und Bekleidung stehen dort Farbe und Größe mit Anzahl.
- **Warenkorb:** Die gewählte Länge mit Schaft („210 cm · hart“) steht schon in der zugeklappten Zeile, bei Booten und Bekleidung Farbe und Größe.
- **QR-Etikett des Paddels** trägt Länge und Schaft.
- **Bon und Rechnung** nennen bei Booten mit Seriennummer auch Farbe und Größe, die Käufe in der Kundenakte die Ausführung.

### v13.55 · 28.12.2026 · Nach jedem Verkauf wieder „Barkunde“
- **Behoben:** Nach „Abschließen“ blieb der Kunde gewählt, der nächste bekam dessen Rabatt und Zahlungsziel. Jetzt steht die Kasse nach jedem Verkauf, jeder Rechnung und jeder Retoure wieder auf „Barkunde“, mit und ohne ERP.

### v13.54 · 28.12.2026 · Boote mit Seriennummer lassen sich ohne ERP verkaufen
- **Behoben:** Ohne ERP passierte beim Verkauf eines Boots mit Seriennummer nach „Abschließen“ nichts, der Vorgang blieb offen. Jetzt wird er abgeschlossen, und die Bootsakte steht unter Werkstatt › Verkaufte Artikel. Kassen mit ERP waren nicht betroffen.

### v13.53 · 27.12.2026 · Schriften lokal, Wetter als Modul
- **Keine Schriften mehr von Google:** Belege, Lieferantenbestellungen, Bestellbelege und Z-Berichte werden mit den Schriften gedruckt, die in der Kasse liegen. Das geht damit auch ohne Internet im richtigen Schriftbild.
- **Wetter ist ein eigenes, kostenloses Modul** und lässt sich abschalten. Mit ERP bestellt es der Admin wie die anderen Module (ab ERP 0.17).
- **Den Wetterdienst bindet der Betrieb selbst an** (Einstellungen › Lagerorte & Standorte › Wetter im Kalender): Open-Meteo kostenlos (laut Anbieter nur für nicht gewerbliche Nutzung) oder mit eigenem Vertrag und API-Schlüssel. ⚠️ Nach dem Update zeigt die Kasse erst wieder Wetter, wenn ein Dienst gewählt ist. Der Schlüssel bleibt an der Kasse und muss an jeder Kasse einmal eingetragen werden.

### v13.52 · 27.12.2026 · Gesperrtes Gerät sagt es deutlich
- **Nur mit ERP:** Hat ein Admin ein Gerät gesperrt, steht dort „Dieses Gerät wurde gesperrt. Bitte an einen Admin wenden.“ statt „ERP-Fehler“. Wer angemeldet ist, wird beim nächsten Abgleich abgemeldet. Ein Fenster erklärt den nächsten Schritt: „Kasse trennen“, dann mit einem neuen Code verbinden.

### v13.51 · 27.12.2026 · Neue Bedienungsanleitung
- **Bedienungsanleitung in fünf Sprachen erneuert** (Einstellungen › Bedienungsanleitung): Alle Wege passen zum neuen Menü, auch für Handy und Tablet. Jetzt 40 statt 35 Kapitel.
- **Fünf neue Kapitel:** Menü und Statusanzeige, Kasse mit dem ERP verbinden, Geräte im ERP freigeben, Module bestellen, Arbeiten mit dem ERP (Karte und PayPal von Hand bestätigen, ohne Internet verkaufen, DATEV, TSE).
- Knopf- und Reiternamen stehen in Englisch, Französisch, Spanisch und Portugiesisch jetzt genauso da wie in der Kasse.
- **Behoben:** Auf dem Tablet ragten die Knöpfe über der Artikelliste rechts hinaus. Zwei portugiesische Bezeichnungen ergänzt.

### v13.50 · 27.12.2026 · Oberfläche im Apple-Stil, Menü neu sortiert
- **Menü nach Arbeitsablauf:** Dashboard (Übersicht, Umsatz, Berichte) · Kasse (Kasse, Transaktionen, Kassenabschluss) · Verkauf (Kunden, Angebote, Bestellungen, Versand, Packstation, Rechnungen, Ausschreibungen) · Lager (Artikel, Bestand, Inventur & Import, Lieferantenbestellungen, Lieferanten) · Werkstatt (Werkstatt, Verkaufte Artikel) · Planung · Finanzen (Offene Posten, Liquidität, Rückstellungen). Die doppelte Reiterleiste unter „Artikel & Bestand“ entfällt, „OP-Liste“ heißt im Menü „Offene Posten“, „Lager & Historie“ heißt „Bestand“.
- **Einstellungen in sieben Gruppen** statt einer langen Reiterleiste: Betrieb, Team & Zugang, Kasse & Belege, Geräte, Versand & Service, Verbindungen, Darstellung & Hilfe. Auf einer Unterseite führt „‹ Einstellungen“ zurück.
- **Handy:** Die Bereiche stehen unten in einer Leiste (Dashboard, Kasse, Verkauf, Lager, Mehr), alles Weitere samt Konto unter „Mehr“. Status, Kassenwahl und Sperren stehen oben. Der Warenkorb öffnet sich in der Kasse über den roten Knopf; auf den anderen Seiten zeigt eine Zahl am Reiter „Kasse“, wie viele Artikel darin liegen.
- **Ruhigeres Bild in allen Bereichen:** einheitliche Rundungen, Umschalter als Kapsel, graue Nebenknöpfe ohne Umriss, je Seite ein roter Hauptknopf, keine gesperrten Großbuchstaben, weiche Fenster und Druckrückmeldung. Farben, Schriften und Logo bleiben im zykol Designsystem.
- **Behoben:** Umsatz-Dashboard und markierte Zeilen waren in der dunklen Ansicht unlesbar. „Buchen“ war unter Bestand rechts abgeschnitten. Seitenfenster (z. B. Kunde bearbeiten) gingen am großen Bildschirm über fast die ganze Breite. Beim Wechsel des Bereichs beginnt die Seite wieder oben.
- Die Bedienungsanleitung nennt noch die alten Wege und wird als Nächstes nachgezogen.

### v13.48 · 27.12.2026 · Fehler aus dem Komplett-Test
- **Karte und PayPal, nur mit ERP:** Bisher meldete die Kasse nach ein paar Sekunden von selbst „genehmigt“ und buchte, obwohl kein Kartenterminal und kein PayPal angeschlossen ist. Jetzt wird erst gebucht, wenn die Bedienung **„Am Terminal genehmigt“** bzw. **„Zahlung eingegangen“** drückt. Der nachgemachte PayPal-QR-Code entfällt.
- Mit ERP steht „TSE-Signatur erstellt“ nicht mehr schon vor dem Buchen im Zahlungsfenster.
- **Rechnung an der Kasse, nur mit ERP:** Fehlen Anschrift oder Steuerdaten der Firma, wird die Rechnung vor dem Buchen abgelehnt, mit Hinweis auf Einstellungen › Firma.
- Meldet sich jemand während des Abgleichs ab oder um, gelten die Rechte nicht mehr für die nächste Person, und es gibt keinen Programmfehler mehr.
- Rund 20 fehlende Übersetzungen (EN, FR, ES, PT) ergänzt.
- Der Demo-Betrieb ist unverändert.

### v13.47 · 27.12.2026 · Zertifikat je Gerät, Freigabe durch den Admin
- **Nur mit ERP (ab ERP 0.16):** Jedes Gerät (Mac, PC, Android, iPhone, iPad) bekommt ein eigenes Zertifikat. Ein neues Gerät wartet nach dem Verbindungscode mit einem **Prüfcode**, bis ein Admin es unter Einstellungen › Kassen & Geräte **freigibt oder ablehnt**. Bis dahin hat es keinen Zugang.
- Das Zertifikat liegt im Browser des Geräts und erneuert sich selbst. Kopierte Zugangsdaten funktionieren auf einem anderen Rechner nicht.
- In der Geräteliste stehen System, Gültigkeit des Zertifikats und letzter Kontakt. Gesperrte Geräte verlieren sofort den Zugang.
- Neuer Schalter **„Nur Geräte mit Zertifikat“** (nur Admin): sperrt alles andere, auch die Anmeldung mit Passwort von einem fremden Rechner.
- Schon verbundene Kassen gelten als freigegeben und bekommen ihr Zertifikat von selbst. Der Demo-Betrieb ist unverändert.

### v13.46 · 27.12.2026 · Module bestellen
- **Nur mit ERP (ab ERP 0.15):** Unter Einstellungen › Module kann ein Admin ausgeschaltete Module bestellen und die Bestellung zurücknehmen. **Freischalten kann nur root** auf der root-Seite des ERP, dort lässt sich eine Bestellung auch ablehnen.
- Fehlt eine Voraussetzung, zum Beispiel der Versand für die Packstation, wird sie mitbestellt.
- Andere Rollen sehen nur, was freigeschaltet ist. Der Demo-Betrieb ist unverändert.

### v13.45 · 27.12.2026 · Statusanzeige zeigt den echten Zustand
- **Ohne ERP** stehen in der Fußzeile jetzt gelb „Demo-Betrieb“, „TSE simuliert“ und „Ohne ERP“. Bisher stand dort grün „Online“, „TSE“ und „Cloud synchron“, obwohl nichts verbunden war. Auch an der Anmeldung steht „Demo-Betrieb“. Der Demo-Betrieb selbst ist unverändert.
- Ohne Internet erscheint zusätzlich rot „Kein Internet“. Eine simulierte TSE-Störung steht rot als „TSE ausgefallen“ da.
- root und Admin öffnen mit „Ohne ERP“ das Fenster zum Verbinden. root simuliert wie bisher mit dem ersten Feld den Offline-Betrieb.
- **Mit ERP** wird die Anzeige erst nach einem gelungenen Abgleich grün, vorher steht „Verbinde …“. Ist das ERP nicht erreichbar, obwohl der Webserver antwortet, steht rot „Offline“; lehnt das ERP die Kasse ab, steht „ERP-Fehler“.
- Auf dem Handy ist das erste Feld im Demo-Betrieb und bei einer Störung ausgeschrieben, nicht nur ein Punkt.

### v13.44 · 23.12.2026 · Vario-Teilung als eigener Schaft
- **Paddel:** Die Option „Schafthärte“ heißt jetzt **„Schaft“** und hat vier Werte: weich, mittel, hart und **Vario-Teilung**. Vario ist damit ein eigener Schaft mit eigenem Bestand und Lagerplatz je Länge.
- Im Demobestand hat das Jantex Beta 810 die neue Auswahl. Andere Paddel bekommen sie unter Lager › Artikel & Bestand am Artikel. Dort zuerst den bisherigen Schaft hinzufügen, dann die Vario-Teilung: Der vorhandene Bestand geht auf den ersten Schaft über.
- Schon im Browser gespeicherte Optionen werden einmalig ergänzt. Wer die Vario-Teilung dort löscht, bekommt sie nicht wieder.
- Der Preis ist für alle Schäfte gleich; Aufpreise je Ausführung kennt der Prototyp nicht.

### v13.43 · 23.12.2026 · Bedienungsanleitung in allen Sprachen auf dem neuen Menü
- **EN, FR, ES und PT** beschreiben jetzt das neue Menü mit sieben Bereichen und Reitern, das Konto-Fenster am eigenen Namen, die root-PIN je Gerät und „Menü sortieren“ in den Einstellungen. Bisher stand dort noch das alte Menü.
- **Alle fünf Sprachen, auch Deutsch:** Jedes Kapitel nennt den Weg über Bereich und Reiter, zum Beispiel „Unter ‚Verkauf‘ den Reiter ‚Bestellungen‘ öffnen“. Lieferantenbestellungen stehen richtig unter Lager.
- Englisch: Der Kassenabschluss heißt in der Anleitung wie in der Kasse „Cash-up“.
- Nur Anleitung, keine Funktion geändert.

### v13.41 · 23.12.2026 · Alle Bereiche an der verbundenen Kasse
- **Ohne Verbindung bleibt alles wie bisher** im Demo-Betrieb.
- **Mit ERP sind jetzt alle Bereiche sichtbar, für die Modul und Recht da sind.** Eine Änderung an einer Kasse erscheint auch an den anderen. Ohne Internet wird sie gesendet, sobald die Verbindung wieder steht.
- **Verkauf:** Angebote als PDF und per E-Mail, Übernahme in Rechnung oder Auftrag. Kundenbestellungen mit Anzahlung und Bestellung beim Lieferanten. Ausschreibungen.
- **Werkstatt:** Eingebaute Teile gehen sofort vom Bestand ab. Abgerechnet wird mit echtem Bon oder echter Rechnung.
- **Versand:** Auftrag aus dem Beleg, Packstation, Retoure zurück in den Bestand. DHL-Etiketten kommen aus der DHL-Sandbox über das ERP, der Zugang steht unter Einstellungen › Versand. Sonst wird die Sendungsnummer eingetragen.
- **Planung:** Kalender, Aufgaben, Schichtplan, Urlaub mit Genehmigung, Krankmeldung, Zeiterfassung mit echten Stempelzeiten.
- **Auswertung:** Dashboard, Umsatz, Berichte und Liquidität rechnen mit den Belegen aus dem ERP.
- **Einstellungen:** Benutzer mit PIN, Rollen und Rechte, neue Kassen verbinden und verlorene Geräte sperren, Lagerorte, Öffnungszeiten, Schriften, Protokoll. Der Reiter „Module“ zeigt, was freigeschaltet ist. Geschaltet wird auf der root-Seite des ERP.
- An der verbundenen Kasse ausgeblendet, weil es sie nur als Ansicht gibt: Drucker, Barcode-Scanner, Kartenterminal, Webshops, Fremd-ERP. Newsletter: Einwilligungen und Kontaktliste als Datei.

### v13.40 · 23.12.2026 · Rechnung an der Kasse abschließen
- **Die Knöpfe „Zurück“, „Bezahlen“ und „Abschließen“ stehen im Bezahlfenster jetzt immer sichtbar am unteren Rand.** Bisher lagen sie auf Laptop-Bildschirmen unterhalb des sichtbaren Bereichs.
- **Rechnung auch bei Bar, Karte und PayPal:** Fehlt der Kunde, erscheint die Kundenauswahl direkt im selben Fenster. Ohne Kunden ist der Knopf grau und sagt, was fehlt.
- Mit ERP: Lehnt das ERP eine Rechnung ab, steht der genaue Grund dabei. Sie lässt sich danach unter „Transaktionen“ am Bon nachholen. Fehlen die eigenen Firmendaten auf einer Rechnung, weist die Kasse darauf hin.
- Die Nummern v13.38 und v13.39 wurden nicht veröffentlicht.

### v13.37 · 23.12.2026 · Artikel an der verbundenen Kasse pflegen
- **Ohne Verbindung bleibt alles wie bisher** im Demo-Betrieb.
- **Neuer Artikel** unter Artikel & Bestand: Marke, Bezeichnung, Artikelnummer (leer = automatisch), EAN, Warengruppe, Preise, Umsatzsteuer, Lieferant, Lagerort, Anfangsbestand.
- **Ausführungen:** bis zu drei Merkmale wie Farbe und Größe, je Ausführung eigene EAN, Nummer und eigener Preis. Einzelne Ausführungen lassen sich ausblenden.
- **Ändern** über den Stift in der Artikelliste oder „Bearbeiten“ unter Lager & Historie. Nicht mehr geführte Artikel lassen sich ausblenden und wiederfinden.
- **CSV-Import** für den Bestand: Spalten werden erkannt, erst kommt die Vorschau, dann wird gebucht. Zeilen mit Fehler werden übersprungen und genannt. Unbekannte Artikel und Lagerorte legt der Import auf Wunsch an. Den aktuellen Bestand gibt es als passende Datei.
- Bestand „ohne Ausführung“ lässt sich auf die Ausführungen umbuchen.
- Fehlermeldungen in den Lager-Fenstern stehen jetzt fest über den Knöpfen und gehen beim Rollen nicht unter.
- Die Nummern v13.35 und v13.36 wurden nicht veröffentlicht.

### v13.34 · 23.12.2026 · Kasse mit dem ERP verbinden (Teil 3: Lager, Einkauf, Eingangsrechnungen)
- **Ohne Verbindung bleibt alles wie bisher** im Demo-Betrieb.
- Verbunden sind jetzt auch **Lager & Historie**, **Inventur**, **Lieferanten** und **Lieferantenbestellungen** zu sehen, je nach Rechten der Person.
- **Lager:** Bestand je Lagerort und Ausführung, Zu- und Abgang mit Grund buchen, umlagern, für Kunden reservieren, Lagerorte anlegen, Bewegungen ansehen.
- **Inventur:** für alle Lagerorte oder einen starten, scannen oder Mengen eintragen, Differenzen begründen, abschließen. Zählliste und Protokoll zum Drucken.
- **Einkauf:** Lieferanten pflegen, bestellen, Bestellung als PDF ansehen oder per E-Mail senden, Auftragsbestätigung eintragen. „Ware einbuchen“ geht auch für Teillieferungen und mit Seriennummern.
- **Eingangsrechnungen:** zur Bestellung erfassen, mit PDF oder Foto. E-Rechnungen liest das ERP selbst. Zahlungen auch in Teilen buchen und zurücknehmen. Offene Rechnungen stehen unter Lieferantenbestellungen und sind auch aus „Offene Posten“ erreichbar.
- **DATEV:** Der Buchungsstapel enthält jetzt auch Eingangsrechnungen und ihre Zahlungen, mit eigenen Konten für den Wareneingang.
- ⚠️ Noch nicht an der verbundenen Kasse: Artikel anlegen oder ändern, Bestand per CSV importieren. DATEV ist noch nicht beim Steuerbüro geprüft.
- Die Nummern v13.32 und v13.33 wurden nicht veröffentlicht.

### v13.31 · 23.12.2026 · Kasse mit dem ERP verbinden (Teil 2: Rechnungen, offene Posten, Einstellungen)
- **Ohne Verbindung bleibt alles wie bisher** im Demo-Betrieb.
- Verbunden sind jetzt auch **Rechnungen**, **Offene Posten** und **Einstellungen** zu sehen. Lager und Einkauf folgen.
- **Rechnungen:** ohne Kasse schreiben (Artikel mit Ausführung und Seriennummer, freie Positionen, eigenes Zahlungsziel), ansehen, per E-Mail senden und stornieren. Nummer und PDF kommen aus dem ERP.
- **„Zahlung erfassen“** bucht auch Teilzahlungen, mit Datum und Zahlungsweg. Der Rest bleibt offen, eine falsche Zahlung lässt sich zurücknehmen. Bargeld läuft weiter über die Kasse.
- **Mahnungen** druckt oder verschickt das ERP. Läuft die Frist der letzten Mahnung noch, fragt die Kasse vorher nach.
- **Einstellungen:** E-Mail-Postfächer mit echter Verbindungsprüfung, Firma, Aussehen der Dokumente (Logo, Schriften, Farbe) mit Musterrechnung, Mahnfristen.
- **TSE (fiskaly):** Zugang eintragen und mit „Verbindung prüfen“ testen. Das Geheimnis bleibt auf dem Server und wird nicht mehr angezeigt.
- **DATEV:** Berater- und Mandantennummer, Konten (SKR03 und SKR04 als Vorlage) und der Buchungsstapel als Datei fürs Steuerbüro, jetzt mit Zahlungseingängen.
- ⚠️ fiskaly und DATEV sind noch nicht mit echtem Konto oder beim Steuerbüro geprüft.
- Die Nummern v13.29 und v13.30 wurden nicht veröffentlicht.

### v13.28 · 23.12.2026 · Kasse mit dem ERP verbinden (Teil 1)
- **„Kasse verbinden“** (Einstellungen › ERP, oder die Adresse mit `?koppeln` öffnen): Server, Mandant und einmaligen Code eintragen. **Ohne Verbindung bleibt alles wie bisher** im Demo-Betrieb.
- Verbunden arbeitet die Kasse mit echten Daten aus dem ERP: Artikel mit Ausführungen, eigenen Preisen und EAN, Kunden, Seriennummern, Bestand und Journal. Personen melden sich mit der PIN aus dem ERP an, auch die Rechte kommen von dort.
- **Verkauf:** Belegnummer und TSE-Angaben vergibt das ERP, Rechnungen kommen als fertiges PDF von dort. Storno, Tagesabschluss mit Z-Bericht und DSFinV-K-Export laufen ebenfalls über das ERP.
- **Ohne Internet** wird weiter verkauft: Der Bon trägt eine vorläufige Nummer und den Hinweis auf den TSE-Ausfall. Sobald die Verbindung da ist, werden die Verkäufe übertragen. Die Kasse öffnet und entsperrt auch ohne Internet. Rechnung, Storno, Rabattänderung und Tagesabschluss brauchen eine Verbindung.
- Verbunden sind zunächst nur Kasse, Kassenabschluss, Transaktionen, Artikel und Kunden zu sehen. Rechnungen, Offene Posten, Lager, Einkauf und die übrigen Bereiche folgen.
- Für alle Kassen: „Umsatz heute“ zieht Stornos nicht mehr doppelt ab, das Journal zeigt „Storno“ und „Retoure“ als Status, „Öffnen“ steht in Hinweisen nur noch, wenn es einen Beleg dazu gibt.
- Weiter simuliert: Kartenterminal und PayPal. Die TSE des ERP läuft im Testbetrieb, der Bon weist darauf hin.
- v13.27 (Anleitung zum neuen Menü) liegt in einem eigenen Pull-Request. Die Vario-Teilung kommt in einer späteren Version.

### v13.25 · 22.12.2026 · E-Mail-Postfächer in den Einstellungen
- Neuer Reiter **„E-Mail“** (Einstellungen): Mailserver anbinden. Anbieter wählen (All-Inkl, IONOS, STRATO, Google, Microsoft 365 oder anderer), Absender, Benutzername und Passwort eintragen, „Verbindung testen“, „Speichern“.
- **Mehrere Postfächer:** Das erste ist der Standard. Unter „Welches Postfach sendet was?“ lässt sich für Rechnungen, Angebote, Mahnungen, Bestellungen und Werkstatt ein eigenes wählen.
- Das Fenster „Mahnung per E-Mail“ nennt den Absender oder weist darauf hin, dass noch kein Postfach eingerichtet ist.
- Neues Kapitel in der Bedienungsanleitung, alle Texte in fünf Sprachen.
- Simuliert: Es geht keine E-Mail hinaus, „Verbindung testen“ prüft nur die Angaben. Das Passwort wird nicht gespeichert.
- v13.24 (Anleitung zum neuen Menü) liegt in einem eigenen Pull-Request. Die Vario-Teilung kommt in einer späteren Version.

### v13.22 · 22.12.2026 · Überweisungsvorschlag auf das Unterkonto
- Neue Karte **„Überweisung auf das Unterkonto“** (Finanzen › Rückstellungen): IBAN des Unterkontos einmal eintragen (wird geprüft). Danach steht der fertige Vorschlag da: Empfänger, IBAN, Betrag, Verwendungszweck zum Kopieren und als QR-Code für die Banking-App.
- Zur Wahl: gebundenes Geld jetzt umbuchen, zurückbuchen oder die nächste Rate eines Sparziels. Dazu je Sparziel der passende **Dauerauftrag** mit erster und letzter Ausführung.
- **„Überwiesen – vermerken“** bucht in den Annahmen vom Bankkonto auf das Rücklagenkonto; bei einer Rate zählt sie zugleich als zurückgelegt.
- Kein QR-Code bei Muster-IBAN oder wenn auf dem Bankkonto zu wenig liegt. Die Kasse überweist nichts, freigegeben wird nur in der Bank.

### v13.21 · 22.12.2026 · Sparziel und Sonderzahlungen für Rücklagen
- **Sparziel anlegen** (Finanzen › Rückstellungen): Zielbetrag und Zieldatum eintragen, die Kasse nennt die **Mindestrate**: Zielbetrag minus schon Angespartes, geteilt durch die verbleibenden Monate (Raten zum 1.). Beispiel: 10.000 € in 10 Monaten sind 1.000 € im Monat.
- **Eigene Monatsrate:** Mehr zurücklegen geht, dann steht dabei, wann das Ziel erreicht ist. Eine zu niedrige Rate wird rot gemeldet.
- **Rate vermerken:** Ein Tipp in der Liste, der Balken zeigt den Fortschritt. Eine nicht vermerkte Rate steht rot als fällig da, die Mindestrate steigt entsprechend.
- **Sonderzahlung:** Zusätzlichen Betrag mit Notiz vermerken, die Mindestrate sinkt. Die letzte Einzahlung lässt sich zurücknehmen.
- Liquidität: Gebunden ist nur, was wirklich angespart ist; künftige Raten kommen jeweils zum 1. dazu (vorher gleichmäßig je Tag). Filter „Sparziele“, CSV mit offenen Monaten und nächster Rate.
- Bedienungsanleitung und Übersetzungen in fünf Sprachen ergänzt. Simuliert: Es wird nichts überwiesen, gespeichert nur im Browser.

### v13.20 · 22.12.2026 · Neues Menü und Rechnungskorrekturen zusammengeführt
- **Neues Menü:** sieben Bereiche mit Reitern darüber: Dashboard, Kasse, Verkauf, Lager, Werkstatt, Planung, Finanzen. Einstellungen stehen unten in der Leiste. Jeder sieht nur, wofür Recht und Modul da sind. „Menü sortieren“ steht in den Einstellungen.
- **root-PIN je Gerät:** Sie steht nicht mehr im Code. Bei der ersten root-Anmeldung wird sie zweimal eingegeben und nur als Hash im Browser gespeichert. Die bisherige feste root-PIN gilt nicht mehr.
- Enthält alle Korrekturen aus v13.18 und v13.19 (siehe unten). Hinweis: Auf dem Mac gab es andere Stände „v13.18“ und „v13.19“ mit dem neuen Menü; beide sind hier eingearbeitet.
- **Konto auf Tablet und Handy:** Ein Tipp auf das Kürzel öffnet jetzt ein Fenster mit Hell/Dunkel, „PIN ändern“ und „Abmelden“. Vorher wurde sofort abgemeldet, Hell/Dunkel war nicht erreichbar.
- **PIN-Länge** bleibt nach dem Neuladen erhalten. Eine geänderte Länge sperrt root nicht mehr aus; auch der Sperrbildschirm nimmt längere root-PINs an.
- **PDF-Vorschau** (aus dem Mac-Stand v13.19): Dokumentvorlage, Logos und Schriften liegen bei. Belege lassen sich auch als PDF erzeugen, wenn die Kasse direkt vom Rechner geöffnet wird. Die beiliegende Vorlage enthält Zahlungsziel und Rechnungen ohne TSE-Block.
- Handy: Der offene Reiter ist in der Reiterleiste immer sichtbar. Liquidität: Betragsfelder passen bei 360 px Breite.
- Dunkle Ansicht: Texte in gelben Hinweisfeldern sind lesbar.
- Fehlende Übersetzungen ergänzt, Hinweis „Lager › Lieferanten“ und deutsche Bedienungsanleitung an das neue Menü angepasst. Die Anleitung in EN, FR, ES und PT beschreibt noch das alte Menü.

### v13.19 · 22.12.2026 · Zahlungsart und Zahlungsziel aus dem Kunden
- **Zahlungsziel laut Kunde:** Jede Rechnung (Kasse, Werkstatt, Bestellung, „Rechnungen“) übernimmt Zahlungsart und Zahlungsziel aus dem Kundenstamm, auch im PDF, in der E-Rechnung und in den Offenen Posten. Feste 14 oder 30 Tage gibt es nicht mehr; nur ohne Angabe beim Kunden gilt das Zahlungsziel der Firmendaten. Sofort-, Direkt- und Barzahlung sowie Vorkasse heißen auf der Rechnung „sofort fällig“. Im Angebot vereinbarte Bedingungen gehen vor. Das Ziel wird am Beleg gespeichert, spätere Kundenänderungen ändern alte Rechnungen nicht.
- **Kunde zahlt vor Ort:** Knopf **„Zahlungsart ändern“** im Zahlungsfenster, Warenkorb und Kunde bleiben. Bei Bar, Karte oder PayPal kommt nur der Bon, eine Rechnung nur auf Wunsch.
- Bestellungen „auf Rechnung“ lassen sich bis zur Übergabe auf Bezahlung vor Ort umstellen. Vorgemerkt wird „Rechnung“ nur noch, wenn es beim Kunden so hinterlegt ist, nicht mehr nach Kundenart.
- Werkstatt: Bei direkter Zahlung ist der Bon vorgewählt, nicht mehr die Rechnung.
- Neuer Kunde an der Kasse: Feld „Zahlungsart / Zahlungsziel“.
- **Bedienungsanleitung** in allen fünf Sprachen angepasst: Bezahlen, Bestellbeleg, Bestellungen, Angebote, Rechnungen, Kunden, Werkstatt, Transaktionen, Offene Posten.

### v13.18 · 22.12.2026 · Korrekturen bei Rechnungen
- **Rechnungs-PDF:** zeigt das eingetragene Zahlungsziel (vorher immer 30 Tage), auch in der E-Rechnung. Rechnungen ohne Kasse tragen keinen TSE-Block mehr. Mengen mit Komma (1,5) stehen richtig im PDF.
- **Keine doppelte Rechnung:** Bestellungen, die schon bezahlt sind, lassen sich nicht mehr berechnen. Ein berechnetes Angebot bietet weder „Rechnung schreiben“ noch „In Kasse übernehmen“ an, auch wenn es noch geöffnet war; „Änderungen speichern“ behält den Rechnungsvermerk.
- **Kunde fest:** Bei Rechnungen aus Angebot oder Bestellung lässt sich der Kunde nicht mehr wechseln. Eine andere Grundlage setzt das Formular zurück.
- **Tausenderpunkt:** „1.500“ zählt als 1.500,00 €, ungültige Eingaben wie „12,5x“ werden gemeldet.
- **Storno** einer Rechnung ohne Kasse: Stornorechnung ohne Kasse und TSE, nicht im Kassenabschluss; Angebot oder Bestellung lassen sich danach neu berechnen.

### v13.17 · 21.12.2026 · Rechnungen im Kern, Module neu zugeschnitten
- **Neu im Kern: Menüpunkt „Rechnungen“.** Alle Ausgangsrechnungen (Kasse, Werkstatt, hier geschrieben) mit Zustand Offen, Überfällig, Bezahlt, Storniert, Suche, Filter und Kennzahlen. **„Neue Rechnung“** schreibt eine Rechnung ohne Kasse: ohne Vorlage, **aus einem Angebot** oder **aus einer Kundenbestellung** (Anzahlung als Abzugszeile, Versandkosten als eigene Zeile). Artikel mit Kundenrabatt oder freie Positionen, Steuersatz je Zeile, Zahlungsziel je Rechnung (sonst wie beim Kunden). Die Rechnung bekommt die nächste Nummer (R-…), öffnet sich als PDF und steht offen im Journal und in den Offenen Posten. Kein Bon, keine TSE, nicht im Kassenabschluss.
- Angebot (angenommen): neuer Knopf **„Rechnung schreiben“**, danach „Rechnung R-… ist geschrieben“. Kundenbestellung: Aktion **„Rechnung schreiben“**, „Rechnung ansehen“ zeigt danach die echte Rechnung.
- Mit Modul Einkauf & Lager bucht die Rechnung Artikel vom Bestand ab. „Zahlung erfasst“ geht direkt in der Liste.
- Neues Recht **„Rechnungen schreiben“** (Admin, Filialleitung, Teamleitung, Verkauf), immer an.
- **Modulzuschnitt** (Kern = ERP und Rechnungen: Kunden, Artikel, Angebote, Kundenbestellungen, Rechnungen, Journal, Dashboard, Kalender):
  - **Kasse** umfasst jetzt Kassenabschluss, TSE, DSFinV-K und Geräte & Kassenbindung. Der eigene Schalter „Kassenabschluss“ entfällt. Ohne Kasse kein Reiter „TSE & Kassensicherung“ und keine TSE-Anzeige in der Fußleiste.
  - **Versand** ist ein Modul (bisher Kern). Aus: kein Menüpunkt Versand, keine Versandaufträge aus Bestellungen und Angeboten, kein Reiter „Versand“. Packstation braucht Versand.
  - Umbenannt: „Lager & Bestand“ → **Einkauf & Lager**, „Liquidität“ → **Liquidität & Rückstellungen**, „ERP-Anbindung“ → **Fremd-ERP-Anbindung** (auch der Einstellungsreiter).
  - Rechte neu zugeordnet: „TSE & Exporte“, „Geräte & Kassenbindung verwalten“, „Rechnungskauf freigeben“, Kassenabschluss-Rechte → Kasse; die drei Versand-Rechte → Versand; „Voranschlag freigeben & Abweichung genehmigen“ → Werkstatt.
  - Angebot: „Versandauftrag anlegen“ nur mit Modul Versand, „Werkstattauftrag anlegen“ nur mit Modul Werkstatt.
- OP-Liste und Liquidität nutzen das Zahlungsziel der Rechnung, wenn eines eingetragen ist.
- Bedienungsanleitung: neues Kapitel „Rechnungen“ (34 Kapitel), Module, Rechte und Angebote angepasst; Übersetzungen EN/FR/ES/PT ergänzt.
- ⚠️ Simuliert: Rechnungen liegen wie alle Vorgänge nur im Browser. Seriennummern (Boote) und Paddel-IDs vergibt weiterhin nur die Kasse.

### v13.16 · 21.12.2026 · Bedienungsanleitung mit FIBU, Rückstellungen und Modulen
- Enthält die Anleitung aus v13.07 (PR #43) und bringt sie auf den Stand v13.15. Jetzt 33 Kapitel in Deutsch, Englisch, Französisch, Spanisch und Portugiesisch.
- **Neues Kapitel „FIBU (Finanzbuchhaltung)“:** Übersicht mit Kacheln, Unterpunkte Liquidität, Offene Posten und Rückstellungen, wer was sieht.
- **Neues Kapitel „Rückstellungen und Rücklagen“:** Kennzahlen, Nach Art, Liste mit Filtern, Rücklage manuell anlegen, Sofort voll binden / Monatlich ansparen, Zahlung einplanen / Nur binden, Rücklage aus einer Lieferantenbestellung, Vorschlag Rücklagenkonto mit „Umbuchung vermerken“.
- **Liquidität:** jetzt unter FIBU; Frei verfügbar, blaue Linie, Rückstellungen in den Fälligkeiten, Kurzkarte, Filter „Rückstellungen“, Annahme Rücklagenkonto.
- **Offene Posten:** Aufruf über FIBU, Hinweis auf die Module Zahlungseingang & Mahnwesen und Eingangsrechnungen. **Dashboard:** ohne Reiter Liquidität.
- **Einstellungen › Module:** neue Module Kasse, E-Rechnung, Zahlungseingang & Mahnwesen, Eingangsrechnungen, Liquidität und was beim Ausschalten passiert; Kern = Ausgangsrechnungen, Kunden, Artikel, Dashboard, Versand, Bestellungen & Angebote, Kalender.
- Nur die Anleitung geändert, keine Funktion.

### v13.15 · 21.12.2026 · Korrekturen FIBU
- FIBU-Übersicht: der Untertitel nennt nur die Bereiche, die man sehen darf (z. B. Verkauf: „Finanzbuchhaltung: Offene Posten.“).
- Rückstellungen bearbeiten: der Hinweis zu einer Zahlung nach dem Prognosezeitraum verweist nicht mehr auf eine Zeitraum-Auswahl, die es auf dieser Seite nicht gibt („liegt nach dem Prognosezeitraum der Liquidität … und erscheint dort erst später“).
- Englisch/Französisch/Spanisch/Portugiesisch: „1 Eintrag“ wird jetzt in der Einzahl übersetzt (vorher „1 entries“).

### v13.14 · 21.12.2026 · Umbuchungsvorschlag höchstens bis zum Kontostand Bank
- **FIBU › Rückstellungen, Vorschlag Rücklagenkonto:** Es wird höchstens so viel zur Umbuchung vorgeschlagen, wie laut Annahme auf dem Bankkonto liegt. Reicht es nicht, steht dabei „Mehr liegt nicht auf dem Bankkonto – es fehlen noch … €“. Liegt auf dem Bankkonto nichts, gibt es keinen Knopf, sondern den Hinweis „keine Umbuchung möglich – bitte zuerst den Kontostand Bank unter Annahmen prüfen“. Vorher konnte das Bankkonto durch „Umbuchung vermerken“ ins Minus rutschen (fiel im neutralen POS mit Kontostand 0 € auf).
- Übersetzungen EN/FR/ES/PT ergänzt.

### v13.13 · 21.12.2026 · Neuer Bereich FIBU
- **Menü:** neue Gruppe **FIBU** (Finanzbuchhaltung) mit den Unterpunkten **Liquidität**, **Offene Posten** und **Rückstellungen**. Klick auf „FIBU“ zeigt eine Übersicht mit Kacheln.
- **Offene Posten** steht nicht mehr einzeln im Menü, sondern unter FIBU. **Liquidität** ist kein Reiter im Dashboard mehr, sondern ebenfalls unter FIBU.
- **Neu: FIBU › Rückstellungen** – alle Rückstellungen und Rücklagen auf einer Seite: Kennzahlen (Summe offen, gebunden heute, fällig in 90 Tagen, Aufbau je Monat, Rücklagenkonto), Summen **nach Art**, Liste mit Status (Offen, Fällig in 90 Tagen, Fällig, Aufgelöst), Filter, Suche und **CSV**. Anlegen und Bearbeiten (vorher in der Liquidität) ist jetzt hier, ebenso der Umbuchungsvorschlag fürs Rücklagenkonto.
- Liquidität zeigt nur noch eine Kurzfassung der Rückstellungen mit Knopf „Alle Rückstellungen ansehen“; gerechnet wird wie bisher (frei verfügbar = Stand minus gebunden).
- Lieferantenbestellung mit Rücklage: Knopf heißt jetzt „Unter Rückstellungen ansehen“ und öffnet die Liste gefiltert auf die Bestellung.
- Rechte und Module unverändert: Rückstellungen sehen = „Liquidität einsehen“, ändern = „Liquiditätsplanung bearbeiten“, Modul Liquidität. Fehlen alle Unterpunkte (Rechte oder Module aus), verschwindet FIBU aus dem Menü.
- Übersetzungen EN/FR/ES/PT ergänzt. Bedienungsanleitung noch nicht angepasst.

### v13.12 · 20.12.2026 · Manuell angelegte Rücklagen sofort sichtbar
- **Fehler behoben:** „Rücklage manuell anlegen“ legte die Rücklage mit „Monatlich ansparen“ ab 0 € und Fälligkeit in 12 Monaten an. Dadurch war heute nichts gebunden („Frei verfügbar heute“ blieb gleich) und die Zahlung lag außerhalb von 30/60/90 Tagen (nicht in Fälligkeiten und „Erwartete Zahlungen“). Es sah aus, als würde die Rücklage nicht übernommen.
- Neu angelegt jetzt: **sofort voll gebunden**, fällig am Ende des nächsten Monats, Zahlung eingeplant. Die neue Zeile wird angesprungen, das Feld Bezeichnung ist markiert.
- Hinweis an der Rücklage, wenn die Zahlung nach dem gewählten Zeitraum liegt oder beim Ansparen heute noch nichts gebunden ist.
- „Erwartete Zahlungen“ hat einen Filter **„Rückstellungen“**.
- Test: Rücklage anlegen, 5.000 € eintippen → „Frei verfügbar heute“ −5.000 €, Zeile in Fälligkeiten und im Filter, nach Neuladen gespeichert (in v13.11 schlugen die ersten drei Prüfungen fehl).

### v13.11 · 20.12.2026 · Korrekturen Rückstellungen und Rücklagen
- **Negativer Betrag** bei einer Rückstellung: jetzt Hinweis „Kein gültiger Betrag – negative Beträge werden nicht eingerechnet.“ und roter Rand (vorher still als 0 gerechnet). Negativer Wert bei „Schon angespart“ zeigt ebenfalls den Hinweis.
- **„Monatlich ansparen“ mit erreichter Fälligkeit** und „Zahlung einplanen“: Der Hinweis sagt jetzt richtig, dass nichts mehr gebunden ist und die Zahlung für heute eingeplant ist (vorher hieß es fälschlich „sofort voll gebunden“).
- **Rückfrage „Umbuchung vermerken?“ / „Rückbuchung vermerken?“:** Knopf heißt „Vermerken“ statt „Speichern“.
- **Rücklage aus Bestellung:** Betrag auf den Cent genau (vorher auf ganze Euro gerundet). Hinweis „brutto“ nur bei deutschen Lieferanten; bei EU-Lieferanten „ohne deutsche USt, Lieferant in …“, bei Lieferanten außerhalb der EU (z. B. Brača, Serbien) „ohne Einfuhrumsatzsteuer – fällt beim Zoll an, hier nicht eingerechnet“.
- Vom Programm erzeugte Werte (neue Rücklage, Umbuchung) werden als Zahl gespeichert. Eingabefelder speichern weiter den getippten Text, gerechnet wird wie bisher daraus.
- Geprüft im Browser als root und ohne Planungsrecht: Rücklage wird aufgelöst, wenn beide Eingangsrechnungen der Bestellung bezahlt sind. Übersetzungen EN/FR/ES/PT ergänzt.

### v13.10 · 20.12.2026 · Rücklagen für große Bestellungen und Rücklagenkonto
- **Warenwirtschaft › Bestellungen:** In der aufgeklappten Lieferantenbestellung zeigt ein neuer Kasten „Rücklage für diese Bestellung“, was noch zu zahlen ist (brutto, Bestellobligo plus offene Eingangsrechnungen) und wann voraussichtlich. Knopf **„Rücklage bilden“** legt eine Rückstellung der Art „Wareneinkauf“ an, danach „In Liquidität ansehen“.
- Die Rücklage fließt in die **Liquiditätsplanung** ein: gebunden in Kennzahlen, Wochenverlauf („Frei verfügbar“) und Fälligkeiten. Fälligkeit = letzte erwartete Zahlung der Bestellung (folgt Liefertermin und Eingangsrechnungen automatisch). Sie wird **aufgelöst**, sobald die Bestellung bezahlt oder storniert ist. Die Zahlung selbst steht weiter als Bestellobligo bzw. Eingangsrechnung im Plan (nicht doppelt). Betrag und Aufbau (sofort/monatlich) bleiben in der Liquidität änderbar, dort mit „Bestellung öffnen“.
- **Rücklagen manuell anlegen:** Die Karte heißt jetzt „Rückstellungen & Rücklagen“, Knopf „Rücklage manuell anlegen“. Rücklagen aus Bestellungen und manuelle stehen in einer Liste, jede mit Herkunft („manuell“ / „aus Bestellung“).
- **Rücklagenkonto:** neues Feld unter Annahmen (Start 0 €), zählt zu den liquiden Mitteln. In der Karte Rückstellungen steht ein **Vorschlag**, den gebundenen Betrag auf das Rücklagenkonto umzubuchen (plus monatlicher Dauerauftrag beim Ansparen), bzw. zurückzubuchen, wenn dort mehr liegt. „Umbuchung vermerken“ verschiebt nach Rückfrage nur die Annahmen Bank → Rücklagenkonto – simuliert, es wird nichts überwiesen.
- Übersetzungen EN/FR/ES/PT ergänzt. Geprüft als root auf 390 und 1440 px.

### v13.09 · 20.12.2026 · Rückstellungen in der Liquidität
- **Dashboard › Liquidität › Rückstellungen** (neue Karte): Geld für eine bekannte spätere Zahlung, z. B. Steuern, Urlaub & Überstunden, Gewährleistung, Jahresabschluss & Beratung. Je Rückstellung: Bezeichnung, Art, Betrag, Fällig am (TT.MM.JJJJ), Aufbau **„Sofort voll binden“** oder **„Monatlich ansparen“** (mit „Schon angespart“; der Monatsbetrag wird bis zur Fälligkeit errechnet) und **„Zahlung einplanen“** oder **„Nur binden“** (ohne Abfluss, z. B. Gewährleistung).
- **Frei verfügbar** = Stand minus gebundene Rückstellungen. Neue Kennzahlen „Frei verfügbar heute“ und „Tiefster Wert frei verfügbar“; „Stand am …“ nennt zusätzlich den frei verfügbaren Betrag. Im Wochenverlauf eine blaue Linie „Frei verfügbar“.
- **Fälligkeiten:** neue Abfluss-Zeile „Rückstellungen“ (eingeplante Zahlungen), darunter „Stand am Spaltenende“, „Gebunden in Rückstellungen“ und „Frei verfügbar“. Eingeplante Zahlungen stehen auch unter „Erwartete Zahlungen“ und im CSV.
- **Reserve-Warnung** prüft jetzt den frei verfügbaren Betrag (ohne Rückstellungen wie bisher den Kontostand).
- Bearbeiten nur mit Recht „Liquiditätsplanung bearbeiten“ (Admin, Filialleitung), sonst Leseansicht. Gehört zum Modul Liquidität. Gespeichert wie die Annahmen nur im Browser (zykolPOS.liquiditaet), „Beispielwerte“ setzt auch die Rückstellungen zurück.
- Die vier eingetragenen Rückstellungen sind **Beispielwerte** (erfunden, simuliert) und als solche gekennzeichnet.
- Übersetzungen EN/FR/ES/PT ergänzt. Geprüft als root auf 390 und 1440 px.

### v13.08 · 20.12.2026 · Kasse, E-Rechnung, Zahlungseingang, Eingangsrechnungen und Liquidität als Module
- **Neue Module** (Einstellungen › Module, nur root): **Kasse**, **E-Rechnung**, **Zahlungseingang & Mahnwesen**, **Eingangsrechnungen** und **Liquidität** lassen sich jetzt ein- und ausschalten. Standard: alles an, gespeicherte Modul-Einstellungen bleiben gültig.
- **Kasse aus:** kein Menüpunkt Kasse, kein Kasse-Knopf und kein Warenkorb in der Fußleiste, Start auf dem Dashboard. Der Kassenabschluss geht mit aus (braucht Kasse). Ausgeblendet werden auch „Im Warenkorb zusammenstellen“ und „In Kasse übernehmen“ bei Angeboten, „Restzahlung … an der Kasse kassieren“ und „Ändern“ bei Kundenbestellungen, „Für aktuellen Vorgang wählen“ beim Kunden und „In Warenkorb laden“ bei Ausschreibungen mit Zuschlag. Rechte „Verkauf kassieren“, „Angebote in Kasse übernehmen“ und „Kassen anlegen & bearbeiten“ verschwinden aus der Rechte-Tabelle. Ist die Kasse gerade offen, springt die Ansicht auf den ersten erlaubten Bereich.
- **E-Rechnung aus:** Rechnungen nur als PDF (kein ZUGFeRD/XRechnung), Reiter „E-Rechnung“ in den Einstellungen und Recht „E-Rechnung konfigurieren“ weg, im Kunden keine Felder Rechnungsformat, E-Rechnungs-E-Mail, Leitweg-ID und Käuferreferenz (keine Leitweg-Pflicht mehr für Öffentliche Hand).
- **Zahlungseingang & Mahnwesen aus:** OP-Liste ohne Reiter Kundenrechnungen (Zahlungseingang, Mahnstufen, Mahnung). Sind auch Eingangsrechnungen aus, verschwindet die OP-Liste ganz.
- **Eingangsrechnungen** sind jetzt ein eigenes Modul (vorher an Lager & Bestand gekoppelt) und brauchen weiterhin Lager & Bestand.
- **Liquidität aus:** Reiter „Liquidität“ im Dashboard und die Rechte dazu weg.
- **Ausgangsrechnungen bleiben Kern** (immer an), ebenso Kunden, Artikel, Belege, Dashboard, Versand, Kundenbestellungen & Angebote, Kalender.
- Übersetzungen EN/FR/ES/PT ergänzt. Geprüft als root auf 360, 390, 820 und 1440 px.

### v13.07 · 20.12.2026 · Bedienungsanleitung auf aktuellem Stand
- Die Bedienungsanleitung (Einstellungen › Bedienungsanleitung, alle fünf Sprachen) beschreibt jetzt den Stand v13.06. Vorher stand sie auf v12.88 (mit Nachträgen bis v12.93).
- **Neue Kapitel:** Eingangsrechnungen, Liquidität, TSE & Kassensicherung (DSFinV-K-Export, TSE-Ausfall), Newsletter über Brevo, Schriften. Jetzt 31 Kapitel.
- **Ergänzt:** Dashboard (Reiter Liquidität), Kasse (Suche per EAN, Versandkosten als freie Position, Steuersatz), Bezahlen (Rechnungsformat und E-Rechnungsdaten, TSE-Angaben auf Bon und Rechnung), Kassenabschluss (Barzahlungen, Z-Bericht an fiskaly), Bestellungen (Eingangsrechnungen, eigene Lieferanten), Angebote (PDF erzeugen), Kunden (Rechnungsformat, Brevo), Versand (Packstation mit Etikett, Lieferziel DHL-Packstation, Kundenpreis), Versanddienstleister (DHL immer Sandbox, Versandpreise, Schalter), Artikel (EAN / GTIN, Optionen je Rubrik), QR-Etiketten (Zebra ZD411t, 51 × 25 mm), E-Rechnung (PDF/A-3b), Transaktionen (Storno-Gegenbeleg, Stornorechnung), OP-Liste (brutto/netto, Mahnstufe von Hand, Mahnsperre, Reiter Eingangsrechnungen), Einstellungen (Öffnungszeiten je Wochentag, Sondertage, Module, neue Rechte).
- Am Prototyp selbst ändert sich nichts.

### v13.06 · 20.12.2026 · OP-Liste mit Brutto und Netto
- **OP-Liste › Kundenrechnungen:** Der große Betrag je Posten ist wie bisher der offene **Bruttobetrag**; darunter steht jetzt „brutto · … € netto“. Netto wird je Steuersatz aus den Positionen gerechnet (19 %, 7 %, 0 %).
- Summenzeile über der Liste und Kennzahl „Summe offen“ zeigen brutto und netto (Summenzeile richtet sich nach Filter und Suche).
- **OP-Liste › Eingangsrechnungen:** gleiche Anzeige (Rechnungsbetrag laut Beleg brutto, Netto aus den Positionen), Netto steht nicht mehr in der Datumszeile, sondern unter dem Betrag. Summenzeile und „Summe offen“ ebenfalls mit brutto und netto.
- CSV-Export beider Reiter: Spalten **Netto, USt, Brutto** (vorher nur „Betrag“ bzw. „Netto, Betrag“).
- Übersetzungen EN/FR/ES/PT für die neuen Angaben ergänzt. Handy, Tablet und Desktop geprüft (root).

### v13.05 · 20.12.2026 · Hausschrift nur in der Kasse
- Libertad Mono (bzw. die unter Einstellungen › Schriften gewählte Schrift für Artikelnummern, Preise, Status und Eingabefelder) gilt nur noch im Bereich **Kasse** mit Warenkorb und Bezahlen. Dashboard, Kalender und alle anderen Bereiche zeigen wieder Inter. Bons bleiben wie bisher.
- Dashboard: In „Heute“ und „Bis nächsten Sonntag“ überlappt „ganztägig“ den Titel nicht mehr (auch auf dem Handy und in FR/ES/PT). Die Uhrzeitspalte wächst bei längeren Angaben mit.
- Einstellungen › Schriften: Beschreibungen der Bereiche sagen jetzt „in der Kasse“.

### v13.04 · 19.12.2026 · Demodaten bis heute
- Die Demo-Vorgänge reichen jetzt bis **18.12.2026** (vorher 26.11.); heute zeigt wie bisher den Demo-Kassentag im Kassenabschluss. Neu sind **144 Belege B-2026-1742 bis B-2026-1885**: Verkäufe im Verkaufsraum (Adventszeit mit mehr Bekleidung und Zubehör, samstags mehr Betrieb), Sammelrechnungen an Vereine und Firmen, Teileverkäufe an der Werkstattkasse, Weihnachtsmarkt mit der mobilen Kasse (5.12. und 12.12.) und zwei Stornos.
- Werkstatt: 7 neue abgerechnete Aufträge (WA-2026-0028 bis -0034), 2 in Arbeit (-0035, -0036). Abgerechnete Aufträge stehen jetzt mit festem Datum passend zum Beleg (vorher lag der Eingang teils nach der Abrechnung).
- Lager: Wareneingänge BEST-2026-1042 (Zhik) und -1043 (Wassersport Großhandel Nord), Umlagerungen und eine Inventurkorrektur.
- Offene Posten und Mahnungen rechnen mit Stichtag 19.12.2026: ältere Rechnungen sind bezahlt oder gemahnt, die neuen Rechnungen sind offen. Inhalt und Nummern der Vorgänge bis 26.11. sind unverändert, die PDFs auf beleg.zykol.de passen weiter.
- PDFs der neuen Belege für beleg.zykol.de: `beleg-zykol-de-pdfs-v13.04.zip` (Bons als B-…, Rechnungen zusätzlich als R-…). Hochladen macht Marko.

### v13.03 · 19.12.2026 · Eigene Schriften hochladen und zuordnen
- Neuer Reiter **Einstellungen › Schriften**: Betreiber laden eigene Schriftdateien hoch (WOFF2, WOFF, TTF, OTF, je höchstens 3 MB) und legen fest, welche Schrift wo erscheint: **Oberfläche, Überschriften, Artikelnummern, Preise und Summen, Statusanzeigen, Eingabefelder, Bons**. Vorschau je Bereich, „Vorgabe“ je Bereich und „Alles auf Vorgabe“. Vorgabe ist der Stand v13.02.
- Schnitte einer Familie (z. B. Regular und Bold) werden zusammengefasst; Name, Gewicht und Einbettungsrecht kommen aus der Datei. Hinweis, wenn die Datei das Einbetten verbietet.
- Bon-PDF bettet eigene **TTF**-Schriften ein; WOFF/WOFF2/OTF zeigt der Bon, im PDF steht dann Inter. Rechnungen und andere A4-Dokumente behalten ihre Schrift.
- Simuliert: Schriften und Zuordnung liegen nur im Browser (IndexedDB/localStorage). Im Betrieb gehören sie auf den Server. Gleich im neutralen POS v1.42.

### v13.02 · 19.12.2026 · Libertad Mono nur noch gezielt
- **Libertad Mono** nur noch für **Artikelnummern, Preise, Summen, Statusanzeigen** (Status-Pillen, Statusleiste unten), **Eingabefelder** und **Bons** (Kassenbon und Z-Bericht als Bon, auch im PDF). Menü, Überschriften und Fließtext wieder in Inter/Poppins.
- Bon-PDF bettet Libertad Mono ein (`assets/fonts/pdf/ZKLibertadRegular.ttf`, `ZKLibertadBold.ttf`, aus den OTF umgewandelt). Gleich im neutralen POS v1.41.

### v13.01 · 19.12.2026 · Hausschrift Libertad Mono
- Die ganze Oberfläche der Kasse nutzt jetzt **Libertad Mono** (ATK Studio). Die Schrift hat nur Großbuchstaben-Formen, Texte erscheinen deshalb durchgehend in Versalien.
- Belege, Rechnungen, Etiketten und PDFs behalten ihre bisherigen Schriften.
- Schriftdateien: `assets/fonts/libertad-mono-*.woff2` (Kaufschrift, laut Marko im Repo erlaubt). Gleich im neutralen POS v1.40.

### v13.00 · 18.12.2026 · Selbst angelegte Lieferanten überall nutzbar
- Unter **Warenwirtschaft › Lieferanten** neu angelegte Lieferanten erscheinen jetzt auch in **Neue Bestellung**, im **Bestellvorschlag**, bei **Neuer Artikel** und in der **Eingangsrechnung** – mit ihrem Einkaufsrabatt (EK) und Zahlungsziel (Fälligkeit). Vorher kannte nur die Lieferantenliste sie.
- **Neue Bestellung** ohne Lieferant: Hinweis statt „Lieferzeit — · undefined“. Lieferanten-Übersicht: Ø Einkaufsrabatt „—“ statt „NaN %“, wenn kein Lieferant da ist.
- Neuer Hinweistext in EN/FR/ES/PT. (Die Prüfung ungültiger Annahmen in der Liquidität kam schon mit dem v12.99-Nachtrag.)
- Wie bisher nur im Browser-Zustand (nach Neuladen weg). Gleich im neutralen POS v1.39.

### v12.99 · 18.12.2026 · Liquiditäts-Dashboard
- Neuer Reiter **Dashboard › Liquidität** (ohne Dashboard-Recht als eigener Menüpunkt): liquide Mittel heute, erwartete Zu- und Abflüsse und Prognose für **30, 60 oder 90 Tage**.
- Kennzahlen: liquide Mittel heute (Bank + Bargeld der aktiven Kasse wie im Kassenabschluss), Zuflüsse, Abflüsse, Stand am Ende des Zeitraums, tiefster Stand. Rote Warnung, wenn der Stand unter die **Reserve** fällt, mit Datum.
- **Verlauf je Woche**: Zuflüsse und Abflüsse als Balken, Stand als Linie, Reserve gestrichelt (am Handy seitlich wischbar).
- **Fälligkeiten**: Raster überfällig / bis 7 / 8–30 / 31–60 / 61–90 Tage je Quelle mit Summen und Saldo.
- Quellen: offene **Kundenrechnungen** (OP-Liste), Restzahlungen offener **Kundenbestellungen**, erwarteter **Ladenumsatz** (Ø der letzten 4 Wochen, bar und Karte), offene **Eingangsrechnungen**, **Bestellobligo** (bestellte Ware ohne Eingangsrechnung, fällig nach Liefertermin + Zahlungsziel) und **regelmäßige Zahlungen** (Miete, USt, Versicherungen, Löhne). Lieferantenseite nur mit Modul Lager & Bestand.
- **Erwartete Zahlungen**: Liste mit Suche und Filtern (Zuflüsse, Abflüsse, überfällig), **Öffnen** springt in OP-Liste, Bestellung oder Lieferantenbestellung. **Planung als CSV**.
- **Annahmen**: Kontostand Bank, Reserve, Ladenumsatz je Woche (ein/aus), überfällige Kundenzahlungen ein/aus und regelmäßige Zahlungen mit Betrag und Tag im Monat.
- Neue Rechte unter Einstellungen › Benutzer: **Liquidität einsehen** und **Liquiditätsplanung bearbeiten** (beide Admin, Filialleitung).
- Ungültige Eingaben bei den Annahmen werden rot markiert und erklärt (Betrag zählt als 0 € bzw. Zahlung fällt weg, Monatstag außerhalb 1–31). Die Rückfrage bei **Beispielwerte** bestätigt mit **Zurücksetzen**.
- Simuliert: Kontostand und regelmäßige Zahlungen sind Beispielwerte (keine Bankanbindung), gespeichert nur im Browser. Überfällige Posten werden für heute eingeplant.

### v12.98 · 18.12.2026 · Eingangsrechnungen zu Lieferantenbestellungen
- In **Bestellungen › Lieferantenbestellungen** hat jede aufgeklappte Bestellung den Block **Eingangsrechnungen** mit allen gebuchten Rechnungen (Format, Fälligkeit, Status) und dem Knopf **Eingangsrechnung erfassen**.
- Drei Wege: **E-Rechnung** (XRechnung als XML in UBL oder CII, ZUGFeRD/Factur-X als PDF mit eingebetteter XML), **PDF-Rechnung** und **Scan / Foto** (am Handy oder iPad direkt fotografieren). Jeder Weg hat **Beispiel verwenden** für Vorführungen.
- E-Rechnung: Nummer, Daten, Lieferant, USt-IdNr., Bestellbezug, Positionen und Summen kommen aus der XML und sind gesperrt. Eine Prüfung zeigt fehlende Pflichtangaben und Summenfehler. Steckt in einer PDF keine XML, wird sie automatisch als PDF-Rechnung erfasst.
- PDF und Scan: Rechnungsnummer, Datum, Fälligkeit, Positionen (Bezeichnung, Art.-Nr., Menge, EK netto, USt) und der Rechnungsbetrag laut Beleg lassen sich korrigieren, Positionen hinzufügen und entfernen. Gebucht wird erst, wenn die Positionen den Rechnungsbetrag ergeben. Jede Korrektur steht mit altem und neuem Wert im Verlauf; gebuchte PDF/Scan-Rechnungen lassen sich bis zur Zahlung **korrigieren**.
- Abgleich mit der Bestellung: mehr berechnet als offen, abweichender Preis, nicht bestellter Artikel. Buchen geht trotzdem, die Rechnung bekommt die Marke **Abweichung**. Doppelte Rechnungsnummern beim selben Lieferanten werden abgelehnt.
- **OP-Liste** hat die Reiter **Kundenrechnungen** und **Eingangsrechnungen**. Eingangsrechnungen mit Kennzahlen (offen, überfällig, fällig in 7 Tagen), Filtern, Suche, CSV, **Rechnung ansehen**, **Zur Bestellung** und **Zahlung erfasst**.
- Neue Rechte unter Einstellungen › Benutzer: **Eingangsrechnungen erfassen** (Admin, Filialleitung, Einkauf), **Eingangsrechnungen in der OP-Liste sehen** und **Eingangsrechnungen bezahlen** (beide Admin, Filialleitung). Wer nur das zweite Recht hat, sieht die OP-Liste nur mit Eingangsrechnungen. Die Rechte hängen am Modul Lager & Bestand.
- Steuer: Lieferanten mit Sitz im Ausland ohne deutsche USt (Hinweis innergemeinschaftlicher Erwerb bzw. Einfuhr), Inland 19 %.
- Simuliert: Die Texterkennung bei PDF und Scan liest den Beleg nicht wirklich, sondern belegt die Werte aus der Bestellung vor (beim Scan ist zur Vorführung ein Preis „unsicher“ falsch gelesen). Dateien bleiben im Browser; nach dem Neuladen sind neu erfasste Rechnungen weg. Das Einlesen der XML aus XRechnung- und ZUGFeRD-Dateien ist echt.

## November 2026

### v12.97 · 09.12.2026 · Schnellerer Start
- React, QR-Bibliothek, Startschriften und Logo werden sofort beim Seitenaufruf parallel geladen statt erst nach dem Start der Laufzeit.
- Alle Programmteile und Bibliotheken tragen einen Inhalts-Hash in der Adresse: Unveränderte Dateien bleiben nach einem Update ein Jahr im Browser-Cache, nur geänderte werden neu geladen.

### v12.96 · 04.12.2026 · Newsletter über Brevo
- Neuer Einstellungsreiter **Newsletter (Brevo)**. Die Kasse hält weiter fest, wer wann eingewilligt hat (DSGVO-Nachweis). Versand, Abmeldelink und Double-Opt-in laufen bei Brevo.
- **Brevo-Verbindung:** API-Schlüssel eintragen (beginnt mit „xkeysib-“) und **Verbindung testen**. Für Vorführungen gibt es **Beispielschlüssel**. Dazu Liste in Brevo, Absendername, Absender-E-Mail und die ID der Double-Opt-in-Vorlage.
- **Abgleich in beide Richtungen:** Kunden mit Einwilligung kommen auf die Brevo-Liste, Abmeldungen aus der Kasse werden dort abgemeldet, und Abmeldungen über den Link im Newsletter kommen in die Kundenakte zurück (Eintrag im Newsletter-Verlauf, Benutzer „Brevo“). Mit **Automatisch: An** geht jede geänderte Einwilligung sofort an Brevo, sonst über **Jetzt abgleichen**. Kacheln zeigen Kunden mit Einwilligung, offene Änderungen und den letzten Abgleich, darunter ein Protokoll.
- Die **Feldzuordnung** zeigt, welche Kundendaten an Brevo gehen (keine Umsätze, keine Belege). Die Kundenakte hat die Zeile **Brevo** mit dem Stand des Abgleichs.
- Unter Einstellungen › Module als **Newsletter (Brevo)** abschaltbar.
- Simuliert: Im Prototyp geht nichts an Brevo und der API-Schlüssel wird nicht gespeichert. Beim ersten Abgleich meldet Brevo zur Vorführung eine Abmeldung (Clara Tietjen, K-1476). Im Betrieb ruft der Server die Brevo-API auf, der Schlüssel liegt nie im Browser.

### v12.95 · 30.11.2026 · QR-Etikettendrucker Zebra ZD411t, ein Format 51 × 25 mm
- Unter **Einstellungen › Drucker** ist der QR-Etikettendrucker jetzt ein **Zebra ZD411t** (Thermotransfer von der Rolle, 300 dpi, LAN) statt des Brother PT-P950NW. Ein zweiter ZD411t steht im **Lager**.
- Ein Etikettenformat für Paddel, Boote und Lager: **51 × 25 mm** Polyester mit Harzband, wasserfest (Standardrolle 2 × 1 Zoll). Der eigene Lagerdrucker mit 57 × 32 mm ist entfernt.
- QR-Etiketten drucken und die PDF-Vorschau nutzen das neue Format; der QR-Code ist etwas größer (21 mm).
- Simuliert: Der Prototyp druckt weiter über den Druckdialog bzw. die PDF-Vorschau, nicht direkt an den Zebra.

### v12.94 · 30.11.2026 · Lieferung an DHL-Packstation schaltbar
- Neuer Schalter **Lieferung an DHL-Packstation** unter **Einstellungen › Versand**, Standard **aus**. Aus: Beim Versandauftrag sind nur Hausanschrift und DHL-Postfiliale wählbar. An: zusätzlich „DHL Packstation“ mit Packstation-Nummer und DHL-Postnummer.
- Anlass: Beim Demo-Auftrag **V-1030** lehnte die DHL-Sandbox das Etikett ab („Die verwendete Postnummer ist nicht gültig“), weil er an eine DHL-Packstation mit ausgedachter Postnummer ging. V-1030 hat jetzt eine normale Hausanschrift.
- Lehnt DHL eine Postnummer ab, sagt der Hinweis jetzt, dass im Auftrag die echte Postnummer des Empfängers stehen muss.
- Das ist ein anderer Schalter als „Packstation“ aus v12.93 (Packplatz im Laden).

### v12.93 · 30.11.2026 · Packstation ein- und ausschaltbar
- Neuer Schalter **Packstation** unter **Einstellungen › Versand** (wer Versanddienstleister konfigurieren darf) und unter **Einstellungen › Module** (root).
- **An** (Standard bei Kanu): Im Menü gibt es den eigenen Bereich **Packstation** mit Pickliste, Artikel-Scan, Verpackung, „Paket fertig“ und Etikettdruck. Der bisherige Reiter „Kommissionieren & Packen“ im Versand entfällt dafür; „Zur Packstation“ und die Kachel „Zu packen“ führen in den neuen Bereich.
- **Aus** (für Läden ohne Packplatz): kein Packschritt. Im Versandauftrag Verpackung wählen und **Gepackt – Etikett erstellen und drucken** antippen; die Etikett-Vorschau geht schon vorher. Die Pickliste steht dann unter „Aufträge“.
- Die Einstellung gilt je Browser (wie alle Module).

### v12.92 · 30.11.2026 · Mahnung per E-Mail
- In der **OP-Liste** steht neben „… drucken“ jetzt **Per E-Mail senden**. Es öffnet ein Fenster mit Empfänger, Betreff und Text; die Mahnung hängt als PDF an (**Ansehen** zeigt sie).
- Die E-Mail-Adresse des Kunden ist vorbelegt (allgemeine E-Mail, sonst die E-Rechnungs-Adresse). Fehlt sie, erscheint ein Hinweis und die Adresse lässt sich eintragen. **Senden** geht erst mit gültiger Adresse.
- Nach dem Senden zeigt die Zeile „… per E-Mail am …“ und im Verlauf, an wen sie ging. Die Mahnstufe zählt wie bei einer gedruckten Mahnung weiter; Mahnsperre gilt auch hier.
- Simuliert: Im Prototyp geht keine E-Mail raus, die Mahnung wird nur in der Liste vermerkt (bis zum Neuladen).

### v12.91 · 30.11.2026 · Angebot als PDF
- Fehler behoben: **PDF erzeugen** in der Angebotsvorschau zeigte nur die Meldung „… .pdf erzeugt und im Kundenordner abgelegt“, erzeugte aber kein PDF. Auf dem iPad lag die Meldung hinter der Vorschau, der Knopf wirkte deshalb tot.
- Der Knopf öffnet jetzt die PDF-Vorschau des Angebots (A4, wie bei Rechnungen) mit **PDF speichern** und **In neuem Tab**. Das PDF ist immer hell, auch im Dunkelmodus.
- Simuliert: Das PDF wird nicht im Kundenordner abgelegt, sondern nur angezeigt bzw. gespeichert.

### v12.90 · 30.11.2026 · Kunden bearbeiten
- In der Kundenliste steht in jeder Zeile der Knopf **Bearbeiten** (vorher nur ein kleines Stift-Symbol am rechten Rand). Auf dem Tablet bleibt er rechts stehen, auch wenn die Tabelle seitlich scrollt.
- Die Kundenakte hat oben neben dem Schließen-Knopf ebenfalls **Bearbeiten**. Es öffnet dasselbe Fenster wie beim Anlegen, mit allen gespeicherten Werten: Anschrift, Lieferadresse, Rabatt, Zahlungsart, E-Rechnung, Leitweg-ID und Newsletter.
- Nach **Kunde speichern** zeigt die Akte die neuen Daten. Recht: „Kunden verwalten“ (wie beim Anlegen). Den Rabatt ändern weiterhin nur Benutzer mit „Rabatt gewähren“.
- Simuliert: Wie alle Kundenänderungen gilt die Änderung nur bis zum Neuladen.

### v12.89 · 28.11.2026 · EAN-Feld am Artikel
- Jeder Artikel hat jetzt das Feld **EAN / GTIN**. Es steht in der Artikelkarte unter der Artikelnummer und im Fenster **Neuer Artikel**.
- Unter **Artikel & Bestand** lässt sich die EAN in der Artikelkarte ändern oder entfernen (Feld **EAN / GTIN**, **Übernehmen** oder Enter). Recht: „Artikel & Bestände pflegen“.
- Die Kasse prüft beim Speichern: nur Ziffern, 8, 12, 13 oder 14 Stellen, richtige Prüfziffer, keine EAN doppelt. Führende Nullen bleiben erhalten.
- Scannen und Suchen finden Artikel über die EAN: Kasse, Artikel & Bestand, Inventur, Packstation, Angebote, Werkstatt-Teile und Einkauf. Eine 12-stellige UPC und dieselbe Nummer mit führender Null gelten als gleich.
- **Einstellungen > Barcode-Scanner** zeigt unter „Letzte Scans“ jetzt die echten EAN-Scans der Sitzung statt fester Beispiele.
- Demodaten: Alle Waren haben eine interne EAN-13 mit Präfix 20 (Ladennummer, keine echte Hersteller-EAN). Dienstleistungen wie „Lieferung“ haben keine EAN.
- Simuliert: Wie alle Artikeländerungen gilt eine geänderte EAN nur bis zum Neuladen.

### v12.88 · 28.11.2026 · Etikett direkt an der Packstation
- Fehler behoben: Nach „Paket fertig“ sprang die Packstation zum nächsten Auftrag. Der Knopf „Weiter zum Etikett“ war damit weg, und an der Packstation selbst ließ sich kein Etikett drucken.
- Der gepackte Auftrag bleibt jetzt an der Packstation stehen. Dort stehen Versandart und der Knopf **Etikett erstellen und drucken**. Bei DHL legt er die Sendung in der DHL-Sandbox an und öffnet das PDF von DHL gleich zum Drucken.
- Danach zeigt die Packstation die Sendungsnummer und **Etikett drucken** (öffnet das Etikett noch einmal). Die Verpackung lässt sich dann nicht mehr ändern.
- Fehlt etwas an der Anschrift, steht der Hinweis an der Packstation und der Etikett-Knopf fehlt. **Auftrag öffnen (Versandart, Services)** führt wie bisher in den Auftrag, z. B. für DHL-Services.
- ⚠️ Getestet mit nachgebildeter DHL-Antwort. Die echte DHL-Sandbox ist nur vom Webspace aus erreichbar.

### v12.87 · 27.11.2026 · Newsletter-Schalter bei Kunden
- Im Fenster **Kunde bearbeiten** / **Neuer Kunde** gibt es den Schalter **Newsletter**. Ist er an, wählt man darunter, wie die Einwilligung erteilt wurde: Im Laden (schriftlich), Online-Formular (Double-Opt-in), Per E-Mail oder Telefonisch.
- Beim Speichern werden Einwilligung und Abmeldung mit Datum, Uhrzeit und Benutzer festgehalten (Nachweis nach DSGVO). Das Fenster zeigt den Stand („Eingewilligt am …“, „Abgemeldet am …“) und alle Änderungen.
- Ohne gültige E-Mail-Adresse lässt sich der Newsletter nicht einschalten.
- Die Kundenakte zeigt die Zeile **Newsletter** („Ja, seit … · Weg“ oder „Nein, abgemeldet am …“) und darunter den **Newsletter-Verlauf**.
- In der Kundenliste steht bei Kunden mit Einwilligung ein Kennzeichen „Newsletter“. Der neue Filter **Newsletter (n)** zeigt nur diese Kunden, und **Newsletter-Liste (CSV)** lädt Kundennummer, Name, Ansprechpartner, E-Mail, Datum und Weg der Einwilligung herunter. Archivierte Kunden sind nicht dabei.
- Demodaten: 6 Kunden mit Einwilligung, 2 abgemeldete.
- ⚠️ Wie alle Kundenänderungen im Prototyp bleiben Einwilligungen nur bis zum Neuladen der Seite erhalten. Ein Versand an einen Newsletter-Dienst gibt es nicht.

### v12.86 · 27.11.2026 · Barzahlungen im Kassenabschluss
- Im Kassenabschluss heißt der erste Reiter jetzt **1 · Zahlungen**. Er zeigt neben Karte und PayPal einen eigenen Bereich **Barzahlungen** mit jeder Barzahlung des Tages (Uhrzeit, Beleg, Artikel, Betrag).
- Für Bar gibt es dort kein Feld für einen Tagesbericht. Das Bargeld wird weiter im Schritt „2 · Bargeld zählen“ gezählt.
- Bei geteilter Zahlung steht in jeder Liste nur der Teil dieser Zahlart, markiert mit „Teilzahlung“. Vorher stand in der Karten- oder PayPal-Liste der ganze Belegbetrag.

### v12.85 · 27.11.2026 · Beliebig viele Optionen je Rubrik
- Unter Artikel › Rubriken › Auswahl kann eine Warengruppe jetzt mehr als zwei Optionen haben. Mit **+ Weitere Option** kommt eine weitere dazu, mit „— keine —“ fällt sie wieder weg. Jede Option kann je Rubrik nur einmal gewählt werden.
- Am Artikel (Varianten) erscheint für jede zugeordnete Option eine eigene Zeile mit Werten. Die Varianten sind alle Kombinationen, z. B. Länge × Schafthärte, jede mit eigenem Bestand und Lagerplatz.
- Kommt an einem Artikel eine neue Option dazu, wandert der Bestand der bisherigen Variante auf die passende neue (z. B. „210 cm“ → „210 cm · weich“). Bestehende Farben und Größen bleiben unverändert.
- In der Kasse wählt man im Ausführungsdialog je Option einen Wert. Warenkorb, Beleg, Angebot, Bestellung beim Lieferanten und Umlagerung zeigen die ganze Variante.
- Demodaten: Paddel haben als dritte Option „Schafthärte“, der Jantex Beta 810 hat 5 Längen × 3 Schafthärten.
- Die Zuordnung der Optionen wird weiter nur im Browser gespeichert. Wer die Optionen schon einmal geändert hat, sieht die neue Paddel-Option erst, wenn er sie unter Rubriken selbst zuordnet.

### v12.84 · 27.11.2026 · Sondertage bei den Öffnungszeiten
- Unter Einstellungen › Firma & Kasse › Öffnungszeiten gibt es das neue Feld **Sondertage**. Man trägt einen Tag pro Zeile ein, zum Beispiel „24.12. 9–12 Uhr“ oder „31.12.2026 geschlossen“.
- Steht keine Jahreszahl dabei, gilt der Eintrag jedes Jahr. Zeilen in einer anderen Form werden nicht beachtet.
- Bestellbeleg und Abholschein nennen im Fuß die Sondertage der nächsten 30 Tage.
- Vorbelegt sind der 24.12. und der 31.12. mit jeweils 9–12 Uhr.

### v12.83 · 27.11.2026 · Öffnungszeiten je Wochentag
- Die Öffnungszeiten haben jetzt ein Feld für jeden Wochentag von Mo bis So. Bisher gab es drei Felder: Mo–Fr, Sa und So.
- Mittagspausen lassen sich eintragen („9–13, 14–18 Uhr“), ebenso „geschlossen“.
- Im Fuß von Bestellbeleg und Abholschein werden Tage mit gleichen Zeiten zusammengefasst, zum Beispiel „Mo–Fr 9–18 Uhr · Sa 9–14 Uhr“. Geschlossene Tage stehen dort nicht.
- Ein bisher gespeicherter Wert für Mo–Fr wird für Montag bis Freitag übernommen.

### v12.82 · 27.11.2026 · OP-Liste: Mahnstufe von Hand, Mahnsperre
- In jeder Zeile der OP-Liste lässt sich die **Mahnstufe** wählen: Automatisch, Keine Mahnung, 1. Mahnung, 2. Mahnung oder Letzte Mahnung. Eine von Hand gesetzte Stufe gilt bis zur nächsten gedruckten Mahnung. Danach rechnet die Liste wieder selbst.
- Mit der **Mahnsperre** wird eine Rechnung nicht gemahnt, und der Mahnknopf verschwindet. Dazu gibt es einen neuen Filter „Mahnsperre“ und eine eigene Spalte in der CSV.
- Jede Änderung wird mit Datum, Uhrzeit und Benutzer protokolliert. Die letzte Änderung steht unter der Zeile, die ganze Liste erscheint beim Darüberfahren.
- Ändern darf, wer das Recht „Transaktionsstatus ändern“ hat.

### v12.81 · 27.11.2026 · Storno ohne GiroCode und Dankessatz
- Auf Stornorechnungen und Stornobelegen stehen „Online bezahlen“ (GiroCode) und „Vielen Dank für Ihren Einkauf!“ nicht mehr.
- Die Stornorechnung erklärt stattdessen: „Diese Stornorechnung hebt Rechnung R-… vollständig auf. Ein bereits gezahlter Betrag wird erstattet.“
- Die PDFs der 5 Demo-Stornos für beleg.zykol.de wurden neu erzeugt.

### v12.80 · 27.11.2026 · Feste Demo-Vorgänge, Stornorechnung
- Die Demo-Vorgänge aus v12.77 (B-2026-1501 bis B-2026-1741) enden jetzt fest am 26.11.2026 und wandern nicht mehr mit dem heutigen Datum mit. Damit passen sie dauerhaft zu den PDFs auf beleg.zykol.de.
- Wird eine Rechnung storniert, druckt die Kasse eine **Stornorechnung** mit „Storno zu Rechnung R-…“, Stornodatum und eigenem Hinweistext, ohne Zahlungsziel. Bisher kam eine normale Rechnung mit Minusbetrag heraus.

### v12.79 · 27.11.2026 · Etikett-Vorschau aus der DHL-Sandbox
- Die Etikett-Vorschau zeigt jetzt das Original-PDF aus der DHL-Sandbox. Dafür wird eine Sendung angelegt und gleich wieder storniert.
- DHL läuft immer über die Sandbox. Den Modus „Simuliert“ gibt es für DHL nicht mehr.
- Hat eine ältere Demo-Sendung noch kein PDF, holt „Etikett drucken“ das Etikett in der Sandbox nach.
- Ist die Sandbox nicht erreichbar, erscheint eine klare Meldung statt eines selbst gebauten Ersatzetiketts.
- Bei UPS, DPD und Retourenlabel ändert sich nichts, sie bleiben Nachbildungen.

### v12.78 · 27.11.2026 · Optionen je Warengruppe
- Optionen wie Farbe, Größe, Schuhgröße, Westengröße, Rumpfgröße, Blattfläche, Paddellänge oder Schafthärte werden zentral unter Artikel › Rubriken › Optionen gepflegt, jeweils mit Name und Werten.
- Jede Rubrik bekommt bis zu zwei Optionen. Sie bilden die erste und zweite Variantenachse.
- Unter Artikel › Varianten kommen die Überschriften aus der Option. Werte wählt man im Auswahlfeld, oder man übernimmt mit „Alle“ die ganze Liste.
- Kasse und Artikelliste zeigen die Optionsnamen, zum Beispiel „Farbe · Rumpfgröße“.
- Paddel haben jetzt die Achsen Blattfläche und Paddellänge. Die Demo-Farbe „Carbon Schwarz“ ist entfernt.
- ⚠️ Die Optionen werden nur im Browser des Geräts gespeichert.

### v12.77 · 27.11.2026 · Demodaten der letzten 6 Wochen
- Rund 240 Verkäufe an Ladenkasse, Werkstatt und Mobilkasse. Jede Rechnung hat einen Kunden, TSE-Angaben und die Steuer je Position.
- 5 Stornos mit eigenem Gegenbeleg. Das Original steht im Journal als „Storniert“.
- Offene und gemahnte Rechnungen (Mahnstufen 1–3) in der OP-Liste.
- 11 neue Werkstattaufträge mit Fremdgeräten, 9 davon abgerechnet.
- 7 gelieferte Lieferantenbestellungen mit Wareneingang und rund 400 Lagerbewegungen.
- Der Kassenabschluss berechnet die Vortage aus diesen Belegen.
- Seit v12.80 liegt das Ende der Demodaten fest auf dem 26.11.2026.

### v12.76 · 27.11.2026 · Versandpreise je Versandart
- Unter Einstellungen › Versand (und Versand › Dienstleister) hat jede aktive Versandart zwei Felder: „Uns kostet (€ netto)“ und „Kunde zahlt (€ brutto)“. Darunter steht der Aufschlag bzw. Zuschuss.
- Vorbelegt sind zum Beispiel DHL Paket mit 5,49 € (uns) und 7,99 € (Kunde) sowie Kleinpaket mit 3,69 € und 4,99 €.
- Der Versandauftrag zeigt bei jeder Versandart unseren Preis und darunter in Grün den Kundenpreis.
- In der Kasse gibt es die freie Position „Versand“ mit Kundenpreis und wählbarer Versandart. Den Betrag kann man noch ändern.
- Bei einer Bestellung mit Art „Versand“ wird der Kundenpreis als Versandkosten eingetragen, wenn das Feld leer ist.

### v12.75 · 27.11.2026 · Kassenabschluss: Balken unter den Listen
- Der Soll/Ist-Balken beim Bargeldzählen steht jetzt unter den Schein- und Münzlisten. Bisher schwebte er beim Scrollen über der Scheinliste, vor allem in Safari.

### v12.74 · 27.11.2026 · DSFinV-K-Export, Kassenabschluss an fiskaly (simuliert)
- Unter Einstellungen › TSE lädt „DSFinV-K exportieren (ZIP)“ den Export herunter (20 Tabellen plus index.xml). „Exportprotokoll“ zeigt die Kennzahlen des tatsächlich erzeugten Exports.
- Unter Einstellungen › Datenbank & Backup erzeugt „DSFinV-K (Zeitraum)“ denselben Export.
- Beim Kassenabschluss wird der Abschluss an fiskaly „übertragen“ (simuliert). Status und Closing-ID stehen im Z-Bericht.

### v12.73 · 27.11.2026 · Kassenbelege nach KassenSichV (TSE simuliert)
- Der **Bon** zeigt alle TSE-Angaben im Klartext (Transaktionsnummer, Signaturzähler, Beginn und Ende, Seriennummern, Signatur) und einen TSE-QR-Code nach DSFinV-K. Bei TSE-Ausfall steht ein Hinweis darauf.
- Die **Rechnung** bekommt einen TSE-Kasten mit QR-Code, weil bei Kauf auf Rechnung kein Bon gedruckt wird.
- **Steuer je Position** (19, 7 oder 0 %) auf Bon, Rechnung, Transaktionsdetail und E-Rechnung. Bei der freien Position wählt man den Steuersatz, Gutscheinverkäufe sind nicht steuerbar.
- **Storno** erzeugt einen eigenen Gegenbeleg mit neuer Nummer und Minusbeträgen. Das Original bleibt unverändert, der Stornobeleg wird gedruckt.
- Die Rückgabe nennt den Ursprungsbeleg.
- Unter Einstellungen › TSE gibt es „TSE-Ausfall simulieren“. Mit „Kasse ohne TSE sperren“ sind bei Ausfall weder Verkauf noch Storno möglich.
- Der **Z-Bericht** (Bon und A4) zeigt Umsatz nach Steuersatz, Storni, Retouren, Gutscheine, jede Entnahme einzeln, den Belegnummernbereich und die TSE-Angaben.
- Behoben: Nach einem Storno ließen sich die Einstellungen nicht mehr öffnen.

### v12.72 · 27.11.2026 · Mahnung als Dokumentvorlage
- „Mahnung drucken“ in der OP-Liste erzeugt jetzt ein PDF im Stil von Rechnung und Bon: Logo, Briefkopf und Fußzeile aus „Firma & Kasse“, Anschreiben je Stufe (Zahlungserinnerung, 1. und 2. Mahnung, letzte Mahnung), Tabelle der offenen Rechnung, Zahlungsfrist und GiroCode.
- Unter Einstellungen › Dokumentvorlagen gibt es die neue Kachel „Mahnung“ mit Vorschau.

### v12.71 · 27.11.2026 · Zusammenführung von Mac-Zweig und GitHub
Bis hierhin gab es zwei Versionslinien mit denselben Nummern v12.66–v12.70: Markos Mac-Zweig (abgezweigt von v12.65) und den Stand auf GitHub. v12.71 vereint beide. Basis ist Markos v12.70. Was die einzelnen Stände enthalten, steht unten bei v12.66 bis v12.70.

---

### Mac-Zweig v12.67–v12.70 (Markos Mac, abgezweigt von v12.65)

⚠️ Diese vier Versionen wurden auf dem Mac gebaut und nie einzeln auf GitHub eingecheckt. Ein genaues Datum fehlt. Der Inhalt stammt aus der Beschreibung von v12.71.

**Mac v12.70 · Personal & Organisation**
- Neuer Bereich mit „Mein Bereich“, Urlaubskalender, Krankheit & Vertretung, Schichtplanung, Geräte- und Kassenbindung, Filialen und Anlagevermögen.

**Mac v12.69 · Angebote, Verkaufte Artikel, Werkstatt-Einstellungen**
- Angebote mit Kundendaten, Varianten und Sonderrabatt.
- Neue Ansicht „Verkaufte Artikel“.
- Neuer Einstellungsreiter „Werkstatt“.

**Mac v12.68 · Einkauf & Lager**
- Einkauf & Lager mit Varianten, Zusatzbedarf, Umlagerung, Lieferantenkontakten und Auftragsbestätigung.

**Mac v12.67 · OP-Liste, Versand, Kundenbestellungen, Kasse**
- Neue OP-Liste der offenen Posten.
- Versand mit Picker, Pickliste und eigener Auslieferung.
- Kundenbestellungen.
- Kasse mit Teilzahlung, Cashback und Retoure.

### GitHub-Zweig v12.66–v12.68

**GitHub v12.68 · 27.11.2026 · Anmeldung: root als Kachel**
- Der Knopf „Als root einloggen“ und der Hinweistext darunter sind weg. root ist die letzte Kachel unter „1. Person wählen“ (PIN 1337).
- Alle anderen Demo-Benutzer melden sich mit PIN 1234 an. Die root-PIN gilt bei ihnen nicht mehr.
- Bei falscher PIN steht nur noch „PIN nicht erkannt.“
- ⚠️ Diese Version wurde nicht einzeln gemergt (PR #11 geschlossen), sie steckt in v12.71.

**GitHub v12.67 · 25.–27.11.2026 · E-Rechnungsdaten an Kunde und Kasse**
- Am Kunden lässt sich das Rechnungsformat wählen: Automatisch, ZUGFeRD, XRechnung oder PDF/A.
- Beim Kauf auf Rechnung wählt man in der Kasse das Format (Vorgabe vom Kunden) und trägt Leitweg-ID bzw. Käuferreferenz (bei XRechnung Pflicht), Bestellnummer, Vertragsnummer, Vergabe-/Losnummer und Leistungsdatum ein. Die Angaben stehen auf der Rechnung und in der XML.
- Alle Demo-Rechnungen haben jetzt einen Kunden und damit eine E-Rechnung. Werkstatt-Rechnungen tragen die richtige Rechnungsnummer und die XML.
- ⚠️ Der erste Teil wurde am 25.11. ohne Versionsnummer gemergt. Die Demo-Rechnungen (PR #10) kamen nur über v12.71 dazu.

**v12.66 · 25.11.2026 · PDFs mit echtem Text**
- Alle PDFs der Kasse (Bon, Rechnung, Listen, Werkstatt-Belege, Z-Bericht, Paketlabel, QR-Etiketten) enthalten echten Text statt Seitenbildern. Sie sind durchsuchbar, kopierbar, schärfer und etwa 3- bis 5-mal kleiner.
- Jedes PDF ist als PDF/A-3b aufgebaut.
- ZUGFeRD-Kunden bekommen die factur-x.xml, XRechnung-Kunden die xrechnung.xml im Rechnungs-PDF, auch beim normalen Rechnungsdruck.
- Das Paketlabel ist jetzt maßstabsgetreu.

---

### v12.65 · 23.11.2026 · Z-Bericht A4: Zählprotokoll
- Das Zählprotokoll im A4-Z-Bericht steht unten über die ganze Breite (3 Stückelungen je Zeile).
- Es bleibt beim Seitenumbruch zusammen und trägt Z-Nummer und Datum. Ein normaler Tag passt auf eine Seite.

### v12.64 · 21.11.2026 · Kassenabschluss: neues Druckbild, Umsatz nach Rubrik
- Der Z-Bericht als Bon (80 mm) sieht aus wie der Kassenbeleg: Logo, gestrichelte Trenner, umbrochene Begründung, zwei Unterschriftszeilen.
- Der Z-Bericht als A4 sieht aus wie die Rechnung: vier Kennzahlen, Abgleich als Tabelle Kasse/Bericht/Differenz, Zählprotokoll, Unterschriftsfelder.
- Der Kassenabschluss zeigt den Umsatz nach Rubrik (Warengruppe), auch im Z-Bericht. Werkstatt-Belege erscheinen als „Werkstatt“.
- Behoben: A4-PDFs hatten manchmal eine leere Folgeseite.

### v12.63 · 21.11.2026 · GiroCode mit Test-IBAN
- Statt der ungültigen Demo-IBAN steht die gültige Muster-IBAN DE89 3704 0044 0532 0130 00 im System. Dadurch erscheint der GiroCode „Online bezahlen“ auf offenen Rechnungen.
- Die Rechnung kennzeichnet ihn als Test („bitte nicht überweisen“, Verwendungszweck „TEST …“).

### v12.62 · 21.11.2026 · Bedienungsanleitung aktualisiert
- Neues Kapitel „Inventur & Import“.
- Ergänzt wurden: Versand- und Werkstattauftrag aus Angeboten, Module (nur root), DHL Kleinpaket, QR-Code nur auf dem Bon, GiroCode auf offenen Rechnungen, Wetter-Standort je Kasse und Folgen ausgeschalteter Module.
- Alle Ergänzungen gibt es in DE, EN, FR, ES und PT.

### v12.61 · 21.11.2026 · GiroCode auf offenen Rechnungen
- „Rechnung online abrufen“ steht nur noch auf dem Kassenbon, nicht mehr auf der Rechnung.
- Offene Rechnungen (Zahlart Rechnung) tragen einen GiroCode „Online bezahlen“ mit IBAN, Betrag und Rechnungsnummer.

### v12.60 · 21.11.2026 · DHL-Testetikett
- Unter Einstellungen › Versand › DHL-Sandbox legt der Knopf „Testetikett erstellen“ eine Probesendung im gewählten Format an, storniert sie sofort und öffnet das PDF.

### v12.59 · 21.11.2026 · DHL-Etikettformate, Kleinpaket
- In der DHL-Sandbox ist das Etikettformat wählbar (A4, Thermo 103 × 199/150 mm, Laser, 100 × 70 mm). Das PDF kommt unverändert von DHL. Standard ist der DHL-Aufkleber A5 (910-300-700).
- DHL Kleinpaket ist über die neue Verpackung „Kleinpaket-Karton“ (35 × 25 × 8 cm) wählbar. 100 × 70 mm gibt es nur mit Kleinpaket.
- Der Verbindungstest prüft den Zugang und die Absenderadresse getrennt und meldet eine unbekannte Absenderadresse verständlich.

### v12.58 · 21.11.2026 · Einstellungen umbenannt, Versand vorne, DHL-Sandbox
- „Shop“ heißt jetzt „Firma & Kasse“, „Shop & Lagerorte“ heißt „Lagerorte & Standorte“.
- Der neue Reiter „Versand“ steht in den Einstellungen ganz vorne, mit Karten für die Dienstleister.
- Dienstleister lassen sich auf Aktiv oder Inaktiv stellen. Von Haus aus ist nur DHL aktiv.
- DHL lässt sich echt über die DHL-Sandbox anbinden: Verbindung testen, Etikett erstellen, Storno. Der Live-Betrieb ist gesperrt.
- Neues Anleitungskapitel „Versanddienstleister anbinden“ in fünf Sprachen.

### v12.57 · 17.11.2026 · Werkstattauftrag aus Angebot
- Bei einem angenommenen Angebot wählt man zwischen „Versandauftrag anlegen“ und „Werkstattauftrag anlegen“.
- Der Werkstattauftrag (WA-Nummer) übernimmt die Angebotspositionen als Voranschlag und den Angebotsbezug. Arbeitszeiten trägt man von Hand ein.

### v12.56 · 17.11.2026 · Auftrag aus Angebot
- Ein angenommenes Angebot hat den Knopf „Auftrag anlegen“. Er erzeugt einen offenen Versandauftrag (V-Nummer) mit Kunde, Anschrift und Positionen. Das Angebot zeigt danach die Auftragsnummer.

### v12.55 · 13.11.2026 · Schnellere Updates
- Nach einem Update lädt der Browser nur die geänderten Dateien neu, der Rest bleibt im Zwischenspeicher. Der Webspace komprimiert die Dateien.

### v12.54 · 13.11.2026 · Kürzere Ladezeit
- Sprachdatei und Bedienungsanleitung werden erst geladen, wenn eine Fremdsprache aktiv ist oder die Anleitung geöffnet wird. Der Start auf Deutsch lädt rund 490 KB weniger.
- ⚠️ Eine zweite Fassung „v12.54 – Anbindung an das zykol ERP, Offline-Kasse“ liegt als offener PR #1 vor und ist nicht in main.

### v12.53 · 10.11.2026 · Modulschalter
- Unter Einstellungen › Module (nur root) lassen sich Module ein- und ausschalten: Lager, Personal, Zeiterfassung, News, Ausschreibungen, Werkstatt, zusätzliche Kassen, Fremd-ERP, Großhandel sowie die Kanu-Module Boote & Paddel und Regatten.
- Menü, Einstellungen, Dashboard, Kalender und Rechte richten sich danach. Verkauf und Werkstatt buchen Bestand nur mit Lager-Modul, Urlaub gibt es nur mit Personal-Modul.
- Großhandel ist in Vorbereitung und braucht das Lager-Modul.

### v12.52 · 10.11.2026 · Besser auf dem Handy (Stufe 1)
- Eingabefelder mit 16 px Schrift, damit Safari beim Antippen nicht mehr zoomt.
- Knöpfe mindestens 40 px hoch, das Plus an Artikeln 44 px.
- Kein Zoom durch Doppeltippen, kein Aufblitzen beim Tippen, Fußleiste mit Abstand zum iPhone-Rand.

### v12.51 · 09.11.2026 · Inventur & Import
- Neuer Reiter unter „Artikel & Bestand“.
- **CSV-Import:** Vorlage leer oder mit aktuellem Bestand (eine Spalte je Lagerebene). Beim Import erkennt die Kasse die Vorlage, ein Spalten-Assistent hilft bei fremden Dateien. Man kann den Bestand setzen oder Mengen addieren, unbekannte Artikel und Lagerorte werden angelegt.
- **Inventur:** Stichtag, Zählliste als PDF/CSV, Zählen per Eingabe, Scanner oder CSV. Die Differenzliste zeigt den EK-Wert und verlangt eine Begründung. Der Abschluss bucht und schreibt ein Protokoll.
- Neue Rechte: Inventur durchführen, zählen, Bestand importieren.

### v12.50 · 09.11.2026 · CSV-Bestandsimport
- Erster CSV-Import für den Bestand unter „Artikel“. Er ging in v12.51 im neuen Reiter auf.
- ⚠️ v12.46 bis v12.49 wurden im Artifact veröffentlicht, aber nicht einzeln eingecheckt. Ihr Inhalt ist nicht getrennt belegt und steckt in v12.50.

### v12.45 · 04.11.2026 · Wetter-Standort je Kasse
- Der Wetter-Ort ist je Kasse wählbar: Ortssuche mit Vorschlägen, PLZ oder Koordinaten. Standard ist der Ort des Shops.
- Die Wetter-Kachel auf dem Dashboard zeigt den Ortsnamen. Ohne Netz erscheint ein ruhiger Hinweis.

### v12.44 · 04.11.2026 · Bedienungsanleitung aktualisiert
- ⚠️ Der Commit nennt keine Einzelheiten.

### v12.43 · 04.11.2026 · Kanu-News und Wetter
- Auf dem Dashboard läuft ein Kanu-News-Ticker.
- Der Kalender zeigt das Wetter.

### v12.42 · 02.11.2026 · Versandetiketten als Nachbildung
- Versandetiketten nach den Vorlagen der Dienstleister: DHL 103 × 199 mm, DPD A6, UPS 4 × 6″, mit lesbaren Strichcodes und dem Aufdruck MUSTER.
- Seit v12.79 kommen DHL-Etiketten aus der Sandbox.

---

## Oktober 2026

### v12.41 · 27.10.2026 · Kassenabschluss
- Neuer Kassenabschluss: Abgleich von Karte und PayPal, Bargeld nach Stückelung zählen, Z-Bericht.
- Im Versand sind die Kennzahl-Kacheln anklickbar. Die Etikett-Vorschau ist ein Paketlabel 100 × 150 mm.
- ⚠️ v12.33 war ein erster Kassenabschluss, nur intern und nicht eingecheckt. Für v12.34 bis v12.39 gibt es weder Tags noch Commits.

### v12.40 · 27.10.2026 · Versand
- Neuer Bereich Versand: Aufträge, Kommissionieren & Packen, Etiketten & Tracking, Retouren. DHL nach deutschen Vorgaben, dazu UPS und DPD (Sandbox).
- ⚠️ Diese Version wurde außerhalb des Projekt-Threads gebaut.

### v12.32 · 23.10.2026 · Werkstatt-Beleg wählbar
- Beim Abrechnen in der Werkstatt wählt man Bon oder Rechnung (bei Zahlart Rechnung ist die Rechnung Pflicht).
- Die Rechnungsanschrift lässt sich nachtragen. Ein Zweitbeleg bucht nicht noch einmal.
- Behoben: Die PDF-Vorschau blockierte manchmal.

### v12.31 · 23.10.2026 · Werkstatt abrechnen
- Nach dem Abrechnen eines Werkstattauftrags erscheint sofort der Bon bzw. die Rechnung mit Auftragsnummer und Gerät. Später lässt er sich aus der Übergabe erneut öffnen.

### v12.30 · 23.10.2026 · Auswahlfelder in Safari
- Alle Auswahllisten funktionieren in Safari.

### v12.29 · 23.10.2026 · Urlaub
- Unter Zeiterfassung › Urlaub: Anspruch, Anträge, Genehmigung, Anzeige in Kalender und Dashboard.
- Feiertage richten sich nach dem Bundesland des Standorts (Standard Berlin).

### v12.28 · 23.10.2026 · Safari, Kalender für Werkstatt
- Weitere Auswahlfelder funktionieren in Safari.
- Die Rolle Werkstatt sieht den Kalender.

### v12.27 · 23.10.2026 · Werkstatt-Auswahllisten
- In der Werkstatt gibt es eine Material-Auswahl (Ersatzteile und Zubehör mit Bestand), Mitarbeiter je Protokolleintrag und Textvorschläge für Eingang und Übergabe.
- Vorbelegte Demo-Aufträge.
- Die Aufgabe „Werkstatt abrechnen“ steht auf dem Dashboard oben und ist hervorgehoben.

### v12.26 · 23.10.2026 · Rolle Werkstatt (Technik)
- Die Rolle sieht nur Dashboard, Werkstatt und Zeiterfassung und kassiert nicht.
- Im Werkstatt-Eingang lässt sich ein neuer Kunde anlegen.
- „Zur Abrechnung an Kasse übergeben“ legt eine Aufgabe für den Verkauf an.

### v12.25 · 23.10.2026 · Ausschreibungen aus Notion
- Ausschreibungen lassen sich aus Notion übernehmen (Stand 23.10.2026, 48 Einträge). Doppelte werden erkannt, die Vergabestelle wird zugeordnet oder angelegt.

### v12.24 · 23.10.2026 · ZUGFeRD-PDF, Werkstatt-Katalog, neue Demo-Benutzer
- Die ZUGFeRD-Rechnung enthält die eingebettete factur-x.xml.
- Werkstatt-Leistungskatalog mit 28 Arbeitsschritten und 16 Demo-Aufträgen.
- Das Menü ist nach dem Ladenalltag sortiert, Dashboard fest oben.
- Neue Demo-Benutzer mit Alliterationen (Marko Markt, Anke Amtmann, Jens Justiz, Lena Lehrling, Bernd Bedarf, Tina Takt, Werner Werkstatt) und die neue Rolle Werkstatt (Technik).

### v12.23 · 22.10.2026 · Ausschreibungen
- Neuer Bereich Ausschreibungen: Vergaben mit Losen, Fristen und Eignungsnachweisen, Angebot mit Kalkulation. Die Vergabenummer geht bis in die XRechnung.
- Fristen unter 7 Tagen erscheinen in Kalender und Dashboard.

### v12.22 · 22.10.2026 · E-Rechnung
- E-Rechnungen als ZUGFeRD 2.3 und XRechnung 3.0 aus den Belegen. Die Übermittlung ist simuliert.
- Neuer Kundentyp „Öffentliche Hand“ mit Leitweg-ID.

### v12.21 · 22.10.2026 · Zahlungsarten
- In den Einstellungen lassen sich Zahlungsarten ein- und ausschalten und sortieren. Neu sind PayPal, Gutschein und Vorkasse. Die Anbindung ist simuliert.

### v12.20 · 22.10.2026 · Bestand je Lagerort
- Bestand wird je Lagerort geführt und lässt sich umlagern. Der Wareneingang lässt sich auf mehrere Orte aufteilen.
- Werkstatt-Stundensatz und Freigabe-Schwelle sind einstellbar.

### v12.19 · 22.10.2026 · Werkstatt
- Neuer Bereich Werkstatt: Aufträge in sechs Schritten.
- Fremdprodukte des Kunden bekommen eine Produktakte und einen QR-Code.

### v12.18 · 22.10.2026 · Lagerorte
- Lagerorte als Baum mit frei benannten Ebenen (1 bis 4).
- Standardplatz je Artikel, Einlagerort beim Wareneingang.

### v12.17 · 22.10.2026 · Angebot im Warenkorb
- In der Kasse lässt sich aus dem Warenkorb ein Angebot zusammenstellen.
- „Artikel & Bestand“ dürfen alle Mitarbeiter außer Aushilfen öffnen.

### v12.16 · 22.10.2026 · Artikel & Bestand
- Artikel und Bestand sind auf einer Seite zusammengelegt.
- Bestand ändert sich nur über eine Buchung mit Grund, über einen Wareneingang zur Lieferantenbestellung oder über einen Verkauf.

### v12.15 · 22.10.2026 · Stempelübersicht auf dem Handy
- Die Stempelübersicht der Zeiterfassung überlappt auf dem Handy nicht mehr, die Werte sind beschriftet.

### v12.14 · 22.10.2026 · Seitenleiste auf dem Handy
- Die Seitenleiste ist auf dem Handy nicht mehr ausklappbar.

### v12.13 · 22.10.2026 · Übersetzungen
- Übersetzt sind jetzt auch Umsatz-Dashboard, Fußleiste, Kalender und Bedienhilfen. Der Menüname ist kürzer.

### v12.12 · 22.10.2026 · Tooltip nur bei Hover
- Der Tooltip der Seitenleiste erscheint nur noch bei echtem Hover, nicht mehr dauerhaft auf iPhone und iPad.

### v12.11 · 22.10.2026 · Übersetzungen Bestand
- „Bestand“ ist eindeutig übersetzt (EN Stock, ES Existencias). Die Überschrift des Umsatz-Dashboards ist übersetzt.

### v12.10 · 21.10.2026 · Rechnung nur mit Kunde, Rabatt ab Filialleitung
- Eine Rechnung lässt sich nur mit Kunde ausstellen.
- Rabatt geben darf erst die Filialleitung.
- ⚠️ Im alten Repo `matuu78/zykol` (Branch main bzw. `claude/zykol-server-offline`) gibt es einen eigenen Server-Zweig mit Tags v12.00–v12.10. Er ist hier nicht beschrieben.

### v12.09 · 21.10.2026 · Kundenumsatz
- Der Kundenumsatz wird aus den hinterlegten Belegen berechnet.

### v12.08 · 21.10.2026 · Bestellvorschlag
- Bestellvorschlag je Lieferant, Knopf „Neuer Artikel“. Zhik wird nur direkt bestellt.

### v12.07 · 21.10.2026 · Menüpunkt Bestellungen
- Neuer Menüpunkt Bestellungen mit Kunden- und Lieferantenbestellungen.

### v12.06 · 21.10.2026 · Kundenakte
- Die Kundenakte zeigt Bestellungen, Angebote und Termine.

### v12.05 · 21.10.2026 · Rechnungsangaben, Menüpfeil
- Die Angaben der Beispielrechnung sind übernommen. Der Pfeil im Menü sitzt am Symbol.

### v12.04 · 21.10.2026 · Rechnungslayout
- Das Rechnungslayout folgt der abgestimmten Vorschau.

### v12.03 · 21.10.2026 · Belege beim Kunden, Barkunde
- Bons und Rechnungen stehen beim Kunden. Neu ist der „Barkunde“ für Verkäufe ohne Kundendaten.

### v12.02 · 21.10.2026 · Demo-Belege auf beleg.zykol.de
- Die Demo-Belege gibt es als PDF auf beleg.zykol.de, mit festem Belegdatum.

### v12.01 · 21.10.2026 · Urlaub, Zeiterfassung
- Urlaub beantragen und Zeiterfassung. Die Menügruppe Warenwirtschaft lässt sich zuklappen.

### v12.00 · 21.10.2026 · Neue Hauptversion
- ⚠️ Der Commit nennt keine Einzelheiten.

### v11.15 · 21.10.2026
- Die Umsatz-Kennzahlen laufen nicht mehr über den Rand der Kacheln.

### v11.14 · 21.10.2026
- Warenwirtschaft: Unterpunkte und Kacheln sind alphabetisch sortiert.

### v11.13 · 21.10.2026
- Warenwirtschaft hat eine Übersicht mit Kacheln.

### v11.12 · 21.10.2026
- Schichtplan als Reiter im Kalender (nur Ansicht).

### v11.11 · 21.10.2026
- Arbeitszeiterfassung als eigener Hauptmenüpunkt.

### v11.10 · 21.10.2026
- Neue Menügruppe Warenwirtschaft mit aufklappbarem Untermenü.

### v11.07–v11.09 · 21.10.2026
- Umsatz (v11.07), Berichte (v11.08) und Transaktionen (v11.09) sind Reiter im Dashboard statt eigener Menüpunkte.

### v11.06 · 21.10.2026
- Das Umsatz-Dashboard ist ein Untermenü des Dashboards.

### v11.04–v11.05 · 17.10.2026
- ⚠️ Stand aus dem Webspace-ZIP übernommen. Der Commit nennt keine Einzelheiten.

### v11.03 · 17.10.2026
- „Drucken“ öffnet eine PDF-Vorschau im richtigen Format.

### v11.02 · 16.10.2026
- Der Kassenbeleg hat das Bonrollen-Format (80 mm).

### v11.01 · 16.10.2026
- Die Bedienungsanleitung beschreibt das Bezahlen mit Belegausgabe und die Belege am Vorgang (5 Sprachen).

### v11.00 · 16.10.2026
- Beim Bezahlen wählt man die Belegausgabe. Die Belege hängen am Vorgang.

### v10.08 · 14.10.2026
- Technisch: Die Versionsnummer steht nur noch an einer Stelle, Update-Pakete enthalten nur geänderte Dateien. Für die Bedienung ändert sich nichts.

### v10.07 · 14.10.2026
- Der Kassenbeleg zeigt die echte Zahlart (Bar, Karte, Rechnung), Gegeben und Rückgeld sowie die Positionen aus dem Warenkorb.

### v10.06 · 14.10.2026
- ⚠️ Der Commit nennt keine Einzelheiten.

### v10.05 · 14.10.2026
- Die Bedienungsanleitung ist ergänzt (Bezahlen, Bestellbeleg, Bestellbelege, Boots-QR).

### v10.04 · 14.10.2026
- Im Bestellbeleg kann man Kunden suchen und neu anlegen.

### v10.03 · 14.10.2026
- Der Bestellbeleg trägt die Bezahlart. Übergeben wird nur, was bezahlt ist oder auf Rechnung geht.

### v10.02 · 14.10.2026
- Neuer Bereich Bestellbelege: Gedruckte Bestellbelege werden abgelegt.

### v10.01 · 14.10.2026
- Im Warenkorb gibt es Bezahlen (Karte, Bar, Rechnung), Bestellbeleg und Angebot.
- QR-Etiketten für Boote.

### v10.00 · 11.10.2026
- ⚠️ Der Commit nennt keine Einzelheiten.

### v9.01 · 11.10.2026
- Technisch: Die App ist in Teile unter 200 KB aufgeteilt. Für die Bedienung ändert sich nichts.

### v9.00 · 11.10.2026
- Die Versionsnummer steht in der Fußzeile.

### v8.13 · 11.10.2026
- Die Dokumentvorlage ist eine eigene Seite. Belege funktionieren damit auch in der Webversion.

### v8.12 · 11.10.2026
- Die Bedienungsanleitung ist ergänzt (Bestellbeleg, Druckansicht in der App).

### v8.11 · 11.10.2026
- Übersetzungen in Englisch, Französisch, Spanisch und Portugiesisch.

### v8.1 bis v8.10 · 10.–11.10.2026
- ⚠️ Diese Commits nennen keine Einzelheiten. Die Historie in Git beginnt mit v8.1. Ältere Stände (Idee, Personas und erster Prototyp ab August/September 2026) sind nicht eingecheckt.
