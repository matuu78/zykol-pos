(function () {
  var L = `
Anmelden|Log in|Connexion|Iniciar sesión
1. Person wählen|1. Choose person|1. Choisir la personne|1. Elegir persona
2. PIN eingeben|2. Enter PIN|2. Saisir le PIN|2. Introducir PIN
PIN vergessen|Forgot PIN|PIN oublié|PIN olvidado
Anfrage gesendet|Request sent|Demande envoyée|Solicitud enviada
Wählen Sie Ihren Namen aus. Eine Filialleitung oder ein Admin setzt die PIN zurück.|Select your name. A store manager or admin will reset the PIN.|Sélectionnez votre nom. Un responsable ou un admin réinitialisera le PIN.|Seleccione su nombre. Un encargado o un administrador restablecerá el PIN.
Anfrage an Filialleitung senden|Send request to store manager|Envoyer la demande au responsable|Enviar solicitud al encargado
Zurück zum Login|Back to login|Retour à la connexion|Volver al inicio de sesión
Menü einklappen|Collapse menu|Réduire le menu|Contraer menú
PIN ändern|Change PIN|Modifier le PIN|Cambiar PIN
Neue PIN|New PIN|Nouveau PIN|Nuevo PIN
PIN bestätigen|Confirm PIN|Confirmer le PIN|Confirmar PIN
PIN speichern|Save PIN|Enregistrer le PIN|Guardar PIN
Stammdaten|Master data|Données de base|Datos maestros
Artikelverwaltung|Product management|Gestion des articles|Gestión de artículos
Artikel, Preise und Bestände pflegen.|Maintain products, prices and stock.|Gérer articles, prix et stocks.|Gestionar artículos, precios y existencias.
CSV-Export|CSV export|Export CSV|Exportar CSV
Rubriken verwalten|Manage categories|Gérer les rubriques|Gestionar categorías
Neuer Artikel|New product|Nouvel article|Nuevo artículo
Artikel|Product|Article|Artículo
Art.-Nr.|SKU|Réf.|Ref.
Kategorie|Category|Catégorie|Categoría
Preis|Price|Prix|Precio
Bestand|Stock|Stock|Existencias
Status|Status|Statut|Estado
Keine Artikel gefunden.|No products found.|Aucun article trouvé.|No se encontraron artículos.
Bestandsänderungen wirken in diesem Prototyp nur lokal — keine Anbindung an Warenwirtschaft oder TSE.|Stock changes only apply locally in this prototype — no connection to ERP or TSE.|Les modifications de stock sont locales dans ce prototype — aucune connexion à l'ERP ou à la TSE.|Los cambios de existencias solo son locales en este prototipo — sin conexión con ERP ni TSE.
Journal|Journal|Journal|Diario
Transaktionen|Transactions|Transactions|Transacciones
DSFinV-K Export|DSFinV-K export|Export DSFinV-K|Exportar DSFinV-K
Tagesabschluss|End of day|Clôture journalière|Cierre diario
Beleg|Receipt|Ticket|Recibo
Zeit|Time|Heure|Hora
Positionen|Items|Positions|Posiciones
Zahlart|Payment|Paiement|Pago
Betrag|Amount|Montant|Importe
Kunden|Customers|Clients|Clientes
Privatkunden, Vereine, Firmen und Verbände verwalten.|Manage private customers, clubs, companies and associations.|Gérer particuliers, clubs, entreprises et fédérations.|Gestionar particulares, clubes, empresas y federaciones.
Neuer Kunde|New customer|Nouveau client|Nuevo cliente
Kunde|Customer|Client|Cliente
Typ|Type|Type|Tipo
Kontakt|Contact|Contact|Contacto
Konditionen|Terms|Conditions|Condiciones
Umsatz Jahr|Revenue (year)|CA annuel|Ventas del año
Keine Kunden gefunden.|No customers found.|Aucun client trouvé.|No se encontraron clientes.
Auswertung|Analytics|Analyse|Análisis
Berichte|Reports|Rapports|Informes
Bericht als PDF|Report as PDF|Rapport en PDF|Informe en PDF
Umsatzverlauf|Revenue trend|Évolution du CA|Evolución de ventas
Zahlarten|Payment methods|Moyens de paiement|Formas de pago
Kundenarten|Customer types|Types de clients|Tipos de cliente
Kasse|Checkout|Caisse|Caja
Umsatz|Revenue|Chiffre d'affaires|Ventas
Bons|Receipts|Tickets|Tiques
Ø Bon|Avg. receipt|Ticket moyen|Tique medio
Anteil|Share|Part|Cuota
Storni|Voids|Annulations|Anulaciones
Top-Artikel|Top products|Meilleurs articles|Artículos principales
Warengruppen|Product groups|Groupes d'articles|Grupos de productos
Lager|Warehouse|Entrepôt|Almacén
Bestände je Lagerort, Reservierungen und Nachbestellung.|Stock per location, reservations and reordering.|Stocks par emplacement, réservations et réapprovisionnement.|Existencias por ubicación, reservas y reposición.
Inventur starten|Start stocktake|Lancer l'inventaire|Iniciar inventario
Wareneingang buchen|Book goods receipt|Enregistrer une réception|Registrar entrada
Lagerort|Location|Emplacement|Ubicación
Reserv.|Reserved|Réservé|Reserv.
Verfügbar|Available|Disponible|Disponible
Korrektur|Adjustment|Correction|Corrección
Nachbestellvorschlag|Reorder suggestion|Proposition de commande|Propuesta de pedido
Bestellvorschlag übernehmen|Apply order suggestion|Appliquer la proposition|Aplicar propuesta
Letzte Bewegungen|Recent movements|Derniers mouvements|Últimos movimientos
Einkauf|Purchasing|Achats|Compras
Lieferanten|Suppliers|Fournisseurs|Proveedores
Stammdaten, Konditionen und Sortiment je Hersteller.|Master data, terms and range per manufacturer.|Données, conditions et gamme par fabricant.|Datos, condiciones y surtido por fabricante.
Lieferant hinzufügen|Add supplier|Ajouter un fournisseur|Añadir proveedor
Lieferant|Supplier|Fournisseur|Proveedor
Ansprechpartner|Contact person|Interlocuteur|Persona de contacto
Sortiment|Range|Gamme|Surtido
Lieferzeit|Lead time|Délai|Plazo de entrega
Volumen|Volume|Volume|Volumen
Kontaktieren|Contact|Contacter|Contactar
Bearbeiten|Edit|Modifier|Editar
Kein Lieferant gefunden.|No supplier found.|Aucun fournisseur trouvé.|No se encontró proveedor.
Bootsakten|Boat records|Dossiers bateaux|Fichas de barcos
Verkaufte Boote|Boats sold|Bateaux vendus|Barcos vendidos
Jedes verkaufte Boot mit Kaufdatum, Wartungen und Reparaturen.|Every boat sold with purchase date, maintenance and repairs.|Chaque bateau vendu avec date d'achat, entretiens et réparations.|Cada barco vendido con fecha de compra, mantenimientos y reparaciones.
Boot|Boat|Bateau|Barco
Kaufdatum|Purchase date|Date d'achat|Fecha de compra
Garantie|Warranty|Garantie|Garantía
Service|Service|Service|Servicio
Historie|History|Historique|Historial
Vertrieb|Sales|Ventes|Ventas
Angebote|Quotes|Devis|Presupuestos
Angebote erstellen, als PDF versenden und nach Zusage direkt in die Kasse übernehmen.|Create quotes, send them as PDF and move them to checkout once accepted.|Créer des devis, les envoyer en PDF et les transférer en caisse après accord.|Crear presupuestos, enviarlos en PDF y pasarlos a caja al aceptarse.
Neues Angebot|New quote|Nouveau devis|Nuevo presupuesto
Angebot|Quote|Devis|Presupuesto
Gültig bis|Valid until|Valable jusqu'au|Válido hasta
Summe|Total|Total|Total
Kein Angebot gefunden.|No quote found.|Aucun devis trouvé.|No se encontró presupuesto.
Alle Angebote|All quotes|Tous les devis|Todos los presupuestos
Kunde & Konditionen|Customer & terms|Client et conditions|Cliente y condiciones
E-Mail|Email|E-mail|Correo
Zahlung|Payment|Paiement|Pago
Kundenrabatt|Customer discount|Remise client|Descuento cliente
Freie Position|Custom item|Ligne libre|Línea libre
Bezeichnung|Description|Désignation|Descripción
Menge|Qty|Qté|Cant.
Einzelpreis|Unit price|Prix unitaire|Precio unitario
Rabatt|Discount|Remise|Descuento
Anmerkung zum Angebot|Note on quote|Remarque sur le devis|Nota del presupuesto
Listenpreis|List price|Prix catalogue|Precio de lista
Netto|Net|HT|Neto
zzgl. 19 % USt|plus 19 % VAT|TVA 19 % en sus|más 19 % IVA
Gesamt brutto|Total incl. VAT|Total TTC|Total con IVA
In Kasse übernehmen|Move to checkout|Transférer en caisse|Pasar a caja
Angenommen|Accepted|Accepté|Aceptado
Abgelehnt|Declined|Refusé|Rechazado
Duplizieren|Duplicate|Dupliquer|Duplicar
Löschen|Delete|Supprimer|Eliminar
PDF erzeugen|Create PDF|Créer le PDF|Generar PDF
Per Mail senden|Send by email|Envoyer par e-mail|Enviar por correo
Datum|Date|Date|Fecha
Gesamt|Total|Total|Total
Gesamtbetrag|Grand total|Montant total|Importe total
Mit freundlichen Grüßen|Kind regards|Cordialement|Atentamente
System|System|Système|Sistema
Einstellungen|Settings|Paramètres|Ajustes
Drucker, ERP-Anbindung und Webshops für dieses Terminal.|Printers, ERP connection and web shops for this terminal.|Imprimantes, connexion ERP et boutiques en ligne pour ce terminal.|Impresoras, conexión ERP y tiendas online para este terminal.
Synchronisation|Synchronisation|Synchronisation|Sincronización
Anderes ERP-System anbinden|Connect another ERP|Connecter un autre ERP|Conectar otro ERP
Feldzuordnung öffnen|Open field mapping|Ouvrir le mappage|Abrir asignación de campos
Verbindung speichern|Save connection|Enregistrer la connexion|Guardar conexión
Barcode-Scanner|Barcode scanner|Lecteur de codes-barres|Escáner de códigos
Verhalten|Behaviour|Comportement|Comportamiento
Unterstützte Codes & Test|Supported codes & test|Codes pris en charge et test|Códigos admitidos y prueba
Letzte Scans|Recent scans|Derniers scans|Últimos escaneos
PIN-Sicherheit|PIN security|Sécurité du PIN|Seguridad del PIN
Benutzer|Users|Utilisateurs|Usuarios
Benutzer anlegen|Create user|Créer un utilisateur|Crear usuario
Vorname|First name|Prénom|Nombre
Nachname|Last name|Nom|Apellido
Kürzel|Initials|Initiales|Iniciales
Kassen-PIN|Till PIN|PIN caisse|PIN de caja
E-Mail-Adresse|Email address|Adresse e-mail|Correo electrónico
Rolle|Role|Rôle|Rol
Zugewiesene Kassen|Assigned tills|Caisses attribuées|Cajas asignadas
Abbrechen|Cancel|Annuler|Cancelar
Kassen|Tills|Caisses|Cajas
PIN|PIN|PIN|PIN
Aktion|Action|Action|Acción
Kasse anlegen|Add till|Ajouter une caisse|Añadir caja
Neue Kasse anlegen|Add new till|Ajouter une nouvelle caisse|Añadir nueva caja
Kassen-ID|Till ID|ID caisse|ID de caja
Standort / Bezeichnung|Location / name|Site / désignation|Ubicación / nombre
Bondrucker|Receipt printer|Imprimante tickets|Impresora de tiques
Kasse speichern|Save till|Enregistrer la caisse|Guardar caja
Speichern|Save|Enregistrer|Guardar
Rollen und Rechte|Roles and permissions|Rôles et droits|Roles y permisos
Rolle anlegen|Create role|Créer un rôle|Crear rol
Rollenname|Role name|Nom du rôle|Nombre del rol
Recht|Permission|Droit|Permiso
Mitarbeitende|Staff|Personnel|Personal
Arbeitszeiterfassung|Time tracking|Suivi du temps|Control horario
Heute|Today|Aujourd'hui|Hoy
Woche|Week|Semaine|Semana
Soll|Target|Objectif|Objetivo
Saldo|Balance|Solde|Saldo
Admin|Admin|Admin|Admin
Systemweite Einstellungen mit Vollzugriff — nur für das root-Konto sichtbar.|System-wide settings with full access — visible to the root account only.|Paramètres système avec accès complet — visibles uniquement pour le compte root.|Ajustes del sistema con acceso total — solo visibles para la cuenta root.
Systemsprachen|System languages|Langues du système|Idiomas del sistema
Systemprotokoll|System log|Journal système|Registro del sistema
Datenbank & Backup|Database & backup|Base de données et sauvegarde|Base de datos y copia
Dokumentvorlagen|Document templates|Modèles de documents|Plantillas de documentos
Vorlage öffnen|Open template|Ouvrir le modèle|Abrir plantilla
Vorschau|Preview|Aperçu|Vista previa
Vorlagen speichern|Save templates|Enregistrer les modèles|Guardar plantillas
Kartenzahlung|Card payment|Paiement par carte|Pago con tarjeta
Akzeptierte Karten|Accepted cards|Cartes acceptées|Tarjetas aceptadas
Kassenschnitt jetzt|Cash-up now|Clôture maintenant|Arqueo ahora
Pflichtfunktionen|Mandatory functions|Fonctions obligatoires|Funciones obligatorias
DSFinV-K exportieren|Export DSFinV-K|Exporter DSFinV-K|Exportar DSFinV-K
TSE-Konfiguration speichern|Save TSE configuration|Enregistrer la configuration TSE|Guardar configuración TSE
Webshops|Web shops|Boutiques en ligne|Tiendas online
Eigene Schnittstelle|Custom interface|Interface propre|Interfaz propia
Schnittstelle|Interface|Interface|Interfaz
Feldzuordnung|Field mapping|Mappage des champs|Asignación de campos
Zuordnung testen|Test mapping|Tester le mappage|Probar asignación
Zuordnung speichern|Save mapping|Enregistrer le mappage|Guardar asignación
Richtung|Direction|Sens|Dirección
Pflicht|Required|Obligatoire|Obligatorio
Aktiv|Active|Actif|Activo
Nicht zugeordnet|Not mapped|Non attribué|Sin asignar
Zuordnen|Map|Attribuer|Asignar
Kunde speichern|Save customer|Enregistrer le client|Guardar cliente
Belegvorschau|Receipt preview|Aperçu du ticket|Vista previa del recibo
Position|Item|Position|Posición
Einzel|Unit|Unitaire|Unidad
In neuem Tab|In new tab|Dans un nouvel onglet|En nueva pestaña
Drucken|Print|Imprimer|Imprimir
Rubriken|Categories|Rubriques|Categorías
Anlegen|Create|Créer|Crear
Auswahl|Selection|Sélection|Selección
Hinzufügen|Add|Ajouter|Añadir
Gruppe anlegen|Create group|Créer un groupe|Crear grupo
Entfernen|Remove|Retirer|Quitar
Alle PDFs erzeugen|Create all PDFs|Créer tous les PDF|Generar todos los PDF
Fertig|Done|Terminé|Listo
Beleghistorie|Receipt history|Historique des tickets|Historial de recibos
Ansehen|View|Voir|Ver
Gekaufte Produkte|Purchased products|Produits achetés|Productos comprados
TSE-Signatur|TSE signature|Signature TSE|Firma TSE
Belegsumme|Receipt total|Total du ticket|Total del recibo
Beleg drucken|Print receipt|Imprimer le ticket|Imprimir recibo
Storno|Void|Annulation|Anulación
Warenkorb|Cart|Panier|Carrito
Kundenliste öffnen|Open customer list|Ouvrir la liste des clients|Abrir lista de clientes
Noch keine Artikel|No items yet|Aucun article|Aún no hay artículos
Artikel antippen, um sie zu kassieren.|Tap products to ring them up.|Touchez les articles pour les encaisser.|Toque artículos para cobrarlos.
Übernehmen|Apply|Appliquer|Aplicar
Zwischensumme (netto)|Subtotal (net)|Sous-total (HT)|Subtotal (neto)
Karte|Card|Carte|Tarjeta
Bar|Cash|Espèces|Efectivo
Rechnung|Invoice|Facture|Factura
Beleg & Abschluss|Receipt & completion|Ticket et clôture|Recibo y cierre
Kasse wählen|Choose till|Choisir la caisse|Elegir caja
Kassen verwalten …|Manage tills …|Gérer les caisses …|Gestionar cajas …
Farbe|Colour|Couleur|Color
Größe|Size|Taille|Talla
Seriennummern|Serial numbers|Numéros de série|Números de serie
Zu zahlen|To pay|À payer|A pagar
Zurück|Back|Retour|Atrás
Beleg als PDF|Receipt as PDF|Ticket en PDF|Recibo en PDF
Neuer Vorgang|New sale|Nouvelle vente|Nueva venta
Artikel suchen oder scannen|Search or scan product|Rechercher ou scanner un article|Buscar o escanear artículo
Artikel, Hersteller oder Artikelnummer|Product, brand or SKU|Article, fabricant ou référence|Artículo, fabricante o referencia
Belegnummer, Kassierer oder Artikel|Receipt no., cashier or product|N° de ticket, caissier ou article|N.º de recibo, cajero o artículo
Name, Ort, Kundennummer oder Ansprechpartner|Name, city, customer no. or contact|Nom, ville, n° client ou interlocuteur|Nombre, ciudad, n.º de cliente o contacto
Artikel oder Artikelnummer|Product or SKU|Article ou référence|Artículo o referencia
Hersteller, Firma, Ansprechpartner oder Sortiment|Brand, company, contact or range|Fabricant, société, interlocuteur ou gamme|Fabricante, empresa, contacto o surtido
Modell, Seriennummer, Kunde oder Beleg|Model, serial no., customer or receipt|Modèle, n° de série, client ou ticket|Modelo, n.º de serie, cliente o recibo
Angebotsnummer, Kunde oder Artikel|Quote no., customer or product|N° de devis, client ou article|N.º de presupuesto, cliente o artículo
Kunde zuordnen — Name oder Nummer|Assign customer — name or number|Associer un client — nom ou numéro|Asignar cliente — nombre o número
Alle|All|Tous|Todos
Boote|Boats|Bateaux|Barcos
Paddel|Paddles|Pagaies|Palas
Bekleidung|Clothing|Vêtements|Ropa
Sicherheit|Safety|Sécurité|Seguridad
Zubehör|Accessories|Accessoires|Accesorios
Niedrig|Low|Faible|Bajo
Nicht verfügbar|Not available|Indisponible|No disponible
Abgeschlossen|Completed|Terminé|Completado
Offen|Open|Ouvert|Abierto
Storniert|Voided|Annulé|Anulado
Entwurf|Draft|Brouillon|Borrador
Versendet|Sent|Envoyé|Enviado
Abgelaufen|Expired|Expiré|Caducado
Drucker|Printers|Imprimantes|Impresoras
Benutzer & Rollen|Users & roles|Utilisateurs et rôles|Usuarios y roles
TSE & Kassensicherung|TSE & till security|TSE et sécurité caisse|TSE y seguridad de caja
ERP-Anbindung|ERP connection|Connexion ERP|Conexión ERP
Webshops & API|Web shops & API|Boutiques en ligne et API|Tiendas online y API
Abmelden|Log out|Se déconnecter|Cerrar sesión
Menü sortieren|Sort menu|Trier le menu|Ordenar menú
Sortieren beenden|Stop sorting|Terminer le tri|Terminar de ordenar
Monat|Month|Mois|Mes
Jahr|Year|Année|Año
Systemsprache|System language|Langue du système|Idioma del sistema
Standardsprache für Anmeldung, Belege und alle Benutzer ohne eigene Einstellung.|Default language for login, receipts and all users without their own setting.|Langue par défaut pour la connexion, les tickets et les utilisateurs sans réglage propre.|Idioma predeterminado para el inicio de sesión, los recibos y los usuarios sin ajuste propio.
Sprache je Benutzer|Language per user|Langue par utilisateur|Idioma por usuario
Überschreibt die Systemsprache für einzelne Personen.|Overrides the system language for individual people.|Remplace la langue du système pour certaines personnes.|Sustituye el idioma del sistema para personas concretas.
Wie System|Same as system|Comme le système|Igual que el sistema
Aktiv für alle|Active for all|Actif pour tous|Activo para todos
Übersetzungsstand|Translation coverage|Couverture de traduction|Cobertura de traducción
Protokolleinträge|Log entries|Entrées du journal|Entradas del registro
Warnungen|Warnings|Avertissements|Advertencias
Fehler|Errors|Erreurs|Errores
Sicherheitsereignisse|Security events|Événements de sécurité|Eventos de seguridad
Ereignis|Event|Événement|Evento
Ebene|Level|Niveau|Nivel
Zeitstempel|Timestamp|Horodatage|Marca de tiempo
Protokoll exportieren|Export log|Exporter le journal|Exportar registro
Datenbank|Database|Base de données|Base de datos
Backup-Plan|Backup plan|Plan de sauvegarde|Plan de copias
Jetzt sichern|Back up now|Sauvegarder maintenant|Copiar ahora
Integrität prüfen|Check integrity|Vérifier l'intégrité|Comprobar integridad
Wiederherstellen|Restore|Restaurer|Restaurar
Sicherungen|Backups|Sauvegardes|Copias de seguridad
Datenexport|Data export|Export de données|Exportación de datos
Größe|Size|Taille|Tamaño
Dauer|Duration|Durée|Duración
Ziel|Target|Destination|Destino
Prüfsumme|Checksum|Somme de contrôle|Suma de comprobación
Automatisch|Automatic|Automatique|Automática
Manuell|Manual|Manuelle|Manual
Vor Update|Before update|Avant mise à jour|Antes de actualizar
Verifiziert|Verified|Vérifiée|Verificada
Verkauf|Sales|Vente|Ventas
Filialleitung|Store manager|Responsable de magasin|Encargado de tienda
Aushilfe|Temporary staff|Auxiliaire|Auxiliar
PIN vergessen?|Forgot PIN?|PIN oublié ?|¿Olvidó el PIN?
Als root einloggen|Log in as root|Se connecter en root|Iniciar sesión como root
Online-Modus|Online mode|Mode en ligne|Modo en línea
Kalender|Calendar|Calendrier|Calendario
Schwimmwesten|Buoyancy aids|Gilets d’aide à la flottabilité|Chalecos salvavidas
Schuhe & Zubehör|Shoes & accessories|Chaussures et accessoires|Calzado y accesorios
Rennpaddel|Racing paddles|Pagaies de course|Palas de competición
Seekajak|Sea kayak|Kayak de mer|Kayak de mar
Tourenkajak|Touring kayak|Kayak de randonnée|Kayak de travesía
Seekajak Zweier|Double sea kayak|Kayak de mer biplace|Kayak de mar doble
Marathon-Kajak|Marathon kayak|Kayak marathon|Kayak de maratón
Wildwasser Riverrunner|Whitewater river runner|Eaux vives river runner|Aguas bravas river runner
Wildwasser Creeker|Whitewater creeker|Eaux vives creeker|Aguas bravas creeker
Mannschaftscanadier|Team canoe|Canoë d’équipe|Canoa de equipo
Rennsport-Paddel|Sprint paddle|Pagaie de course en ligne|Pala de sprint
Wildwasser-Paddel|Whitewater paddle|Pagaie eaux vives|Pala de aguas bravas
Slalom-Paddel|Slalom paddle|Pagaie de slalom|Pala de eslalon
Touren-/Seekajakpaddel|Touring/sea kayak paddle|Pagaie randonnée/mer|Pala de travesía/mar
Polo-Paddel|Polo paddle|Pagaie de kayak-polo|Pala de kayak-polo
Stechpaddel|Canoe paddle|Pagaie simple|Pala de canoa
Neoprenanzug|Wetsuit|Combinaison néoprène|Traje de neopreno
Neopren-Top|Neoprene top|Haut en néoprène|Camiseta de neopreno
Neopren-Hose|Neoprene trousers|Pantalon en néoprène|Pantalón de neopreno
Fleece & Midlayer|Fleece & mid-layer|Polaire et couche intermédiaire|Forro polar y capa intermedia
Technisches Top|Technical top|Haut technique|Camiseta técnica
Paddeljacke|Paddling jacket|Veste de pagaie|Chaqueta de palista
Paddelhose|Paddling trousers|Pantalon de pagaie|Pantalón de palista
Baselayer|Base layer|Sous-couche|Capa base
Wetterschutzjacke|Weatherproof jacket|Veste imperméable|Chaqueta impermeable
Isolationsjacke|Insulated jacket|Veste isolante|Chaqueta aislante
Technische Hose|Technical trousers|Pantalon technique|Pantalón técnico
Neoprenschuh|Neoprene boot|Chausson néoprène|Escarpín de neopreno
Bootsschuh|Deck shoe|Chaussure de pont|Náutico
Handschuhe|Gloves|Gants|Guantes
Kopfbedeckung|Headwear|Couvre-chef|Gorro
Packsack|Dry bag|Sac étanche|Bolsa estanca
Rucksack|Backpack|Sac à dos|Mochila
Tasche|Bag|Sac|Bolsa
Ausrüstung|Equipment|Équipement|Equipamiento
Cloud synchron|Cloud in sync|Cloud synchronisé|Nube sincronizada
Sperren|Lock|Verrouiller|Bloquear
Menü ein-/ausklappen|Collapse/expand menu|Réduire/développer le menu|Contraer/expandir menú
Zum Verschieben ziehen|Drag to move|Glisser pour déplacer|Arrastrar para mover
Menüreihenfolge anpassen|Change menu order|Modifier l’ordre du menu|Cambiar orden del menú
Produktdetails|Product details|Détails du produit|Detalles del producto
Farbe und Größe wählen|Choose colour and size|Choisir couleur et taille|Elegir color y talla
Zur Kasse|To checkout|Vers la caisse|Ir a caja
Kasse wechseln|Switch register|Changer de caisse|Cambiar caja
Bildschirm sperren|Lock screen|Verrouiller l’écran|Bloquear pantalla
Warenkorb öffnen/schließen|Open/close cart|Ouvrir/fermer le panier|Abrir/cerrar carrito
Umsatz-Dashboard|Sales dashboard|Tableau des ventes|Panel de ventas
Zum Kalender|To calendar|Vers le calendrier|Ir al calendario
Überfällig|Overdue|En retard|Vencido
Nur überfällige zeigen|Show overdue only|Afficher uniquement les retards|Mostrar solo vencidos
Termine heute|Appointments today|Rendez-vous aujourd’hui|Citas de hoy
Im Kalender öffnen|Open in calendar|Ouvrir dans le calendrier|Abrir en el calendario
Offene Aufgaben heute|Open tasks today|Tâches ouvertes aujourd’hui|Tareas pendientes hoy
Erledigte ausblenden|Hide completed|Masquer les terminées|Ocultar completadas
Termine bis Sonntag|Appointments until Sunday|Rendez-vous jusqu’à dimanche|Citas hasta el domingo
Woche im Kalender|Week in calendar|Semaine dans le calendrier|Semana en el calendario
Alle auf Montag|All to Monday|Tout à lundi|Todo al lunes
Öffnen|Open|Ouvrir|Abrir
Morgen|Tomorrow|Demain|Mañana
Bestand · Zählliste Brača und Jantex|Stock · count list Brača and Jantex|Stock · liste de comptage Brača et Jantex|Stock · lista de recuento Brača y Jantex
Sonntag · geschlossen. Termine und Aufgaben stehen am nächsten Werktag.|Sunday · closed. Appointments and tasks are on the next working day.|Dimanche · fermé. Rendez-vous et tâches sont reportés au prochain jour ouvré.|Domingo · cerrado. Citas y tareas pasan al siguiente día laborable.
Aufgaben heute|Tasks today|Tâches du jour|Tareas de hoy
Keine offenen Aufgaben für heute.|No open tasks for today.|Aucune tâche ouverte aujourd’hui.|No hay tareas pendientes para hoy.
Bis nächsten Sonntag|Until next Sunday|Jusqu’à dimanche prochain|Hasta el próximo domingo
Montag|Monday|Lundi|Lunes
Dienstag|Tuesday|Mardi|Martes
Nichts geplant.|Nothing planned.|Rien de prévu.|Nada previsto.
Mittwoch|Wednesday|Mercredi|Miércoles
Donnerstag|Thursday|Jeudi|Jueves
Freitag|Friday|Vendredi|Viernes
Samstag|Saturday|Samedi|Sábado
Wareneingang prüfen und einbuchen|Check and book goods receipt|Contrôler et enregistrer la réception|Revisar y registrar entrada de mercancía
Sonntag|Sunday|Dimanche|Domingo
Sonntag · geschlossen|Sunday · closed|Dimanche · fermé|Domingo · cerrado
Erledigt / offen|Done / open|Terminé / ouvert|Hecho / pendiente
Auf morgen verschieben|Move to tomorrow|Reporter à demain|Pasar a mañana
Aufgabe verteilen|Assign task|Attribuer la tâche|Asignar tarea
Artikel öffnen|Open products|Ouvrir les articles|Abrir artículos
Bestand öffnen|Open inventory|Ouvrir le stock|Abrir inventario
Kunde öffnen|Open customer|Ouvrir le client|Abrir cliente
Transaktionen öffnen|Open transactions|Ouvrir les transactions|Abrir transacciones
Neue Aufgabe, z. B. Lieferant Brača anrufen|New task, e.g. call supplier Brača|Nouvelle tâche, p. ex. appeler le fournisseur Brača|Nueva tarea, p. ej. llamar al proveedor Brača
Tag im Kalender öffnen|Open day in calendar|Ouvrir le jour dans le calendrier|Abrir día en el calendario
Artikel aktiv|Active products|Articles actifs|Artículos activos
Niedriger Bestand|Low stock|Stock faible|Stock bajo
Nachbestellung offen|Reorder pending|Réassort en attente|Pedido pendiente
Lagerwert (brutto)|Stock value (gross)|Valeur du stock (TTC)|Valor de stock (bruto)
Alle Standorte|All locations|Tous les sites|Todas las ubicaciones
Artikel bearbeiten|Edit product|Modifier l’article|Editar artículo
Buchungen von|Bookings of|Écritures de|Movimientos de
— je Kasse ein eigenes Journal.|— one journal per register.|— un journal par caisse.|— un diario por caja.
Buchungen heute|Bookings today|Écritures aujourd’hui|Movimientos de hoy
Umsatz heute (brutto)|Sales today (gross)|Ventes du jour (TTC)|Ventas de hoy (bruto)
ohne Storni|excluding voids|hors annulations|sin anulaciones
Offene Rechnungen|Open invoices|Factures ouvertes|Facturas pendientes
Zahlungseingang ausstehend|Payment pending|Paiement en attente|Pago pendiente
protokolliert|logged|journalisé|registrado
Zeitraum|Period|Période|Periodo
Gestern|Yesterday|Hier|Ayer
Dieser Monat|This month|Ce mois-ci|Este mes
Vormonat|Last month|Mois précédent|Mes anterior
Quartal|Quarter|Trimestre|Trimestre
Benutzerdefiniert|Custom|Personnalisé|Personalizado
Nach Beleg sortieren|Sort by receipt|Trier par ticket|Ordenar por ticket
Nach Zeit sortieren|Sort by time|Trier par heure|Ordenar por hora
Nach Positionen sortieren|Sort by items|Trier par lignes|Ordenar por líneas
Nach Zahlart sortieren|Sort by payment method|Trier par moyen de paiement|Ordenar por forma de pago
Nach Status sortieren|Sort by status|Trier par statut|Ordenar por estado
Nach Betrag sortieren|Sort by amount|Trier par montant|Ordenar por importe
Status ändern|Change status|Modifier le statut|Cambiar estado
Kunden gesamt|Total customers|Clients au total|Clientes en total
Vereine & Verbände|Clubs & associations|Clubs et fédérations|Clubes y federaciones
mit Rahmenrabatt|with framework discount|avec remise cadre|con descuento marco
alle Kunden|all customers|tous les clients|todos los clientes
Privat|Private|Particulier|Particular
Verein|Club|Club|Club
Firma|Company|Entreprise|Empresa
Verband|Association|Fédération|Federación
Schule|School|École|Escuela
Direktzahlung|Direct payment|Paiement direct|Pago directo
Noch kein Kauf|No purchase yet|Aucun achat pour l’instant|Sin compras aún
Sofortzahlung|Immediate payment|Paiement immédiat|Pago inmediato
Vereine, Firmen und Verbände können Rechnungskauf und Rahmenrabatte nutzen; Privatkunden zahlen direkt an der Kasse.|Clubs, companies and associations can buy on invoice and use framework discounts; private customers pay at the register.|Clubs, entreprises et fédérations peuvent acheter sur facture et bénéficier de remises cadre ; les particuliers paient en caisse.|Clubes, empresas y federaciones pueden comprar con factura y usar descuentos marco; los particulares pagan en caja.
Kundenakte öffnen|Open customer file|Ouvrir la fiche client|Abrir ficha de cliente
Kunde editieren|Edit customer|Modifier le client|Editar cliente
Offen beim Kunden|Pending with customer|En attente chez le client|Pendiente del cliente
Entwürfe|Drafts|Brouillons|Borradores
noch nicht versendet|not sent yet|pas encore envoyés|aún no enviados
Annahmequote|Acceptance rate|Taux d’acceptation|Tasa de aceptación
Design-Prototyp — Angebote sind Beispieldaten.|Design prototype — quotes are sample data.|Prototype de design — les devis sont des données d’exemple.|Prototipo de diseño — los presupuestos son datos de ejemplo.
Planung|Planning|Planification|Planificación
Lieferungen, Abholungen, Werkstatttermine, auslaufende Angebote und Messen im Monatsüberblick.|Deliveries, pick-ups, workshop appointments, expiring quotes and trade fairs at a glance for the month.|Livraisons, retraits, rendez-vous atelier, devis arrivant à échéance et salons sur le mois.|Entregas, recogidas, citas de taller, presupuestos que vencen y ferias del mes de un vistazo.
Termine für Verkaufsraum|Appointments for Verkaufsraum|Rendez-vous pour Verkaufsraum|Citas para Verkaufsraum
Ausgewählter Tag|Selected day|Jour sélectionné|Día seleccionado
+ Termin an diesem Tag|+ Appointment on this day|+ Rendez-vous ce jour|+ Cita en este día
Keine Termine an diesem Tag.|No appointments on this day.|Aucun rendez-vous ce jour.|No hay citas este día.
Vorheriger Monat|Previous month|Mois précédent|Mes anterior
Nächster Monat|Next month|Mois suivant|Mes siguiente
Termine für KASSE-03 Mobil|Appointments for KASSE-03 Mobil|Rendez-vous pour KASSE-03 Mobil|Citas para KASSE-03 Mobil
Umsatz, Zahlarten und Warengruppen — Auswertung für|Sales, payment methods and product groups — report for|Ventes, moyens de paiement et familles de produits — analyse pour|Ventas, formas de pago y grupos de productos — informe de
Alle Kassen|All registers|Toutes les caisses|Todas las cajas
Umsatz (brutto)|Sales (gross)|Ventes (TTC)|Ventas (bruto)
Ø Bonwert|Ø receipt value|Ø panier moyen|Ø ticket medio
Storni & Retouren|Voids & returns|Annulations et retours|Anulaciones y devoluciones
Firmen & Wiederverkauf|Companies & resellers|Entreprises et revendeurs|Empresas y reventa
Vereine|Clubs|Clubs|Clubes
Verbände & Schulen|Associations & schools|Fédérations et écoles|Federaciones y escuelas
Privatkunden|Private customers|Particuliers|Particulares
Boote (Nelo, Plastex, Lettmann)|Boats (Nelo, Plastex, Lettmann)|Bateaux (Nelo, Plastex, Lettmann)|Barcos (Nelo, Plastex, Lettmann)
Paddel (Jantex, Brača, Lettmann)|Paddles (Jantex, Brača, Lettmann)|Pagaies (Jantex, Brača, Lettmann)|Palas (Jantex, Brača, Lettmann)
Beispielauswertung auf Basis der Journaldaten dieses Prototyps — kein Ersatz für den steuerlichen Kassenbericht.|Sample report based on this prototype’s journal data — not a substitute for the fiscal register report.|Analyse d’exemple basée sur le journal de ce prototype — ne remplace pas le rapport de caisse fiscal.|Informe de ejemplo basado en el diario de este prototipo — no sustituye al informe fiscal de caja.
Nur diese Kasse auswerten|Report this register only|Analyser uniquement cette caisse|Analizar solo esta caja
Betriebsauswertung|Business report|Analyse d’exploitation|Informe de negocio
· Ladengeschäft & Regatten · Nelo, Plastex, Jantex, Brača-Sport|· Store & regattas · Nelo, Plastex, Jantex, Brača-Sport|· Magasin et régates · Nelo, Plastex, Jantex, Brača-Sport|· Tienda y regatas · Nelo, Plastex, Jantex, Brača-Sport
Verkaufsort|Point of sale|Lieu de vente|Punto de venta
Ladengeschäft|Store|Magasin|Tienda
Hersteller|Manufacturer|Fabricant|Fabricante
Alle Hersteller|All manufacturers|Tous les fabricants|Todos los fabricantes
Filter zurücksetzen|Reset filters|Réinitialiser les filtres|Restablecer filtros
Gesamtumsatz|Total sales|Chiffre d’affaires total|Ventas totales
(Details ›)|(Details ›)|(Détails ›)|(Detalles ›)
Verkaufsvorgänge im Zeitraum|Sales in period|Ventes sur la période|Ventas en el periodo
Umsatz je Transaktion|Sales per transaction|Ventes par transaction|Ventas por transacción
Regatta-Anteil|Regatta share|Part des régates|Cuota de regatas
Anteil am Gesamtumsatz|Share of total sales|Part du chiffre d’affaires|Cuota de las ventas totales
Umsatzverlauf nach Monat|Sales by month|Ventes par mois|Ventas por mes
Umsatz nach Hersteller|Sales by manufacturer|Ventes par fabricant|Ventas por fabricante
Paddel vs. Rennboote|Paddles vs. racing boats|Pagaies vs bateaux de course|Palas vs. barcos de competición
Umsatzanteil|Share of sales|Part des ventes|Cuota de ventas
Rubrik|Category|Rubrique|Categoría
– Produkt-Trends|– product trends|– tendances produits|– tendencias de producto
Geschätzter Monatsverlauf je Produkt, gewählter Zeitraum & Verkaufsort|Estimated monthly trend per product, selected period & point of sale|Évolution mensuelle estimée par produit, période et lieu de vente choisis|Evolución mensual estimada por producto, periodo y punto de venta elegidos
Top-Produkte (geschätzt, im gewählten Zeitraum)|Top products (estimated, selected period)|Meilleurs produits (estimés, période choisie)|Productos más vendidos (estimado, periodo elegido)
Produkt|Product|Produit|Producto
Umsatz (geschätzt)|Sales (estimated)|Ventes (estimées)|Ventas (estimadas)
Hinweis: Datenbasis ist ein fiktiver Testdatensatz (Umsatzliste Kanurennsport). Einzeltransaktionen wurden auf Basis der dokumentierten Monats-, Mengen- und Saisonlogik plausibel modelliert und stimmen in Summe mit den gegebenen Transaktionszahlen überein.|Note: the data is a fictitious test dataset (canoe sprint sales list). Individual transactions were modelled plausibly from the documented monthly, quantity and seasonal logic and add up to the given transaction totals.|Remarque : les données sont un jeu de test fictif (liste de ventes course en ligne). Les transactions ont été modélisées de façon plausible selon la logique mensuelle, de quantités et saisonnière documentée et correspondent aux totaux indiqués.|Nota: los datos son un conjunto de prueba ficticio (lista de ventas de piragüismo de velocidad). Las transacciones se modelaron de forma plausible según la lógica mensual, de cantidades y de temporada documentada y suman las cifras indicadas.
Details anzeigen|Show details|Afficher les détails|Mostrar detalles
Artikel im Lager|Products in stock|Articles en stock|Artículos en stock
Stück gesamt|Units in total|Unités au total|Unidades en total
Reserviert|Reserved|Réservé|Reservado
für Kundenaufträge|for customer orders|pour commandes clients|para pedidos de clientes
Unter Meldebestand|Below reorder level|Sous le seuil de réassort|Bajo stock mínimo
Nachbestellung prüfen|Check reorder|Vérifier le réassort|Revisar pedido
zu Verkaufspreisen|at retail prices|aux prix de vente|a precio de venta
Hauptlager|Main warehouse|Entrepôt principal|Almacén principal
Korrekturen im Prototyp wirken nur lokal und ersetzen keine dokumentierte Inventur.|Corrections in the prototype are local only and do not replace a documented stocktake.|Les corrections dans le prototype restent locales et ne remplacent pas un inventaire documenté.|Las correcciones en el prototipo son solo locales y no sustituyen un inventario documentado.
Einkaufsvolumen Jahr|Purchase volume (year)|Volume d’achats annuel|Volumen de compras anual
netto, laufendes Jahr|net, current year|HT, année en cours|neto, año en curso
Offene Bestellungen|Open purchase orders|Commandes ouvertes|Pedidos abiertos
Lieferung ausstehend|Delivery pending|Livraison en attente|Entrega pendiente
Ø Einkaufsrabatt|Ø purchase discount|Ø remise d’achat|Ø descuento de compra
auf Listenpreis|on list price|sur prix catalogue|sobre precio de lista
Rennkajaks, Renncanadier|Racing kayaks, racing canoes|Kayaks de course, canoës de course|Kayaks de competición, canoas de competición
Rennpaddel Alpha, Beta, Gamma|Racing paddles Alpha, Beta, Gamma|Pagaies de course Alpha, Beta, Gamma|Palas de competición Alpha, Beta, Gamma
Rennpaddel IV, XI Van Dusen|Racing paddles IV, XI Van Dusen|Pagaies de course IV, XI Van Dusen|Palas de competición IV, XI Van Dusen
Seekajaks, Tourenkajaks, Kanupolo, Wildwasser, Canadier, Paddel|Sea kayaks, touring kayaks, canoe polo, whitewater, canoes, paddles|Kayaks de mer, kayaks de randonnée, kayak-polo, eaux vives, canoës, pagaies|Kayaks de mar, kayaks de travesía, kayak-polo, aguas bravas, canoas, palas
Schwimmwesten, Neopren, Bekleidung, Schuhe, Zubehör|Buoyancy aids, neoprene, clothing, shoes, accessories|Gilets, néoprène, vêtements, chaussures, accessoires|Chalecos, neopreno, ropa, calzado, accesorios
Design-Prototyp — Lieferantenstammdaten und Einkaufspreise sind Beispieldaten.|Design prototype — supplier master data and purchase prices are sample data.|Prototype de design — les données fournisseurs et prix d’achat sont des exemples.|Prototipo de diseño — los datos de proveedores y precios de compra son de ejemplo.
Lieferantenakte öffnen|Open supplier file|Ouvrir la fiche fournisseur|Abrir ficha de proveedor
Umsatz Boote|Boat sales|Ventes de bateaux|Ventas de barcos
brutto, Listenpreis|gross, list price|TTC, prix catalogue|bruto, precio de lista
In Garantie|Under warranty|Sous garantie|En garantía
Gewährleistung offen|Warranty claims open|Garanties en cours|Garantías abiertas
Serviceleistungen|Services|Prestations de service|Servicios
abgelaufen|expired|expiré|vencido
Design-Prototyp — Bootsakten und Servicehistorien sind Beispieldaten.|Design prototype — boat files and service histories are sample data.|Prototype de design — les fiches bateaux et historiques de service sont des exemples.|Prototipo de diseño — las fichas de barcos e historiales de servicio son de ejemplo.
USB, Bluetooth oder Kamera am Tablet|USB, Bluetooth or tablet camera|USB, Bluetooth ou caméra de la tablette|USB, Bluetooth o cámara de la tableta
Kassen, Rollen, Rechte und PINs|Registers, roles, permissions and PINs|Caisses, rôles, droits et PIN|Cajas, roles, permisos y PIN
Firmendaten, Logo, Farben, Öffnungszeiten, Nummernkreise|Company data, logo, colours, opening hours, number ranges|Données de l’entreprise, logo, couleurs, horaires, numérotation|Datos de empresa, logotipo, colores, horarios, numeración
Belege, Rechnungen und Etiketten|Receipts, invoices and labels|Tickets, factures et étiquettes|Tickets, facturas y etiquetas
Terminal, Zahlarten und Limits|Terminal, payment methods and limits|Terminal, moyens de paiement et plafonds|Terminal, formas de pago y límites
Signatureinheit, DSFinV-K, Aufbewahrung|Signature unit, DSFinV-K, retention|Module de signature, DSFinV-K, conservation|Unidad de firma, DSFinV-K, conservación
Schnittstelle, Feldzuordnung, Abgleich|Interface, field mapping, sync|Interface, correspondance des champs, synchronisation|Interfaz, asignación de campos, sincronización
Bestände und Artikel im Onlinehandel|Stock and products in online retail|Stocks et articles en vente en ligne|Stock y artículos en venta online
Systemweite Root-Einstellungen|System-wide root settings|Réglages root pour tout le système|Ajustes root de todo el sistema
Design-Prototyp — Verbindungen und Testdrucke werden simuliert, es werden keine Daten übertragen.|Design prototype — connections and test prints are simulated, no data is transmitted.|Prototype de design — connexions et impressions test sont simulées, aucune donnée n’est transmise.|Prototipo de diseño — las conexiones e impresiones de prueba se simulan, no se transmiten datos.
Kassenbelege am Terminal, Belegausgabepflicht|Receipts at the terminal, mandatory receipt issue|Tickets au terminal, obligation de remise du ticket|Tickets en el terminal, obligación de entregar ticket
Bondrucker hinzufügen|Add receipt printer|Ajouter une imprimante à tickets|Añadir impresora de tickets
Bereit|Ready|Prêt|Listo
Testdruck|Test print|Impression test|Impresión de prueba
Deaktiviert|Disabled|Désactivé|Desactivado
Rechnungsdrucker hinzufügen|Add invoice printer|Ajouter une imprimante à factures|Añadir impresora de facturas
Preisetiketten, Artikel- und Lagerlabels mit Barcode|Price tags, product and storage labels with barcode|Étiquettes prix, articles et stock avec code-barres|Etiquetas de precio, artículo y almacén con código de barras
Labeldrucker hinzufügen|Add label printer|Ajouter une imprimante d’étiquettes|Añadir impresora de etiquetas
Paddel-IDs als QR-Etikett für den Schaft, wird beim Erstellen der Rechnung angesteuert|Paddle IDs as QR label for the shaft, printed when the invoice is created|ID de pagaie en étiquette QR pour le manche, imprimée à la création de la facture|ID de pala como etiqueta QR para la caña, se imprime al crear la factura
QR-Etikettendrucker hinzufügen|Add QR label printer|Ajouter une imprimante QR|Añadir impresora de etiquetas QR
Drucker aktiv|Printer active|Imprimante active|Impresora activa
EAN und Artikelnummern direkt in die Artikelsuche übernehmen.|Send EAN and product numbers straight to the product search.|Envoyer EAN et références directement dans la recherche d’articles.|Pasar EAN y números de artículo directamente a la búsqueda.
USB-Scanner verbunden|USB scanner connected|Scanner USB connecté|Escáner USB conectado
Testscan starten|Start test scan|Lancer un scan test|Iniciar escaneo de prueba
USB-Handscanner|USB handheld scanner|Scanner à main USB|Escáner de mano USB
Kabelgebunden, Tastatur-Emulation|Wired, keyboard emulation|Filaire, émulation clavier|Con cable, emulación de teclado
Bluetooth-Scanner|Bluetooth scanner|Scanner Bluetooth|Escáner Bluetooth
Kabellos für Lager und Regatta|Wireless for warehouse and regatta|Sans fil pour l’entrepôt et les régates|Inalámbrico para almacén y regata
Kamera von Telefon / Tablet|Phone / tablet camera|Caméra du téléphone / de la tablette|Cámara del teléfono / tableta
Ohne Zusatzgerät, direkt im Browser|No extra device, right in the browser|Sans appareil supplémentaire, dans le navigateur|Sin dispositivo extra, en el navegador
Rückkamera · Freigabe nötig|Rear camera · permission needed|Caméra arrière · autorisation requise|Cámara trasera · requiere permiso
Aktive Quelle|Active source|Source active|Fuente activa
Gerät|Device|Appareil|Dispositivo
Zeichenabschluss|Terminator|Caractère de fin|Carácter final
Enter (CR)|Enter (CR)|Entrée (CR)|Intro (CR)
Präfix / Suffix|Prefix / suffix|Préfixe / suffixe|Prefijo / sufijo
kein Präfix · CR|no prefix · CR|sans préfixe · CR|sin prefijo · CR
Artikelsuche der Kasse|Checkout product search|Recherche d’articles de la caisse|Búsqueda de artículos de caja
Artikel direkt in den Warenkorb|Add product straight to cart|Article directement dans le panier|Artículo directo al carrito
Ohne Rückfrage buchen, wenn eindeutig|Book without asking if unambiguous|Enregistrer sans confirmation si univoque|Registrar sin preguntar si es inequívoco
Signalton bei Erfolg|Beep on success|Bip en cas de succès|Pitido al acertar
Kurzer Piep, Vibration auf dem Tablet|Short beep, vibration on the tablet|Bip court, vibration sur la tablette|Pitido corto, vibración en la tableta
Unbekannte Codes melden|Report unknown codes|Signaler les codes inconnus|Avisar de códigos desconocidos
Hinweis mit Option „Artikel anlegen"|Notice with option “Create product”|Avis avec option « Créer l’article »|Aviso con opción «Crear artículo»
Varianten-Codes auflösen|Resolve variant codes|Résoudre les codes de variantes|Resolver códigos de variantes
Farbe und Größe aus dem EAN ableiten|Derive colour and size from the EAN|Déduire couleur et taille de l’EAN|Deducir color y talla del EAN
Scannen in der Inventur|Scanning during stocktake|Scan pendant l’inventaire|Escaneo en inventario
Zählmengen per Scan erfassen|Record counts by scanning|Saisir les quantités par scan|Registrar cantidades escaneando
Für die Kamera von Telefon oder Tablet ist eine Freigabe im Browser nötig; ohne Freigabe bleibt der Handscanner aktiv.|The phone or tablet camera needs browser permission; without it the handheld scanner stays active.|La caméra du téléphone ou de la tablette nécessite une autorisation du navigateur ; sans elle, le scanner à main reste actif.|La cámara del teléfono o tableta requiere permiso del navegador; sin él, el escáner de mano sigue activo.
Legt die Länge fest, die alle Kassen-PINs haben müssen.|Sets the length all register PINs must have.|Définit la longueur de tous les PIN de caisse.|Define la longitud de todos los PIN de caja.
Stellen|digits|chiffres|dígitos
Anmeldung an der Kasse per PIN · Rollen je Terminal.|Register login by PIN · roles per terminal.|Connexion à la caisse par PIN · rôles par terminal.|Acceso a caja con PIN · roles por terminal.
Terminals dieses Standorts — Grundlage für die Rollenvergabe.|Terminals at this location — basis for assigning roles.|Terminaux de ce site — base de l’attribution des rôles.|Terminales de esta ubicación — base para asignar roles.
Rechte antippen zum Ändern · gilt für alle zugewiesenen Kassen.|Tap permissions to change · applies to all assigned registers.|Touchez les droits pour les modifier · valable pour toutes les caisses attribuées.|Toque los permisos para cambiarlos · se aplica a todas las cajas asignadas.
Teamleitung|Team lead|Chef d’équipe|Jefe de equipo
Angebote erstellen & versenden|Create & send quotes|Créer et envoyer des devis|Crear y enviar presupuestos
Angebote in Kasse übernehmen|Load quotes into checkout|Reprendre les devis en caisse|Pasar presupuestos a caja
Artikel & Bestände pflegen|Maintain products & stock|Gérer articles et stocks|Gestionar artículos y stock
Aufgaben delegieren|Delegate tasks|Déléguer des tâches|Delegar tareas
Berichte einsehen|View reports|Consulter les rapports|Ver informes
Bestellbeleg personalisiert drucken|Print personalised order slip|Imprimer un bon de commande personnalisé|Imprimir hoja de pedido personalizada
Bootsakten & Seriennummern pflegen|Maintain boat files & serial numbers|Gérer fiches bateaux et numéros de série|Gestionar fichas de barcos y números de serie
Datenbank & Backup verwalten|Manage database & backup|Gérer base de données et sauvegarde|Gestionar base de datos y copia
Dokumentvorlagen bearbeiten|Edit document templates|Modifier les modèles de documents|Editar plantillas de documentos
Einstellungen & Benutzer|Settings & users|Réglages et utilisateurs|Ajustes y usuarios
Journal & Transaktionen einsehen|View journal & transactions|Consulter journal et transactions|Ver diario y transacciones
Kassen anlegen & bearbeiten|Create & edit registers|Créer et modifier des caisses|Crear y editar cajas
Kunden verwalten|Manage customers|Gérer les clients|Gestionar clientes
Lieferanten verwalten|Manage suppliers|Gérer les fournisseurs|Gestionar proveedores
Preis manuell ändern|Change price manually|Modifier le prix manuellement|Cambiar precio manualmente
QR-Etiketten drucken|Print QR labels|Imprimer des étiquettes QR|Imprimir etiquetas QR
Rabatt gewähren|Grant discount|Accorder une remise|Conceder descuento
Rechnungskauf freigeben|Approve purchase on invoice|Autoriser l’achat sur facture|Autorizar compra con factura
Shop-Einstellungen bearbeiten|Edit shop settings|Modifier les réglages de la boutique|Editar ajustes de tienda
Storno / Retoure|Void / return|Annulation / retour|Anulación / devolución
Systemprotokoll einsehen|View system log|Consulter le journal système|Ver registro del sistema
Systemsprache festlegen|Set system language|Définir la langue du système|Definir idioma del sistema
Tagesabschluss / Kassenschnitt|End of day / cash-up|Clôture journalière / arrêté de caisse|Cierre diario / arqueo
Transaktionsstatus ändern|Change transaction status|Modifier le statut de transaction|Cambiar estado de transacción
TSE & Exporte|TSE & exports|TSE et exports|TSE y exportaciones
Umsatz-Dashboard einsehen|View sales dashboard|Consulter le tableau des ventes|Ver panel de ventas
Verkauf kassieren|Ring up sales|Encaisser des ventes|Cobrar ventas
Admin behält immer alle Rechte. Storni, Preisänderungen und Kassenabschluss bleiben protokollpflichtig — jede Aktion wird mit Benutzer und Zeitstempel im Journal festgehalten.|Admin always keeps all permissions. Voids, price changes and register closing must be logged — every action is recorded in the journal with user and timestamp.|L’admin conserve toujours tous les droits. Annulations, modifications de prix et clôtures restent journalisées — chaque action est enregistrée avec utilisateur et horodatage.|El administrador conserva siempre todos los permisos. Anulaciones, cambios de precio y cierres quedan registrados — cada acción se anota en el diario con usuario y hora.
Feld antippen, um eine Schicht zu wählen oder eine individuelle Zeit einzutragen.|Tap a field to choose a shift or enter a custom time.|Touchez un champ pour choisir un horaire ou saisir une heure personnalisée.|Toque un campo para elegir un turno o introducir una hora personalizada.
Früh|Early|Matin|Mañana
Spät|Late|Soir|Tarde
Ganztag|Full day|Journée|Jornada completa
+ Schichtart|+ Shift type|+ Type d’horaire|+ Tipo de turno
Frei|Off|Repos|Libre
Kommen und Gehen wird je Benutzer mit Kasse und Uhrzeit protokolliert.|Clock-in and clock-out are logged per user with register and time.|Arrivées et départs sont enregistrés par utilisateur avec caisse et heure.|Entradas y salidas se registran por usuario con caja y hora.
Gehen|Clock out|Départ|Salida
Ausgestempelt|Clocked out|Pointé sortant|Fichado salida
Kommen|Clock in|Arrivée|Entrada
Rolle wechseln|Change role|Changer de rôle|Cambiar rol
Zuweisung ändern|Change assignment|Modifier l’affectation|Cambiar asignación
Benutzer bearbeiten|Edit user|Modifier l’utilisateur|Editar usuario
Benutzer aktiv|User active|Utilisateur actif|Usuario activo
Benutzer entfernen|Remove user|Supprimer l’utilisateur|Eliminar usuario
Kasse aktiv|Register active|Caisse active|Caja activa
Kasse umbenennen|Rename register|Renommer la caisse|Renombrar caja
Kasse entfernen|Remove register|Supprimer la caisse|Eliminar caja
Rolle entfernen|Remove role|Supprimer le rôle|Eliminar rol
Admin hat immer alle Rechte|Admin always has all permissions|L’admin a toujours tous les droits|El administrador siempre tiene todos los permisos
Recht entziehen|Revoke permission|Retirer le droit|Retirar permiso
Recht erteilen|Grant permission|Accorder le droit|Conceder permiso
Änderungen werden sofort gespeichert und gelten für alle Kassen und Dokumente.|Changes are saved immediately and apply to all registers and documents.|Les modifications sont enregistrées immédiatement et s’appliquent à toutes les caisses et documents.|Los cambios se guardan al momento y se aplican a todas las cajas y documentos.
Zurücksetzen|Reset|Réinitialiser|Restablecer
Beleg-Vorschau|Receipt preview|Aperçu du ticket|Vista previa del ticket
Erscheint als Absender auf Belegen, Rechnungen und Bestellungen.|Appears as sender on receipts, invoices and orders.|Apparaît comme expéditeur sur tickets, factures et commandes.|Aparece como remitente en tickets, facturas y pedidos.
Firmenname|Company name|Raison sociale|Nombre de la empresa
Zusatz / Branche|Addition / industry|Complément / secteur|Complemento / sector
Straße und Hausnummer|Street and number|Rue et numéro|Calle y número
PLZ und Ort|Postcode and city|Code postal et ville|Código postal y ciudad
Land|Country|Pays|País
Telefon|Phone|Téléphone|Teléfono
Website|Website|Site web|Sitio web
Pflichtangaben im Fuß von Rechnungen.|Mandatory details in the invoice footer.|Mentions obligatoires en pied de facture.|Datos obligatorios en el pie de factura.
USt-IdNr.|VAT ID|N° de TVA intracom.|NIF-IVA
Steuernummer|Tax number|Numéro fiscal|Número fiscal
Handelsregister|Commercial register|Registre du commerce|Registro mercantil
Geschäftsführung / Inhaber|Management / owner|Direction / propriétaire|Dirección / propietario
Für Rechnungen und Überweisungen.|For invoices and bank transfers.|Pour les factures et virements.|Para facturas y transferencias.
Kontoinhaber|Account holder|Titulaire du compte|Titular de la cuenta
Bank|Bank|Banque|Banco
Eigenes Logo und Akzentfarbe für alle Dokumente.|Own logo and accent colour for all documents.|Logo et couleur d’accent pour tous les documents.|Logotipo y color de acento propios para todos los documentos.
Standard: zykol-Logo|Default: zykol logo|Par défaut : logo zykol|Por defecto: logotipo zykol
· PNG, JPG oder SVG|· PNG, JPG or SVG|· PNG, JPG ou SVG|· PNG, JPG o SVG
Logo hochladen|Upload logo|Importer un logo|Subir logotipo
Akzentfarbe|Accent colour|Couleur d’accent|Color de acento
Für Bestellbelege, Abholscheine und den Dokumentfuß.|For order slips, pick-up slips and the document footer.|Pour bons de commande, bons de retrait et pied de document.|Para hojas de pedido, de recogida y el pie de documento.
Montag – Freitag|Monday – Friday|Lundi – vendredi|Lunes – viernes
Kassenbeleg|Receipt|Ticket de caisse|Ticket de caja
Standardwerte für Rechnungen, Angebote und Belege.|Defaults for invoices, quotes and receipts.|Valeurs par défaut pour factures, devis et tickets.|Valores predeterminados para facturas, presupuestos y tickets.
Zahlungsziel (Tage)|Payment terms (days)|Délai de paiement (jours)|Plazo de pago (días)
Angebot gültig (Tage)|Quote valid (days)|Validité du devis (jours)|Validez del presupuesto (días)
Rückgabefrist (Tage)|Return period (days)|Délai de retour (jours)|Plazo de devolución (días)
Danke-Text auf Belegen|Thank-you text on receipts|Texte de remerciement sur les tickets|Texto de agradecimiento en tickets
Zusätzliche Fußzeile|Additional footer|Pied de page supplémentaire|Pie de página adicional
Verhalten an der Kasse und Adresse für Beleg-QR-Codes.|Checkout behaviour and address for receipt QR codes.|Comportement en caisse et adresse des QR codes des tickets.|Comportamiento en caja y dirección para códigos QR de tickets.
Aus|Off|Désactivé|Desactivado
Basis-Adresse für Beleg-QR-Codes|Base address for receipt QR codes|Adresse de base des QR codes des tickets|Dirección base para códigos QR de tickets
geschlossen|closed|fermé|cerrado
Vielen Dank für Ihren Einkauf!|Thank you for your purchase!|Merci pour votre achat !|¡Gracias por su compra!
z. B. Eigentumsvorbehalt, Garantiehinweise|e.g. retention of title, warranty notes|p. ex. réserve de propriété, garantie|p. ej. reserva de dominio, garantía
Gemeinsames Layout für alle Druck- und PDF-Exporte.|Shared layout for all print and PDF exports.|Mise en page commune pour toutes les impressions et exports PDF.|Diseño común para todas las impresiones y exportaciones PDF.
Kassenbericht & Z-Bon|Register report & Z report|Rapport de caisse et ticket Z|Informe de caja y cierre Z
Artikelliste|Product list|Liste des articles|Lista de artículos
Stammdaten-Export|Master data export|Export des données de base|Exportación de datos maestros
Bestands- & Inventurliste|Stock & stocktake list|Liste de stock et d’inventaire|Lista de stock e inventario
Zählprotokoll|Count record|Procès-verbal de comptage|Acta de recuento
DSFinV-K Protokoll|DSFinV-K log|Journal DSFinV-K|Registro DSFinV-K
Betriebsprüfung|Tax audit|Contrôle fiscal|Inspección fiscal
Layout & Briefkopf|Layout & letterhead|Mise en page et en-tête|Diseño y membrete
Papierformat|Paper size|Format du papier|Tamaño de papel
Seitenrand|Margin|Marge|Margen
zykol-logo.png · Kopfzeile links|zykol-logo.png · header left|zykol-logo.png · en-tête à gauche|zykol-logo.png · cabecera izquierda
Schriften|Fonts|Polices|Fuentes
Absenderzeile|Sender line|Ligne d’expéditeur|Línea de remitente
Inhalte auf allen Dokumenten|Content on all documents|Contenu de tous les documents|Contenido en todos los documentos
Logo in der Kopfzeile|Logo in header|Logo dans l’en-tête|Logotipo en la cabecera
Auf jeder gedruckten Seite|On every printed page|Sur chaque page imprimée|En cada página impresa
Seitenzahl in der Fußzeile|Page number in footer|Numéro de page en pied|Número de página en el pie
Bankverbindung im Fuß|Bank details in footer|Coordonnées bancaires en pied|Datos bancarios en el pie
Pflicht auf Rechnungen|Required on invoices|Obligatoire sur les factures|Obligatorio en facturas
TSE-QR-Code auf Belegen|TSE QR code on receipts|QR code TSE sur les tickets|Código QR TSE en tickets
Prüfwert nach DSFinV-K|Check value per DSFinV-K|Valeur de contrôle DSFinV-K|Valor de verificación DSFinV-K
Rechtliche Hinweise|Legal notes|Mentions légales|Avisos legales
Zahlungsziel, Eigentumsvorbehalt, Rückgabe|Payment terms, retention of title, returns|Délai de paiement, réserve de propriété, retour|Plazo de pago, reserva de dominio, devolución
Zahlungsdienstleister und Terminal für EC- und Kreditkarten.|Payment provider and terminal for debit and credit cards.|Prestataire de paiement et terminal pour cartes bancaires.|Proveedor de pagos y terminal para tarjetas de débito y crédito.
Terminal verbunden · bereit|Terminal connected · ready|Terminal connecté · prêt|Terminal conectado · listo
Testbuchung senden|Send test transaction|Envoyer une transaction test|Enviar transacción de prueba
Zahlungsdienstleister|Payment provider|Prestataire de paiement|Proveedor de pagos
Händler-Nr. (VU-Nummer)|Merchant no. (acquirer ID)|N° de commerçant (VAD)|N.º de comercio
Terminal-ID|Terminal ID|ID du terminal|ID del terminal
Terminal-Modell|Terminal model|Modèle de terminal|Modelo de terminal
Verbindung|Connection|Connexion|Conexión
Abrechnungskonto|Settlement account|Compte de règlement|Cuenta de liquidación
Girocard-Verfahren|Girocard method|Procédure girocard|Procedimiento girocard
girocard (electronic cash) + Kontaktlos|girocard (electronic cash) + contactless|girocard (electronic cash) + sans contact|girocard (electronic cash) + sin contacto
Auszahlung|Payout|Versement|Liquidación
wie zugrunde liegende Karte|as underlying card|comme la carte sous-jacente|como la tarjeta subyacente
Abwicklung & Kassenschnitt|Settlement & cash-up|Règlement et arrêté de caisse|Liquidación y arqueo
Letzte Transaktion|Last transaction|Dernière transaction|Última transacción
Umsatz Karte heute|Card sales today|Ventes carte aujourd’hui|Ventas con tarjeta hoy
Kassenschnitt|Cash-up|Arrêté de caisse|Arqueo
Letzter Kassenschnitt|Last cash-up|Dernier arrêté de caisse|Último arqueo
Trinkgeld / Tip|Tip|Pourboire|Propina
deaktiviert|disabled|désactivé|desactivado
Zahlung ohne Netz|Offline payment|Paiement hors ligne|Pago sin conexión
Technische Sicherheitseinrichtung (TSE)|Technical security device (TSE)|Dispositif de sécurité technique (TSE)|Dispositivo de seguridad técnica (TSE)
Aktiv · Zertifikat gültig|Active · certificate valid|Actif · certificat valide|Activo · certificado válido
Selbsttest starten|Start self-test|Lancer l’autotest|Iniciar autotest
Hardware-TSE (USB)|Hardware TSE (USB)|TSE matérielle (USB)|TSE de hardware (USB)
Hardware-TSE (microSD)|Hardware TSE (microSD)|TSE matérielle (microSD)|TSE de hardware (microSD)
Keine TSE|No TSE|Pas de TSE|Sin TSE
TSE-Typ|TSE type|Type de TSE|Tipo de TSE
Seriennummer|Serial number|Numéro de série|Número de serie
Zertifikat gültig bis|Certificate valid until|Certificat valide jusqu’au|Certificado válido hasta
Kassen-ID (Client)|Register ID (client)|ID de caisse (client)|ID de caja (cliente)
Signaturzähler|Signature counter|Compteur de signatures|Contador de firmas
Verbleibende Signaturen|Remaining signatures|Signatures restantes|Firmas restantes
unbegrenzt (Cloud)|unlimited (cloud)|illimité (cloud)|ilimitado (nube)
Meldung ans Finanzamt|Report to tax office|Déclaration au fisc|Notificación a Hacienda
Zeitsynchronisation|Time synchronisation|Synchronisation de l’heure|Sincronización horaria
Belegausgabepflicht|Mandatory receipt issue|Obligation de remise du ticket|Obligación de entregar ticket
Beleg wird bei jedem Vorgang erstellt|A receipt is created for every transaction|Un ticket est créé à chaque opération|Se crea un ticket en cada operación
QR-Code auf dem Beleg|QR code on receipt|QR code sur le ticket|Código QR en el ticket
Prüfwert nach DSFinV-K auf dem Bon drucken|Print DSFinV-K check value on receipt|Imprimer la valeur de contrôle DSFinV-K sur le ticket|Imprimir valor DSFinV-K en el ticket
Offline-Signaturen zwischenspeichern|Cache offline signatures|Mettre en cache les signatures hors ligne|Guardar firmas sin conexión
Täglicher DSFinV-K-Export|Daily DSFinV-K export|Export DSFinV-K quotidien|Exportación DSFinV-K diaria
Kasse ohne TSE sperren|Lock register without TSE|Bloquer la caisse sans TSE|Bloquear caja sin TSE
Kein Verkauf, wenn die Signatureinheit ausfällt|No sales if the signature unit fails|Aucune vente si le module de signature tombe en panne|Sin ventas si falla la unidad de firma
Protokoll & Export|Log & export|Journal et export|Registro y exportación
Letzte Signatur|Last signature|Dernière signature|Última firma
Letzter Selbsttest|Last self-test|Dernier autotest|Último autotest
Letzter DSFinV-K-Export|Last DSFinV-K export|Dernier export DSFinV-K|Última exportación DSFinV-K
Kassenabschluss|Register closing|Clôture de caisse|Cierre de caja
täglich, automatisch|daily, automatic|quotidien, automatique|diario, automático
Aufbewahrung|Retention|Conservation|Conservación
Primäre Warenwirtschaft ·|Primary inventory system ·|Gestion commerciale principale ·|Sistema de gestión principal ·
Verbindung testen|Test connection|Tester la connexion|Probar conexión
Mandant|Client|Mandant|Cliente
API-Endpunkt|API endpoint|Point de terminaison API|Endpoint de la API
API-Schlüssel|API key|Clé API|Clave API
Kassen-ID / Terminal|Register ID / terminal|ID de caisse / terminal|ID de caja / terminal
Abgleichintervall|Sync interval|Intervalle de synchronisation|Intervalo de sincronización
Belegexport|Receipt export|Export des tickets|Exportación de tickets
Artikel & Preise|Products & prices|Articles et prix|Artículos y precios
Stammdaten und Varianten aus zykol.ERP übernehmen|Import master data and variants from zykol.ERP|Reprendre données de base et variantes de zykol.ERP|Importar datos maestros y variantes de zykol.ERP
Bestände|Stock|Stocks|Stock
Bidirektional, Lagerorte inklusive|Bidirectional, including storage locations|Bidirectionnel, emplacements inclus|Bidireccional, incluidas ubicaciones
Vereine, Firmen und Verbände mit Konditionen|Clubs, companies and associations with terms|Clubs, entreprises et fédérations avec conditions|Clubes, empresas y federaciones con condiciones
Belege & Buchungen|Receipts & bookings|Tickets et écritures|Tickets y movimientos
Kassenjournal an die Finanzbuchhaltung|Register journal to accounting|Journal de caisse vers la comptabilité|Diario de caja a contabilidad
Offene Posten|Open items|Postes ouverts|Partidas abiertas
Zahlungsstatus von Rechnungskunden zurücklesen|Read back payment status of invoice customers|Relire le statut de paiement des clients sur facture|Leer el estado de pago de clientes con factura
Alternativ zu zykol.ERP — Zugangsdaten je System.|Alternative to zykol.ERP — credentials per system.|Alternative à zykol.ERP — identifiants par système.|Alternativa a zykol.ERP — credenciales por sistema.
Individuell (REST)|Custom (REST)|Personnalisé (REST)|Personalizado (REST)
Verbindungsart|Connection type|Type de connexion|Tipo de conexión
Endpunkt|Endpoint|Point de terminaison|Endpoint
Mandant / Berater-Nr.|Client / adviser no.|Mandant / n° de conseiller|Cliente / n.º de asesor
Datenumfang|Data scope|Périmètre des données|Alcance de datos
Artikel, Bestand, Belege|Products, stock, receipts|Articles, stock, tickets|Artículos, stock, tickets
Konfliktregel|Conflict rule|Règle de conflit|Regla de conflicto
ERP führt bei Preisen, Kasse bei Beständen|ERP leads on prices, register on stock|L’ERP prime pour les prix, la caisse pour les stocks|El ERP manda en precios, la caja en stock
Verbindung aktiv|Connection active|Connexion active|Conexión activa
Artikel, Bestände und Bestellungen mit dem Onlineshop abgleichen.|Sync products, stock and orders with the online shop.|Synchroniser articles, stocks et commandes avec la boutique en ligne.|Sincronizar artículos, stock y pedidos con la tienda online.
Aktiv · Bestände live|Active · live stock|Actif · stocks en direct|Activo · stock en vivo
Inaktiv|Inactive|Inactif|Inactivo
nicht verbunden|not connected|non connecté|no conectado
Zugangsdaten erforderlich|Credentials required|Identifiants requis|Se requieren credenciales
REST oder Webhook für Systeme ohne fertigen Konnektor.|REST or webhook for systems without a ready-made connector.|REST ou webhook pour les systèmes sans connecteur prêt.|REST o webhook para sistemas sin conector listo.
In der Anleitung suchen|Search the manual|Rechercher dans le guide|Buscar en el manual
Standardsprache und Sprache je Benutzer festlegen.|Set default language and language per user.|Définir la langue par défaut et la langue par utilisateur.|Definir idioma predeterminado y por usuario.
Alle sicherheitsrelevanten Aktionen im Volltext einsehen.|View all security-relevant actions in full.|Consulter en détail toutes les actions sensibles.|Ver en detalle todas las acciones relevantes para la seguridad.
Sicherungen, Wiederherstellung und Datenexport.|Backups, restore and data export.|Sauvegardes, restauration et export de données.|Copias, restauración y exportación de datos.
Übersetzt werden Navigation, Überschriften, Beschriftungen und Schaltflächen. Artikel-, Kunden- und Belegdaten bleiben in der erfassten Sprache.|Navigation, headings, labels and buttons are translated. Product, customer and receipt data stay in the language entered.|La navigation, les titres, libellés et boutons sont traduits. Les données articles, clients et tickets restent dans la langue saisie.|Se traducen navegación, títulos, etiquetas y botones. Los datos de artículos, clientes y tickets quedan en el idioma introducido.
Als Angebot speichern|Save as quote|Enregistrer comme devis|Guardar como presupuesto
Warenkorb einklappen|Collapse cart|Réduire le panier|Contraer carrito
Separaten Bestellbeleg mit Personalisierung drucken|Print separate order slip with personalisation|Imprimer un bon de commande séparé avec personnalisation|Imprimir hoja de pedido aparte con personalización
Warenkorb als Angebot (Entwurf) speichern|Save cart as quote (draft)|Enregistrer le panier comme devis (brouillon)|Guardar carrito como presupuesto (borrador)
Separat zum Kassenbeleg ·|Separate from the receipt ·|Séparé du ticket de caisse ·|Aparte del ticket de caja ·
Schließen|Close|Fermer|Cerrar
Drucken / PDF|Print / PDF|Imprimer / PDF|Imprimir / PDF
personalisiert|personalised|personnalisé|personalizado
Standard|Standard|Standard|Estándar
Kunde & Übergabe|Customer & handover|Client et remise|Cliente y entrega
Druckoptionen|Print options|Options d’impression|Opciones de impresión
mit Preisen · Unterschrift|with prices · signature|avec prix · signature|con precios · firma
Kunde: ______________________|Customer: ______________________|Client : ______________________|Cliente: ______________________
Bestell-Nr.|Order no.|N° de commande|N.º de pedido
Abholbereit ab|Ready for pick-up from|Disponible à partir du|Listo para recoger desde
Übergabe|Handover|Remise|Entrega
Bearbeitet von|Handled by|Traité par|Atendido por
Vielen Dank für Ihre Bestellung. Wir melden uns, sobald Ihre Ware abholbereit ist.|Thank you for your order. We will contact you as soon as your goods are ready for pick-up.|Merci pour votre commande. Nous vous contacterons dès que vos articles seront prêts.|Gracias por su pedido. Le avisaremos en cuanto su mercancía esté lista para recoger.
Artikel & Personalisierung|Products & personalisation|Articles et personnalisation|Artículos y personalización
Ort, Datum|Place, date|Lieu, date|Lugar, fecha
Unterschrift Kunde – Personalisierung geprüft|Customer signature – personalisation checked|Signature du client – personnalisation vérifiée|Firma del cliente – personalización revisada
· Kein Kassenbeleg.|· Not a receipt.|· Pas un ticket de caisse.|· No es un ticket de caja.
Bestellung online abrufen|View order online|Consulter la commande en ligne|Ver pedido en línea
Im Kalender|In calendar|Dans le calendrier|En el calendario
Wechselgeld zählen und Kasse öffnen|Count change and open register|Compter le fonds de caisse et ouvrir la caisse|Contar el cambio y abrir caja
Bestellvorschläge für Nelo und Plastex prüfen|Check order suggestions for Nelo and Plastex|Vérifier les propositions de commande Nelo et Plastex|Revisar propuestas de pedido para Nelo y Plastex
Sonntag · Laden geschlossen, Regatta|Sunday · store closed, regatta|Dimanche · magasin fermé, régate|Domingo · tienda cerrada, regata
Einstellungen öffnen|Open settings|Ouvrir les réglages|Abrir ajustes
Lieferanten öffnen|Open suppliers|Ouvrir les fournisseurs|Abrir proveedores
Reformationstag · geschlossen. Termine und Aufgaben stehen am nächsten Werktag.|Reformation Day · closed. Appointments and tasks are on the next working day.|Fête de la Réformation · fermé. Rendez-vous et tâches sont reportés au prochain jour ouvré.|Día de la Reforma · cerrado. Citas y tareas pasan al siguiente día laborable.
Ware bereitstellen|Prepare goods|Préparer la marchandise|Preparar la mercancía
Im Kalender zeigen|Show in calendar|Afficher dans le calendrier|Mostrar en el calendario
Verkaufsfläche|Sales floor|Surface de vente|Zona de venta
Lieferung|Delivery|Livraison|Entrega
Abholung|Pick-up|Retrait|Recogida
Werkstatt|Workshop|Atelier|Taller
Regatta|Regatta|Régate|Regata
Messe|Trade fair|Salon|Feria
Regatta / Messe|Regatta / trade fair|Régate / salon|Regata / feria
Alle Lagerorte|All storage locations|Tous les emplacements|Todas las ubicaciones
Rechnungsdrucker|Invoice printer|Imprimante à factures|Impresora de facturas
Labeldrucker|Label printer|Imprimante d’étiquettes|Impresora de etiquetas
QR-Etikettendrucker|QR label printer|Imprimante d’étiquettes QR|Impresora de etiquetas QR
Firma & Kontakt|Company & contact|Entreprise et contact|Empresa y contacto
Rechtliches & Steuern|Legal & tax|Juridique et fiscal|Legal e impuestos
Bankverbindung|Bank details|Coordonnées bancaires|Datos bancarios
Logo & Farben|Logo & colours|Logo et couleurs|Logotipo y colores
Öffnungszeiten|Opening hours|Horaires d’ouverture|Horario de apertura
Nummernkreise|Number ranges|Numérotation|Numeración
Bestellbeleg|Order slip|Bon de commande|Hoja de pedido
Konditionen & Texte|Terms & texts|Conditions et textes|Condiciones y textos
Kasse & Online|Checkout & online|Caisse et en ligne|Caja y online
Portugal|Portugal|Portugal|Portugal
Polen|Poland|Pologne|Polonia
Serbien|Serbia|Serbie|Serbia
Deutschland|Germany|Allemagne|Alemania
Niederlande|Netherlands|Pays-Bas|Países Bajos
Ansprechpartner (Demo)|Contact person (demo)|Interlocuteur (démo)|Persona de contacto (demo)
ganztägig|all day|toute la journée|todo el día
Tagesabschluss Kasse durchführen|Do end-of-day register closing|Effectuer la clôture journalière|Realizar el cierre diario de caja
Backup-Protokoll prüfen|Check backup log|Vérifier le journal de sauvegarde|Revisar registro de copias
TSE-Export für Steuerberater erstellen|Create TSE export for tax adviser|Créer l’export TSE pour le comptable|Crear exportación TSE para el asesor fiscal
Inventur Paddelschrank abschließen|Finish stocktake of paddle cabinet|Terminer l’inventaire de l’armoire à pagaies|Terminar inventario del armario de palas
Reklamation Nelo beantworten|Reply to Nelo complaint|Répondre à la réclamation Nelo|Responder a la reclamación de Nelo
Offene Stornos freigeben|Approve open voids|Valider les annulations en attente|Aprobar anulaciones pendientes
Okt|Oct|Oct|Oct
Nov|Nov|Nov|Nov
Dez|Dec|Déc|Dic
Jan|Jan|Janv|Ene
Feb|Feb|Févr|Feb
Mär|Mar|Mars|Mar
Apr|Apr|Avr|Abr
Mai|May|Mai|May
Jun|Jun|Juin|Jun
Jul|Jul|Juil|Jul
Aug|Aug|Août|Ago
Sep|Sep|Sept|Sep
Mo|Mon|Lun|Lun
Di|Tue|Mar|Mar
Mi|Wed|Mer|Mié
Do|Thu|Jeu|Jue
Fr|Fri|Ven|Vie
Sa|Sat|Sam|Sáb
So|Sun|Dim|Dom
Light|Light|Clair|Claro
Dark|Dark|Sombre|Oscuro
Kanupolo|Canoe polo|Kayak-polo|Kayak-polo
Canadier|Canoe|Canoë|Canoa
Status|Status|Statut|Estado
Logo|Logo|Logo|Logotipo
EAN / GTIN|EAN / GTIN|EAN / GTIN|EAN / GTIN
8, 12, 13 oder 14 Ziffern – oder scannen|8, 12, 13 or 14 digits – or scan|8, 12, 13 ou 14 chiffres – ou scanner|8, 12, 13 o 14 dígitos – o escanear
leer lassen oder scannen|leave empty or scan|laisser vide ou scanner|dejar vacío o escanear
Die EAN darf nur Ziffern enthalten.|The EAN may only contain digits.|L’EAN ne peut contenir que des chiffres.|El EAN solo puede contener dígitos.
Keine Änderung.|No change.|Aucune modification.|Sin cambios.
EAN entfernt.|EAN removed.|EAN supprimé.|EAN eliminado.
Noch kein EAN-Scan in dieser Sitzung|No EAN scan in this session yet|Aucun scan EAN dans cette session|Aún no hay escaneos EAN en esta sesión
Noch kein Artikel mit EAN|No product with an EAN yet|Aucun article avec EAN|Aún no hay artículos con EAN
Eingangsrechnungen|Supplier invoices|Factures fournisseurs|Facturas de proveedores
Noch kein Lieferant angelegt – zuerst unter Lager › Lieferanten „Lieferant hinzufügen“.|No supplier yet – first use “Add supplier” under Warehouse › Suppliers.|Aucun fournisseur – utilisez d’abord « Ajouter un fournisseur » sous Entrepôt › Fournisseurs.|Aún no hay proveedores: primero «Añadir proveedor» en Almacén › Proveedores.|Ainda sem fornecedor – primeiro «Adicionar fornecedor» em Armazém › Fornecedores.
Eingangsrechnung erfassen|Record supplier invoice|Saisir une facture fournisseur|Registrar factura de proveedor
Eingangsrechnung buchen|Post supplier invoice|Comptabiliser la facture fournisseur|Contabilizar factura de proveedor
Kundenrechnungen|Customer invoices|Factures clients|Facturas de clientes
Wie ist die Rechnung gekommen?|How did the invoice arrive?|Comment la facture est-elle arrivée ?|¿Cómo llegó la factura?
E-Rechnung|E-invoice|Facture électronique|Factura electrónica
PDF-Rechnung|PDF invoice|Facture PDF|Factura PDF
Scan / Foto|Scan / photo|Scan / photo|Escaneo / foto
Datei wählen|Choose file|Choisir un fichier|Elegir archivo
Beispiel verwenden|Use example|Utiliser un exemple|Usar ejemplo
Andere Datei|Other file|Autre fichier|Otro archivo
XML ansehen|View XML|Voir le XML|Ver XML
Rechnungsnummer *|Invoice number *|Numéro de facture *|Número de factura *
Rechnungsdatum *|Invoice date *|Date de facture *|Fecha de factura *
Fällig am *|Due on *|Échéance *|Vence el *
+ Position|+ Line|+ Ligne|+ Línea
EK netto €|Net cost €|Prix d'achat HT €|Coste neto €
Netto (Positionen)|Net (lines)|HT (lignes)|Neto (líneas)
Brutto (Positionen)|Gross (lines)|TTC (lignes)|Bruto (líneas)
Rechnungsbetrag laut Beleg (brutto) *|Invoice amount per document (gross) *|Montant selon facture (TTC) *|Importe según factura (bruto) *
Rechnungsbetrag laut Beleg|Invoice amount per document|Montant selon facture|Importe según factura
Rechnung ansehen|View invoice|Voir la facture|Ver factura
Zur Bestellung|Go to order|Vers la commande|Ir al pedido
Korrigieren|Correct|Corriger|Corregir
Korrektur speichern|Save correction|Enregistrer la correction|Guardar corrección
Eingangsrechnungen als CSV|Supplier invoices as CSV|Factures fournisseurs en CSV|Facturas de proveedores en CSV
Offene Rechnungen von Lieferanten zu den Lieferantenbestellungen.|Open supplier invoices for supplier orders.|Factures fournisseurs ouvertes liées aux commandes fournisseurs.|Facturas de proveedores abiertas de los pedidos a proveedores.
Offene Eingangsrechnungen|Open supplier invoices|Factures fournisseurs ouvertes|Facturas de proveedores abiertas
Abweichung zur Bestellung|Differs from order|Écart avec la commande|Diferencia con el pedido
Abweichung|Difference|Écart|Diferencia
Preis unsicher erkannt – bitte mit dem Beleg vergleichen.|Price recognised with low confidence – please compare with the document.|Prix reconnu avec incertitude – veuillez comparer avec la facture.|Precio reconocido con dudas – compárelo con el documento.
Verlauf|History|Historique|Historial
`;
  var P = `
Anmelden|Iniciar sessão
1. Person wählen|1. Escolher pessoa
2. PIN eingeben|2. Introduzir PIN
PIN vergessen|PIN esquecido
Anfrage gesendet|Pedido enviado
Wählen Sie Ihren Namen aus. Eine Filialleitung oder ein Admin setzt die PIN zurück.|Selecione o seu nome. Um gerente ou administrador irá repor o PIN.
Anfrage an Filialleitung senden|Enviar pedido ao gerente
Zurück zum Login|Voltar ao início de sessão
Menü einklappen|Recolher menu
PIN ändern|Alterar PIN
Neue PIN|Novo PIN
PIN bestätigen|Confirmar PIN
PIN speichern|Guardar PIN
Stammdaten|Dados mestre
Artikelverwaltung|Gestão de artigos
Artikel, Preise und Bestände pflegen.|Gerir artigos, preços e stock.
CSV-Export|Exportar CSV
Rubriken verwalten|Gerir categorias
Neuer Artikel|Novo artigo
Artikel|Artigo
Art.-Nr.|Ref.
Kategorie|Categoria
Preis|Preço
Bestand|Stock
Status|Estado
Keine Artikel gefunden.|Nenhum artigo encontrado.
Bestandsänderungen wirken in diesem Prototyp nur lokal — keine Anbindung an Warenwirtschaft oder TSE.|As alterações de stock são apenas locais neste protótipo — sem ligação ao ERP nem à TSE.
Journal|Diário
Transaktionen|Transações
DSFinV-K Export|Exportar DSFinV-K
Tagesabschluss|Fecho do dia
Beleg|Talão
Zeit|Hora
Positionen|Linhas
Zahlart|Pagamento
Betrag|Montante
Kunden|Clientes
Privatkunden, Vereine, Firmen und Verbände verwalten.|Gerir particulares, clubes, empresas e federações.
Neuer Kunde|Novo cliente
Kunde|Cliente
Typ|Tipo
Kontakt|Contacto
Konditionen|Condições
Umsatz Jahr|Vendas do ano
Keine Kunden gefunden.|Nenhum cliente encontrado.
Auswertung|Análise
Berichte|Relatórios
Bericht als PDF|Relatório em PDF
Umsatzverlauf|Evolução das vendas
Zahlarten|Formas de pagamento
Kundenarten|Tipos de cliente
Kasse|Caixa
Umsatz|Vendas
Bons|Talões
Ø Bon|Talão médio
Anteil|Quota
Storni|Anulações
Top-Artikel|Artigos principais
Warengruppen|Grupos de artigos
Lager|Armazém
Bestände je Lagerort, Reservierungen und Nachbestellung.|Stock por local, reservas e reposição.
Inventur starten|Iniciar inventário
Wareneingang buchen|Registar entrada
Lagerort|Local
Reserv.|Reserv.
Verfügbar|Disponível
Korrektur|Correção
Nachbestellvorschlag|Proposta de encomenda
Bestellvorschlag übernehmen|Aplicar proposta
Letzte Bewegungen|Últimos movimentos
Einkauf|Compras
Lieferanten|Fornecedores
Stammdaten, Konditionen und Sortiment je Hersteller.|Dados, condições e gama por fabricante.
Lieferant hinzufügen|Adicionar fornecedor
Lieferant|Fornecedor
Ansprechpartner|Pessoa de contacto
Sortiment|Gama
Lieferzeit|Prazo de entrega
Volumen|Volume
Kontaktieren|Contactar
Bearbeiten|Editar
Kein Lieferant gefunden.|Nenhum fornecedor encontrado.
Bootsakten|Fichas de barcos
Verkaufte Boote|Barcos vendidos
Jedes verkaufte Boot mit Kaufdatum, Wartungen und Reparaturen.|Cada barco vendido com data de compra, manutenções e reparações.
Boot|Barco
Kaufdatum|Data de compra
Garantie|Garantia
Service|Serviço
Historie|Histórico
Vertrieb|Vendas
Angebote|Orçamentos
Angebote erstellen, als PDF versenden und nach Zusage direkt in die Kasse übernehmen.|Criar orçamentos, enviá-los em PDF e passá-los para a caixa após aceitação.
Neues Angebot|Novo orçamento
Angebot|Orçamento
Gültig bis|Válido até
Summe|Total
Kein Angebot gefunden.|Nenhum orçamento encontrado.
Alle Angebote|Todos os orçamentos
Kunde & Konditionen|Cliente e condições
E-Mail|E-mail
Zahlung|Pagamento
Kundenrabatt|Desconto de cliente
Freie Position|Linha livre
Bezeichnung|Descrição
Menge|Qtd.
Einzelpreis|Preço unitário
Rabatt|Desconto
Anmerkung zum Angebot|Nota do orçamento
Listenpreis|Preço de tabela
Netto|Líquido
zzgl. 19 % USt|mais 19 % IVA
Gesamt brutto|Total com IVA
In Kasse übernehmen|Passar para a caixa
Angenommen|Aceite
Abgelehnt|Recusado
Duplizieren|Duplicar
Löschen|Eliminar
PDF erzeugen|Gerar PDF
Per Mail senden|Enviar por e-mail
Datum|Data
Gesamt|Total
Gesamtbetrag|Montante total
Mit freundlichen Grüßen|Com os melhores cumprimentos
System|Sistema
Einstellungen|Definições
Drucker, ERP-Anbindung und Webshops für dieses Terminal.|Impressoras, ligação ERP e lojas online para este terminal.
Synchronisation|Sincronização
Anderes ERP-System anbinden|Ligar outro ERP
Feldzuordnung öffnen|Abrir mapeamento de campos
Verbindung speichern|Guardar ligação
Barcode-Scanner|Leitor de códigos de barras
Verhalten|Comportamento
Unterstützte Codes & Test|Códigos suportados e teste
Letzte Scans|Últimas leituras
PIN-Sicherheit|Segurança do PIN
Benutzer|Utilizadores
Benutzer anlegen|Criar utilizador
Vorname|Nome próprio
Nachname|Apelido
Kürzel|Iniciais
Kassen-PIN|PIN da caixa
E-Mail-Adresse|Endereço de e-mail
Rolle|Função
Zugewiesene Kassen|Caixas atribuídas
Abbrechen|Cancelar
Kassen|Caixas
PIN|PIN
Aktion|Ação
Kasse anlegen|Adicionar caixa
Neue Kasse anlegen|Adicionar nova caixa
Kassen-ID|ID da caixa
Standort / Bezeichnung|Local / nome
Bondrucker|Impressora de talões
Kasse speichern|Guardar caixa
Speichern|Guardar
Rollen und Rechte|Funções e permissões
Rolle anlegen|Criar função
Rollenname|Nome da função
Recht|Permissão
Mitarbeitende|Pessoal
Arbeitszeiterfassung|Registo de horas
Heute|Hoje
Woche|Semana
Soll|Objetivo
Saldo|Saldo
Admin|Admin
Systemweite Einstellungen mit Vollzugriff — nur für das root-Konto sichtbar.|Definições do sistema com acesso total — visíveis apenas para a conta root.
Systemsprachen|Idiomas do sistema
Systemprotokoll|Registo do sistema
Datenbank & Backup|Base de dados e cópia de segurança
Dokumentvorlagen|Modelos de documentos
Vorlage öffnen|Abrir modelo
Vorschau|Pré-visualização
Vorlagen speichern|Guardar modelos
Kartenzahlung|Pagamento com cartão
Akzeptierte Karten|Cartões aceites
Kassenschnitt jetzt|Fecho de caixa agora
Pflichtfunktionen|Funções obrigatórias
DSFinV-K exportieren|Exportar DSFinV-K
TSE-Konfiguration speichern|Guardar configuração TSE
Webshops|Lojas online
Eigene Schnittstelle|Interface própria
Schnittstelle|Interface
Feldzuordnung|Mapeamento de campos
Zuordnung testen|Testar mapeamento
Zuordnung speichern|Guardar mapeamento
Richtung|Direção
Pflicht|Obrigatório
Aktiv|Ativo
Nicht zugeordnet|Não mapeado
Zuordnen|Mapear
Kunde speichern|Guardar cliente
Belegvorschau|Pré-visualização do talão
Position|Linha
Einzel|Unidade
In neuem Tab|Num novo separador
Drucken|Imprimir
Rubriken|Categorias
Anlegen|Criar
Auswahl|Seleção
Hinzufügen|Adicionar
Gruppe anlegen|Criar grupo
Entfernen|Remover
Alle PDFs erzeugen|Gerar todos os PDF
Fertig|Concluído
Beleghistorie|Histórico de talões
Ansehen|Ver
Gekaufte Produkte|Produtos comprados
TSE-Signatur|Assinatura TSE
Belegsumme|Total do talão
Beleg drucken|Imprimir talão
Storno|Anulação
Warenkorb|Carrinho
Kundenliste öffnen|Abrir lista de clientes
Noch keine Artikel|Ainda sem artigos
Artikel antippen, um sie zu kassieren.|Toque nos artigos para os registar.
Übernehmen|Aplicar
Zwischensumme (netto)|Subtotal (líquido)
Karte|Cartão
Bar|Numerário
Rechnung|Fatura
Beleg & Abschluss|Talão e conclusão
Kasse wählen|Escolher caixa
Kassen verwalten …|Gerir caixas …
Farbe|Cor
Größe|Tamanho
Seriennummern|Números de série
Zu zahlen|A pagar
Zurück|Voltar
Beleg als PDF|Talão em PDF
Neuer Vorgang|Nova venda
Artikel suchen oder scannen|Pesquisar ou ler artigo
Artikel, Hersteller oder Artikelnummer|Artigo, fabricante ou referência
Belegnummer, Kassierer oder Artikel|N.º de talão, operador ou artigo
Name, Ort, Kundennummer oder Ansprechpartner|Nome, localidade, n.º de cliente ou contacto
Artikel oder Artikelnummer|Artigo ou referência
Hersteller, Firma, Ansprechpartner oder Sortiment|Fabricante, empresa, contacto ou gama
Modell, Seriennummer, Kunde oder Beleg|Modelo, n.º de série, cliente ou talão
Angebotsnummer, Kunde oder Artikel|N.º de orçamento, cliente ou artigo
Kunde zuordnen — Name oder Nummer|Associar cliente — nome ou número
Alle|Todos
Boote|Barcos
Paddel|Pagaias
Bekleidung|Vestuário
Sicherheit|Segurança
Zubehör|Acessórios
Niedrig|Baixo
Nicht verfügbar|Indisponível
Abgeschlossen|Concluído
Offen|Aberto
Storniert|Anulado
Entwurf|Rascunho
Versendet|Enviado
Abgelaufen|Expirado
Drucker|Impressoras
Benutzer & Rollen|Utilizadores e funções
TSE & Kassensicherung|TSE e segurança da caixa
ERP-Anbindung|Ligação ERP
Webshops & API|Lojas online e API
Abmelden|Terminar sessão
Menü sortieren|Ordenar menu
Sortieren beenden|Terminar ordenação
Monat|Mês
Jahr|Ano
Systemsprache|Idioma do sistema
Standardsprache für Anmeldung, Belege und alle Benutzer ohne eigene Einstellung.|Idioma predefinido para o início de sessão, talões e utilizadores sem definição própria.
Sprache je Benutzer|Idioma por utilizador
Überschreibt die Systemsprache für einzelne Personen.|Substitui o idioma do sistema para pessoas específicas.
Wie System|Igual ao sistema
Aktiv für alle|Ativo para todos
Übersetzungsstand|Cobertura da tradução
Protokolleinträge|Entradas do registo
Warnungen|Avisos
Fehler|Erros
Sicherheitsereignisse|Eventos de segurança
Ereignis|Evento
Ebene|Nível
Zeitstempel|Carimbo de data/hora
Protokoll exportieren|Exportar registo
Datenbank|Base de dados
Backup-Plan|Plano de cópias
Jetzt sichern|Copiar agora
Integrität prüfen|Verificar integridade
Wiederherstellen|Restaurar
Sicherungen|Cópias de segurança
Datenexport|Exportação de dados
Dauer|Duração
Ziel|Destino
Prüfsumme|Soma de verificação
Automatisch|Automática
Manuell|Manual
Vor Update|Antes da atualização
Verifiziert|Verificada
Rennboote|Barcos de competição
Rennpaddel|Pagaias de competição
Schwimmwesten|Coletes salva-vidas
Schuhe & Zubehör|Calçado e acessórios
Verkauf|Vendas
Filialleitung|Gerente de loja
Aushilfe|Auxiliar
PIN vergessen?|Esqueceu o PIN?
Als root einloggen|Entrar como root
Online-Modus|Modo online
Kalender|Calendário
Schwimmwesten|Coletes salva-vidas
Schuhe & Zubehör|Calçado e acessórios
Rennpaddel|Pagaias de competição
Seekajak|Caiaque de mar
Tourenkajak|Caiaque de travessia
Seekajak Zweier|Caiaque de mar duplo
Marathon-Kajak|Caiaque de maratona
Wildwasser Riverrunner|Águas bravas river runner
Wildwasser Creeker|Águas bravas creeker
Mannschaftscanadier|Canoa de equipa
Rennsport-Paddel|Pagaia de velocidade
Wildwasser-Paddel|Pagaia de águas bravas
Slalom-Paddel|Pagaia de slalom
Touren-/Seekajakpaddel|Pagaia de travessia/mar
Polo-Paddel|Pagaia de kayak-polo
Stechpaddel|Pagaia de canoa
Neoprenanzug|Fato de neoprene
Neopren-Top|Top de neoprene
Neopren-Hose|Calças de neoprene
Fleece & Midlayer|Polar e camada intermédia
Technisches Top|Top técnico
Paddeljacke|Casaco de remo
Paddelhose|Calças de remo
Baselayer|Camada base
Wetterschutzjacke|Casaco impermeável
Isolationsjacke|Casaco isolante
Technische Hose|Calças técnicas
Neoprenschuh|Sapato de neoprene
Bootsschuh|Sapato de vela
Handschuhe|Luvas
Kopfbedeckung|Chapéu
Packsack|Saco estanque
Rucksack|Mochila
Tasche|Saco
Ausrüstung|Equipamento
Cloud synchron|Nuvem sincronizada
Sperren|Bloquear
Menü ein-/ausklappen|Recolher/expandir menu
Zum Verschieben ziehen|Arrastar para mover
Menüreihenfolge anpassen|Alterar ordem do menu
Produktdetails|Detalhes do produto
Farbe und Größe wählen|Escolher cor e tamanho
Zur Kasse|Ir para a caixa
Kasse wechseln|Mudar de caixa
Bildschirm sperren|Bloquear ecrã
Warenkorb öffnen/schließen|Abrir/fechar carrinho
Umsatz-Dashboard|Painel de vendas
Zum Kalender|Ir para o calendário
Überfällig|Em atraso
Nur überfällige zeigen|Mostrar só em atraso
Termine heute|Compromissos hoje
Im Kalender öffnen|Abrir no calendário
Offene Aufgaben heute|Tarefas pendentes hoje
Erledigte ausblenden|Ocultar concluídas
Termine bis Sonntag|Compromissos até domingo
Woche im Kalender|Semana no calendário
Alle auf Montag|Tudo para segunda
Öffnen|Abrir
Morgen|Amanhã
Bestand · Zählliste Brača und Jantex|Stock · lista de contagem Brača e Jantex
Sonntag · geschlossen. Termine und Aufgaben stehen am nächsten Werktag.|Domingo · fechado. Compromissos e tarefas passam para o próximo dia útil.
Aufgaben heute|Tarefas de hoje
Keine offenen Aufgaben für heute.|Sem tarefas pendentes para hoje.
Bis nächsten Sonntag|Até ao próximo domingo
Montag|Segunda-feira
Dienstag|Terça-feira
Nichts geplant.|Nada planeado.
Mittwoch|Quarta-feira
Donnerstag|Quinta-feira
Freitag|Sexta-feira
Samstag|Sábado
Wareneingang prüfen und einbuchen|Verificar e registar a entrada de mercadoria
Sonntag|Domingo
Sonntag · geschlossen|Domingo · fechado
Erledigt / offen|Concluído / pendente
Auf morgen verschieben|Adiar para amanhã
Aufgabe verteilen|Atribuir tarefa
Artikel öffnen|Abrir artigos
Bestand öffnen|Abrir stock
Kunde öffnen|Abrir cliente
Transaktionen öffnen|Abrir transações
Neue Aufgabe, z. B. Lieferant Brača anrufen|Nova tarefa, p. ex. ligar ao fornecedor Brača
Tag im Kalender öffnen|Abrir dia no calendário
Artikel aktiv|Artigos ativos
Niedriger Bestand|Stock baixo
Nachbestellung offen|Encomenda pendente
Lagerwert (brutto)|Valor de stock (bruto)
Alle Standorte|Todos os locais
Artikel bearbeiten|Editar artigo
Buchungen von|Movimentos de
— je Kasse ein eigenes Journal.|— um diário por caixa.
Buchungen heute|Movimentos de hoje
Umsatz heute (brutto)|Vendas de hoje (bruto)
ohne Storni|sem anulações
Offene Rechnungen|Faturas pendentes
Zahlungseingang ausstehend|Pagamento pendente
protokolliert|registado
Zeitraum|Período
Gestern|Ontem
Dieser Monat|Este mês
Vormonat|Mês anterior
Quartal|Trimestre
Benutzerdefiniert|Personalizado
Nach Beleg sortieren|Ordenar por talão
Nach Zeit sortieren|Ordenar por hora
Nach Positionen sortieren|Ordenar por linhas
Nach Zahlart sortieren|Ordenar por meio de pagamento
Nach Status sortieren|Ordenar por estado
Nach Betrag sortieren|Ordenar por valor
Status ändern|Alterar estado
Kunden gesamt|Total de clientes
Vereine & Verbände|Clubes e federações
mit Rahmenrabatt|com desconto acordado
alle Kunden|todos os clientes
Privat|Particular
Verein|Clube
Firma|Empresa
Verband|Federação
Schule|Escola
Direktzahlung|Pagamento direto
Noch kein Kauf|Ainda sem compras
Sofortzahlung|Pagamento imediato
Vereine, Firmen und Verbände können Rechnungskauf und Rahmenrabatte nutzen; Privatkunden zahlen direkt an der Kasse.|Clubes, empresas e federações podem comprar a fatura e usar descontos acordados; os particulares pagam na caixa.
Kundenakte öffnen|Abrir ficha de cliente
Kunde editieren|Editar cliente
Offen beim Kunden|Pendente do cliente
Entwürfe|Rascunhos
noch nicht versendet|ainda não enviados
Annahmequote|Taxa de aceitação
Design-Prototyp — Angebote sind Beispieldaten.|Protótipo de design — os orçamentos são dados de exemplo.
Planung|Planeamento
Lieferungen, Abholungen, Werkstatttermine, auslaufende Angebote und Messen im Monatsüberblick.|Entregas, levantamentos, marcações de oficina, orçamentos a expirar e feiras do mês num relance.
Termine für Verkaufsraum|Compromissos para Verkaufsraum
Ausgewählter Tag|Dia selecionado
+ Termin an diesem Tag|+ Compromisso neste dia
Keine Termine an diesem Tag.|Sem compromissos neste dia.
Vorheriger Monat|Mês anterior
Nächster Monat|Mês seguinte
Termine für KASSE-03 Mobil|Compromissos para KASSE-03 Mobil
Umsatz, Zahlarten und Warengruppen — Auswertung für|Vendas, meios de pagamento e grupos de produtos — análise de
Alle Kassen|Todas as caixas
Umsatz (brutto)|Vendas (bruto)
Ø Bonwert|Ø valor médio do talão
Storni & Retouren|Anulações e devoluções
Firmen & Wiederverkauf|Empresas e revenda
Vereine|Clubes
Verbände & Schulen|Federações e escolas
Privatkunden|Particulares
Boote (Nelo, Plastex, Lettmann)|Barcos (Nelo, Plastex, Lettmann)
Paddel (Jantex, Brača, Lettmann)|Pagaias (Jantex, Brača, Lettmann)
Beispielauswertung auf Basis der Journaldaten dieses Prototyps — kein Ersatz für den steuerlichen Kassenbericht.|Análise de exemplo com base no diário deste protótipo — não substitui o relatório fiscal de caixa.
Nur diese Kasse auswerten|Analisar apenas esta caixa
Betriebsauswertung|Análise do negócio
· Ladengeschäft & Regatten · Nelo, Plastex, Jantex, Brača-Sport|· Loja e regatas · Nelo, Plastex, Jantex, Brača-Sport
Verkaufsort|Local de venda
Ladengeschäft|Loja
Hersteller|Fabricante
Alle Hersteller|Todos os fabricantes
Filter zurücksetzen|Repor filtros
Gesamtumsatz|Vendas totais
(Details ›)|(Detalhes ›)
Verkaufsvorgänge im Zeitraum|Vendas no período
Umsatz je Transaktion|Vendas por transação
Regatta-Anteil|Quota de regatas
Anteil am Gesamtumsatz|Quota das vendas totais
Umsatzverlauf nach Monat|Vendas por mês
Umsatz nach Hersteller|Vendas por fabricante
Paddel vs. Rennboote|Pagaias vs. barcos de competição
Umsatzanteil|Quota de vendas
Rubrik|Categoria
– Produkt-Trends|– tendências de produto
Geschätzter Monatsverlauf je Produkt, gewählter Zeitraum & Verkaufsort|Evolução mensal estimada por produto, período e local de venda escolhidos
Top-Produkte (geschätzt, im gewählten Zeitraum)|Produtos mais vendidos (estimado, período escolhido)
Produkt|Produto
Umsatz (geschätzt)|Vendas (estimadas)
Hinweis: Datenbasis ist ein fiktiver Testdatensatz (Umsatzliste Kanurennsport). Einzeltransaktionen wurden auf Basis der dokumentierten Monats-, Mengen- und Saisonlogik plausibel modelliert und stimmen in Summe mit den gegebenen Transaktionszahlen überein.|Nota: os dados são um conjunto de teste fictício (lista de vendas de canoagem de velocidade). As transações foram modeladas de forma plausível segundo a lógica mensal, de quantidades e sazonal documentada e somam os totais indicados.
Details anzeigen|Mostrar detalhes
Artikel im Lager|Artigos em stock
Stück gesamt|Unidades no total
Reserviert|Reservado
für Kundenaufträge|para encomendas de clientes
Unter Meldebestand|Abaixo do stock mínimo
Nachbestellung prüfen|Verificar encomenda
zu Verkaufspreisen|a preços de venda
Hauptlager|Armazém principal
Korrekturen im Prototyp wirken nur lokal und ersetzen keine dokumentierte Inventur.|As correções no protótipo são apenas locais e não substituem um inventário documentado.
Einkaufsvolumen Jahr|Volume de compras anual
netto, laufendes Jahr|líquido, ano corrente
Offene Bestellungen|Encomendas abertas
Lieferung ausstehend|Entrega pendente
Ø Einkaufsrabatt|Ø desconto de compra
auf Listenpreis|sobre preço de tabela
Rennkajaks, Renncanadier|Caiaques de competição, canoas de competição
Rennpaddel Alpha, Beta, Gamma|Pagaias de competição Alpha, Beta, Gamma
Rennpaddel IV, XI Van Dusen|Pagaias de competição IV, XI Van Dusen
Seekajaks, Tourenkajaks, Kanupolo, Wildwasser, Canadier, Paddel|Caiaques de mar, caiaques de travessia, kayak-polo, águas bravas, canoas, pagaias
Schwimmwesten, Neopren, Bekleidung, Schuhe, Zubehör|Coletes, neoprene, vestuário, calçado, acessórios
Design-Prototyp — Lieferantenstammdaten und Einkaufspreise sind Beispieldaten.|Protótipo de design — os dados de fornecedores e preços de compra são de exemplo.
Lieferantenakte öffnen|Abrir ficha de fornecedor
Umsatz Boote|Vendas de barcos
brutto, Listenpreis|bruto, preço de tabela
In Garantie|Em garantia
Gewährleistung offen|Garantias em aberto
Serviceleistungen|Serviços
abgelaufen|expirado
Design-Prototyp — Bootsakten und Servicehistorien sind Beispieldaten.|Protótipo de design — as fichas de barcos e históricos de serviço são de exemplo.
USB, Bluetooth oder Kamera am Tablet|USB, Bluetooth ou câmara do tablet
Kassen, Rollen, Rechte und PINs|Caixas, funções, permissões e PIN
Firmendaten, Logo, Farben, Öffnungszeiten, Nummernkreise|Dados da empresa, logótipo, cores, horários, numeração
Belege, Rechnungen und Etiketten|Talões, faturas e etiquetas
Terminal, Zahlarten und Limits|Terminal, meios de pagamento e limites
Signatureinheit, DSFinV-K, Aufbewahrung|Unidade de assinatura, DSFinV-K, conservação
Schnittstelle, Feldzuordnung, Abgleich|Interface, mapeamento de campos, sincronização
Bestände und Artikel im Onlinehandel|Stock e artigos na venda online
Systemweite Root-Einstellungen|Definições root de todo o sistema
Design-Prototyp — Verbindungen und Testdrucke werden simuliert, es werden keine Daten übertragen.|Protótipo de design — ligações e impressões de teste são simuladas, nenhum dado é transmitido.
Kassenbelege am Terminal, Belegausgabepflicht|Talões no terminal, obrigação de emitir talão
Bondrucker hinzufügen|Adicionar impressora de talões
Bereit|Pronto
Testdruck|Impressão de teste
Deaktiviert|Desativado
Rechnungsdrucker hinzufügen|Adicionar impressora de faturas
Preisetiketten, Artikel- und Lagerlabels mit Barcode|Etiquetas de preço, artigo e armazém com código de barras
Labeldrucker hinzufügen|Adicionar impressora de etiquetas
Paddel-IDs als QR-Etikett für den Schaft, wird beim Erstellen der Rechnung angesteuert|ID da pagaia como etiqueta QR para o cabo, impressa ao criar a fatura
QR-Etikettendrucker hinzufügen|Adicionar impressora de etiquetas QR
Drucker aktiv|Impressora ativa
EAN und Artikelnummern direkt in die Artikelsuche übernehmen.|Enviar EAN e referências diretamente para a pesquisa de artigos.
USB-Scanner verbunden|Leitor USB ligado
Testscan starten|Iniciar leitura de teste
USB-Handscanner|Leitor manual USB
Kabelgebunden, Tastatur-Emulation|Com fio, emulação de teclado
Bluetooth-Scanner|Leitor Bluetooth
Kabellos für Lager und Regatta|Sem fios para armazém e regata
Kamera von Telefon / Tablet|Câmara do telemóvel / tablet
Ohne Zusatzgerät, direkt im Browser|Sem dispositivo extra, no navegador
Rückkamera · Freigabe nötig|Câmara traseira · requer permissão
Aktive Quelle|Fonte ativa
Gerät|Dispositivo
Zeichenabschluss|Carácter final
Enter (CR)|Enter (CR)
Präfix / Suffix|Prefixo / sufixo
kein Präfix · CR|sem prefixo · CR
Artikelsuche der Kasse|Pesquisa de artigos da caixa
Artikel direkt in den Warenkorb|Artigo diretamente no carrinho
Ohne Rückfrage buchen, wenn eindeutig|Registar sem perguntar se for inequívoco
Signalton bei Erfolg|Sinal sonoro em caso de sucesso
Kurzer Piep, Vibration auf dem Tablet|Bip curto, vibração no tablet
Unbekannte Codes melden|Avisar códigos desconhecidos
Hinweis mit Option „Artikel anlegen"|Aviso com opção «Criar artigo»
Varianten-Codes auflösen|Resolver códigos de variantes
Farbe und Größe aus dem EAN ableiten|Deduzir cor e tamanho do EAN
Scannen in der Inventur|Leitura no inventário
Zählmengen per Scan erfassen|Registar quantidades por leitura
Für die Kamera von Telefon oder Tablet ist eine Freigabe im Browser nötig; ohne Freigabe bleibt der Handscanner aktiv.|A câmara do telemóvel ou tablet requer permissão do navegador; sem ela, o leitor manual continua ativo.
Legt die Länge fest, die alle Kassen-PINs haben müssen.|Define o comprimento de todos os PIN de caixa.
Stellen|dígitos
Anmeldung an der Kasse per PIN · Rollen je Terminal.|Acesso à caixa por PIN · funções por terminal.
Terminals dieses Standorts — Grundlage für die Rollenvergabe.|Terminais deste local — base para atribuir funções.
Rechte antippen zum Ändern · gilt für alle zugewiesenen Kassen.|Toque nas permissões para alterar · aplica-se a todas as caixas atribuídas.
Teamleitung|Chefe de equipa
Angebote erstellen & versenden|Criar e enviar orçamentos
Angebote in Kasse übernehmen|Passar orçamentos para a caixa
Artikel & Bestände pflegen|Gerir artigos e stock
Aufgaben delegieren|Delegar tarefas
Berichte einsehen|Ver relatórios
Bestellbeleg personalisiert drucken|Imprimir nota de encomenda personalizada
Bootsakten & Seriennummern pflegen|Gerir fichas de barcos e números de série
Datenbank & Backup verwalten|Gerir base de dados e cópia
Dokumentvorlagen bearbeiten|Editar modelos de documentos
Einstellungen & Benutzer|Definições e utilizadores
Journal & Transaktionen einsehen|Ver diário e transações
Kassen anlegen & bearbeiten|Criar e editar caixas
Kunden verwalten|Gerir clientes
Lieferanten verwalten|Gerir fornecedores
Preis manuell ändern|Alterar preço manualmente
QR-Etiketten drucken|Imprimir etiquetas QR
Rabatt gewähren|Conceder desconto
Rechnungskauf freigeben|Autorizar compra a fatura
Shop-Einstellungen bearbeiten|Editar definições da loja
Storno / Retoure|Anulação / devolução
Systemprotokoll einsehen|Ver registo do sistema
Systemsprache festlegen|Definir idioma do sistema
Tagesabschluss / Kassenschnitt|Fecho diário / fecho de caixa
Transaktionsstatus ändern|Alterar estado da transação
TSE & Exporte|TSE e exportações
Umsatz-Dashboard einsehen|Ver painel de vendas
Verkauf kassieren|Registar vendas
Admin behält immer alle Rechte. Storni, Preisänderungen und Kassenabschluss bleiben protokollpflichtig — jede Aktion wird mit Benutzer und Zeitstempel im Journal festgehalten.|O administrador mantém sempre todas as permissões. Anulações, alterações de preço e fechos ficam registados — cada ação é guardada no diário com utilizador e hora.
Feld antippen, um eine Schicht zu wählen oder eine individuelle Zeit einzutragen.|Toque num campo para escolher um turno ou inserir uma hora personalizada.
Früh|Manhã
Spät|Tarde
Ganztag|Dia inteiro
+ Schichtart|+ Tipo de turno
Frei|Folga
Kommen und Gehen wird je Benutzer mit Kasse und Uhrzeit protokolliert.|Entradas e saídas são registadas por utilizador com caixa e hora.
Gehen|Saída
Ausgestempelt|Registou saída
Kommen|Entrada
Rolle wechseln|Mudar de função
Zuweisung ändern|Alterar atribuição
Benutzer bearbeiten|Editar utilizador
Benutzer aktiv|Utilizador ativo
Benutzer entfernen|Remover utilizador
Kasse aktiv|Caixa ativa
Kasse umbenennen|Mudar nome da caixa
Kasse entfernen|Remover caixa
Rolle entfernen|Remover função
Admin hat immer alle Rechte|O administrador tem sempre todas as permissões
Recht entziehen|Retirar permissão
Recht erteilen|Conceder permissão
Änderungen werden sofort gespeichert und gelten für alle Kassen und Dokumente.|As alterações são guardadas de imediato e aplicam-se a todas as caixas e documentos.
Zurücksetzen|Repor
Beleg-Vorschau|Pré-visualização do talão
Erscheint als Absender auf Belegen, Rechnungen und Bestellungen.|Aparece como remetente em talões, faturas e encomendas.
Firmenname|Nome da empresa
Zusatz / Branche|Complemento / setor
Straße und Hausnummer|Rua e número
PLZ und Ort|Código postal e localidade
Land|País
Telefon|Telefone
Website|Website
Pflichtangaben im Fuß von Rechnungen.|Dados obrigatórios no rodapé das faturas.
USt-IdNr.|NIF-IVA
Steuernummer|Número fiscal
Handelsregister|Registo comercial
Geschäftsführung / Inhaber|Gerência / proprietário
Für Rechnungen und Überweisungen.|Para faturas e transferências.
Kontoinhaber|Titular da conta
Bank|Banco
Eigenes Logo und Akzentfarbe für alle Dokumente.|Logótipo e cor de destaque próprios para todos os documentos.
Standard: zykol-Logo|Predefinido: logótipo zykol
· PNG, JPG oder SVG|· PNG, JPG ou SVG
Logo hochladen|Carregar logótipo
Akzentfarbe|Cor de destaque
Für Bestellbelege, Abholscheine und den Dokumentfuß.|Para notas de encomenda, de levantamento e rodapé.
Montag – Freitag|Segunda – sexta
Kassenbeleg|Talão de caixa
Standardwerte für Rechnungen, Angebote und Belege.|Valores predefinidos para faturas, orçamentos e talões.
Zahlungsziel (Tage)|Prazo de pagamento (dias)
Angebot gültig (Tage)|Validade do orçamento (dias)
Rückgabefrist (Tage)|Prazo de devolução (dias)
Danke-Text auf Belegen|Texto de agradecimento nos talões
Zusätzliche Fußzeile|Rodapé adicional
Verhalten an der Kasse und Adresse für Beleg-QR-Codes.|Comportamento na caixa e endereço dos códigos QR dos talões.
Aus|Desligado
Basis-Adresse für Beleg-QR-Codes|Endereço base dos códigos QR dos talões
geschlossen|fechado
Vielen Dank für Ihren Einkauf!|Obrigado pela sua compra!
z. B. Eigentumsvorbehalt, Garantiehinweise|p. ex. reserva de propriedade, garantia
Gemeinsames Layout für alle Druck- und PDF-Exporte.|Layout comum para todas as impressões e exportações PDF.
Kassenbericht & Z-Bon|Relatório de caixa e fecho Z
Artikelliste|Lista de artigos
Stammdaten-Export|Exportação de dados mestre
Bestands- & Inventurliste|Lista de stock e inventário
Zählprotokoll|Registo de contagem
DSFinV-K Protokoll|Registo DSFinV-K
Betriebsprüfung|Inspeção fiscal
Layout & Briefkopf|Layout e cabeçalho
Papierformat|Formato do papel
Seitenrand|Margem
zykol-logo.png · Kopfzeile links|zykol-logo.png · cabeçalho à esquerda
Schriften|Tipos de letra
Absenderzeile|Linha do remetente
Inhalte auf allen Dokumenten|Conteúdo em todos os documentos
Logo in der Kopfzeile|Logótipo no cabeçalho
Auf jeder gedruckten Seite|Em cada página impressa
Seitenzahl in der Fußzeile|Número de página no rodapé
Bankverbindung im Fuß|Dados bancários no rodapé
Pflicht auf Rechnungen|Obrigatório nas faturas
TSE-QR-Code auf Belegen|Código QR TSE nos talões
Prüfwert nach DSFinV-K|Valor de verificação DSFinV-K
Rechtliche Hinweise|Avisos legais
Zahlungsziel, Eigentumsvorbehalt, Rückgabe|Prazo de pagamento, reserva de propriedade, devolução
Zahlungsdienstleister und Terminal für EC- und Kreditkarten.|Prestador de pagamentos e terminal para cartões de débito e crédito.
Terminal verbunden · bereit|Terminal ligado · pronto
Testbuchung senden|Enviar transação de teste
Zahlungsdienstleister|Prestador de pagamentos
Händler-Nr. (VU-Nummer)|N.º de comerciante
Terminal-ID|ID do terminal
Terminal-Modell|Modelo do terminal
Verbindung|Ligação
Abrechnungskonto|Conta de liquidação
Girocard-Verfahren|Procedimento girocard
girocard (electronic cash) + Kontaktlos|girocard (electronic cash) + contactless
Auszahlung|Pagamento
wie zugrunde liegende Karte|como o cartão subjacente
Abwicklung & Kassenschnitt|Liquidação e fecho de caixa
Letzte Transaktion|Última transação
Umsatz Karte heute|Vendas com cartão hoje
Kassenschnitt|Fecho de caixa
Letzter Kassenschnitt|Último fecho de caixa
Trinkgeld / Tip|Gorjeta
deaktiviert|desativado
Zahlung ohne Netz|Pagamento offline
Technische Sicherheitseinrichtung (TSE)|Dispositivo de segurança técnica (TSE)
Aktiv · Zertifikat gültig|Ativo · certificado válido
Selbsttest starten|Iniciar autoteste
Hardware-TSE (USB)|TSE de hardware (USB)
Hardware-TSE (microSD)|TSE de hardware (microSD)
Keine TSE|Sem TSE
TSE-Typ|Tipo de TSE
Seriennummer|Número de série
Zertifikat gültig bis|Certificado válido até
Kassen-ID (Client)|ID da caixa (cliente)
Signaturzähler|Contador de assinaturas
Verbleibende Signaturen|Assinaturas restantes
unbegrenzt (Cloud)|ilimitado (nuvem)
Meldung ans Finanzamt|Comunicação às Finanças
Zeitsynchronisation|Sincronização horária
Belegausgabepflicht|Obrigação de emitir talão
Beleg wird bei jedem Vorgang erstellt|É criado um talão em cada operação
QR-Code auf dem Beleg|Código QR no talão
Prüfwert nach DSFinV-K auf dem Bon drucken|Imprimir valor DSFinV-K no talão
Offline-Signaturen zwischenspeichern|Guardar assinaturas offline
Täglicher DSFinV-K-Export|Exportação DSFinV-K diária
Kasse ohne TSE sperren|Bloquear caixa sem TSE
Kein Verkauf, wenn die Signatureinheit ausfällt|Sem vendas se a unidade de assinatura falhar
Protokoll & Export|Registo e exportação
Letzte Signatur|Última assinatura
Letzter Selbsttest|Último autoteste
Letzter DSFinV-K-Export|Última exportação DSFinV-K
Kassenabschluss|Fecho de caixa
täglich, automatisch|diário, automático
Aufbewahrung|Conservação
Primäre Warenwirtschaft ·|Sistema de gestão principal ·
Verbindung testen|Testar ligação
Mandant|Cliente
API-Endpunkt|Endpoint da API
API-Schlüssel|Chave API
Kassen-ID / Terminal|ID da caixa / terminal
Abgleichintervall|Intervalo de sincronização
Belegexport|Exportação de talões
Artikel & Preise|Artigos e preços
Stammdaten und Varianten aus zykol.ERP übernehmen|Importar dados mestre e variantes do zykol.ERP
Bestände|Stock
Bidirektional, Lagerorte inklusive|Bidirecional, incluindo locais de armazém
Vereine, Firmen und Verbände mit Konditionen|Clubes, empresas e federações com condições
Belege & Buchungen|Talões e movimentos
Kassenjournal an die Finanzbuchhaltung|Diário de caixa para a contabilidade
Offene Posten|Itens em aberto
Zahlungsstatus von Rechnungskunden zurücklesen|Ler o estado de pagamento de clientes a fatura
Alternativ zu zykol.ERP — Zugangsdaten je System.|Alternativa ao zykol.ERP — credenciais por sistema.
Individuell (REST)|Personalizado (REST)
Verbindungsart|Tipo de ligação
Endpunkt|Endpoint
Mandant / Berater-Nr.|Cliente / n.º de consultor
Datenumfang|Âmbito dos dados
Artikel, Bestand, Belege|Artigos, stock, talões
Konfliktregel|Regra de conflito
ERP führt bei Preisen, Kasse bei Beständen|O ERP prevalece nos preços, a caixa no stock
Verbindung aktiv|Ligação ativa
Artikel, Bestände und Bestellungen mit dem Onlineshop abgleichen.|Sincronizar artigos, stock e encomendas com a loja online.
Aktiv · Bestände live|Ativo · stock em tempo real
Inaktiv|Inativo
nicht verbunden|não ligado
Zugangsdaten erforderlich|Credenciais necessárias
REST oder Webhook für Systeme ohne fertigen Konnektor.|REST ou webhook para sistemas sem conector pronto.
In der Anleitung suchen|Pesquisar no manual
Standardsprache und Sprache je Benutzer festlegen.|Definir idioma predefinido e por utilizador.
Alle sicherheitsrelevanten Aktionen im Volltext einsehen.|Ver em detalhe todas as ações relevantes para a segurança.
Sicherungen, Wiederherstellung und Datenexport.|Cópias, restauro e exportação de dados.
Übersetzt werden Navigation, Überschriften, Beschriftungen und Schaltflächen. Artikel-, Kunden- und Belegdaten bleiben in der erfassten Sprache.|São traduzidos navegação, títulos, etiquetas e botões. Os dados de artigos, clientes e talões ficam no idioma em que foram inseridos.
Als Angebot speichern|Guardar como orçamento
Warenkorb einklappen|Recolher carrinho
Separaten Bestellbeleg mit Personalisierung drucken|Imprimir nota de encomenda separada com personalização
Warenkorb als Angebot (Entwurf) speichern|Guardar carrinho como orçamento (rascunho)
Separat zum Kassenbeleg ·|Separado do talão de caixa ·
Schließen|Fechar
Drucken / PDF|Imprimir / PDF
personalisiert|personalizado
Standard|Padrão
Kunde & Übergabe|Cliente e entrega
Druckoptionen|Opções de impressão
mit Preisen · Unterschrift|com preços · assinatura
Kunde: ______________________|Cliente: ______________________
Bestell-Nr.|N.º de encomenda
Abholbereit ab|Pronto para levantar a partir de
Übergabe|Entrega
Bearbeitet von|Tratado por
Vielen Dank für Ihre Bestellung. Wir melden uns, sobald Ihre Ware abholbereit ist.|Obrigado pela sua encomenda. Entraremos em contacto assim que a mercadoria estiver pronta para levantar.
Artikel & Personalisierung|Artigos e personalização
Ort, Datum|Local, data
Unterschrift Kunde – Personalisierung geprüft|Assinatura do cliente – personalização verificada
· Kein Kassenbeleg.|· Não é um talão de caixa.
Bestellung online abrufen|Ver encomenda online
Im Kalender|No calendário
Wechselgeld zählen und Kasse öffnen|Contar o troco e abrir a caixa
Bestellvorschläge für Nelo und Plastex prüfen|Verificar sugestões de encomenda para Nelo e Plastex
Sonntag · Laden geschlossen, Regatta|Domingo · loja fechada, regata
Einstellungen öffnen|Abrir definições
Lieferanten öffnen|Abrir fornecedores
Reformationstag · geschlossen. Termine und Aufgaben stehen am nächsten Werktag.|Dia da Reforma · fechado. Compromissos e tarefas passam para o próximo dia útil.
Ware bereitstellen|Preparar a mercadoria
Im Kalender zeigen|Mostrar no calendário
Verkaufsfläche|Área de venda
Lieferung|Entrega
Abholung|Levantamento
Werkstatt|Oficina
Regatta|Regata
Messe|Feira
Regatta / Messe|Regata / feira
Alle Lagerorte|Todos os locais de armazém
Rechnungsdrucker|Impressora de faturas
Labeldrucker|Impressora de etiquetas
QR-Etikettendrucker|Impressora de etiquetas QR
Firma & Kontakt|Empresa e contacto
Rechtliches & Steuern|Legal e impostos
Bankverbindung|Dados bancários
Logo & Farben|Logótipo e cores
Öffnungszeiten|Horário de abertura
Nummernkreise|Numeração
Bestellbeleg|Nota de encomenda
Konditionen & Texte|Condições e textos
Kasse & Online|Caixa e online
Portugal|Portugal
Polen|Polónia
Serbien|Sérvia
Deutschland|Alemanha
Niederlande|Países Baixos
Ansprechpartner (Demo)|Pessoa de contacto (demo)
ganztägig|todo o dia
Tagesabschluss Kasse durchführen|Fazer o fecho diário da caixa
Backup-Protokoll prüfen|Verificar registo de cópias
TSE-Export für Steuerberater erstellen|Criar exportação TSE para o contabilista
Inventur Paddelschrank abschließen|Concluir inventário do armário de pagaias
Reklamation Nelo beantworten|Responder à reclamação Nelo
Offene Stornos freigeben|Aprovar anulações pendentes
Okt|Out
Nov|Nov
Dez|Dez
Jan|Jan
Feb|Fev
Mär|Mar
Apr|Abr
Mai|Mai
Jun|Jun
Jul|Jul
Aug|Ago
Sep|Set
Mo|Seg
Di|Ter
Mi|Qua
Do|Qui
Fr|Sex
Sa|Sáb
So|Dom
Light|Claro
Dark|Escuro
Kanupolo|Kayak-polo
Canadier|Canoa
Status|Estado
Logo|Logótipo
EAN / GTIN|EAN / GTIN
8, 12, 13 oder 14 Ziffern – oder scannen|8, 12, 13 ou 14 dígitos – ou digitalizar
leer lassen oder scannen|deixar vazio ou digitalizar
Die EAN darf nur Ziffern enthalten.|O EAN só pode conter dígitos.
Keine Änderung.|Sem alteração.
EAN entfernt.|EAN removido.
Noch kein EAN-Scan in dieser Sitzung|Ainda sem leitura EAN nesta sessão
Noch kein Artikel mit EAN|Ainda nenhum artigo com EAN
Eingangsrechnungen|Faturas de fornecedores
Eingangsrechnung erfassen|Registar fatura de fornecedor
Eingangsrechnung buchen|Lançar fatura de fornecedor
Kundenrechnungen|Faturas de clientes
Wie ist die Rechnung gekommen?|Como chegou a fatura?
E-Rechnung|Fatura eletrónica
PDF-Rechnung|Fatura PDF
Scan / Foto|Digitalização / foto
Datei wählen|Escolher ficheiro
Beispiel verwenden|Usar exemplo
Andere Datei|Outro ficheiro
XML ansehen|Ver XML
Rechnungsnummer *|Número da fatura *
Rechnungsdatum *|Data da fatura *
Fällig am *|Vence em *
+ Position|+ Linha
EK netto €|Custo líquido €
Netto (Positionen)|Líquido (linhas)
Brutto (Positionen)|Bruto (linhas)
Rechnungsbetrag laut Beleg (brutto) *|Valor segundo a fatura (bruto) *
Rechnungsbetrag laut Beleg|Valor segundo a fatura
Rechnung ansehen|Ver fatura
Zur Bestellung|Ir para a encomenda
Korrigieren|Corrigir
Korrektur speichern|Guardar correção
Eingangsrechnungen als CSV|Faturas de fornecedores em CSV
Offene Rechnungen von Lieferanten zu den Lieferantenbestellungen.|Faturas de fornecedores em aberto das encomendas a fornecedores.
Offene Eingangsrechnungen|Faturas de fornecedores em aberto
Abweichung zur Bestellung|Diferença face à encomenda
Abweichung|Diferença
Preis unsicher erkannt – bitte mit dem Beleg vergleichen.|Preço reconhecido com incerteza – compare com o documento.
Verlauf|Histórico
`;
  var dict = {};
  L.split('\n').forEach(function (l) {
    var p = l.split('|');
    if (p.length === 4) dict[p[0].trim()] = {en: p[1].trim(), fr: p[2].trim(), es: p[3].trim()};
  });
  P.split('\n').forEach(function (l) {
    var p = l.split('|');
    if (p.length !== 2) return;
    var k = p[0].trim();
    dict[k] = dict[k] || {};
    dict[k].pt = p[1].trim();
  });
  window.ZYKOL_I18N = {dict: dict};
})();

(function () {
  var D = window.ZYKOL_I18N && window.ZYKOL_I18N.dict; if (!D) return;
  D['Bedienungsanleitung'] = {en: 'User manual', fr: 'Mode d’emploi', es: 'Manual de usuario', pt: 'Manual de utilização'};
  D['Schritt für Schritt durch alle Funktionen, in fünf Sprachen'] = {en: 'Step by step through every function, in five languages', fr: 'Toutes les fonctions pas à pas, en cinq langues', es: 'Todas las funciones paso a paso, en cinco idiomas', pt: 'Todas as funções passo a passo, em cinco idiomas'};
})();

// v8.11 (/sprachen): weitere feste Texte, Monate, Feiertage und Muster für Texte mit Zahlen/Datum
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  var add = function (de, en, fr, es, pt) { D[de] = {en: en, fr: fr, es: es, pt: pt}; };
  // v12.10: Rechnung nur mit Kunden, Rabatt nur ab Filialleitung
  add('Rechnungsempfänger', 'Invoice recipient', 'Destinataire de la facture', 'Destinatario de la factura', 'Destinatário da fatura');
  add('Ändern', 'Change', 'Modifier', 'Cambiar', 'Alterar');
  add('Eine Rechnung braucht einen Kunden. Bitte Rechnungsempfänger wählen.', 'An invoice needs a customer. Please choose the recipient.', 'Une facture nécessite un client. Veuillez choisir le destinataire.', 'Una factura necesita un cliente. Elija el destinatario.', 'Uma fatura precisa de um cliente. Escolha o destinatário.');
  add('Kunde suchen – Name, Nummer oder Ort', 'Search customer – name, number or town', 'Rechercher un client – nom, numéro ou ville', 'Buscar cliente: nombre, número o ciudad', 'Pesquisar cliente – nome, número ou localidade');
  add('+ Neuen Kunden anlegen', '+ Create new customer', '+ Créer un client', '+ Crear cliente nuevo', '+ Criar novo cliente');
  add('Neuer Kunde', 'New customer', 'Nouveau client', 'Cliente nuevo', 'Novo cliente');
  add('Neue Kunden starten ohne Rabatt. Rabatte vergibt die Filialleitung im Kundenstamm.', 'New customers start without a discount. Discounts are granted by the store manager in the customer records.', 'Les nouveaux clients commencent sans remise. Les remises sont accordées par la direction du magasin.', 'Los clientes nuevos empiezan sin descuento. Los descuentos los concede la dirección de tienda.', 'Novos clientes começam sem desconto. Os descontos são atribuídos pela gerência da loja.');
  add('Anlegen & als Empfänger wählen', 'Create & choose as recipient', 'Créer et choisir comme destinataire', 'Crear y elegir como destinatario', 'Criar e escolher como destinatário');
  add('Für die Rechnung bitte Name, Straße und PLZ/Ort eintragen.', 'For the invoice please enter name, street and postcode/town.', 'Pour la facture, veuillez saisir nom, rue et code postal/ville.', 'Para la factura, introduzca nombre, calle y código postal/ciudad.', 'Para a fatura, indique nome, rua e código postal/localidade.');
  add('Name / Firma *', 'Name / company *', 'Nom / société *', 'Nombre / empresa *', 'Nome / empresa *');
  add('Straße und Hausnummer *', 'Street and number *', 'Rue et numéro *', 'Calle y número *', 'Rua e número *');
  add('PLZ und Ort *', 'Postcode and town *', 'Code postal et ville *', 'Código postal y ciudad *', 'Código postal e localidade *');
  add('Rabatt % (nur Filialleitung)', 'Discount % (store manager only)', 'Remise % (direction uniquement)', 'Descuento % (solo dirección)', 'Desconto % (só gerência)');
  add('Rabatt nur durch Filialleitung oder Admin', 'Discount only by store manager or admin', 'Remise uniquement par la direction ou l’admin', 'Descuento solo por dirección o administrador', 'Desconto só pela gerência ou admin');
  // v12.08: Bestellvorschlag je Lieferant, neuer Artikel
  add('Günstigster Lieferant', 'Cheapest supplier', 'Fournisseur le moins cher', 'Proveedor más barato', 'Fornecedor mais barato');
  add('Schnellster Lieferant', 'Fastest supplier', 'Fournisseur le plus rapide', 'Proveedor más rápido', 'Fornecedor mais rápido');
  add('Bestellungen je Lieferant', 'Orders per supplier', 'Commandes par fournisseur', 'Pedidos por proveedor', 'Encomendas por fornecedor');
  add('Lieferanten (mehrere möglich)', 'Suppliers (several possible)', 'Fournisseurs (plusieurs possibles)', 'Proveedores (varios posibles)', 'Fornecedores (vários possíveis)');
  add('Hersteller / Marke *', 'Manufacturer / brand *', 'Fabricant / marque *', 'Fabricante / marca *', 'Fabricante / marca *');
  add('Anfangsbestand', 'Opening stock', 'Stock initial', 'Existencias iniciales', 'Stock inicial');
  add('Lagerort', 'Storage location', 'Emplacement', 'Ubicación', 'Localização');
  add('Artikel anlegen', 'Create item', 'Créer l’article', 'Crear artículo', 'Criar artigo');
  add('Bitte Hersteller, Bezeichnung und Verkaufspreis eintragen.', 'Please enter manufacturer, name and sales price.', 'Veuillez saisir fabricant, désignation et prix de vente.', 'Introduzca fabricante, denominación y precio de venta.', 'Indique fabricante, designação e preço de venda.');
  add('Bisher nicht bei diesem Lieferanten', 'Not yet with this supplier', 'Pas encore chez ce fournisseur', 'Aún no con este proveedor', 'Ainda não neste fornecedor');
  add('Artikelverwaltung', 'Item management', 'Gestion des articles', 'Gestión de artículos', 'Gestão de artigos');
  // v12.07: Bestellungen (Kunden/Lieferanten), Kundenakte, Firmendaten
  add('Kundenbestellungen', 'Customer orders', 'Commandes clients', 'Pedidos de clientes', 'Encomendas de clientes');
  add('Lieferantenbestellungen', 'Supplier orders', 'Commandes fournisseurs', 'Pedidos a proveedores', 'Encomendas a fornecedores');
  add('Bestellungen', 'Orders', 'Commandes', 'Pedidos', 'Encomendas');
  add('Bestellungen bei Herstellern und Lieferanten – vom Bestellvorschlag bis zum Wareneingang.', 'Orders with manufacturers and suppliers – from order proposal to goods receipt.', 'Commandes auprès des fabricants et fournisseurs – de la proposition à la réception.', 'Pedidos a fabricantes y proveedores: de la propuesta a la recepción de mercancía.', 'Encomendas a fabricantes e fornecedores – da proposta à receção de mercadoria.');
  add('Neue Bestellung', 'New order', 'Nouvelle commande', 'Nuevo pedido', 'Nova encomenda');
  add('Bestätigt', 'Confirmed', 'Confirmée', 'Confirmado', 'Confirmada');
  add('Teilgeliefert', 'Partly delivered', 'Livrée en partie', 'Entregado en parte', 'Entregue em parte');
  add('Geliefert', 'Delivered', 'Livrée', 'Entregado', 'Entregue');
  add('beim Lieferanten in Arbeit', 'in progress at supplier', 'en cours chez le fournisseur', 'en curso en el proveedor', 'em curso no fornecedor');
  add('Rest folgt', 'Remainder to follow', 'Reste à suivre', 'El resto llegará', 'O resto segue');
  add('Wareneingang gebucht', 'Goods receipt posted', 'Réception enregistrée', 'Recepción registrada', 'Receção registada');
  add('Offener Bestellwert', 'Open order value', 'Valeur de commande ouverte', 'Valor de pedido abierto', 'Valor de encomenda em aberto');
  add('EK netto, noch nicht geliefert', 'Net cost, not yet delivered', 'Prix d’achat net, pas encore livré', 'Coste neto, aún no entregado', 'Custo líquido, ainda não entregue');
  add('Bestellvorschlag', 'Order proposal', 'Proposition de commande', 'Propuesta de pedido', 'Proposta de encomenda');
  add('Bestellvorschlag öffnen', 'Open order proposal', 'Ouvrir la proposition', 'Abrir propuesta', 'Abrir proposta');
  add('Nummer, Lieferant oder Artikel', 'Number, supplier or item', 'Numéro, fournisseur ou article', 'Número, proveedor o artículo', 'Número, fornecedor ou artigo');
  add('Bestellung', 'Order', 'Commande', 'Pedido', 'Encomenda');
  add('Liefertermin', 'Delivery date', 'Date de livraison', 'Fecha de entrega', 'Data de entrega');
  add('EK netto', 'Net cost', 'Achat net', 'Coste neto', 'Custo líquido');
  add('Notiz:', 'Note:', 'Note :', 'Nota:', 'Nota:');
  add('Notiz', 'Note', 'Note', 'Nota', 'Nota');
  add('Bestellung als PDF', 'Order as PDF', 'Commande en PDF', 'Pedido en PDF', 'Encomenda em PDF');
  add('Bestätigung erfassen', 'Record confirmation', 'Saisir la confirmation', 'Registrar confirmación', 'Registar confirmação');
  add('Rest einbuchen', 'Post remainder', 'Enregistrer le reste', 'Registrar el resto', 'Registar o resto');
  add('Keine Lieferantenbestellung gefunden.', 'No supplier order found.', 'Aucune commande fournisseur trouvée.', 'No se encontró ningún pedido a proveedor.', 'Nenhuma encomenda a fornecedor encontrada.');
  add('In der Artikelliste suchen', 'Search item list', 'Rechercher dans les articles', 'Buscar en la lista de artículos', 'Pesquisar na lista de artigos');
  add('Bezeichnung *', 'Name *', 'Désignation *', 'Denominación *', 'Designação *');
  add('Artikelart', 'Item type', 'Type d’article', 'Tipo de artículo', 'Tipo de artigo');
  add('Artikelnummer', 'Item number', 'Référence', 'Número de artículo', 'Referência');
  add('Verkaufspreis € *', 'Sales price € *', 'Prix de vente € *', 'Precio de venta € *', 'Preço de venda € *');
  add('Bestellmenge *', 'Order quantity *', 'Quantité commandée *', 'Cantidad pedida *', 'Quantidade encomendada *');
  add('Anlegen & übernehmen', 'Create & add', 'Créer et reprendre', 'Crear y añadir', 'Criar e adicionar');
  add('Gewünschter Liefertermin', 'Requested delivery date', 'Date de livraison souhaitée', 'Fecha de entrega deseada', 'Data de entrega pretendida');
  add('z. B. Vereinsfarben, Sammeltransport', 'e.g. club colours, joint transport', 'p. ex. couleurs du club, transport groupé', 'p. ej. colores del club, transporte conjunto', 'p. ex. cores do clube, transporte conjunto');
  add('Bestellung anlegen', 'Create order', 'Créer la commande', 'Crear pedido', 'Criar encomenda');
  add('offen', 'open', 'ouvert', 'abierto', 'em aberto');
  add('Bons & Rechnungen', 'Receipts & invoices', 'Tickets et factures', 'Tickets y facturas', 'Talões e faturas');
  add('Bestellungen, Angebote & Termine', 'Orders, quotes & appointments', 'Commandes, devis et rendez-vous', 'Pedidos, ofertas y citas', 'Encomendas, propostas e marcações');
  add('Termin', 'Appointment', 'Rendez-vous', 'Cita', 'Marcação');
  add('Anschrift', 'Address', 'Adresse', 'Dirección', 'Morada');
  add('Gesellschaft (Fußzeile)', 'Company (footer)', 'Société (pied de page)', 'Sociedad (pie de página)', 'Sociedade (rodapé)');
  add('Bitte mindestens eine Menge eintragen.', 'Please enter at least one quantity.', 'Veuillez saisir au moins une quantité.', 'Introduzca al menos una cantidad.', 'Indique pelo menos uma quantidade.');
  add('Bitte Bezeichnung, Verkaufspreis und Menge eintragen.', 'Please enter name, sales price and quantity.', 'Veuillez saisir désignation, prix de vente et quantité.', 'Introduzca denominación, precio de venta y cantidad.', 'Indique designação, preço de venda e quantidade.');
  add('Bestellbeleg öffnen', 'Open order slip', 'Ouvrir le bon de commande', 'Abrir hoja de pedido', 'Abrir nota de encomenda');
  add('Angebot öffnen', 'Open quote', 'Ouvrir le devis', 'Abrir oferta', 'Abrir proposta');
  add('PDF auf beleg.zykol.de öffnen', 'Open PDF on beleg.zykol.de', 'Ouvrir le PDF sur beleg.zykol.de', 'Abrir PDF en beleg.zykol.de', 'Abrir PDF em beleg.zykol.de');
  // v12.01: Urlaubsantrag im Schichtplan
  add('Urlaub beantragen', 'Request leave', 'Demander un congé', 'Solicitar vacaciones', 'Pedir férias');
  add('Bemerkung (optional)', 'Note (optional)', 'Remarque (facultatif)', 'Nota (opcional)', 'Observação (opcional)');
  add('z. B. Familienfeier', 'e.g. family celebration', 'p. ex. fête de famille', 'p. ej. celebración familiar', 'p. ex. festa de família');
  add('Antrag senden', 'Send request', 'Envoyer la demande', 'Enviar solicitud', 'Enviar pedido');
  add('Bitte Beginn und Ende angeben.', 'Please enter start and end.', 'Veuillez indiquer le début et la fin.', 'Indique el inicio y el fin.', 'Indique o início e o fim.');
  add('Das Ende liegt vor dem Beginn.', 'The end is before the start.', 'La fin est avant le début.', 'El fin es anterior al inicio.', 'O fim é anterior ao início.');
  add('Zeiterfassung', 'Time tracking', 'Pointage', 'Fichaje', 'Ponto');
  // v11.13: Übersichtsseite Warenwirtschaft
  add('Artikel, Bestände, Einkauf und Bootsakten an einem Ort.', 'Items, stock, purchasing and boat records in one place.', 'Articles, stocks, achats et dossiers bateaux au même endroit.', 'Artículos, existencias, compras y fichas de barcos en un solo lugar.', 'Artigos, stock, compras e fichas de barcos num só lugar.');
  add('Übersicht', 'Overview', 'Aperçu', 'Resumen', 'Visão geral');
  add('Warenwirtschaft', 'Inventory', 'Gestion des stocks', 'Inventario', 'Gestão de stock');
  // v11.12: Schichtplan im Kalender (nur Ansicht)
  add('Schichtplan · Woche 35', 'Shift plan · week 35', 'Planning des équipes · semaine 35', 'Plan de turnos · semana 35', 'Escala de turnos · semana 35');
  add('Nur zur Ansicht. Geplant wird unter Einstellungen → Benutzer & Rollen.', 'View only. Planning is done under Settings → Users & roles.', 'Consultation uniquement. La planification se fait sous Paramètres → Utilisateurs et rôles.', 'Solo lectura. La planificación se hace en Ajustes → Usuarios y roles.', 'Apenas visualização. O planeamento faz-se em Definições → Utilizadores e funções.');
  // v11.11: Arbeitszeiterfassung als eigene Seite
  add('Personal', 'Staff', 'Personnel', 'Personal', 'Pessoal');
  add('Kommen und Gehen stempeln, Stunden und Saldo je Mitarbeitende.', 'Clock in and out, hours and balance per employee.', 'Pointer arrivées et départs, heures et solde par collaborateur.', 'Fichar entradas y salidas, horas y saldo por empleado.', 'Registar entradas e saídas, horas e saldo por colaborador.');
  add('Stempelübersicht', 'Time clock overview', 'Aperçu des pointages', 'Resumen de fichajes', 'Resumo de registos');
  // v12.87: Newsletter-Einwilligung bei Kunden
  add('Keine Einwilligung', 'No consent', 'Pas de consentement', 'Sin consentimiento', 'Sem consentimento');
  add('Einwilligung erteilt', 'Consent given', 'Consentement donné', 'Consentimiento dado', 'Consentimento dado');
  add('Im Laden (schriftlich)', 'In store (in writing)', 'En magasin (par écrit)', 'En la tienda (por escrito)', 'Na loja (por escrito)');
  add('Online-Formular (Double-Opt-in)', 'Online form (double opt-in)', 'Formulaire en ligne (double opt-in)', 'Formulario en línea (doble opt-in)', 'Formulário online (double opt-in)');
  add('Per E-Mail', 'By e-mail', 'Par e-mail', 'Por correo electrónico', 'Por e-mail');
  add('Telefonisch', 'By phone', 'Par téléphone', 'Por teléfono', 'Por telefone');
  add('Newsletter-Liste (CSV)', 'Newsletter list (CSV)', 'Liste newsletter (CSV)', 'Lista de newsletter (CSV)', 'Lista de newsletter (CSV)');
  add('Newsletter-Einwilligung liegt vor', 'Newsletter consent given', 'Consentement newsletter donné', 'Consentimiento de newsletter dado', 'Consentimento de newsletter dado');
  add('Newsletter-Einwilligung', 'Newsletter consent', 'Consentement newsletter', 'Consentimiento de newsletter', 'Consentimento de newsletter');
  add('Newsletter-Verlauf', 'Newsletter history', 'Historique newsletter', 'Historial de newsletter', 'Histórico de newsletter');
  add('Die Einwilligung wird beim Speichern mit heutigem Datum festgehalten.', 'Consent will be recorded with today’s date when saving.', 'Le consentement sera enregistré à la date du jour.', 'El consentimiento se registrará con la fecha de hoy al guardar.', 'O consentimento será registado com a data de hoje ao guardar.');
  add('Die Abmeldung wird beim Speichern mit heutigem Datum festgehalten.', 'Unsubscribing will be recorded with today’s date when saving.', 'La désinscription sera enregistrée à la date du jour.', 'La baja se registrará con la fecha de hoy al guardar.', 'O cancelamento será registado com a data de hoje ao guardar.');
  add('Für den Newsletter bitte eine gültige E-Mail-Adresse eintragen.', 'Please enter a valid e-mail address for the newsletter.', 'Veuillez saisir une adresse e-mail valide pour la newsletter.', 'Introduzca un correo electrónico válido para la newsletter.', 'Introduza um e-mail válido para a newsletter.');
  // v12.88: Etikett direkt an der Packstation
  add('Etikett erstellen und drucken', 'Create and print label', 'Créer et imprimer l’étiquette', 'Crear e imprimir etiqueta', 'Criar e imprimir etiqueta');
  add('Etikett wird erstellt …', 'Creating label …', 'Création de l’étiquette …', 'Creando etiqueta …', 'A criar etiqueta …');
  add('Auftrag öffnen (Versandart, Services)', 'Open order (shipping method, services)', 'Ouvrir l’ordre (mode d’envoi, services)', 'Abrir orden (método de envío, servicios)', 'Abrir ordem (modo de envio, serviços)');
  add('Versandart:', 'Shipping method:', 'Mode d’envoi :', 'Método de envío:', 'Modo de envio:');
  add('Sendung', 'Shipment', 'Envoi', 'Envío', 'Envio');
  [
    ['Januar','January','Janvier','Enero','Janeiro'], ['Februar','February','Février','Febrero','Fevereiro'], ['März','March','Mars','Marzo','Março'],
    ['April','April','Avril','Abril','Abril'], ['Mai','May','Mai','Mayo','Maio'], ['Juni','June','Juin','Junio','Junho'], ['Juli','July','Juillet','Julio','Julho'],
    ['August','August','Août','Agosto','Agosto'], ['September','September','Septembre','Septiembre','Setembro'], ['Oktober','October','Octobre','Octubre','Outubro'],
    ['November','November','Novembre','Noviembre','Novembro'], ['Dezember','December','Décembre','Diciembre','Dezembro'],
    ['Neujahr','New Year’s Day','Jour de l’An','Año Nuevo','Ano Novo'], ['Karfreitag','Good Friday','Vendredi saint','Viernes Santo','Sexta-feira Santa'],
    ['Ostermontag','Easter Monday','Lundi de Pâques','Lunes de Pascua','Segunda-feira de Páscoa'], ['Tag der Arbeit','Labour Day','Fête du Travail','Día del Trabajo','Dia do Trabalhador'],
    ['Christi Himmelfahrt','Ascension Day','Ascension','Ascensión','Dia da Ascensão'], ['Pfingstmontag','Whit Monday','Lundi de Pentecôte','Lunes de Pentecostés','Segunda-feira de Pentecostes'],
    ['Tag der Deutschen Einheit','German Unity Day','Fête de l’Unité allemande','Día de la Unidad Alemana','Dia da Unidade Alemã'], ['Reformationstag','Reformation Day','Fête de la Réformation','Día de la Reforma','Dia da Reforma'],
    ['1. Weihnachtstag','Christmas Day','Noël','Navidad','Dia de Natal'], ['2. Weihnachtstag','Boxing Day','Lendemain de Noël','San Esteban','2.º dia de Natal'],
    ['Laden geschlossen','Store closed','Magasin fermé','Tienda cerrada','Loja fechada'], ['Laden geschlossen, Regatta','Store closed, regatta','Magasin fermé, régate','Tienda cerrada, regata','Loja fechada, regata'],
    ['geschlossen. Termine und Aufgaben stehen am nächsten Werktag.','closed. Appointments and tasks are on the next working day.','fermé. Rendez-vous et tâches sont reportés au prochain jour ouvré.','cerrado. Citas y tareas pasan al siguiente día laborable.','fechado. Compromissos e tarefas passam para o próximo dia útil.'],
    ['Rest der Woche','Rest of the week','Reste de la semaine','Resto de la semana','Resto da semana'], ['Alle auf heute','All to today','Tout à aujourd’hui','Todo a hoy','Tudo para hoje'],
    ['Verteilen an …','Assign to …','Attribuer à …','Asignar a …','Atribuir a …'], ['Alle Terminarten','All appointment types','Tous les types de rendez-vous','Todos los tipos de cita','Todos os tipos de compromisso'],
    ['Für mich','For me','Pour moi','Para mí','Para mim'], ['Einkauf','Purchasing','Achats','Compras','Compras'], ['Gesamt','Total','Total','Total','Total'],
    ['Kein Kunde eingetragen','No customer entered','Aucun client saisi','Ningún cliente indicado','Nenhum cliente indicado'], ['Verbunden','Connected','Connecté','Conectado','Ligado'],
    ['Schichtplanung','Shift planning','Planning des équipes','Planificación de turnos','Planeamento de turnos'], ['Büro','Office','Bureau','Oficina','Escritório'],
    ['Lager','Warehouse','Entrepôt','Almacén','Armazém'], ['gekoppelt','paired','appairé','emparejado','emparelhado'],
    ['Bondrucker, Etiketten und A4-Ausgabe','Receipt printers, labels and A4 output','Imprimantes à tickets, étiquettes et sortie A4','Impresoras de tickets, etiquetas y salida A4','Impressoras de talões, etiquetas e saída A4'],
    ['A4-Rechnungen für Vereine, Firmen und Verbände','A4 invoices for clubs, companies and associations','Factures A4 pour clubs, entreprises et fédérations','Facturas A4 para clubes, empresas y federaciones','Faturas A4 para clubes, empresas e federações'],
    ['A4 Simplex/Duplex','A4 simplex/duplex','A4 recto/recto-verso','A4 una/dos caras','A4 simples/frente e verso'],
    ['80 ms zwischen Zeichen','80 ms between characters','80 ms entre caractères','80 ms entre caracteres','80 ms entre caracteres'],
    ['Systemzugang mit Vollzugriff — im Prototyp ohne PIN. Demo-PIN für Mitarbeitende: 1234.','System access with full rights — no PIN in the prototype. Demo PIN for staff: 1234.','Accès système complet — sans PIN dans le prototype. PIN de démo pour le personnel : 1234.','Acceso al sistema con todos los permisos — sin PIN en el prototipo. PIN de demostración para el personal: 1234.','Acesso ao sistema com todas as permissões — sem PIN no protótipo. PIN de demonstração para a equipa: 1234.'],
    ['Stempelungen im Prototyp wirken lokal und ersetzen keine gesetzeskonforme Zeiterfassung nach § 16 ArbZG.','Clock-ins in the prototype are local only and do not replace legally compliant time recording under § 16 ArbZG.','Les pointages du prototype restent locaux et ne remplacent pas un enregistrement du temps conforme au § 16 ArbZG.','Los fichajes del prototipo son solo locales y no sustituyen el registro horario legal según § 16 ArbZG.','Os registos de ponto no protótipo são apenas locais e não substituem o registo legal de horas segundo o § 16 ArbZG.'],
    ['Pflicht nach §146a AO und KassenSichV — Signatureinheit dieses Terminals.','Required under §146a AO and KassenSichV — signature unit of this terminal.','Obligatoire selon §146a AO et KassenSichV — module de signature de ce terminal.','Obligatorio según §146a AO y KassenSichV — unidad de firma de este terminal.','Obrigatório segundo §146a AO e KassenSichV — unidade de assinatura deste terminal.'],
    ['Design-Prototyp — Belegdaten sind Beispiele, keine Bestätigung der Anforderungen aus KassenSichV, DSFinV-K oder §146a AO.','Design prototype — receipt data are examples, not confirmation of requirements under KassenSichV, DSFinV-K or §146a AO.','Prototype de design — les données des tickets sont des exemples, sans confirmation des exigences KassenSichV, DSFinV-K ou §146a AO.','Prototipo de diseño — los datos de tickets son ejemplos, sin confirmar requisitos de KassenSichV, DSFinV-K o §146a AO.','Protótipo de design — os dados dos talões são exemplos, sem confirmação dos requisitos de KassenSichV, DSFinV-K ou §146a AO.'],
    ['„Seite 2 von 3"','“Page 2 of 3”','« Page 2 sur 3 »','«Página 2 de 3»','«Página 2 de 3»'],
    ['täglich, Valuta T+1','daily, value date T+1','quotidien, date de valeur J+1','diario, fecha valor T+1','diário, data-valor T+1'],
    ['täglich 22:00, automatisch','daily 22:00, automatic','tous les jours à 22:00, automatique','diario 22:00, automático','diário 22:00, automático'],
    ['Nachsignierung bei Netzstörung, max. 24 h','Re-signing after network outage, max. 24 h','Signature différée en cas de panne réseau, 24 h max.','Firma posterior tras caída de red, máx. 24 h','Assinatura posterior após falha de rede, máx. 24 h'],
    ['Automatisch um 23:30 in die Cloud','Automatically to the cloud at 23:30','Automatiquement vers le cloud à 23:30','Automáticamente a la nube a las 23:30','Automaticamente para a nuvem às 23:30'],
    ['DSFinV-K, täglich 23:30','DSFinV-K, daily 23:30','DSFinV-K, tous les jours à 23:30','DSFinV-K, diario 23:30','DSFinV-K, diário 23:30'],
    ['Anzahlung 30 %, Rest vor Versand','30 % deposit, balance before shipping','Acompte 30 %, solde avant expédition','Anticipo 30 %, resto antes del envío','Sinal 30 %, restante antes do envio'],
    ['4–8 Wochen (laminiert), 1–2 Wochen (PE, Paddel)','4–8 weeks (laminated), 1–2 weeks (PE, paddles)','4–8 semaines (stratifié), 1–2 semaines (PE, pagaies)','4–8 semanas (laminado), 1–2 semanas (PE, palas)','4–8 semanas (laminado), 1–2 semanas (PE, pagaias)'],
    ['Rennkajaks K1–K4, Renncanadier','Racing kayaks K1–K4, racing canoes','Kayaks de course K1–K4, canoës de course','Kayaks de competición K1–K4, canoas de competición','Caiaques de competição K1–K4, canoas de competição'],
    ['Offline-Autorisierung bis 50 €','Offline authorisation up to 50 €','Autorisation hors ligne jusqu’à 50 €','Autorización sin conexión hasta 50 €','Autorização offline até 50 €'],
    ['A4, Rechnungskunden','A4, invoice customers','A4, clients sur facture','A4, clientes con factura','A4, clientes a fatura'],
    ['A4 · Hochformat','A4 · portrait','A4 · portrait','A4 · vertical','A4 · vertical'],
    ['Bondruck 80 mm & PDF','80 mm receipt & PDF','Ticket 80 mm et PDF','Ticket 80 mm y PDF','Talão 80 mm e PDF'],
    ['Hochformat','Portrait','Portrait','Vertical','Vertical'], ['Vorschau','Preview','Aperçu','Vista previa','Pré-visualização']
  ].forEach(function (r) { add.apply(null, r); });

  // Muster: §n = Gruppe n über das Wörterbuch übersetzen, §ln = dasselbe kleingeschrieben, $n = Gruppe n unverändert
  var WT = '(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)';
  var MO = '(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)';
  var Z = '([\\d.,]+)';
  I.muster = [
    [WT + ', (\\d{1,2})\\. ' + MO + ' (\\d{4})', {en: '§1, §3 $2, $4', fr: '§1 $2 §l3 $4', es: '§1, $2 de §l3 de $4', pt: '§1, $2 de §l3 de $4'}],
    [MO + ' (\\d{4})', {en: '§1 $2', fr: '§1 $2', es: '§1 $2', pt: '§1 $2'}],
    ['Guten Morgen, (.+)', {en: 'Good morning, $1', fr: 'Bonjour, $1', es: 'Buenos días, $1', pt: 'Bom dia, $1'}],
    ['Guten Tag, (.+)', {en: 'Good afternoon, $1', fr: 'Bonjour, $1', es: 'Buenas tardes, $1', pt: 'Boa tarde, $1'}],
    ['Guten Abend, (.+)', {en: 'Good evening, $1', fr: 'Bonsoir, $1', es: 'Buenas noches, $1', pt: 'Boa noite, $1'}],
    ['(\\d+) Aufgaben? offen', {en: '$1 open tasks', fr: '$1 tâches ouvertes', es: '$1 tareas pendientes', pt: '$1 tarefas pendentes'}],
    ['Fällig seit (\\S+) · (\\d+) Tag', {en: 'Overdue since $1 · $2 day', fr: 'En retard depuis le $1 · $2 jour', es: 'Vencido desde $1 · $2 día', pt: 'Em atraso desde $1 · $2 dia'}],
    ['Fällig seit (\\S+) · (\\d+) Tage', {en: 'Overdue since $1 · $2 days', fr: 'En retard depuis le $1 · $2 jours', es: 'Vencido desde $1 · $2 días', pt: 'Em atraso desde $1 · $2 dias'}],
    ['(\\d+) von (\\d+) erledigt', {en: '$1 of $2 done', fr: '$1 sur $2 terminées', es: '$1 de $2 hechas', pt: '$1 de $2 concluídas'}],
    ['(\\d+) von (\\d+)', {en: '$1 of $2', fr: '$1 sur $2', es: '$1 de $2', pt: '$1 de $2'}],
    ['\\+ (\\d+) weitere', {en: '+ $1 more', fr: '+ $1 autres', es: '+ $1 más', pt: '+ $1 mais'}],
    ['(\\d+) weitere anzeigen', {en: 'Show $1 more', fr: 'Afficher $1 de plus', es: 'Mostrar $1 más', pt: 'Mostrar mais $1'}],
    ['(\\d+) Termin im ' + MO, {en: '$1 appointment in §2', fr: '$1 rendez-vous en §l2', es: '$1 cita en §l2', pt: '$1 compromisso em §l2'}],
    ['(\\d+) Termine im ' + MO, {en: '$1 appointments in §2', fr: '$1 rendez-vous en §l2', es: '$1 citas en §l2', pt: '$1 compromissos em §l2'}],
    ['Alle auf ' + WT, {en: 'All to §1', fr: 'Tout à §l1', es: 'Todo al §l1', pt: 'Tudo para §l1'}],
    ['Termine für (.+)', {en: 'Appointments for $1', fr: 'Rendez-vous pour $1', es: 'Citas para $1', pt: 'Compromissos para $1'}],
    ['An (.+)', {en: 'To $1', fr: 'À $1', es: 'A $1', pt: 'Para $1'}],
    [Z + ' Positionen', {en: '$1 items', fr: '$1 lignes', es: '$1 líneas', pt: '$1 linhas'}],
    [Z + ' Bons', {en: '$1 receipts', fr: '$1 tickets', es: '$1 tickets', pt: '$1 talões'}],
    [Z + ' offen', {en: '$1 open', fr: '$1 ouverts', es: '$1 pendientes', pt: '$1 pendentes'}],
    [Z + ' % Rabatt', {en: '$1 % discount', fr: 'Remise $1 %', es: '$1 % de descuento', pt: '$1 % de desconto'}],
    [Z + ' % MwSt\\.', {en: '$1 % VAT', fr: 'TVA $1 %', es: 'IVA $1 %', pt: 'IVA $1 %'}],
    ['darin ' + Z + ' % MwSt\\.', {en: 'incl. $1 % VAT', fr: 'dont TVA $1 %', es: 'incl. IVA $1 %', pt: 'incl. IVA $1 %'}],
    [Z + ' Transaktionen', {en: '$1 transactions', fr: '$1 transactions', es: '$1 transacciones', pt: '$1 transações'}],
    [Z + ' Transaktionen \\(modelliert\\)', {en: '$1 transactions (modelled)', fr: '$1 transactions (modélisées)', es: '$1 transacciones (modeladas)', pt: '$1 transações (modeladas)'}],
    [Z + ' Vorgänge', {en: '$1 transactions', fr: '$1 opérations', es: '$1 operaciones', pt: '$1 operações'}],
    [Z + ' % Anteil', {en: '$1 % share', fr: 'part $1 %', es: 'cuota $1 %', pt: 'quota $1 %'}],
    ['([+−-]?' + '[\\d.,]+) % vs\\. Vorwoche', {en: '$1 % vs. last week', fr: '$1 % vs semaine préc.', es: '$1 % vs. semana anterior', pt: '$1 % vs. semana anterior'}],
    ['([+−-]?' + '[\\d.,]+) vs\\. Vorwoche', {en: '$1 vs. last week', fr: '$1 vs semaine préc.', es: '$1 vs. semana anterior', pt: '$1 vs. semana anterior'}],
    ['Quote ' + Z + ' % vom Umsatz', {en: 'Rate $1 % of sales', fr: 'Taux $1 % du CA', es: 'Tasa $1 % de las ventas', pt: 'Taxa $1 % das vendas'}],
    ['(.+) je Transaktion', {en: '$1 per transaction', fr: '$1 par transaction', es: '$1 por transacción', pt: '$1 por transação'}],
    [Z + ' Artikel im Sortiment', {en: '$1 products in range', fr: '$1 articles au catalogue', es: '$1 artículos en catálogo', pt: '$1 artigos no catálogo'}],
    [Z + ' Artikel gekauft', {en: '$1 products bought', fr: '$1 articles achetés', es: '$1 artículos comprados', pt: '$1 artigos comprados'}],
    [Z + ' Artikel', {en: '$1 products', fr: '$1 articles', es: '$1 artículos', pt: '$1 artigos'}],
    [Z + ' Stück', {en: '$1 units', fr: '$1 unités', es: '$1 unidades', pt: '$1 unidades'}],
    [Z + ' Einträge', {en: '$1 entries', fr: '$1 entrées', es: '$1 entradas', pt: '$1 entradas'}],
    [Z + ' Farben', {en: '$1 colours', fr: '$1 couleurs', es: '$1 colores', pt: '$1 cores'}],
    [Z + ' Größen', {en: '$1 sizes', fr: '$1 tailles', es: '$1 tallas', pt: '$1 tamanhos'}],
    [Z + ' Angebote', {en: '$1 quotes', fr: '$1 devis', es: '$1 presupuestos', pt: '$1 orçamentos'}],
    [Z + ' entschieden', {en: '$1 decided', fr: '$1 décidés', es: '$1 decididos', pt: '$1 decididos'}],
    [Z + ' Kundenarten', {en: '$1 customer types', fr: '$1 types de clients', es: '$1 tipos de cliente', pt: '$1 tipos de cliente'}],
    [Z + ' Rubriken', {en: '$1 categories', fr: '$1 rubriques', es: '$1 categorías', pt: '$1 categorias'}],
    [Z + ' Länder', {en: '$1 countries', fr: '$1 pays', es: '$1 países', pt: '$1 países'}],
    [Z + ' € Volumen', {en: '$1 € volume', fr: 'Volume $1 €', es: 'Volumen $1 €', pt: 'Volume $1 €'}],
    [Z + ' € berechnet', {en: '$1 € charged', fr: '$1 € facturés', es: '$1 € cobrados', pt: '$1 € cobrados'}],
    [Z + ' h geplant', {en: '$1 h planned', fr: '$1 h prévues', es: '$1 h previstas', pt: '$1 h previstas'}],
    [Z + ' Benutzer zugewiesen', {en: '$1 users assigned', fr: '$1 utilisateurs affectés', es: '$1 usuarios asignados', pt: '$1 utilizadores atribuídos'}],
    ['(\\d+)–(\\d+) Wochen', {en: '$1–$2 weeks', fr: '$1–$2 semaines', es: '$1–$2 semanas', pt: '$1–$2 semanas'}],
    ['(\\d+)–(\\d+) Werktage', {en: '$1–$2 working days', fr: '$1–$2 jours ouvrés', es: '$1–$2 días laborables', pt: '$1–$2 dias úteis'}],
    ['Rechnung (\\d+) Tage', {en: 'Invoice $1 days', fr: 'Facture $1 jours', es: 'Factura $1 días', pt: 'Fatura $1 dias'}],
    ['Letzte (\\d+) Tage', {en: 'Last $1 days', fr: '$1 derniers jours', es: 'Últimos $1 días', pt: 'Últimos $1 dias'}],
    ['alle (\\d+) Minuten', {en: 'every $1 minutes', fr: 'toutes les $1 minutes', es: 'cada $1 minutos', pt: 'a cada $1 minutos'}],
    ['(\\d+) Jahre, revisionssicher', {en: '$1 years, audit-proof', fr: '$1 ans, inaltérable', es: '$1 años, a prueba de auditoría', pt: '$1 anos, à prova de auditoria'}],
    ['Barbeträge auf (\\d+) Cent runden', {en: 'Round cash amounts to $1 cents', fr: 'Arrondir les espèces à $1 centimes', es: 'Redondear el efectivo a $1 céntimos', pt: 'Arredondar numerário a $1 cêntimos'}],
    ['Eingestempelt seit (\\S+)', {en: 'Clocked in since $1', fr: 'Pointé depuis $1', es: 'Fichado desde $1', pt: 'Entrada desde $1'}],
    ['Schicht seit (\\S+)', {en: 'Shift since $1', fr: 'En poste depuis $1', es: 'Turno desde $1', pt: 'Turno desde $1'}],
    ['Woche (\\d+)', {en: 'Week $1', fr: 'Semaine $1', es: 'Semana $1', pt: 'Semana $1'}],
    ['Letzter Abgleich: heute (\\S+)', {en: 'Last sync: today $1', fr: 'Dernière synchro : aujourd’hui $1', es: 'Última sincronización: hoy $1', pt: 'Última sincronização: hoje $1'}],
    ['letzter Abgleich (\\S+)', {en: 'last sync $1', fr: 'dernière synchro $1', es: 'última sincronización $1', pt: 'última sincronização $1'}],
    ['Abholung ab (\\S+)', {en: 'Pick-up from $1', fr: 'Retrait à partir du $1', es: 'Recogida desde $1', pt: 'Levantamento a partir de $1'}],
    ['Abweichung (\\S+) s', {en: 'Deviation $1 s', fr: 'Écart $1 s', es: 'Desviación $1 s', pt: 'Desvio $1 s'}],
    ['gemeldet am (\\S+)', {en: 'reported on $1', fr: 'déclaré le $1', es: 'notificado el $1', pt: 'comunicado em $1'}],
    ['Meldebestand ≤ (\\d+)', {en: 'Reorder level ≤ $1', fr: 'Seuil de réassort ≤ $1', es: 'Stock mínimo ≤ $1', pt: 'Stock mínimo ≤ $1'}],
    ['Bestand ([+−-]\\d+)', {en: 'Stock $1', fr: 'Stock $1', es: 'Stock $1', pt: 'Stock $1'}],
    ['bis (\\d[\\d.]*)', {en: 'until $1', fr: 'jusqu’au $1', es: 'hasta $1', pt: 'até $1'}],
    ['seit (\\d[\\d.]*)', {en: 'since $1', fr: 'depuis $1', es: 'desde $1', pt: 'desde $1'}]
  ].map(function (m) { return [new RegExp('^' + m[0] + '$'), m[1]]; });
})();

(function () {
  var I = window.ZYKOL_I18N; if (!I) return; var D = I.dict;
  D['Gesamt ·'] = {en: 'Total ·', fr: 'Total ·', es: 'Total ·', pt: 'Total ·'};
  D['Preisliste Lettmann 2027 einpflegen'] = {en: 'Enter Lettmann 2027 price list', fr: 'Saisir la liste de prix Lettmann 2027', es: 'Introducir lista de precios Lettmann 2027', pt: 'Introduzir tabela de preços Lettmann 2027'};
  D['Wochenbericht Umsatz prüfen'] = {en: 'Check weekly sales report', fr: 'Vérifier le rapport hebdomadaire des ventes', es: 'Revisar informe semanal de ventas', pt: 'Verificar relatório semanal de vendas'};
  D['Verkaufsfläche auffüllen und Preisschilder prüfen'] = {en: 'Restock sales floor and check price tags', fr: 'Réassortir la surface de vente et vérifier les étiquettes', es: 'Reponer la zona de venta y revisar etiquetas de precio', pt: 'Repor a área de venda e verificar etiquetas de preço'};
  D['Paddel und Westen'] = {en: 'Paddles and buoyancy aids', fr: 'Pagaies et gilets', es: 'Palas y chalecos', pt: 'Pagaias e coletes'};
  D['Kassenbestand 300,00 €'] = {en: 'Cash float 300.00 €', fr: 'Fonds de caisse 300,00 €', es: 'Fondo de caja 300,00 €', pt: 'Fundo de caixa 300,00 €'};
  D['Automatisches Backup · 03:00 Uhr'] = {en: 'Automatic backup · 03:00', fr: 'Sauvegarde automatique · 03:00', es: 'Copia automática · 03:00', pt: 'Cópia automática · 03:00'};
  D['Lieferanten · Mindestbestand unterschritten'] = {en: 'Suppliers · below minimum stock', fr: 'Fournisseurs · stock minimum dépassé', es: 'Proveedores · por debajo del stock mínimo', pt: 'Fornecedores · abaixo do stock mínimo'};
  D['Auf Rechnung abschließen'] = {en: 'Complete on invoice', fr: 'Clôturer sur facture', es: 'Cerrar con factura', pt: 'Concluir com fatura'};
  D['Bestellbelege'] = {en: 'Order slips', fr: 'Bons de commande', es: 'Hojas de pedido', pt: 'Notas de encomenda'};
  D['Jeder gedruckte Bestellbeleg wird hier abgelegt – mit Status bis zur Übergabe.'] = {en: 'Every printed order slip is filed here – with its status until handover.', fr: 'Chaque bon de commande imprimé est classé ici – avec son statut jusqu’à la remise.', es: 'Cada hoja de pedido impresa se archiva aquí, con su estado hasta la entrega.', pt: 'Cada nota de encomenda impressa fica guardada aqui – com o estado até à entrega.'};
  D['Bestellt'] = {en: 'Ordered', fr: 'Commandé', es: 'Pedido', pt: 'Encomendado'};
  D['Abholbereit'] = {en: 'Ready for pickup', fr: 'Prêt à retirer', es: 'Listo para recoger', pt: 'Pronto para levantamento'};
  D['Übergeben'] = {en: 'Handed over', fr: 'Remis', es: 'Entregado', pt: 'Entregue'};
  D['Ware bestellt oder in Arbeit'] = {en: 'Goods ordered or in progress', fr: 'Marchandise commandée ou en cours', es: 'Mercancía pedida o en curso', pt: 'Mercadoria encomendada ou em curso'};
  D['Kunde kann abholen'] = {en: 'Customer can pick up', fr: 'Le client peut retirer', es: 'El cliente puede recoger', pt: 'O cliente pode levantar'};
  D['abgeschlossen'] = {en: 'completed', fr: 'terminé', es: 'cerrado', pt: 'concluído'};
  D['Anzahlungen offen'] = {en: 'Open deposits', fr: 'Acomptes en cours', es: 'Anticipos abiertos', pt: 'Sinais em aberto'};
  D['bei nicht übergebenen Belegen'] = {en: 'on slips not yet handed over', fr: 'sur les bons non remis', es: 'en hojas aún no entregadas', pt: 'em notas ainda não entregues'};
  D['Nummer, Kunde, Telefon oder Artikel'] = {en: 'Number, customer, phone or item', fr: 'Numéro, client, téléphone ou article', es: 'Número, cliente, teléfono o artículo', pt: 'Número, cliente, telefone ou artigo'};
  D['Anzahlung'] = {en: 'Deposit', fr: 'Acompte', es: 'Anticipo', pt: 'Sinal'};
  D['Ohne Personalisierung'] = {en: 'No personalisation', fr: 'Sans personnalisation', es: 'Sin personalización', pt: 'Sem personalização'};
  D['Erneut drucken'] = {en: 'Print again', fr: 'Réimprimer', es: 'Volver a imprimir', pt: 'Imprimir novamente'};
  D['Kein Bestellbeleg gefunden.'] = {en: 'No order slip found.', fr: 'Aucun bon de commande trouvé.', es: 'No se encontró ninguna hoja de pedido.', pt: 'Nenhuma nota de encomenda encontrada.'};
  D['Neue Bestellbelege entstehen im Warenkorb über „Bestellbeleg“ → „Drucken / PDF“.'] = {en: 'New order slips are created in the cart via “Order slip” → “Print / PDF”.', fr: 'Les nouveaux bons de commande se créent dans le panier via « Bon de commande » → « Imprimer / PDF ».', es: 'Las nuevas hojas de pedido se crean en el carrito con «Hoja de pedido» → «Imprimir / PDF».', pt: 'As novas notas de encomenda criam-se no carrinho em «Nota de encomenda» → «Imprimir / PDF».'};
  D['1 Position'] = {en: '1 item', fr: '1 position', es: '1 posición', pt: '1 linha'};
  D['Kunde, Übergabe & Bezahlung'] = {en: 'Customer, handover & payment', fr: 'Client, remise et paiement', es: 'Cliente, entrega y pago', pt: 'Cliente, entrega e pagamento'};
  D['Bezahlung'] = {en: 'Payment', fr: 'Paiement', es: 'Pago', pt: 'Pagamento'};
  D['Noch offen'] = {en: 'Not yet paid', fr: 'Pas encore payé', es: 'Pendiente de pago', pt: 'Ainda por pagar'};
  D['Bezahlt · Karte'] = {en: 'Paid · card', fr: 'Payé · carte', es: 'Pagado · tarjeta', pt: 'Pago · cartão'};
  D['Bezahlt · Bar'] = {en: 'Paid · cash', fr: 'Payé · espèces', es: 'Pagado · efectivo', pt: 'Pago · numerário'};
  D['Übergabe erst nach Bezahlung.'] = {en: 'Handover only after payment.', fr: 'Remise uniquement après paiement.', es: 'Entrega solo tras el pago.', pt: 'Entrega só após pagamento.'};
  D['Übergabe erlaubt, Zahlung per Rechnung.'] = {en: 'Handover allowed, payment by invoice.', fr: 'Remise autorisée, paiement sur facture.', es: 'Entrega permitida, pago con factura.', pt: 'Entrega permitida, pagamento com fatura.'};
  D['Bezahlt – Übergabe erlaubt.'] = {en: 'Paid – handover allowed.', fr: 'Payé – remise autorisée.', es: 'Pagado – entrega permitida.', pt: 'Pago – entrega permitida.'};
  D['Noch zu kassieren'] = {en: 'Still to collect', fr: 'Reste à encaisser', es: 'Pendiente de cobro', pt: 'Por cobrar'};
  D['vor der Übergabe, ohne Rechnungskunden'] = {en: 'before handover, excluding invoice customers', fr: 'avant la remise, hors clients sur facture', es: 'antes de la entrega, sin clientes con factura', pt: 'antes da entrega, sem clientes a fatura'};
  D['Noch nicht bezahlt – Übergabe erst nach Bezahlung oder mit Zahlungsziel auf Rechnung.'] = {en: 'Not yet paid – handover only after payment or with a payment term on invoice.', fr: 'Pas encore payé – remise uniquement après paiement ou avec délai de paiement sur facture.', es: 'Aún no pagado: entrega solo tras el pago o con plazo de pago en factura.', pt: 'Ainda não pago – entrega só após pagamento ou com prazo de pagamento em fatura.'};
  D['Bezahlt mit Karte'] = {en: 'Paid by card', fr: 'Payé par carte', es: 'Pagado con tarjeta', pt: 'Pago com cartão'};
  D['Bezahlt bar'] = {en: 'Paid in cash', fr: 'Payé en espèces', es: 'Pagado en efectivo', pt: 'Pago em numerário'};
  D['Auf Rechnung (14 Tage)'] = {en: 'On invoice (14 days)', fr: 'Sur facture (14 jours)', es: 'Con factura (14 días)', pt: 'Com fatura (14 dias)'};
  D['Übergabe nicht möglich: Die Bestellung ist noch nicht bezahlt.'] = {en: 'Handover not possible: the order has not been paid yet.', fr: 'Remise impossible : la commande n’est pas encore payée.', es: 'Entrega no posible: el pedido aún no está pagado.', pt: 'Entrega impossível: a encomenda ainda não foi paga.'};
  D['Erst kassieren – Bestellung ist noch nicht bezahlt'] = {en: 'Collect payment first – order not yet paid', fr: 'Encaisser d’abord – commande pas encore payée', es: 'Cobrar primero: pedido aún no pagado', pt: 'Cobrar primeiro – encomenda ainda não paga'};
  D['Kunde suchen — Name, Nummer oder Telefon'] = {en: 'Search customer — name, number or phone', fr: 'Rechercher un client — nom, numéro ou téléphone', es: 'Buscar cliente — nombre, número o teléfono', pt: 'Procurar cliente — nome, número ou telefone'};
  D['Kein Kunde gefunden — unten als neuen Kunden eintragen.'] = {en: 'No customer found — enter a new customer below.', fr: 'Aucun client trouvé — saisissez un nouveau client ci-dessous.', es: 'No se encontró ningún cliente: introduzca uno nuevo abajo.', pt: 'Nenhum cliente encontrado — introduza um novo cliente abaixo.'};
  D['Oder neuen Kunden eintragen:'] = {en: 'Or enter a new customer:', fr: 'Ou saisir un nouveau client :', es: 'O introducir un cliente nuevo:', pt: 'Ou introduzir um novo cliente:'};
  D['Anderer Kunde'] = {en: 'Other customer', fr: 'Autre client', es: 'Otro cliente', pt: 'Outro cliente'};
  D['Als neuen Kunden speichern'] = {en: 'Save as new customer', fr: 'Enregistrer comme nouveau client', es: 'Guardar como cliente nuevo', pt: 'Guardar como novo cliente'};
  D['Belegausgabe'] = {en: 'Receipt output', fr: 'Sortie des justificatifs', es: 'Emisión de comprobantes', pt: 'Emissão de comprovativos'};
  D['Bon drucken'] = {en: 'Print receipt', fr: 'Imprimer le ticket', es: 'Imprimir ticket', pt: 'Imprimir talão'};
  D['Wird immer gedruckt'] = {en: 'Always printed', fr: 'Toujours imprimé', es: 'Se imprime siempre', pt: 'Sempre impresso'};
  D['Rechnung drucken'] = {en: 'Print invoice', fr: 'Imprimer la facture', es: 'Imprimir factura', pt: 'Imprimir fatura'};
  D['Zusätzlich zum Bon, direkt am Drucker'] = {en: 'In addition to the receipt, straight to the printer', fr: 'En plus du ticket, directement sur l’imprimante', es: 'Además del ticket, directamente en la impresora', pt: 'Além do talão, diretamente na impressora'};
  D['Rechnung per E-Mail senden'] = {en: 'Send invoice by email', fr: 'Envoyer la facture par e-mail', es: 'Enviar factura por e-mail', pt: 'Enviar fatura por e-mail'};
  D['Als PDF an den Kunden'] = {en: 'As a PDF to the customer', fr: 'En PDF au client', es: 'En PDF al cliente', pt: 'Em PDF para o cliente'};
  D['Bon und Rechnung werden am Vorgang abgelegt (Transaktionen).'] = {en: 'Receipt and invoice are attached to the transaction (Transactions).', fr: 'Le ticket et la facture sont joints à l’opération (Transactions).', es: 'El ticket y la factura se adjuntan a la operación (Transacciones).', pt: 'O talão e a fatura ficam anexados à operação (Transações).'};
  D['Abschließen · Bon drucken'] = {en: 'Complete · print receipt', fr: 'Terminer · imprimer le ticket', es: 'Finalizar · imprimir ticket', pt: 'Concluir · imprimir talão'};
  D['Abschließen · Bon + Rechnung drucken'] = {en: 'Complete · print receipt + invoice', fr: 'Terminer · imprimer ticket + facture', es: 'Finalizar · imprimir ticket + factura', pt: 'Concluir · imprimir talão + fatura'};
  D['Abschließen · Bon drucken, Rechnung senden'] = {en: 'Complete · print receipt, send invoice', fr: 'Terminer · imprimer le ticket, envoyer la facture', es: 'Finalizar · imprimir ticket, enviar factura', pt: 'Concluir · imprimir talão, enviar fatura'};
  D['Angehängte Dokumente'] = {en: 'Attached documents', fr: 'Documents joints', es: 'Documentos adjuntos', pt: 'Documentos anexados'};
  D['Bon'] = {en: 'Receipt', fr: 'Ticket', es: 'Ticket', pt: 'Talão'};
  D['gedruckt'] = {en: 'printed', fr: 'imprimé', es: 'impreso', pt: 'impresso'};
  D['E-Mail-Adresse für die Rechnung'] = {en: 'Email address for the invoice', fr: 'Adresse e-mail pour la facture', es: 'Dirección de e-mail para la factura', pt: 'Endereço de e-mail para a fatura'};
  D['Bei Zahlart Rechnung gibt es keinen Bon. Die Rechnung ist Pflicht: drucken oder per E-Mail senden.'] = {en: 'With payment by invoice there is no receipt. The invoice is required: print it or send it by email.', fr: 'En paiement sur facture, il n’y a pas de ticket. La facture est obligatoire : l’imprimer ou l’envoyer par e-mail.', es: 'Con pago por factura no hay ticket. La factura es obligatoria: imprimirla o enviarla por e-mail.', pt: 'Com pagamento por fatura não há talão. A fatura é obrigatória: imprimir ou enviar por e-mail.'};
  D['Abschließen · Rechnung drucken'] = {en: 'Complete · print invoice', fr: 'Terminer · imprimer la facture', es: 'Finalizar · imprimir factura', pt: 'Concluir · imprimir fatura'};
  D['Abschließen · Rechnung senden'] = {en: 'Complete · send invoice', fr: 'Terminer · envoyer la facture', es: 'Finalizar · enviar factura', pt: 'Concluir · enviar fatura'};
  D['Direkt am Drucker'] = {en: 'Straight to the printer', fr: 'Directement sur l’imprimante', es: 'Directamente en la impresora', pt: 'Diretamente na impressora'};
  D['Die Rechnung wird am Vorgang abgelegt (Transaktionen).'] = {en: 'The invoice is attached to the transaction (Transactions).', fr: 'La facture est jointe à l’opération (Transactions).', es: 'La factura se adjunta a la operación (Transacciones).', pt: 'A fatura fica anexada à operação (Transações).'};
  D['Bezahlen'] = {en: 'Pay', fr: 'Payer', es: 'Pagar', pt: 'Pagar'};
  D['Zahlart wählen'] = {en: 'Choose payment method', fr: 'Choisir le mode de paiement', es: 'Elegir forma de pago', pt: 'Escolher meio de pagamento'};
  D['Abschluss auf Rechnung (Rechnungskunden, Paddel-IDs)'] = {en: 'Complete on invoice (invoice customers, paddle IDs)', fr: 'Clôture sur facture (clients sur facture, ID de pagaie)', es: 'Cierre con factura (clientes con factura, ID de palas)', pt: 'Conclusão com fatura (clientes a fatura, ID de pagaias)'};
  D['Etikett für jedes verkaufte Boot, zum Aufkleben am Boot. Der QR-Code führt zur Bootsakte mit Garantie und Service.'] = {en: 'A label for every boat sold, to stick on the boat. The QR code leads to the boat file with warranty and service.', fr: 'Une étiquette pour chaque bateau vendu, à coller sur le bateau. Le QR code mène à la fiche bateau avec garantie et service.', es: 'Una etiqueta para cada barco vendido, para pegar en el barco. El código QR lleva a la ficha del barco con garantía y servicio.', pt: 'Uma etiqueta para cada barco vendido, para colar no barco. O código QR leva à ficha do barco com garantia e assistência.'};
  D['1 Boot · QR-Etikett mit Seriennummer'] = {en: '1 boat · QR label with serial number', fr: '1 bateau · étiquette QR avec numéro de série', es: '1 barco · etiqueta QR con número de serie', pt: '1 barco · etiqueta QR com número de série'};
  D['Nachdrucken'] = {en: 'Reprint', fr: 'Réimprimer', es: 'Reimprimir', pt: 'Reimprimir'};
  [
    ['Abgelaufenes Angebot (\\S+) nachfassen', {en: 'Follow up expired quote $1', fr: 'Relancer le devis expiré $1', es: 'Seguimiento del presupuesto vencido $1', pt: 'Acompanhar orçamento expirado $1'}],
    ['Nachfassen: Angebot (\\S+)', {en: 'Follow up: quote $1', fr: 'Relance : devis $1', es: 'Seguimiento: presupuesto $1', pt: 'Acompanhamento: orçamento $1'}],
    ['Angebot (\\S+) versenden', {en: 'Send quote $1', fr: 'Envoyer le devis $1', es: 'Enviar presupuesto $1', pt: 'Enviar orçamento $1'}],
    ['Angebot (\\S+) läuft ab', {en: 'Quote $1 expires', fr: 'Le devis $1 expire', es: 'El presupuesto $1 vence', pt: 'O orçamento $1 expira'}],
    ['gültig bis (\\S+)', {en: 'valid until $1', fr: 'valable jusqu’au $1', es: 'válido hasta $1', pt: 'válido até $1'}],
    ['Kasse (.+)', {en: 'Register $1', fr: 'Caisse $1', es: 'Caja $1', pt: 'Caixa $1'}],
    ['Zeitraum (.+)', {en: 'Period $1', fr: 'Période $1', es: 'Periodo $1', pt: 'Período $1'}],
    ['(\\d+) Boote · QR-Etiketten mit Seriennummer', {en: '$1 boats · QR labels with serial number', fr: '$1 bateaux · étiquettes QR avec numéro de série', es: '$1 barcos · etiquetas QR con número de serie', pt: '$1 barcos · etiquetas QR com número de série'}],
    ['(\\d+) Positionen', {en: '$1 items', fr: '$1 positions', es: '$1 posiciones', pt: '$1 linhas'}],
    ['(Abholung|Lieferung|Versand) ab (\\S+)', {en: '§1 from $2', fr: '§1 à partir du $2', es: '§1 desde el $2', pt: '§1 a partir de $2'}],
    ['Bestellbeleg (\\S+) abgelegt — zu finden unter „Bestellbelege“\\.', {en: 'Order slip $1 filed — find it under “Order slips”.', fr: 'Bon de commande $1 classé — à retrouver sous « Bons de commande ».', es: 'Hoja de pedido $1 archivada — está en «Hojas de pedido».', pt: 'Nota de encomenda $1 guardada — encontra-a em «Notas de encomenda».'}],
    ['Bestellbeleg (\\S+) aktualisiert — zu finden unter „Bestellbelege“\\.', {en: 'Order slip $1 updated — find it under “Order slips”.', fr: 'Bon de commande $1 mis à jour — à retrouver sous « Bons de commande ».', es: 'Hoja de pedido $1 actualizada — está en «Hojas de pedido».', pt: 'Nota de encomenda $1 atualizada — encontra-a em «Notas de encomenda».'}],
    ['Erstellt (\\S+) · (.+) · (.+) · Gesamt (.+)', {en: 'Created $1 · $2 · $3 · Total $4', fr: 'Créé le $1 · $2 · $3 · Total $4', es: 'Creado $1 · $2 · $3 · Total $4', pt: 'Criado $1 · $2 · $3 · Total $4'}],
    ['Rechnung · (\\d+) Tage', {en: 'Invoice · $1 days', fr: 'Facture · $1 jours', es: 'Factura · $1 días', pt: 'Fatura · $1 dias'}],
    ['Noch offen: (.+) \\(Anzahlung (.+) erhalten\\)', {en: 'Still open: $1 (deposit $2 received)', fr: 'Reste dû : $1 (acompte $2 reçu)', es: 'Pendiente: $1 (anticipo $2 recibido)', pt: 'Em aberto: $1 (sinal $2 recebido)'}],
    ['Noch offen: (.+)', {en: 'Still open: $1', fr: 'Reste dû : $1', es: 'Pendiente: $1', pt: 'Em aberto: $1'}],
    ['Bon ([A-Z]+-\\d{4}-\\d+)', {en: 'Receipt $1', fr: 'Ticket $1', es: 'Ticket $1', pt: 'Talão $1'}],
    ['Rechnung ([A-Z]+-\\d{4}-\\d+)', {en: 'Invoice $1', fr: 'Facture $1', es: 'Factura $1', pt: 'Fatura $1'}],
    ['per E-Mail an (.+)', {en: 'by email to $1', fr: 'par e-mail à $1', es: 'por e-mail a $1', pt: 'por e-mail para $1'}],
    ['Vorgang (\\S+) abgeschlossen — Bon gedruckt\\. Belege hängen am Vorgang\\.', {en: 'Transaction $1 completed — receipt printed. Documents are attached to the transaction.', fr: 'Opération $1 terminée — ticket imprimé. Les justificatifs sont joints à l’opération.', es: 'Operación $1 finalizada — ticket impreso. Los comprobantes están adjuntos a la operación.', pt: 'Operação $1 concluída — talão impresso. Os comprovativos estão anexados à operação.'}],
    ['Vorgang (\\S+) abgeschlossen — Bon gedruckt, Rechnung (\\S+) gedruckt\\. Belege hängen am Vorgang\\.', {en: 'Transaction $1 completed — receipt printed, invoice $2 printed. Documents are attached to the transaction.', fr: 'Opération $1 terminée — ticket imprimé, facture $2 imprimée. Les justificatifs sont joints à l’opération.', es: 'Operación $1 finalizada — ticket impreso, factura $2 impresa. Los comprobantes están adjuntos a la operación.', pt: 'Operação $1 concluída — talão impresso, fatura $2 impressa. Os comprovativos estão anexados à operação.'}],
    ['Vorgang (\\S+) abgeschlossen — Bon gedruckt, Rechnung (\\S+) an (\\S+) gesendet\\. Belege hängen am Vorgang\\.', {en: 'Transaction $1 completed — receipt printed, invoice $2 sent to $3. Documents are attached to the transaction.', fr: 'Opération $1 terminée — ticket imprimé, facture $2 envoyée à $3. Les justificatifs sont joints à l’opération.', es: 'Operación $1 finalizada — ticket impreso, factura $2 enviada a $3. Los comprobantes están adjuntos a la operación.', pt: 'Operação $1 concluída — talão impresso, fatura $2 enviada para $3. Os comprovativos estão anexados à operação.'}],
    ['Vorgang (\\S+) abgeschlossen — Rechnung (\\S+) gedruckt\\. Belege hängen am Vorgang\\.', {en: 'Transaction $1 completed — invoice $2 printed. Documents are attached to the transaction.', fr: 'Opération $1 terminée — facture $2 imprimée. Les justificatifs sont joints à l’opération.', es: 'Operación $1 finalizada — factura $2 impresa. Los comprobantes están adjuntos a la operación.', pt: 'Operação $1 concluída — fatura $2 impressa. Os comprovativos estão anexados à operação.'}],
    ['Vorgang (\\S+) abgeschlossen — Rechnung (\\S+) an (\\S+) gesendet\\. Belege hängen am Vorgang\\.', {en: 'Transaction $1 completed — invoice $2 sent to $3. Documents are attached to the transaction.', fr: 'Opération $1 terminée — facture $2 envoyée à $3. Les justificatifs sont joints à l’opération.', es: 'Operación $1 finalizada — factura $2 enviada a $3. Los comprobantes están adjuntos a la operación.', pt: 'Operação $1 concluída — fatura $2 enviada para $3. Os comprovativos estão anexados à operação.'}],
    ['Berichte · KW (\\d+)', {en: 'Reports · week $1', fr: 'Rapports · semaine $1', es: 'Informes · semana $1', pt: 'Relatórios · semana $1'}]
  ].forEach(function (m) { I.muster.push([new RegExp('^' + m[0] + '$'), m[1]]); });
})();
(function () {
  var D = window.ZYKOL_I18N && window.ZYKOL_I18N.dict; if (!D) return;
  D['Angebote aus der Kasse'] = {en: 'Quotes from checkout', fr: 'Devis de la caisse', es: 'Presupuestos de caja', pt: 'Orçamentos da caixa'};
  D['In Warenkorb laden'] = {en: 'Load into cart', fr: 'Charger dans le panier', es: 'Cargar en el carrito', pt: 'Carregar no carrinho'};
  D['Barkunde (ohne Kundendaten)'] = {en: 'Cash customer (no customer data)', fr: 'Client comptant (sans données client)', es: 'Cliente de contado (sin datos)', pt: 'Cliente a dinheiro (sem dados)'};
  D['Barkunde'] = {en: 'Cash customer', fr: 'Client comptant', es: 'Cliente de contado', pt: 'Cliente a dinheiro'};
  // v12.11: Überschrift Umsatz-Dashboard
  D['Umsatz-Dashboard Kanurennsport'] = {en: 'Sales dashboard canoe sprint', fr: 'Tableau des ventes canoë-kayak de course en ligne', es: 'Panel de ventas piragüismo de velocidad', pt: 'Painel de vendas canoagem de velocidade'};
})();
// v12.13: restliche Texte aus Umsatz-Dashboard, Fußleiste, Kalender und Bedienhilfen (aria-label)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict, add = function (de, en, fr, es, pt) { D[de] = {en: en, fr: fr, es: es, pt: pt}; };
  [
    ['bis', 'to', 'à', 'a', 'a'],
    ['Stand:', 'As of:', 'État :', 'Estado:', 'Estado:'],
    ['Basis:', 'Based on:', 'Base :', 'Base:', 'Base:'],
    ['Verkaufsraum', 'Sales floor', 'Surface de vente', 'Sala de ventas', 'Área de venda'],
    ['Laden', 'Store', 'Magasin', 'Tienda', 'Loja'],
    ['Laufkundschaft', 'Walk-in customers', 'Clients de passage', 'Clientes de paso', 'Clientes de passagem'],
    ['Paketdienst', 'Parcel service', 'Service colis', 'Mensajería', 'Serviço de encomendas'],
    ['Einzelkunde', 'Individual customer', 'Client individuel', 'Cliente individual', 'Cliente individual'],
    ['Transaktionen', 'Transactions', 'Transactions', 'Transacciones', 'Transações'],
    ['Steueranlage K1 Sete tauschen', 'Replace rudder system K1 Sete', 'Remplacer le gouvernail K1 Sete', 'Cambiar timón K1 Sete', 'Trocar leme K1 Sete'],
    ['Steuerseil Surfski erneuern', 'Renew surfski rudder cable', 'Remplacer le câble de gouvernail du surfski', 'Renovar cable de timón del surfski', 'Renovar cabo do leme do surfski'],
    ['Sitzanpassung Rennboot', 'Seat fitting racing boat', 'Réglage du siège bateau de course', 'Ajuste de asiento barco de competición', 'Ajuste do assento barco de competição'],
    ['Aufgabe verteilen', 'Assign task', 'Attribuer la tâche', 'Asignar tarea', 'Atribuir tarefa'],
    ['Fällig am', 'Due on', 'Échéance', 'Vence el', 'Prazo'],
    ['Terminart', 'Appointment type', 'Type de rendez-vous', 'Tipo de cita', 'Tipo de compromisso'],
    ['Zur Kasse', 'To checkout', 'Vers la caisse', 'A caja', 'Para a caixa'],
    ['Zuweisen an', 'Assign to', 'Attribuer à', 'Asignar a', 'Atribuir a'],
    ['Berichte öffnen', 'Open reports', 'Ouvrir les rapports', 'Abrir informes', 'Abrir relatórios'],
    ['Transaktionen ·', 'Transactions ·', 'Transactions ·', 'Transacciones ·', 'Transações ·']
  ].forEach(function (r) { add.apply(null, r); });
  var K = '(Jan|Feb|Mär|Apr|Mai|Jun|Jul|Aug|Sep|Okt|Nov|Dez)';
  [
    [K + ' (\\d{2,4}) – ' + K + ' (\\d{2,4})', {en: '§1 $2 – §3 $4', fr: '§1 $2 – §3 $4', es: '§1 $2 – §3 $4', pt: '§1 $2 – §3 $4'}],
    [K + ' (\\d{2})', {en: '§1 $2', fr: '§1 $2', es: '§1 $2', pt: '§1 $2'}],
    ['Rennkajak (K\\d)', {en: 'Racing kayak $1', fr: 'Kayak de course $1', es: 'Kayak de competición $1', pt: 'Caiaque de competição $1'}],
    ['Renncanadier (C\\d)', {en: 'Racing canoe $1', fr: 'Canoë de course $1', es: 'Canoa de competición $1', pt: 'Canoa de competição $1'}],
    ['Wareneingang (.+)', {en: 'Goods receipt $1', fr: 'Réception $1', es: 'Entrada de mercancía $1', pt: 'Receção de mercadoria $1'}],
    ['Großhandel: (.+)', {en: 'Wholesale: $1', fr: 'Grossistes : $1', es: 'Mayoristas: $1', pt: 'Grossistas: $1'}],
    ['Mo – So, KW (\\d+)', {en: 'Mon – Sun, week $1', fr: 'lun. – dim., semaine $1', es: 'lun. – dom., semana $1', pt: 'seg. – dom., semana $1'}],
    ['(\\d+) Hersteller', {en: '$1 manufacturers', fr: '$1 fabricants', es: '$1 fabricantes', pt: '$1 fabricantes'}],
    ['(\\d+) Artikel unter Meldebestand', {en: '$1 items below reorder level', fr: '$1 articles sous le seuil de commande', es: '$1 artículos bajo el punto de pedido', pt: '$1 artigos abaixo do ponto de encomenda'}],
    ['([\\d.,]+) € EK netto', {en: '$1 € net purchase', fr: '$1 € achat HT', es: '$1 € compra neto', pt: '$1 € compra líquido'}],
    ['Angebot (\\S+) öffnen', {en: 'Open quote $1', fr: 'Ouvrir le devis $1', es: 'Abrir presupuesto $1', pt: 'Abrir orçamento $1'}],
    ['(.+) öffnen', {en: 'Open §1', fr: 'Ouvrir §1', es: 'Abrir §1', pt: 'Abrir §1'}]
  ].forEach(function (m) { I.muster.push([new RegExp('^' + m[0] + '$'), m[1]]); });
})();

/* v12.16 Artikel & Bestand */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Artikel & Bestand', 'Products & stock', 'Articles & stock', 'Artículos y existencias', 'Artigos e stock'],
    ['Lager & Historie', 'Stock & history', 'Stock & historique', 'Existencias e historial', 'Stock e histórico'],
    ['Bestand ändert sich nur durch Verkauf, Wareneingang oder eine Buchung mit Grund.', 'Stock only changes through sales, goods receipts or a booking with a reason.', 'Le stock ne change que par une vente, une réception de marchandises ou une écriture motivée.', 'Las existencias solo cambian por ventas, entradas de mercancía o un asiento con motivo.', 'O stock só muda por vendas, receção de mercadoria ou um lançamento com motivo.'],
    ['Wareneingang buchen', 'Book goods receipt', 'Enregistrer une réception', 'Registrar entrada de mercancía', 'Registar receção de mercadoria'],
    ['Buchen', 'Book', 'Enregistrer', 'Registrar', 'Registar'],
    ['Bestand buchen', 'Book stock change', 'Enregistrer un mouvement', 'Registrar movimiento', 'Registar movimento'],
    ['Bestandshistorie', 'Stock history', 'Historique du stock', 'Historial de existencias', 'Histórico de stock'],
    ['Bestandsbuchungen wirken in diesem Prototyp nur lokal — keine Anbindung an Warenwirtschaft oder TSE.', 'Stock bookings in this prototype are local only — no connection to inventory management or TSE.', 'Dans ce prototype, les mouvements de stock restent locaux — sans liaison à la gestion des stocks ni à la TSE.', 'En este prototipo los movimientos de existencias solo son locales — sin conexión con la gestión de inventario ni la TSE.', 'Neste protótipo os movimentos de stock são apenas locais — sem ligação à gestão de stock nem à TSE.'],
    ['Buchungen im Prototyp wirken nur lokal und ersetzen keine dokumentierte Inventur.', 'Bookings in the prototype are local only and do not replace a documented stocktake.', 'Les écritures du prototype restent locales et ne remplacent pas un inventaire documenté.', 'Los asientos del prototipo solo son locales y no sustituyen un inventario documentado.', 'Os lançamentos do protótipo são apenas locais e não substituem um inventário documentado.'],
    ['Art der Buchung', 'Booking type', 'Type d’écriture', 'Tipo de asiento', 'Tipo de lançamento'],
    ['Schwund', 'Shrinkage', 'Démarque', 'Merma', 'Quebra'],
    ['Defekt', 'Defect', 'Défaut', 'Defecto', 'Defeito'],
    ['Sonstiges', 'Other', 'Autre', 'Otros', 'Outro'],
    ['Richtung', 'Direction', 'Sens', 'Dirección', 'Sentido'],
    ['Abgang', 'Outgoing', 'Sortie', 'Salida', 'Saída'],
    ['Zugang', 'Incoming', 'Entrée', 'Entrada', 'Entrada'],
    ['Menge', 'Quantity', 'Quantité', 'Cantidad', 'Quantidade'],
    ['Grund (Pflicht)', 'Reason (required)', 'Motif (obligatoire)', 'Motivo (obligatorio)', 'Motivo (obrigatório)'],
    ['Wareneingang gibt es nur zu einer Lieferantenbestellung. Gelieferte Mengen je Position eintragen.', 'Goods receipts are only possible for a supplier order. Enter the delivered quantity per line.', 'Une réception n’est possible que pour une commande fournisseur. Saisir les quantités livrées par ligne.', 'Las entradas de mercancía solo son posibles para un pedido a proveedor. Indique la cantidad entregada por línea.', 'A receção de mercadoria só é possível para uma encomenda a fornecedor. Indique a quantidade entregue por linha.'],
    ['Lieferantenbestellung', 'Supplier order', 'Commande fournisseur', 'Pedido a proveedor', 'Encomenda a fornecedor'],
    ['Geliefert', 'Delivered', 'Livré', 'Entregado', 'Entregue'],
    ['Lieferschein-Nr. (optional)', 'Delivery note no. (optional)', 'N° de bon de livraison (facultatif)', 'N.º de albarán (opcional)', 'N.º da guia de remessa (opcional)'],
    ['Bestellung wählen …', 'Choose order …', 'Choisir une commande …', 'Elegir pedido …', 'Escolher encomenda …'],
    ['Keine offene Lieferantenbestellung', 'No open supplier order', 'Aucune commande fournisseur ouverte', 'Ningún pedido a proveedor abierto', 'Nenhuma encomenda a fornecedor aberta'],
    ['Noch keine Buchungen für diesen Artikel.', 'No bookings for this item yet.', 'Aucune écriture pour cet article.', 'Aún no hay asientos para este artículo.', 'Ainda sem lançamentos para este artigo.'],
    ['Der Bestand startet bei 0 und kommt über den Wareneingang einer Lieferantenbestellung.', 'Stock starts at 0 and comes in through the goods receipt of a supplier order.', 'Le stock démarre à 0 et entre par la réception d’une commande fournisseur.', 'Las existencias empiezan en 0 y entran con la entrada de mercancía de un pedido a proveedor.', 'O stock começa em 0 e entra pela receção de mercadoria de uma encomenda a fornecedor.'],
    ['Bitte eine Menge ab 1 eintragen.', 'Please enter a quantity of at least 1.', 'Veuillez saisir une quantité d’au moins 1.', 'Introduzca una cantidad de al menos 1.', 'Introduza uma quantidade de pelo menos 1.'],
    ['Bitte einen Grund angeben – ohne Grund wird nicht gebucht.', 'Please give a reason – nothing is booked without one.', 'Veuillez indiquer un motif – sans motif, rien n’est enregistré.', 'Indique un motivo: sin motivo no se registra nada.', 'Indique um motivo – sem motivo nada é registado.'],
    ['Bitte eine offene Lieferantenbestellung wählen.', 'Please choose an open supplier order.', 'Veuillez choisir une commande fournisseur ouverte.', 'Elija un pedido a proveedor abierto.', 'Escolha uma encomenda a fornecedor aberta.'],
    ['Bitte mindestens eine gelieferte Menge eintragen.', 'Please enter at least one delivered quantity.', 'Veuillez saisir au moins une quantité livrée.', 'Indique al menos una cantidad entregada.', 'Indique pelo menos uma quantidade entregue.'],
    ['Ihre Rolle darf keinen Wareneingang buchen.', 'Your role may not book goods receipts.', 'Votre rôle ne permet pas d’enregistrer des réceptions.', 'Su rol no puede registrar entradas de mercancía.', 'A sua função não pode registar receções de mercadoria.'],
    ['Keine Berechtigung', 'No permission', 'Pas d’autorisation', 'Sin permiso', 'Sem permissão'],
    ['Bestand buchen (Schwund, Defekt, Sonstiges)', 'Book stock changes (shrinkage, defect, other)', 'Enregistrer des mouvements (démarque, défaut, autre)', 'Registrar movimientos (merma, defecto, otros)', 'Registar movimentos (quebra, defeito, outro)'],
    ['Bestandshistorie einsehen', 'View stock history', 'Consulter l’historique du stock', 'Ver historial de existencias', 'Ver histórico de stock'],
    ['z. B. bei Inventur nicht auffindbar', 'e.g. not found at stocktake', 'p. ex. introuvable lors de l’inventaire', 'p. ej. no encontrado en el inventario', 'p. ex. não encontrado no inventário'],
    ['z. B. Transportschaden, Riss im Rumpf', 'e.g. transport damage, crack in the hull', 'p. ex. dommage de transport, fissure de coque', 'p. ej. daño de transporte, grieta en el casco', 'p. ex. dano de transporte, fissura no casco'],
    ['z. B. Vorführmodell an Verein, Fund bei Inventur', 'e.g. demo model to a club, found at stocktake', 'p. ex. modèle de démonstration à un club, trouvé à l’inventaire', 'p. ej. modelo de demostración a un club, hallado en inventario', 'p. ex. modelo de demonstração a um clube, encontrado no inventário']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(Schwund|Defekt|Sonstiges|Verkauf) · (.+)$/, {en: '§1 · $2', fr: '§1 · $2', es: '§1 · $2', pt: '§1 · $2'}]);
})();

/* v12.17 Angebot im Warenkorb */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Im Warenkorb zusammenstellen', 'Build in cart', 'Composer dans le panier', 'Montar en el carrito', 'Montar no carrinho'],
    ['Ins Angebot übernehmen', 'Apply to quote', 'Reprendre dans le devis', 'Pasar al presupuesto', 'Passar para o orçamento'],
    ['Angebotsmodus · keine Zahlung, kein Beleg', 'Quote mode · no payment, no receipt', 'Mode devis · ni paiement, ni ticket', 'Modo presupuesto · sin pago ni ticket', 'Modo orçamento · sem pagamento nem talão'],
    ['Kasse im Angebotsmodus öffnen: Artikel per Kachel, Suche oder Scanner hinzufügen', 'Open checkout in quote mode: add items by tile, search or scanner', 'Ouvrir la caisse en mode devis : ajouter des articles par tuile, recherche ou scanner', 'Abrir la caja en modo presupuesto: añadir artículos por mosaico, búsqueda o escáner', 'Abrir a caixa em modo orçamento: adicionar artigos por mosaico, pesquisa ou leitor'],
    ['Artikel & Bestand ansehen', 'View products & stock', 'Consulter articles & stock', 'Ver artículos y existencias', 'Ver artigos e stock']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(\d+) Positionen aus dem Warenkorb übernommen – bitte speichern\.$/, {en: '$1 lines taken from the cart – please save.', fr: '$1 lignes reprises du panier – veuillez enregistrer.', es: '$1 líneas tomadas del carrito: guarde, por favor.', pt: '$1 linhas retiradas do carrinho – guarde, por favor.'}]);
  I.muster.push([/^Angebot (\S+) · (.+)$/, {en: 'Quote $1 · $2', fr: 'Devis $1 · $2', es: 'Presupuesto $1 · $2', pt: 'Orçamento $1 · $2'}]);
})();

/* v12.18 Shop & Lagerorte */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Shop & Lagerorte', 'Shop & storage locations', 'Boutique & emplacements', 'Tienda y ubicaciones', 'Loja e localizações'],
    ['Ebenen der Lagerorte', 'Location levels', 'Niveaux d’emplacement', 'Niveles de ubicación', 'Níveis de localização'],
    ['Wie fein wird gelagert? Von nur „Hauptlager“ bis Lager › Zone › Regal › Fach. Die Namen der Ebenen sind frei wählbar.', 'How fine-grained is storage? From just “main warehouse” to warehouse › zone › shelf › bin. Level names are up to you.', 'Quel niveau de détail ? De « entrepôt principal » seul à entrepôt › zone › étagère › casier. Les noms des niveaux sont libres.', '¿Con qué detalle se almacena? Desde solo «almacén principal» hasta almacén › zona › estante › casilla. Los nombres de los niveles son libres.', 'Com que detalhe se armazena? Desde só «armazém principal» até armazém › zona › prateleira › compartimento. Os nomes dos níveis são livres.'],
    ['Anzahl Ebenen', 'Number of levels', 'Nombre de niveaux', 'Número de niveles', 'Número de níveis'],
    ['Lagerorte', 'Storage locations', 'Emplacements', 'Ubicaciones', 'Localizações'],
    ['Typ „Lager“ oder „Verkaufsfläche“ gilt für den ganzen Zweig. Lagerorte mit Bestand lassen sich nicht deaktivieren.', 'Type “warehouse” or “sales floor” applies to the whole branch. Locations holding stock cannot be deactivated.', 'Le type « entrepôt » ou « surface de vente » vaut pour toute la branche. Un emplacement avec du stock ne peut pas être désactivé.', 'El tipo «almacén» o «zona de venta» se aplica a toda la rama. Las ubicaciones con existencias no se pueden desactivar.', 'O tipo «armazém» ou «área de venda» aplica-se a todo o ramo. Localizações com stock não podem ser desativadas.'],
    ['Neuer Lagerort', 'New location', 'Nouvel emplacement', 'Nueva ubicación', 'Nova localização'],
    ['Oberste Ebene', 'Top level', 'Niveau supérieur', 'Nivel superior', 'Nível superior'],
    ['Aktivieren', 'Activate', 'Activer', 'Activar', 'Ativar'],
    ['Deaktivieren', 'Deactivate', 'Désactiver', 'Desactivar', 'Desativar'],
    ['Lager', 'Warehouse', 'Entrepôt', 'Almacén', 'Armazém'],
    ['Verkaufsfläche', 'Sales floor', 'Surface de vente', 'Zona de venta', 'Área de venda'],
    ['Zone', 'Zone', 'Zone', 'Zona', 'Zona'],
    ['Regal', 'Shelf', 'Étagère', 'Estante', 'Prateleira'],
    ['Fach', 'Bin', 'Casier', 'Casilla', 'Compartimento'],
    ['Einlagern', 'Put away to', 'Stocker dans', 'Almacenar en', 'Armazenar em'],
    ['Standardplatz', 'Default location', 'Emplacement par défaut', 'Ubicación predeterminada', 'Localização predefinida'],
    ['Verschieben', 'Move', 'Déplacer', 'Mover', 'Mover'],
    ['Shop & Lagerorte konfigurieren', 'Configure shop & locations', 'Configurer boutique & emplacements', 'Configurar tienda y ubicaciones', 'Configurar loja e localizações'],
    ['Jeder Artikel hat einen Standardplatz. Der Bestand wird dort geführt; beim Wareneingang lässt sich ein anderer Einlagerort angeben.', 'Every item has a default location where its stock is kept; a different location can be chosen at goods receipt.', 'Chaque article a un emplacement par défaut où son stock est tenu ; un autre emplacement peut être choisi à la réception.', 'Cada artículo tiene una ubicación predeterminada donde se llevan sus existencias; en la entrada de mercancía se puede elegir otra.', 'Cada artigo tem uma localização predefinida onde o stock é gerido; na receção de mercadoria pode escolher-se outra.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Ebene (\d)$/, {en: 'Level $1', fr: 'Niveau $1', es: 'Nivel $1', pt: 'Nível $1'}]);
  I.muster.push([/^(.+) · (\d+) Stück$/, {en: '§1 · $2 pcs', fr: '§1 · $2 pièces', es: '§1 · $2 uds.', pt: '§1 · $2 un.'}]);
  I.muster.push([/^\+ (.+)$/, {en: '+ §1', fr: '+ §1', es: '+ §1', pt: '+ §1'}]);
})();

/* v12.19 Werkstatt */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Service', 'Service', 'Service', 'Servicio', 'Serviço'],
    ['Werkstatt', 'Workshop', 'Atelier', 'Taller', 'Oficina'],
    ['Eingang, Voranschlag, Auftrag, Reparatur, Abweichungen und Übergabe – auch für Fremdprodukte.', 'Intake, estimate, order, repair, deviations and handover – also for third-party products.', 'Réception, devis, ordre, réparation, écarts et restitution – aussi pour les produits tiers.', 'Recepción, presupuesto, orden, reparación, desviaciones y entrega, también para productos de terceros.', 'Receção, orçamento, ordem, reparação, desvios e entrega – também para produtos de terceiros.'],
    ['Neuer Werkstattauftrag', 'New repair order', 'Nouvel ordre d’atelier', 'Nueva orden de taller', 'Nova ordem de oficina'],
    ['Werkstattauftrag', 'Repair order', 'Ordre d’atelier', 'Orden de taller', 'Ordem de oficina'],
    ['Eingang & Voranschlag', 'Intake & estimate', 'Réception & devis', 'Recepción y presupuesto', 'Receção e orçamento'],
    ['warten auf Freigabe', 'awaiting approval', 'en attente d’accord', 'esperando aprobación', 'a aguardar aprovação'],
    ['In Arbeit', 'In progress', 'En cours', 'En curso', 'Em curso'],
    ['Auftrag bis Abweichungen', 'Order to deviations', 'De l’ordre aux écarts', 'De la orden a las desviaciones', 'Da ordem aos desvios'],
    ['Zur Übergabe', 'Ready for handover', 'Prêt à rendre', 'Listo para entregar', 'Pronto para entrega'],
    ['fertig, Kunde informieren', 'done, inform customer', 'terminé, informer le client', 'terminado, avisar al cliente', 'concluído, informar o cliente'],
    ['Fremdprodukte', 'Third-party products', 'Produits tiers', 'Productos de terceros', 'Produtos de terceiros'],
    ['Fremdprodukt', 'Third-party product', 'Produit tiers', 'Producto de terceros', 'Produto de terceiros'],
    ['Aufträge zu Fremdprodukten', 'Orders for third-party products', 'Ordres pour produits tiers', 'Órdenes de productos de terceros', 'Ordens de produtos de terceiros'],
    ['Auftrag, Kunde, Produkt – oder Produkt-QR scannen', 'Order, customer, product – or scan product QR', 'Ordre, client, produit – ou scanner le QR produit', 'Orden, cliente, producto, o escanear el QR del producto', 'Ordem, cliente, produto – ou ler o QR do produto'],
    ['Eingang', 'Intake', 'Réception', 'Recepción', 'Receção'],
    ['Voranschlag', 'Estimate', 'Devis', 'Presupuesto', 'Orçamento'],
    ['Auftrag', 'Order', 'Ordre', 'Orden', 'Ordem'],
    ['Reparatur', 'Repair', 'Réparation', 'Reparación', 'Reparação'],
    ['Abweichungen', 'Deviations', 'Écarts', 'Desviaciones', 'Desvios'],
    ['Übergabe', 'Handover', 'Restitution', 'Entrega', 'Entrega'],
    ['Abgeschlossen', 'Completed', 'Terminé', 'Completado', 'Concluído'],
    ['Nur Fremdprodukte', 'Third-party only', 'Produits tiers seulement', 'Solo productos de terceros', 'Só produtos de terceiros'],
    ['Keine Werkstattaufträge gefunden.', 'No repair orders found.', 'Aucun ordre d’atelier trouvé.', 'No se encontraron órdenes de taller.', 'Nenhuma ordem de oficina encontrada.'],
    ['← Alle Werkstattaufträge', '← All repair orders', '← Tous les ordres d’atelier', '← Todas las órdenes de taller', '← Todas as ordens de oficina'],
    ['Nur Ansicht – Ihre Rolle darf Werkstattaufträge nicht bearbeiten.', 'View only – your role may not edit repair orders.', 'Lecture seule – votre rôle ne peut pas modifier les ordres d’atelier.', 'Solo lectura: su rol no puede editar órdenes de taller.', 'Só leitura – a sua função não pode editar ordens de oficina.'],
    ['Reparaturprotokoll', 'Repair log', 'Journal de réparation', 'Registro de reparación', 'Registo de reparação'],
    ['Abweichungen gegenüber Voranschlag', 'Deviations from estimate', 'Écarts par rapport au devis', 'Desviaciones respecto al presupuesto', 'Desvios face ao orçamento'],
    ['Kunde', 'Customer', 'Client', 'Cliente', 'Cliente'],
    ['Produkt des Kunden', 'Customer’s product', 'Produit du client', 'Producto del cliente', 'Produto do cliente'],
    ['+ Fremdprodukt anlegen', '+ Add third-party product', '+ Ajouter un produit tiers', '+ Añadir producto de terceros', '+ Adicionar produto de terceiros'],
    ['QR-Etikett drucken', 'Print QR label', 'Imprimer l’étiquette QR', 'Imprimir etiqueta QR', 'Imprimir etiqueta QR'],
    ['QR-Etikett', 'QR label', 'Étiquette QR', 'Etiqueta QR', 'Etiqueta QR'],
    ['Neues Fremdprodukt', 'New third-party product', 'Nouveau produit tiers', 'Nuevo producto de terceros', 'Novo produto de terceiros'],
    ['Kategorie', 'Category', 'Catégorie', 'Categoría', 'Categoria'],
    ['Hersteller *', 'Manufacturer *', 'Fabricant *', 'Fabricante *', 'Fabricante *'],
    ['Modell *', 'Model *', 'Modèle *', 'Modelo *', 'Modelo *'],
    ['Modell', 'Model', 'Modèle', 'Modelo', 'Modelo'],
    ['Seriennummer', 'Serial number', 'Numéro de série', 'Número de serie', 'Número de série'],
    ['Farbe', 'Colour', 'Couleur', 'Color', 'Cor'],
    ['Kaufdatum (optional)', 'Purchase date (optional)', 'Date d’achat (facultatif)', 'Fecha de compra (opcional)', 'Data de compra (opcional)'],
    ['Garantie bis (optional)', 'Warranty until (optional)', 'Garantie jusqu’au (facultatif)', 'Garantía hasta (opcional)', 'Garantia até (opcional)'],
    ['Kaufdatum', 'Purchase date', 'Date d’achat', 'Fecha de compra', 'Data de compra'],
    ['Garantie bis', 'Warranty until', 'Garantie jusqu’au', 'Garantía hasta', 'Garantia até'],
    ['Beim Kunden hinterlegen', 'Save to customer', 'Enregistrer chez le client', 'Guardar en el cliente', 'Guardar no cliente'],
    ['Zustand bei Eingang (antippen: in Ordnung → Mangel → nicht geprüft)', 'Condition at intake (tap: OK → defect → not checked)', 'État à la réception (toucher : OK → défaut → non vérifié)', 'Estado a la recepción (tocar: correcto → defecto → sin revisar)', 'Estado na receção (tocar: OK → defeito → não verificado)'],
    ['Rumpf/Hülle ohne Risse', 'Hull without cracks', 'Coque sans fissures', 'Casco sin grietas', 'Casco sem fissuras'],
    ['Oberfläche ohne Kratzer', 'Surface without scratches', 'Surface sans rayures', 'Superficie sin arañazos', 'Superfície sem riscos'],
    ['Steuer-/Ruderanlage gängig', 'Rudder system moves freely', 'Gouvernail fonctionnel', 'Timón funciona', 'Leme funcional'],
    ['Sitz & Fußstütze fest', 'Seat & footrest secure', 'Siège & cale-pieds fixés', 'Asiento y reposapiés firmes', 'Assento e apoio dos pés firmes'],
    ['Luken & Schotten dicht', 'Hatches & bulkheads sealed', 'Trappes & cloisons étanches', 'Escotillas y mamparos estancos', 'Escotilhas e anteparas estanques'],
    ['Nähte & Manschetten dicht', 'Seams & seals watertight', 'Coutures & manchons étanches', 'Costuras y manguitos estancos', 'Costuras e punhos estanques'],
    ['Finne/Finnenkasten fest', 'Fin/fin box secure', 'Aileron/boîtier fixé', 'Quilla/caja firme', 'Quilha/caixa firme'],
    ['Zubehör vollständig', 'Accessories complete', 'Accessoires complets', 'Accesorios completos', 'Acessórios completos'],
    ['Schäden', 'Damage', 'Dommages', 'Daños', 'Danos'],
    ['Zubehör', 'Accessories', 'Accessoires', 'Accesorios', 'Acessórios'],
    ['Kundenwunsch', 'Customer request', 'Demande du client', 'Petición del cliente', 'Pedido do cliente'],
    ['Unterschrift des Kunden bestätigen', 'Confirm customer signature', 'Confirmer la signature du client', 'Confirmar la firma del cliente', 'Confirmar assinatura do cliente'],
    ['✓ Kunde hat den Eingang unterschrieben', '✓ Customer signed the intake', '✓ Le client a signé la réception', '✓ El cliente firmó la recepción', '✓ O cliente assinou a receção'],
    ['Eingangsbeleg drucken', 'Print intake receipt', 'Imprimer le bon de réception', 'Imprimir resguardo de recepción', 'Imprimir talão de receção'],
    ['Noch keine Positionen.', 'No lines yet.', 'Aucune ligne pour l’instant.', 'Aún no hay líneas.', 'Ainda sem linhas.'],
    ['Voraussichtlich gesamt', 'Estimated total', 'Total estimé', 'Total estimado', 'Total estimado'],
    ['Text', 'Text', 'Texte', 'Texto', 'Texto'],
    ['Stunden / Menge', 'Hours / quantity', 'Heures / quantité', 'Horas / cantidad', 'Horas / quantidade'],
    ['Preis € (freie Position)', 'Price € (free line)', 'Prix € (ligne libre)', 'Precio € (línea libre)', 'Preço € (linha livre)'],
    ['+ Arbeitszeit', '+ Labour', '+ Main-d’œuvre', '+ Mano de obra', '+ Mão de obra'],
    ['+ Freie Position', '+ Free line', '+ Ligne libre', '+ Línea libre', '+ Linha livre'],
    ['Teil aus der Artikelliste hinzufügen — Name oder Artikelnummer', 'Add part from item list — name or item number', 'Ajouter une pièce de la liste — nom ou référence', 'Añadir pieza de la lista — nombre o referencia', 'Adicionar peça da lista — nome ou referência'],
    ['Noch keine Freigabe durch den Kunden', 'Not yet approved by the customer', 'Pas encore accepté par le client', 'Aún sin aprobación del cliente', 'Ainda sem aprovação do cliente'],
    ['mündlich', 'verbal', 'oral', 'verbal', 'verbal'],
    ['telefonisch', 'by phone', 'par téléphone', 'por teléfono', 'por telefone'],
    ['schriftlich', 'in writing', 'par écrit', 'por escrito', 'por escrito'],
    ['Kunde gibt frei', 'Customer approves', 'Le client accepte', 'El cliente aprueba', 'O cliente aprova'],
    ['Kunde lehnt ab', 'Customer declines', 'Le client refuse', 'El cliente rechaza', 'O cliente recusa'],
    ['Voranschlag drucken', 'Print estimate', 'Imprimer le devis', 'Imprimir presupuesto', 'Imprimir orçamento'],
    ['Mitarbeiter', 'Employee', 'Collaborateur', 'Empleado', 'Colaborador'],
    ['Fertig bis (Termin)', 'Due by (date)', 'Prêt pour le (date)', 'Listo para (fecha)', 'Pronto até (data)'],
    ['Wartet auf Teile', 'Waiting for parts', 'En attente de pièces', 'Esperando piezas', 'A aguardar peças'],
    ['Noch keine Arbeitsschritte.', 'No work steps yet.', 'Aucune étape pour l’instant.', 'Aún no hay pasos de trabajo.', 'Ainda sem passos de trabalho.'],
    ['Arbeitsschritt', 'Work step', 'Étape de travail', 'Paso de trabajo', 'Passo de trabalho'],
    ['Minuten', 'Minutes', 'Minutes', 'Minutos', 'Minutos'],
    ['Eintragen', 'Add', 'Ajouter', 'Añadir', 'Adicionar'],
    ['Verbaute Teile', 'Parts fitted', 'Pièces montées', 'Piezas montadas', 'Peças montadas'],
    ['Teil aus dem Bestand verbauen — bucht den Bestand ab', 'Fit part from stock — deducts stock', 'Monter une pièce du stock — déduit le stock', 'Montar pieza del stock: descuenta existencias', 'Montar peça do stock — abate o stock'],
    ['Freies Teil (ohne Bestand)', 'Free part (no stock)', 'Pièce libre (hors stock)', 'Pieza libre (sin stock)', 'Peça livre (sem stock)'],
    ['Preis €', 'Price €', 'Prix €', 'Precio €', 'Preço €'],
    ['+ Freies Teil', '+ Free part', '+ Pièce libre', '+ Pieza libre', '+ Peça livre'],
    ['aus dem Bestand gebucht', 'deducted from stock', 'déduit du stock', 'descontado del stock', 'abatido do stock'],
    ['freie Position, ohne Bestand', 'free line, no stock', 'ligne libre, hors stock', 'línea libre, sin stock', 'linha livre, sem stock'],
    ['Tatsächlich', 'Actual', 'Réel', 'Real', 'Real'],
    ['Differenz', 'Difference', 'Écart', 'Diferencia', 'Diferença'],
    ['Kunde genehmigt Abweichung', 'Customer approves deviation', 'Le client accepte l’écart', 'El cliente aprueba la desviación', 'O cliente aprova o desvio'],
    ['Übergabeprotokoll', 'Handover record', 'Procès-verbal de restitution', 'Acta de entrega', 'Auto de entrega'],
    ['✓ Kunde hat abgenommen und unterschrieben', '✓ Customer accepted and signed', '✓ Le client a réceptionné et signé', '✓ El cliente aceptó y firmó', '✓ O cliente aceitou e assinou'],
    ['Abnahme durch den Kunden bestätigen', 'Confirm customer acceptance', 'Confirmer la réception par le client', 'Confirmar aceptación del cliente', 'Confirmar aceitação do cliente'],
    ['Übergabeprotokoll drucken', 'Print handover record', 'Imprimer le procès-verbal', 'Imprimir acta de entrega', 'Imprimir auto de entrega'],
    ['Abrechnen:', 'Bill:', 'Facturer :', 'Cobrar:', 'Faturar:'],
    ['Werkstattaufträge wirken im Prototyp nur lokal. Die Abrechnung erzeugt einen Demo-Beleg ohne echte TSE-Signatur.', 'Repair orders are local only in the prototype. Billing creates a demo receipt without a real TSE signature.', 'Les ordres d’atelier restent locaux dans le prototype. La facturation crée un ticket de démo sans vraie signature TSE.', 'Las órdenes de taller solo son locales en el prototipo. El cobro crea un ticket de demostración sin firma TSE real.', 'As ordens de oficina são apenas locais no protótipo. A faturação cria um talão de demonstração sem assinatura TSE real.'],
    ['Produktakte', 'Product file', 'Fiche produit', 'Ficha de producto', 'Ficha do produto'],
    ['aus unserem Verkauf', 'sold by us', 'vendu par nous', 'vendido por nosotros', 'vendido por nós'],
    ['Historie', 'History', 'Historique', 'Historial', 'Histórico'],
    ['Noch keine Einträge.', 'No entries yet.', 'Aucune entrée pour l’instant.', 'Aún no hay entradas.', 'Ainda sem entradas.'],
    ['Produkte des Kunden', 'Customer’s products', 'Produits du client', 'Productos del cliente', 'Produtos do cliente'],
    ['Bestellungen, Angebote, Werkstatt & Termine', 'Orders, quotes, workshop & appointments', 'Commandes, devis, atelier & rendez-vous', 'Pedidos, presupuestos, taller y citas', 'Encomendas, orçamentos, oficina e compromissos'],
    ['Produkt-ID', 'Product ID', 'ID produit', 'ID de producto', 'ID do produto'],
    ['· Scannen öffnet diese Akte', '· Scanning opens this file', '· Le scan ouvre cette fiche', '· Escanear abre esta ficha', '· Ler abre esta ficha'],
    ['Kajak', 'Kayak', 'Kayak', 'Kayak', 'Caiaque'],
    ['Kanu', 'Canoe', 'Canoë', 'Canoa', 'Canoa'],
    ['SUP', 'SUP', 'SUP', 'SUP', 'SUP'],
    ['Schwimmweste', 'Buoyancy aid', 'Gilet', 'Chaleco', 'Colete'],
    ['Sonstiges', 'Other', 'Autre', 'Otros', 'Outro'],
    ['Voranschlag freigeben & Abweichung genehmigen', 'Approve estimate & deviations', 'Valider devis & écarts', 'Aprobar presupuesto y desviaciones', 'Aprovar orçamento e desvios'],
    ['Werkstatt abrechnen', 'Bill workshop orders', 'Facturer l’atelier', 'Cobrar taller', 'Faturar oficina'],
    ['Werkstatt ansehen', 'View workshop', 'Consulter l’atelier', 'Ver taller', 'Ver oficina'],
    ['Werkstattauftrag anlegen & bearbeiten', 'Create & edit repair orders', 'Créer & modifier des ordres d’atelier', 'Crear y editar órdenes de taller', 'Criar e editar ordens de oficina'],
    ['Bitte ein Produkt wählen oder ein Fremdprodukt anlegen.', 'Please choose a product or add a third-party product.', 'Veuillez choisir un produit ou ajouter un produit tiers.', 'Elija un producto o añada uno de terceros.', 'Escolha um produto ou adicione um de terceiros.'],
    ['Bitte die Unterschrift des Kunden zum Eingang bestätigen.', 'Please confirm the customer’s intake signature.', 'Veuillez confirmer la signature du client.', 'Confirme la firma del cliente en la recepción.', 'Confirme a assinatura do cliente na receção.'],
    ['Bitte mindestens eine Position in den Voranschlag aufnehmen.', 'Please add at least one line to the estimate.', 'Veuillez ajouter au moins une ligne au devis.', 'Añada al menos una línea al presupuesto.', 'Adicione pelo menos uma linha ao orçamento.'],
    ['Der Kunde hat den Voranschlag noch nicht freigegeben.', 'The customer has not approved the estimate yet.', 'Le client n’a pas encore accepté le devis.', 'El cliente aún no ha aprobado el presupuesto.', 'O cliente ainda não aprovou o orçamento.'],
    ['Bitte einen Mitarbeiter zuweisen.', 'Please assign an employee.', 'Veuillez attribuer un collaborateur.', 'Asigne un empleado.', 'Atribua um colaborador.'],
    ['Bitte mindestens einen Arbeitsschritt protokollieren.', 'Please log at least one work step.', 'Veuillez saisir au moins une étape.', 'Registre al menos un paso de trabajo.', 'Registe pelo menos um passo de trabalho.'],
    ['Bitte Hersteller und Modell eintragen.', 'Please enter manufacturer and model.', 'Veuillez saisir fabricant et modèle.', 'Indique fabricante y modelo.', 'Indique fabricante e modelo.'],
    ['Bitte zuerst die Abnahme durch den Kunden bestätigen.', 'Please confirm customer acceptance first.', 'Veuillez d’abord confirmer la réception par le client.', 'Confirme primero la aceptación del cliente.', 'Confirme primeiro a aceitação do cliente.'],
    ['— Kunde wählen —', '— Choose customer —', '— Choisir un client —', '— Elegir cliente —', '— Escolher cliente —'],
    ['— Produkt des Kunden wählen —', '— Choose customer’s product —', '— Choisir le produit du client —', '— Elegir producto del cliente —', '— Escolher produto do cliente —'],
    ['— zuerst Kunden wählen —', '— choose customer first —', '— choisir d’abord le client —', '— primero elija el cliente —', '— escolha primeiro o cliente —'],
    ['— Mitarbeiter wählen —', '— Choose employee —', '— Choisir un collaborateur —', '— Elegir empleado —', '— Escolher colaborador —']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(\d) · (.+)$/, {en: '$1 · §2', fr: '$1 · §2', es: '$1 · §2', pt: '$1 · §2'}]);
  I.muster.push([/^(\d) (Eingang|Voranschlag|Auftrag|Reparatur|Abweichungen|Übergabe)$/, {en: '$1 §2', fr: '$1 §2', es: '$1 §2', pt: '$1 §2'}]);
  I.muster.push([/^Weiter zu (.+) →$/, {en: 'Continue to §1 →', fr: 'Continuer vers §1 →', es: 'Continuar a §1 →', pt: 'Continuar para §1 →'}]);
  I.muster.push([/^Arbeitszeit ([\d.,]+ €) je Stunde$/, {en: 'Labour $1 per hour', fr: 'Main-d’œuvre $1 par heure', es: 'Mano de obra $1 por hora', pt: 'Mão de obra $1 por hora'}]);
  I.muster.push([/^Innerhalb von (\d+) % – keine erneute Freigabe nötig\.$/, {en: 'Within $1 % – no new approval needed.', fr: 'Moins de $1 % – pas de nouvel accord nécessaire.', es: 'Dentro del $1 %: no hace falta nueva aprobación.', pt: 'Dentro de $1 % – não é necessária nova aprovação.'}]);
  I.muster.push([/^Mehr als (\d+) % Abweichung – der Kunde muss erneut freigeben\.$/, {en: 'More than $1 % deviation – the customer must approve again.', fr: 'Écart de plus de $1 % – le client doit à nouveau accepter.', es: 'Desviación superior al $1 %: el cliente debe aprobar de nuevo.', pt: 'Desvio superior a $1 % – o cliente tem de aprovar novamente.'}]);
})();

/* v12.20 Bestand je Lagerort */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Umlagern', 'Transfer', 'Transférer', 'Trasladar', 'Transferir'],
    ['Von', 'From', 'De', 'Desde', 'De'],
    ['Nach', 'To', 'Vers', 'Hacia', 'Para'],
    ['Abgang von Lagerort', 'Remove from location', 'Sortie de l’emplacement', 'Salida de la ubicación', 'Saída da localização'],
    ['Zugang an Lagerort', 'Add to location', 'Entrée à l’emplacement', 'Entrada en la ubicación', 'Entrada na localização'],
    ['Grund (optional)', 'Reason (optional)', 'Motif (facultatif)', 'Motivo (opcional)', 'Motivo (opcional)'],
    ['z. B. für die Ausstellung', 'e.g. for the display', 'p. ex. pour l’exposition', 'p. ej. para la exposición', 'p. ex. para a exposição'],
    ['Bitte einen anderen Ziel-Lagerort wählen.', 'Please choose a different target location.', 'Veuillez choisir un autre emplacement cible.', 'Elija otra ubicación de destino.', 'Escolha outra localização de destino.'],
    ['+ weiterer Lagerort', '+ another location', '+ autre emplacement', '+ otra ubicación', '+ outra localização'],
    ['Bestand je Lagerort', 'Stock by location', 'Stock par emplacement', 'Existencias por ubicación', 'Stock por localização'],
    ['Kein Bestand', 'No stock', 'Pas de stock', 'Sin existencias', 'Sem stock'],
    ['Bestand umlagern', 'Transfer stock', 'Transférer du stock', 'Trasladar existencias', 'Transferir stock'],
    ['Bestand wird je Lagerort geführt. Neue Ware kommt an den Standardplatz des Artikels, beim Wareneingang lässt sie sich auf mehrere Orte aufteilen.', 'Stock is kept per location. New goods go to the item’s default location and can be split across locations at goods receipt.', 'Le stock est tenu par emplacement. La marchandise arrive à l’emplacement par défaut et peut être répartie à la réception.', 'Las existencias se llevan por ubicación. La mercancía nueva va a la ubicación predeterminada y puede repartirse en la entrada.', 'O stock é gerido por localização. A mercadoria nova vai para a localização predefinida e pode ser repartida na receção.'],
    ['Stundensatz für Arbeitszeit und ab welcher Abweichung vom Voranschlag der Kunde erneut freigeben muss.', 'Hourly labour rate and the deviation from the estimate at which the customer must approve again.', 'Taux horaire et écart par rapport au devis à partir duquel le client doit accepter à nouveau.', 'Tarifa por hora y desviación respecto al presupuesto a partir de la cual el cliente debe aprobar de nuevo.', 'Taxa horária e desvio face ao orçamento a partir do qual o cliente tem de aprovar novamente.'],
    ['Stundensatz Arbeitszeit (€ brutto)', 'Hourly labour rate (€ gross)', 'Taux horaire (€ TTC)', 'Tarifa por hora (€ brutos)', 'Taxa horária (€ brutos)'],
    ['Erneute Freigabe ab Abweichung (%)', 'New approval from deviation (%)', 'Nouvel accord à partir d’un écart de (%)', 'Nueva aprobación a partir de desviación (%)', 'Nova aprovação a partir de desvio (%)']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Am Lagerort (.+) sind nur (\d+) Stück\.$/, {en: 'Only $2 pcs at $1.', fr: 'Seulement $2 pièces à $1.', es: 'Solo hay $2 uds. en $1.', pt: 'Só há $2 un. em $1.'}]);
})();

/* v12.21 Zahlungsarten */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Zahlungsarten', 'Payment methods', 'Moyens de paiement', 'Formas de pago', 'Meios de pagamento'],
    ['Zahlungsarten an der Kasse', 'Payment methods at checkout', 'Moyens de paiement en caisse', 'Formas de pago en caja', 'Meios de pagamento na caixa'],
    ['Welche Zahlungsarten die Kasse anbietet und in welcher Reihenfolge. Anbindungen sind im Prototyp simuliert; Schlüssel und Passwörter werden nicht gespeichert.', 'Which payment methods the checkout offers and in which order. Connections are simulated in the prototype; keys and passwords are not stored.', 'Quels moyens de paiement la caisse propose et dans quel ordre. Les connexions sont simulées ; clés et mots de passe ne sont pas enregistrés.', 'Qué formas de pago ofrece la caja y en qué orden. Las conexiones están simuladas; las claves y contraseñas no se guardan.', 'Que meios de pagamento a caixa oferece e por que ordem. As ligações são simuladas; chaves e palavras-passe não são guardadas.'],
    ['Bargeld ist gesetzliches Zahlungsmittel. Bar nur ausblenden, wenn Barzahlung ausdrücklich ausgeschlossen ist.', 'Cash is legal tender. Only hide cash if cash payment is expressly excluded.', 'Les espèces ont cours légal. Ne masquer les espèces que si le paiement en espèces est expressément exclu.', 'El efectivo es de curso legal. Oculte el efectivo solo si el pago en efectivo está excluido expresamente.', 'O numerário tem curso legal. Só oculte o numerário se o pagamento em numerário estiver expressamente excluído.'],
    ['Mindestens eine Zahlungsart muss aktiv bleiben.', 'At least one payment method must stay active.', 'Au moins un moyen de paiement doit rester actif.', 'Al menos una forma de pago debe seguir activa.', 'Pelo menos um meio de pagamento tem de ficar ativo.'],
    ['Aktiv', 'Active', 'Actif', 'Activo', 'Ativo'],
    ['Aus', 'Off', 'Désactivé', 'Desactivado', 'Desligado'],
    ['Ausblenden', 'Hide', 'Masquer', 'Ocultar', 'Ocultar'],
    ['Anbindung', 'Connection', 'Connexion', 'Conexión', 'Ligação'],
    ['Anbindung schließen', 'Close connection', 'Fermer la connexion', 'Cerrar conexión', 'Fechar ligação'],
    ['Verbindung testen', 'Test connection', 'Tester la connexion', 'Probar conexión', 'Testar ligação'],
    ['Nicht getestet', 'Not tested', 'Non testé', 'No probado', 'Não testado'],
    ['Nach oben', 'Move up', 'Monter', 'Subir', 'Subir'],
    ['Nach unten', 'Move down', 'Descendre', 'Bajar', 'Descer'],
    ['PayPal', 'PayPal', 'PayPal', 'PayPal', 'PayPal'],
    ['Gutschein', 'Gift voucher', 'Bon d’achat', 'Vale', 'Vale'],
    ['Vorkasse', 'Prepayment', 'Paiement anticipé', 'Pago anticipado', 'Pagamento antecipado'],
    ['Bargeld, Kassenlade', 'Cash, cash drawer', 'Espèces, tiroir-caisse', 'Efectivo, cajón', 'Numerário, gaveta'],
    ['girocard/EC, Kreditkarte, Apple Pay, Google Pay', 'girocard/debit, credit card, Apple Pay, Google Pay', 'girocard/EC, carte de crédit, Apple Pay, Google Pay', 'girocard/débito, tarjeta de crédito, Apple Pay, Google Pay', 'girocard/débito, cartão de crédito, Apple Pay, Google Pay'],
    ['QR-Code an der Kasse oder PayPal-Terminal', 'QR code at checkout or PayPal terminal', 'QR code en caisse ou terminal PayPal', 'Código QR en caja o terminal PayPal', 'Código QR na caixa ou terminal PayPal'],
    ['Kauf auf Rechnung, nur mit Kunde', 'Purchase on invoice, customer required', 'Achat sur facture, client requis', 'Compra a crédito, con cliente', 'Compra a fatura, com cliente'],
    ['Geschenkgutscheine einlösen', 'Redeem gift vouchers', 'Encaisser des bons d’achat', 'Canjear vales', 'Resgatar vales'],
    ['Überweisung vor der Übergabe', 'Bank transfer before handover', 'Virement avant remise', 'Transferencia antes de la entrega', 'Transferência antes da entrega'],
    ['Kassenlade-Anschluss', 'Cash drawer connection', 'Raccordement du tiroir', 'Conexión del cajón', 'Ligação da gaveta'],
    ['Terminal-Anbieter', 'Terminal provider', 'Fournisseur du terminal', 'Proveedor del terminal', 'Fornecedor do terminal'],
    ['Verbindungsart', 'Connection type', 'Type de connexion', 'Tipo de conexión', 'Tipo de ligação'],
    ['Terminal-ID', 'Terminal ID', 'ID du terminal', 'ID del terminal', 'ID do terminal'],
    ['IP-Adresse : Port (ZVT)', 'IP address : port (ZVT)', 'Adresse IP : port (ZVT)', 'Dirección IP : puerto (ZVT)', 'Endereço IP : porta (ZVT)'],
    ['API-Schlüssel', 'API key', 'Clé API', 'Clave API', 'Chave API'],
    ['Modus', 'Mode', 'Mode', 'Modo', 'Modo'],
    ['Händler-ID / E-Mail', 'Merchant ID / e-mail', 'ID marchand / e-mail', 'ID de comercio / e-mail', 'ID de comerciante / e-mail'],
    ['Umgebung', 'Environment', 'Environnement', 'Entorno', 'Ambiente'],
    ['Client-ID', 'Client ID', 'ID client', 'ID de cliente', 'ID de cliente'],
    ['Client-Secret', 'Client secret', 'Secret client', 'Secreto de cliente', 'Segredo de cliente'],
    ['1. Mahnung nach (Tagen)', '1st reminder after (days)', '1re relance après (jours)', '1.er recordatorio tras (días)', '1.º lembrete após (dias)'],
    ['2. Mahnung nach (Tagen)', '2nd reminder after (days)', '2e relance après (jours)', '2.º recordatorio tras (días)', '2.º lembrete após (dias)'],
    ['3. Mahnung nach (Tagen)', '3rd reminder after (days)', '3e relance après (jours)', '3.er recordatorio tras (días)', '3.º lembrete após (dias)'],
    ['Gültigkeit (Jahre)', 'Validity (years)', 'Validité (années)', 'Validez (años)', 'Validade (anos)'],
    ['Nummernkreis-Präfix', 'Number prefix', 'Préfixe de numérotation', 'Prefijo de numeración', 'Prefixo de numeração'],
    ['Verwendungszweck ({nr} = Belegnummer)', 'Payment reference ({nr} = receipt number)', 'Référence ({nr} = numéro de ticket)', 'Concepto ({nr} = número de ticket)', 'Referência ({nr} = número do talão)'],
    ['nicht hinterlegt', 'not stored', 'non enregistré', 'no guardado', 'não guardado'],
    ['•••••••• hinterlegt', '•••••••• stored', '•••••••• enregistré', '•••••••• guardado', '•••••••• guardado'],
    ['PayPal-QR zeigen', 'Show PayPal QR', 'Afficher le QR PayPal', 'Mostrar QR de PayPal', 'Mostrar QR PayPal'],
    ['Gutschein einlösen', 'Redeem voucher', 'Encaisser le bon', 'Canjear vale', 'Resgatar vale'],
    ['Vorkasse prüfen', 'Check prepayment', 'Vérifier le paiement anticipé', 'Comprobar pago anticipado', 'Verificar pagamento antecipado'],
    ['Zahlungsarten konfigurieren', 'Configure payment methods', 'Configurer les moyens de paiement', 'Configurar formas de pago', 'Configurar meios de pagamento'],
    ['Bezahlt · PayPal', 'Paid · PayPal', 'Payé · PayPal', 'Pagado · PayPal', 'Pago · PayPal']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^DSFinV-K: (.+)$/, {en: 'DSFinV-K: $1', fr: 'DSFinV-K : $1', es: 'DSFinV-K: $1', pt: 'DSFinV-K: $1'}]);
  I.muster.push([/^Verbunden \(Simulation\) · (\d\d:\d\d)$/, {en: 'Connected (simulation) · $1', fr: 'Connecté (simulation) · $1', es: 'Conectado (simulación) · $1', pt: 'Ligado (simulação) · $1'}]);
  I.muster.push([/^Fehlt: (.+)$/, {en: 'Missing: §1', fr: 'Manque : §1', es: 'Falta: §1', pt: 'Em falta: §1'}]);
})();

/* v12.22 E-Rechnung */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['E-Rechnung', 'E-invoice', 'Facture électronique', 'Factura electrónica', 'Fatura eletrónica'],
    ['ZUGFeRD 2.3 – Profil', 'ZUGFeRD 2.3 – profile', 'ZUGFeRD 2.3 – profil', 'ZUGFeRD 2.3 – perfil', 'ZUGFeRD 2.3 – perfil'],
    ['XRechnung 3.0 – Syntax', 'XRechnung 3.0 – syntax', 'XRechnung 3.0 – syntaxe', 'XRechnung 3.0 – sintaxis', 'XRechnung 3.0 – sintaxe'],
    ['Rechnungen an Firmen, Vereine, Verbände und Schulen gehen als ZUGFeRD, an die Öffentliche Hand als XRechnung (mit Leitweg-ID). Privatkunden erhalten weiter PDF.', 'Invoices to companies, clubs, associations and schools are sent as ZUGFeRD, to public authorities as XRechnung (with routing ID). Private customers keep receiving PDF.', 'Les factures aux entreprises, clubs, fédérations et écoles partent en ZUGFeRD, au secteur public en XRechnung (avec Leitweg-ID). Les particuliers reçoivent toujours un PDF.', 'Las facturas a empresas, clubes, federaciones y escuelas se envían como ZUGFeRD, al sector público como XRechnung (con Leitweg-ID). Los particulares siguen recibiendo PDF.', 'As faturas a empresas, clubes, federações e escolas seguem em ZUGFeRD, ao setor público em XRechnung (com Leitweg-ID). Os particulares continuam a receber PDF.'],
    ['Pflichtangaben des Verkäufers', 'Mandatory seller details', 'Mentions obligatoires du vendeur', 'Datos obligatorios del vendedor', 'Dados obrigatórios do vendedor'],
    ['Kommen aus Einstellungen → Shop.', 'Taken from Settings → Shop.', 'Issus de Paramètres → Boutique.', 'Proceden de Ajustes → Tienda.', 'Vêm de Definições → Loja.'],
    ['Übermittlung', 'Transmission', 'Transmission', 'Transmisión', 'Transmissão'],
    ['Im Prototyp simuliert – es wird nichts übertragen.', 'Simulated in the prototype – nothing is transmitted.', 'Simulé dans le prototype – rien n’est transmis.', 'Simulado en el prototipo: no se transmite nada.', 'Simulado no protótipo – nada é transmitido.'],
    ['E-Mail an die E-Rechnungs-Adresse des Kunden', 'E-mail to the customer’s e-invoice address', 'E-mail à l’adresse de facturation électronique du client', 'E-mail a la dirección de factura electrónica del cliente', 'E-mail para o endereço de fatura eletrónica do cliente'],
    ['DATEV (Belegtransfer / Rechnungsdatenservice)', 'DATEV (document transfer / invoice data service)', 'DATEV (transfert de pièces / service de données)', 'DATEV (transferencia de documentos / servicio de datos)', 'DATEV (transferência de documentos / serviço de dados)'],
    ['Peppol-Netzwerk', 'Peppol network', 'Réseau Peppol', 'Red Peppol', 'Rede Peppol'],
    ['ZRE / OZG-RE-Portal (Bund und Länder)', 'ZRE / OZG-RE portal (federal and state)', 'Portail ZRE / OZG-RE (État fédéral et Länder)', 'Portal ZRE / OZG-RE (federación y estados)', 'Portal ZRE / OZG-RE (federação e estados)'],
    ['An', 'On', 'Activé', 'Activado', 'Ligado'],
    ['DATEV Beraternummer', 'DATEV consultant number', 'Numéro de conseiller DATEV', 'Número de asesor DATEV', 'Número de consultor DATEV'],
    ['DATEV Mandantennummer', 'DATEV client number', 'Numéro de mandant DATEV', 'Número de cliente DATEV', 'Número de cliente DATEV'],
    ['Peppol-Teilnehmer-ID (z. B. 0204:…)', 'Peppol participant ID (e.g. 0204:…)', 'ID participant Peppol (p. ex. 0204:…)', 'ID de participante Peppol (p. ej. 0204:…)', 'ID de participante Peppol (p. ex. 0204:…)'],
    ['ZRE/OZG-RE Benutzerkonto', 'ZRE/OZG-RE user account', 'Compte utilisateur ZRE/OZG-RE', 'Cuenta de usuario ZRE/OZG-RE', 'Conta de utilizador ZRE/OZG-RE'],
    ['vorhanden', 'present', 'présent', 'presente', 'presente'],
    ['fehlt', 'missing', 'manquant', 'falta', 'em falta'],
    ['Firmenname', 'Company name', 'Raison sociale', 'Razón social', 'Nome da empresa'],
    ['USt-IdNr. oder Steuernummer', 'VAT ID or tax number', 'N° TVA ou numéro fiscal', 'NIF-IVA o número fiscal', 'NIF-IVA ou número fiscal'],
    ['Bankverbindung (IBAN)', 'Bank details (IBAN)', 'Coordonnées bancaires (IBAN)', 'Datos bancarios (IBAN)', 'Dados bancários (IBAN)'],
    ['XML anzeigen', 'Show XML', 'Afficher le XML', 'Mostrar XML', 'Mostrar XML'],
    ['XML herunterladen', 'Download XML', 'Télécharger le XML', 'Descargar XML', 'Transferir XML'],
    ['KoSIT prüfen', 'KoSIT check', 'Contrôle KoSIT', 'Validar KoSIT', 'Validar KoSIT'],
    ['Übermitteln', 'Transmit', 'Transmettre', 'Transmitir', 'Transmitir'],
    ['Pflichtfelder geprüft', 'Mandatory fields checked', 'Champs obligatoires vérifiés', 'Campos obligatorios comprobados', 'Campos obrigatórios verificados'],
    ['Simulation: PDF und XML liegen getrennt vor; die Einbettung als PDF/A-3 (ZUGFeRD-Hybrid) folgt mit der Anbindung.', 'Simulation: PDF and XML are separate; embedding as PDF/A-3 (ZUGFeRD hybrid) follows with the integration.', 'Simulation : PDF et XML sont séparés ; l’intégration en PDF/A-3 (hybride ZUGFeRD) suivra avec la connexion.', 'Simulación: PDF y XML están separados; la incrustación como PDF/A-3 (híbrido ZUGFeRD) llegará con la integración.', 'Simulação: PDF e XML estão separados; a incorporação em PDF/A-3 (híbrido ZUGFeRD) virá com a integração.'],
    ['Keine E-Rechnung für diesen Kunden (Privatkunde oder abgewählt).', 'No e-invoice for this customer (private or deselected).', 'Pas de facture électronique pour ce client (particulier ou désactivé).', 'Sin factura electrónica para este cliente (particular o desactivada).', 'Sem fatura eletrónica para este cliente (particular ou desativada).'],
    ['Keine E-Rechnung – der Rechnung ist kein Kunde zugeordnet.', 'No e-invoice – no customer is assigned to this invoice.', 'Pas de facture électronique – aucun client n’est associé.', 'Sin factura electrónica: la factura no tiene cliente.', 'Sem fatura eletrónica – a fatura não tem cliente.'],
    ['Öffentliche Hand', 'Public sector', 'Secteur public', 'Sector público', 'Setor público'],
    ['Leitweg-ID', 'Routing ID (Leitweg-ID)', 'Leitweg-ID', 'Leitweg-ID', 'Leitweg-ID'],
    ['Leitweg-ID (Pflicht bei Öffentlicher Hand)', 'Routing ID (required for public sector)', 'Leitweg-ID (obligatoire pour le secteur public)', 'Leitweg-ID (obligatorio para el sector público)', 'Leitweg-ID (obrigatório no setor público)'],
    ['E-Rechnungs-E-Mail', 'E-invoice e-mail', 'E-mail de facturation électronique', 'E-mail de factura electrónica', 'E-mail de fatura eletrónica'],
    ['Käuferreferenz', 'Buyer reference', 'Référence acheteur', 'Referencia del comprador', 'Referência do comprador'],
    ['Automatisch', 'Automatic', 'Automatique', 'Automático', 'Automático'],
    ['Keine', 'None', 'Aucune', 'Ninguna', 'Nenhuma'],
    ['keine', 'none', 'aucune', 'ninguna', 'nenhuma'],
    ['Für Öffentliche Hand ist die Leitweg-ID Pflicht (XRechnung).', 'A routing ID is required for the public sector (XRechnung).', 'La Leitweg-ID est obligatoire pour le secteur public (XRechnung).', 'La Leitweg-ID es obligatoria para el sector público (XRechnung).', 'A Leitweg-ID é obrigatória para o setor público (XRechnung).'],
    ['E-Rechnung konfigurieren', 'Configure e-invoicing', 'Configurer la facture électronique', 'Configurar factura electrónica', 'Configurar fatura eletrónica']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(\d+) Pflichtangaben fehlen$/, {en: '$1 mandatory details missing', fr: '$1 mentions obligatoires manquantes', es: 'Faltan $1 datos obligatorios', pt: 'Faltam $1 dados obrigatórios'}]);
  I.muster.push([/^Rechnung · (ZUGFeRD|XRechnung) (✓|⚠)$/, {en: 'Invoice · $1 $2', fr: 'Facture · $1 $2', es: 'Factura · $1 $2', pt: 'Fatura · $1 $2'}]);
})();

/* v12.23 Ausschreibungen */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Ausschreibungen', 'Tenders', 'Appels d’offres', 'Licitaciones', 'Concursos'],
    ['Ausschreibung', 'Tender', 'Appel d’offres', 'Licitación', 'Concurso'],
    ['Öffentliche Vergaben von der Sichtung bis zum Zuschlag – mit Fristen, Nachweisen und Angebot.', 'Public tenders from screening to award – with deadlines, certificates and quote.', 'Marchés publics de la veille à l’attribution – avec délais, justificatifs et offre.', 'Licitaciones públicas desde la revisión hasta la adjudicación, con plazos, certificados y oferta.', 'Concursos públicos da análise à adjudicação – com prazos, certificados e proposta.'],
    ['Neue Ausschreibung', 'New tender', 'Nouvel appel d’offres', 'Nueva licitación', 'Novo concurso'],
    ['Offen', 'Open', 'Ouvert', 'Abierto', 'Aberto'],
    ['Frist diese Woche', 'Deadline this week', 'Échéance cette semaine', 'Plazo esta semana', 'Prazo esta semana'],
    ['Abgegeben', 'Submitted', 'Remis', 'Presentado', 'Entregue'],
    ['Zuschlagsquote', 'Win rate', 'Taux d’attribution', 'Tasa de adjudicación', 'Taxa de adjudicação'],
    ['gesichtet bis Angebot in Arbeit', 'screened to quote in progress', 'de la veille à l’offre en cours', 'de revisado a oferta en curso', 'de analisado a proposta em curso'],
    ['Angebotsabgabe < 7 Tage', 'Submission < 7 days', 'Remise < 7 jours', 'Entrega < 7 días', 'Entrega < 7 dias'],
    ['warten auf Zuschlag', 'awaiting award', 'en attente d’attribution', 'esperando adjudicación', 'a aguardar adjudicação'],
    ['Zuschlag', 'Award', 'Attribution', 'Adjudicación', 'Adjudicação'],
    ['Absage / Aufgehoben', 'Rejected / cancelled', 'Rejeté / annulé', 'Rechazado / anulado', 'Rejeitado / anulado'],
    ['Alle Vergabestellen', 'All contracting authorities', 'Tous les pouvoirs adjudicateurs', 'Todos los órganos de contratación', 'Todas as entidades adjudicantes'],
    ['Titel, Vergabenummer oder Vergabestelle', 'Title, tender number or authority', 'Titre, numéro de marché ou acheteur', 'Título, número o órgano de contratación', 'Título, número ou entidade'],
    ['Keine Ausschreibungen gefunden.', 'No tenders found.', 'Aucun appel d’offres trouvé.', 'No se encontraron licitaciones.', 'Nenhum concurso encontrado.'],
    ['← Alle Ausschreibungen', '← All tenders', '← Tous les appels d’offres', '← Todas las licitaciones', '← Todos os concursos'],
    ['Nur Ansicht – Ihre Rolle darf Ausschreibungen nicht bearbeiten.', 'View only – your role may not edit tenders.', 'Lecture seule – votre rôle ne peut pas modifier les appels d’offres.', 'Solo lectura: su rol no puede editar licitaciones.', 'Só leitura – a sua função não pode editar concursos.'],
    ['Status & nächster Schritt', 'Status & next step', 'Statut & étape suivante', 'Estado y siguiente paso', 'Estado e próximo passo'],
    ['Grund / Notiz zur Entscheidung', 'Reason / note on the decision', 'Motif / note sur la décision', 'Motivo / nota de la decisión', 'Motivo / nota da decisão'],
    ['Vergabe', 'Procurement', 'Marché', 'Contratación', 'Contratação'],
    ['Vergabestelle', 'Contracting authority', 'Pouvoir adjudicateur', 'Órgano de contratación', 'Entidade adjudicante'],
    ['Vergabeart', 'Procedure', 'Procédure', 'Procedimiento', 'Procedimento'],
    ['Titel', 'Title', 'Titre', 'Título', 'Título'],
    ['Vergabenummer', 'Tender number', 'Numéro de marché', 'Número de licitación', 'Número do concurso'],
    ['Vergabeplattform (Link)', 'Tender platform (link)', 'Plateforme (lien)', 'Plataforma (enlace)', 'Plataforma (ligação)'],
    ['Leistungsbeschreibung', 'Specification', 'Cahier des charges', 'Pliego de prescripciones', 'Caderno de encargos'],
    ['+ Unterlage (Platzhalter)', '+ Document (placeholder)', '+ Document (espace réservé)', '+ Documento (marcador)', '+ Documento (marcador)'],
    ['Keine Unterlagen', 'No documents', 'Aucun document', 'Sin documentos', 'Sem documentos'],
    ['Lose', 'Lots', 'Lots', 'Lotes', 'Lotes'],
    ['+ Los', '+ Lot', '+ Lot', '+ Lote', '+ Lote'],
    ['Fristen', 'Deadlines', 'Délais', 'Plazos', 'Prazos'],
    ['Bieterfragen bis', 'Bidder questions until', 'Questions jusqu’au', 'Preguntas hasta', 'Perguntas até'],
    ['Angebotsabgabe bis', 'Submission until', 'Remise jusqu’au', 'Entrega hasta', 'Entrega até'],
    ['Bindefrist bis', 'Binding period until', 'Délai de validité jusqu’au', 'Plazo de vinculación hasta', 'Prazo de vinculação até'],
    ['Ausführung ab', 'Execution from', 'Exécution à partir du', 'Ejecución desde', 'Execução a partir de'],
    ['Ausführung bis', 'Execution until', 'Exécution jusqu’au', 'Ejecución hasta', 'Execução até'],
    ['Eignungsnachweise', 'Qualification certificates', 'Justificatifs de capacité', 'Certificados de aptitud', 'Certificados de habilitação'],
    ['Gewerbeanmeldung', 'Business registration', 'Déclaration d’activité', 'Alta de actividad', 'Registo de atividade'],
    ['Handelsregisterauszug', 'Commercial register extract', 'Extrait Kbis', 'Extracto del registro mercantil', 'Certidão comercial'],
    ['Unbedenklichkeitsbescheinigung Finanzamt', 'Tax clearance certificate', 'Attestation de régularité fiscale', 'Certificado de estar al corriente (Hacienda)', 'Certidão de não dívida (Finanças)'],
    ['Unbedenklichkeitsbescheinigung Krankenkasse', 'Social security clearance', 'Attestation de régularité sociale', 'Certificado de estar al corriente (Seg. Social)', 'Certidão de não dívida (Seg. Social)'],
    ['Berufsgenossenschaft', 'Employers’ liability insurance', 'Assurance accidents du travail', 'Mutua de accidentes', 'Seguro de acidentes de trabalho'],
    ['Referenzen (3 vergleichbare Aufträge)', 'References (3 comparable contracts)', 'Références (3 marchés comparables)', 'Referencias (3 contratos comparables)', 'Referências (3 contratos comparáveis)'],
    ['Eigenerklärung §§ 123/124 GWB', 'Self-declaration §§ 123/124 GWB', 'Déclaration sur l’honneur §§ 123/124 GWB', 'Declaración responsable §§ 123/124 GWB', 'Declaração §§ 123/124 GWB'],
    ['Tariftreueerklärung', 'Collective wage declaration', 'Déclaration de respect des conventions', 'Declaración de cumplimiento salarial', 'Declaração de cumprimento salarial'],
    ['liegt vor', 'available', 'disponible', 'disponible', 'disponível'],
    ['läuft vor Abgabe ab', 'expires before submission', 'expire avant la remise', 'caduca antes de la entrega', 'expira antes da entrega'],
    ['gültig bis', 'valid until', 'valable jusqu’au', 'válido hasta', 'válido até'],
    ['Gültig bis', 'Valid until', 'Valable jusqu’au', 'Válido hasta', 'Válido até'],
    ['Kalkulation (netto)', 'Calculation (net)', 'Calcul (HT)', 'Cálculo (neto)', 'Cálculo (líquido)'],
    ['Marge', 'Margin', 'Marge', 'Margen', 'Margem'],
    ['Position', 'Item', 'Poste', 'Posición', 'Posição'],
    ['Unterlagen und Abgabe laufen über die Vergabeplattform. Der Prototyp hält Status, Fristen und Nachweise lokal.', 'Documents and submission go through the tender platform. The prototype keeps status, deadlines and certificates locally.', 'Documents et remise passent par la plateforme. Le prototype garde statut, délais et justificatifs en local.', 'Los documentos y la entrega se hacen en la plataforma. El prototipo guarda estado, plazos y certificados en local.', 'Documentos e entrega passam pela plataforma. O protótipo guarda estado, prazos e certificados localmente.'],
    ['Gesichtet', 'Screened', 'Repéré', 'Revisado', 'Analisado'],
    ['In Prüfung', 'Under review', 'En examen', 'En revisión', 'Em análise'],
    ['Teilnahme beschlossen', 'Participation decided', 'Participation décidée', 'Participación decidida', 'Participação decidida'],
    ['Angebot in Arbeit', 'Quote in progress', 'Offre en cours', 'Oferta en curso', 'Proposta em curso'],
    ['Absage', 'Rejected', 'Rejeté', 'Rechazado', 'Rejeitado'],
    ['Aufgehoben', 'Cancelled', 'Annulé', 'Anulado', 'Anulado'],
    ['Keine Teilnahme', 'Not participating', 'Pas de participation', 'Sin participación', 'Sem participação'],
    ['Zur Prüfung', 'To review', 'À examiner', 'A revisión', 'Para análise'],
    ['Teilnahme: ja', 'Participate: yes', 'Participer : oui', 'Participar: sí', 'Participar: sim'],
    ['Teilnahme: nein', 'Participate: no', 'Participer : non', 'Participar: no', 'Participar: não'],
    ['Angebot erzeugen', 'Create quote', 'Créer l’offre', 'Crear oferta', 'Criar proposta'],
    ['Angebot öffnen', 'Open quote', 'Ouvrir l’offre', 'Abrir oferta', 'Abrir proposta'],
    ['Angebot freigeben & abgeben', 'Approve & submit quote', 'Valider & remettre l’offre', 'Aprobar y presentar oferta', 'Aprovar e entregar proposta'],
    ['Zuschlag erhalten', 'Contract awarded', 'Marché attribué', 'Adjudicado', 'Adjudicado'],
    ['In Warenkorb laden (Rechnung)', 'Load into cart (invoice)', 'Charger dans le panier (facture)', 'Cargar en el carrito (factura)', 'Carregar no carrinho (fatura)'],
    ['Bitte einen Grund für die Absage der Teilnahme eintragen.', 'Please give a reason for not participating.', 'Veuillez indiquer un motif de non-participation.', 'Indique un motivo para no participar.', 'Indique um motivo para não participar.'],
    ['Das Angebot hat noch keine Preise – bitte erst kalkulieren.', 'The quote has no prices yet – please calculate first.', 'L’offre n’a pas encore de prix – veuillez d’abord chiffrer.', 'La oferta aún no tiene precios: calcule primero.', 'A proposta ainda não tem preços – calcule primeiro.'],
    ['Vergabenummer', 'Tender number', 'Numéro de marché', 'Número de licitación', 'Número do concurso'],
    ['UVgO – Öffentliche Ausschreibung', 'UVgO – open tender', 'UVgO – appel d’offres ouvert', 'UVgO – licitación abierta', 'UVgO – concurso público'],
    ['UVgO – Beschränkte Ausschreibung', 'UVgO – restricted tender', 'UVgO – appel d’offres restreint', 'UVgO – licitación restringida', 'UVgO – concurso limitado'],
    ['UVgO – Verhandlungsvergabe (freihändig)', 'UVgO – negotiated award', 'UVgO – procédure négociée', 'UVgO – procedimiento negociado', 'UVgO – ajuste direto'],
    ['VgV – Offenes Verfahren', 'VgV – open procedure', 'VgV – procédure ouverte', 'VgV – procedimiento abierto', 'VgV – procedimento aberto'],
    ['VgV – Nicht offenes Verfahren', 'VgV – restricted procedure', 'VgV – procédure restreinte', 'VgV – procedimiento restringido', 'VgV – procedimento restrito'],
    ['Ausschreibungen ansehen', 'View tenders', 'Consulter les appels d’offres', 'Ver licitaciones', 'Ver concursos'],
    ['Ausschreibungen bearbeiten', 'Edit tenders', 'Modifier les appels d’offres', 'Editar licitaciones', 'Editar concursos'],
    ['Teilnahme entscheiden & Angebot freigeben', 'Decide participation & approve quote', 'Décider la participation & valider l’offre', 'Decidir participación y aprobar oferta', 'Decidir participação e aprovar proposta']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Abgabe (\d\d\.\d\d\.\d{4}) · in (\d+) Tagen$/, {en: 'Submission $1 · in $2 days', fr: 'Remise $1 · dans $2 jours', es: 'Entrega $1 · en $2 días', pt: 'Entrega $1 · em $2 dias'}]);
  I.muster.push([/^(\d+) von (\d+) Nachweisen liegen vor$/, {en: '$1 of $2 certificates available', fr: '$1 justificatifs sur $2 disponibles', es: '$1 de $2 certificados disponibles', pt: '$1 de $2 certificados disponíveis'}]);
  I.muster.push([/^Angebotsabgabe in (\d+) Tagen: (.+)$/, {en: 'Submission in $1 days: $2', fr: 'Remise dans $1 jours : $2', es: 'Entrega en $1 días: $2', pt: 'Entrega em $1 dias: $2'}]);
})();

/* v12.23b Dashboard-Hinweis */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  if (!D['Ausschreibungen · Frist in weniger als 7 Tagen']) D['Ausschreibungen · Frist in weniger als 7 Tagen'] = {en: 'Tenders · deadline in less than 7 days', fr: 'Appels d’offres · échéance dans moins de 7 jours', es: 'Licitaciones · plazo en menos de 7 días', pt: 'Concursos · prazo em menos de 7 dias'};
})();

/* v12.24 Werkstatt-Katalog, Menü, ZUGFeRD-PDF */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Werkstatt-Leistungen', 'Workshop services', 'Prestations d’atelier', 'Servicios de taller', 'Serviços de oficina'],
    ['+ Arbeitsschritt', '+ Work step', '+ Étape', '+ Paso de trabajo', '+ Passo de trabalho'],
    ['+ Arbeitsschritt aus Katalog', '+ Work step from catalogue', '+ Étape du catalogue', '+ Paso del catálogo', '+ Passo do catálogo'],
    ['Katalog schließen', 'Close catalogue', 'Fermer le catalogue', 'Cerrar catálogo', 'Fechar catálogo'],
    ['Arbeitsschritt suchen', 'Search work step', 'Rechercher une étape', 'Buscar paso', 'Procurar passo'],
    ['Kein passender Arbeitsschritt.', 'No matching work step.', 'Aucune étape correspondante.', 'Ningún paso coincidente.', 'Nenhum passo correspondente.'],
    ['Keine Standard-Teile', 'No standard parts', 'Aucune pièce standard', 'Sin piezas estándar', 'Sem peças padrão'],
    ['+ Standard-Teil', '+ Standard part', '+ Pièce standard', '+ Pieza estándar', '+ Peça padrão'],
    ['Teile leeren', 'Clear parts', 'Vider les pièces', 'Vaciar piezas', 'Limpar peças'],
    ['Min.', 'Min.', 'Min.', 'Min.', 'Min.'],
    ['Pauschale €', 'Flat rate €', 'Forfait €', 'Tarifa plana €', 'Valor fixo €'],
    ['Pauschal', 'Flat rate', 'Forfait', 'Tarifa plana', 'Valor fixo'],
    ['Teil', 'Part', 'Pièce', 'Pieza', 'Peça'],
    ['Arbeit', 'Labour', 'Main-d’œuvre', 'Mano de obra', 'Mão de obra'],
    ['Frei', 'Free', 'Libre', 'Libre', 'Livre'],
    ['Kajak/Kanadier', 'Kayak/canoe', 'Kayak/canoë', 'Kayak/canoa', 'Caiaque/canoa'],
    ['Bekleidung/Neopren', 'Clothing/neoprene', 'Vêtements/néoprène', 'Ropa/neopreno', 'Vestuário/neopreno'],
    ['Rettungswesten', 'Buoyancy aids', 'Gilets', 'Chalecos', 'Coletes'],
    ['Finne tauschen', 'Replace fin', 'Changer l’aileron', 'Cambiar quilla', 'Trocar quilha'],
    ['Finnenkasten neu einkleben', 'Re-bond fin box', 'Recoller le boîtier d’aileron', 'Volver a pegar caja de quilla', 'Recolar caixa da quilha'],
    ['Steuerseil erneuern', 'Renew rudder cable', 'Remplacer le câble de gouvernail', 'Renovar cable de timón', 'Substituir cabo do leme'],
    ['Ruderanlage einstellen', 'Adjust rudder', 'Régler le gouvernail', 'Ajustar timón', 'Ajustar leme'],
    ['Rumpf spachteln / Gelcoat ausbessern', 'Fill hull / repair gelcoat', 'Mastiquer la coque / réparer le gelcoat', 'Enmasillar casco / reparar gelcoat', 'Betumar casco / reparar gelcoat'],
    ['Kielschutzband aufbringen', 'Apply keel strip', 'Poser une bande de quille', 'Colocar banda de quilla', 'Aplicar fita de quilha'],
    ['Lukendeckel tauschen', 'Replace hatch cover', 'Changer le couvercle de trappe', 'Cambiar tapa de escotilla', 'Trocar tampa da escotilha'],
    ['Sitz / Rückenlehne erneuern', 'Renew seat / backrest', 'Remplacer siège / dossier', 'Renovar asiento / respaldo', 'Substituir assento / encosto'],
    ['Fußstützen tauschen', 'Replace footrests', 'Changer les cale-pieds', 'Cambiar reposapiés', 'Trocar apoios dos pés'],
    ['Paddelschaft kürzen', 'Shorten paddle shaft', 'Raccourcir le manche', 'Acortar pala', 'Encurtar haste'],
    ['Paddelblatt reparieren', 'Repair paddle blade', 'Réparer la pale', 'Reparar hoja', 'Reparar pá'],
    ['Teilungsverbindung tauschen', 'Replace ferrule', 'Changer le raccord', 'Cambiar unión', 'Trocar união'],
    ['SUP-Ventil tauschen', 'Replace SUP valve', 'Changer la valve SUP', 'Cambiar válvula SUP', 'Trocar válvula SUP'],
    ['SUP-Naht kleben', 'Glue SUP seam', 'Recoller la couture SUP', 'Pegar costura SUP', 'Colar costura SUP'],
    ['Trockenanzug: Halsmanschette erneuern', 'Drysuit: replace neck seal', 'Combinaison étanche : changer le manchon de cou', 'Traje seco: cambiar cuello', 'Fato seco: trocar vedante do pescoço'],
    ['Trockenanzug: Armmanschetten erneuern', 'Drysuit: replace wrist seals', 'Combinaison étanche : changer les manchons', 'Traje seco: cambiar puños', 'Fato seco: trocar punhos'],
    ['Reißverschluss tauschen', 'Replace zip', 'Changer la fermeture éclair', 'Cambiar cremallera', 'Trocar fecho'],
    ['Neopren-Naht kleben', 'Glue neoprene seam', 'Recoller la couture néoprène', 'Pegar costura de neopreno', 'Colar costura de neopreno'],
    ['Rettungsweste: Sichtprüfung', 'Buoyancy aid: visual check', 'Gilet : contrôle visuel', 'Chaleco: inspección visual', 'Colete: inspeção visual'],
    ['Automatikweste warten / Patrone tauschen', 'Service auto lifejacket / replace cylinder', 'Entretien gilet auto / changer la cartouche', 'Mantener chaleco automático / cambiar cartucho', 'Manutenção colete automático / trocar cartucho'],
    ['Spritzdecke: Gummizug tauschen', 'Spray deck: replace bungee', 'Jupe : changer l’élastique', 'Cubrebañeras: cambiar elástico', 'Saia: trocar elástico'],
    ['Bootswagen: Reifen tauschen', 'Boat trolley: replace tyres', 'Chariot : changer les pneus', 'Carro: cambiar ruedas', 'Carrinho: trocar pneus'],
    ['Inspektion / Sicherheitscheck Boot', 'Boat inspection / safety check', 'Inspection / contrôle sécurité bateau', 'Inspección / control de seguridad', 'Inspeção / verificação de segurança'],
    ['Inspektion SUP', 'SUP inspection', 'Inspection SUP', 'Inspección SUP', 'Inspeção SUP'],
    ['Reinigung / Desinfektion', 'Cleaning / disinfection', 'Nettoyage / désinfection', 'Limpieza / desinfección', 'Limpeza / desinfeção'],
    ['Bootswagen: Achse richten', 'Boat trolley: straighten axle', 'Chariot : redresser l’essieu', 'Carro: enderezar eje', 'Carrinho: endireitar eixo'],
    ['Kanadier: Süllrand reparieren', 'Canoe: repair gunwale', 'Canoë : réparer le plat-bord', 'Canoa: reparar borda', 'Canoa: reparar borda'],
    ['Wintereinlagerung vorbereiten', 'Prepare winter storage', 'Préparer l’hivernage', 'Preparar almacenaje invernal', 'Preparar armazenamento de inverno'],
    ['Standard wiederherstellen', 'Restore default', 'Rétablir par défaut', 'Restaurar predeterminado', 'Repor predefinição'],
    ['Eigene Reihenfolge verwerfen', 'Discard own order', 'Abandonner l’ordre personnel', 'Descartar orden propio', 'Descartar ordem própria'],
    ['Dashboard steht fest oben', 'Dashboard is fixed at the top', 'Le tableau de bord reste en haut', 'El panel está fijo arriba', 'O painel fica fixo no topo'],
    ['E-Rechnung (PDF mit XML)', 'E-invoice (PDF with XML)', 'Facture électronique (PDF avec XML)', 'Factura electrónica (PDF con XML)', 'Fatura eletrónica (PDF com XML)'],
    ['Sichtkopie (PDF)', 'Visual copy (PDF)', 'Copie visuelle (PDF)', 'Copia visual (PDF)', 'Cópia visual (PDF)'],
    ['PDF wird erzeugt …', 'Creating PDF …', 'Création du PDF …', 'Creando PDF …', 'A criar PDF …'],
    ['ZUGFeRD: PDF mit eingebetteter factur-x.xml (PDF/A-3-Anhang, XMP-Metadaten). Nicht vollständig PDF/A-3-konform: Seiten als Bild, ohne ICC-Farbprofil; nicht mit veraPDF geprüft. XRechnung bleibt reines XML, das PDF ist nur eine Sichtkopie.', 'ZUGFeRD: PDF with embedded factur-x.xml (PDF/A-3 attachment, XMP metadata). Not fully PDF/A-3 compliant: pages as images, no ICC colour profile; not checked with veraPDF. XRechnung stays pure XML, the PDF is only a visual copy.', 'ZUGFeRD : PDF avec factur-x.xml intégré (pièce jointe PDF/A-3, métadonnées XMP). Pas entièrement conforme PDF/A-3 : pages en image, sans profil ICC ; non vérifié avec veraPDF. XRechnung reste du XML pur, le PDF n’est qu’une copie visuelle.', 'ZUGFeRD: PDF con factur-x.xml incrustado (adjunto PDF/A-3, metadatos XMP). No totalmente conforme a PDF/A-3: páginas como imagen, sin perfil ICC; no validado con veraPDF. XRechnung sigue siendo XML puro; el PDF es solo una copia visual.', 'ZUGFeRD: PDF com factur-x.xml incorporado (anexo PDF/A-3, metadados XMP). Não totalmente conforme PDF/A-3: páginas como imagem, sem perfil ICC; não validado com veraPDF. A XRechnung continua XML puro, o PDF é só uma cópia visual.'],
    ['Feste Arbeitsschritte für Voranschlag und Reparaturprotokoll: Richtzeit oder Pauschalpreis, dazu Standard-Teile.', 'Fixed work steps for estimate and repair log: standard time or flat rate, plus standard parts.', 'Étapes fixes pour devis et journal : temps de référence ou forfait, plus pièces standard.', 'Pasos fijos para presupuesto y registro: tiempo de referencia o tarifa plana, más piezas estándar.', 'Passos fixos para orçamento e registo: tempo de referência ou valor fixo, mais peças padrão.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(\d+) aktive Arbeitsschritte$/, {en: '$1 active work steps', fr: '$1 étapes actives', es: '$1 pasos activos', pt: '$1 passos ativos'}]);
})();

/* v12.24b Rolle Werkstatt */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  D['Werkstatt (Technik)'] = {en: 'Workshop technician', fr: 'Technicien atelier', es: 'Técnico de taller', pt: 'Técnico de oficina'};
})();

/* v12.25 Notion-Import Ausschreibungen */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Aus Notion importieren', 'Import from Notion', 'Importer depuis Notion', 'Importar desde Notion', 'Importar do Notion'],
    ['Neu & zu prüfen', 'New & to review', 'Nouveaux & à vérifier', 'Nuevas y por revisar', 'Novos e a verificar'],
    ['Alle offenen (inkl. nicht relevant)', 'All open (incl. not relevant)', 'Tous ouverts (y c. non pertinents)', 'Todas abiertas (incl. no relevantes)', 'Todos em aberto (incl. não relevantes)'],
    ['Bereits übernommen', 'Already imported', 'Déjà importés', 'Ya importadas', 'Já importados'],
    ['Übernehmen', 'Import', 'Importer', 'Importar', 'Importar'],
    ['Auswählen', 'Select', 'Sélectionner', 'Seleccionar', 'Selecionar'],
    ['✓ Ausgewählt', '✓ Selected', '✓ Sélectionné', '✓ Seleccionada', '✓ Selecionado'],
    ['Bekanntmachung öffnen ↗', 'Open notice ↗', 'Ouvrir l’avis ↗', 'Abrir anuncio ↗', 'Abrir anúncio ↗'],
    ['Ausschreibung öffnen', 'Open tender', 'Ouvrir l’appel d’offres', 'Abrir licitación', 'Abrir concurso'],
    ['Keine Einträge in diesem Filter.', 'No entries in this filter.', 'Aucune entrée dans ce filtre.', 'Sin entradas en este filtro.', 'Sem entradas neste filtro.'],
    ['Vergabestelle wird als Kunde (Öffentliche Hand) angelegt', 'Contracting authority will be created as customer (public sector)', 'L’acheteur sera créé comme client (secteur public)', 'El órgano de contratación se creará como cliente (sector público)', 'A entidade adjudicante será criada como cliente (setor público)'],
    ['Nichts übernommen – die Auswahl ist schon vorhanden.', 'Nothing imported – the selection already exists.', 'Rien importé – la sélection existe déjà.', 'Nada importado: la selección ya existe.', 'Nada importado – a seleção já existe.'],
    ['Notion: Neu', 'Notion: New', 'Notion : nouveau', 'Notion: nueva', 'Notion: novo'],
    ['Notion: Nicht relevant', 'Notion: Not relevant', 'Notion : non pertinent', 'Notion: no relevante', 'Notion: não relevante'],
    ['Notion: Prüfen', 'Notion: Review', 'Notion : à vérifier', 'Notion: revisar', 'Notion: verificar'],
    ['Momentaufnahme der Notion-Datenbank „Ausschreibungen“ (TED und service.bund.de). Später kann eine Server-Anbindung an Notion die Liste direkt laden. Übernommene Einträge starten mit Status „Gesichtet“; Doppelte erkennt die Kasse an Vergabenummer oder Link.', 'Snapshot of the Notion database “Tenders” (TED and service.bund.de). Later a server connection to Notion can load the list directly. Imported entries start with status “Screened”; duplicates are detected by tender number or link.', 'Instantané de la base Notion « Appels d’offres » (TED et service.bund.de). Plus tard, une connexion serveur à Notion pourra charger la liste directement. Les entrées importées commencent au statut « Repéré » ; les doublons sont détectés par numéro ou lien.', 'Instantánea de la base de Notion «Licitaciones» (TED y service.bund.de). Más adelante, una conexión de servidor con Notion podrá cargar la lista directamente. Las entradas importadas empiezan con estado «Revisado»; los duplicados se detectan por número o enlace.', 'Instantâneo da base Notion «Concursos» (TED e service.bund.de). Mais tarde, uma ligação de servidor ao Notion poderá carregar a lista diretamente. As entradas importadas começam com o estado «Analisado»; os duplicados são detetados pelo número ou link.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Notion-Stand vom ([\d.]+) · (\d+) Einträge, davon (\d+) noch nicht übernommen$/, {en: 'Notion snapshot of $1 · $2 entries, $3 not yet imported', fr: 'État Notion du $1 · $2 entrées, dont $3 non importées', es: 'Estado de Notion del $1 · $2 entradas, $3 sin importar', pt: 'Estado do Notion de $1 · $2 entradas, $3 por importar'}]);
  I.muster.push([/^Auswahl übernehmen \((\d+)\)$/, {en: 'Import selection ($1)', fr: 'Importer la sélection ($1)', es: 'Importar selección ($1)', pt: 'Importar seleção ($1)'}]);
  I.muster.push([/^Vergabestelle vorhanden: (.+)$/, {en: 'Contracting authority exists: $1', fr: 'Acheteur existant : $1', es: 'Órgano existente: $1', pt: 'Entidade existente: $1'}]);
  I.muster.push([/^Bereits übernommen als (.+)$/, {en: 'Already imported as $1', fr: 'Déjà importé comme $1', es: 'Ya importada como $1', pt: 'Já importado como $1'}]);
  I.muster.push([/^Aus Notion übernommen · Quelle (.+) · Stand (.+)$/, {en: 'Imported from Notion · source $1 · as of $2', fr: 'Importé de Notion · source $1 · état $2', es: 'Importada de Notion · fuente $1 · estado $2', pt: 'Importado do Notion · fonte $1 · estado $2'}]);
  I.muster.push([/^(\d+) Ausschreibungen? als „Gesichtet“ übernommen \((.+)\)(.*)$/, {en: '$1 tender(s) imported as “Screened” ($2)$3', fr: '$1 appel(s) d’offres importé(s) comme « Repéré » ($2)$3', es: '$1 licitación(es) importada(s) como «Revisado» ($2)$3', pt: '$1 concurso(s) importado(s) como «Analisado» ($2)$3'}]);
})();

/* v12.26 Rolle Werkstatt, Übergabe an Kasse */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['+ Neuer Kunde', '+ New customer', '+ Nouveau client', '+ Nuevo cliente', '+ Novo cliente'],
    ['Neuer Kunde', 'New customer', 'Nouveau client', 'Nuevo cliente', 'Novo cliente'],
    ['Name *', 'Name *', 'Nom *', 'Nombre *', 'Nome *'],
    ['PLZ / Ort', 'Postcode / town', 'CP / ville', 'CP / localidad', 'CP / localidade'],
    ['Kunde anlegen & wählen', 'Create & select customer', 'Créer et choisir le client', 'Crear y elegir cliente', 'Criar e escolher cliente'],
    ['Zur Abrechnung an Kasse übergeben', 'Hand over to till for billing', 'Transmettre à la caisse pour facturation', 'Pasar a caja para cobrar', 'Passar à caixa para faturar'],
    ['Abrechnen darf der Verkauf an der Kasse.', 'Sales staff bill this at the till.', 'La vente facture à la caisse.', 'Ventas cobra en caja.', 'As vendas faturam na caixa.'],
    ['Bitte den Namen des Kunden eintragen.', 'Please enter the customer’s name.', 'Veuillez saisir le nom du client.', 'Introduzca el nombre del cliente.', 'Introduza o nome do cliente.'],
    ['Bitte Telefon oder E-Mail eintragen, damit die Werkstatt den Kunden erreicht.', 'Please enter phone or e-mail so the workshop can reach the customer.', 'Veuillez saisir téléphone ou e-mail pour joindre le client.', 'Introduzca teléfono o e-mail para contactar al cliente.', 'Introduza telefone ou e-mail para contactar o cliente.'],
    ['Termine dieser Kasse', 'Appointments at this till', 'Rendez-vous de cette caisse', 'Citas de esta caja', 'Marcações desta caixa'],
    ['Termine dieser Woche', 'Appointments this week', 'Rendez-vous de la semaine', 'Citas de esta semana', 'Marcações desta semana'],
    ['Werkstatt öffnen', 'Open workshop', 'Ouvrir l’atelier', 'Abrir taller', 'Abrir oficina']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Zur Abrechnung an die Kasse übergeben am ([\d.]+) von (.+) – Verkauf rechnet ab\.$/, {en: 'Handed over to the till for billing on $1 by $2 – sales will bill it.', fr: 'Transmis à la caisse le $1 par $2 – la vente facture.', es: 'Pasado a caja el $1 por $2: ventas lo cobra.', pt: 'Passado à caixa em $1 por $2 – as vendas faturam.'}]);
  I.muster.push([/^Werkstatt abrechnen: (.+)$/, {en: 'Bill workshop job: $1', fr: 'Facturer l’atelier : $1', es: 'Cobrar taller: $1', pt: 'Faturar oficina: $1'}]);
  I.muster.push([/^An Kasse übergeben am ([\d.]+) von (.+)$/, {en: 'Handed to till on $1 by $2', fr: 'Transmis à la caisse le $1 par $2', es: 'Pasado a caja el $1 por $2', pt: 'Passado à caixa em $1 por $2'}]);
})();


/* v12.27 Werkstatt-Vorschläge und Material */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Auftrag öffnen', 'Open job', 'Ouvrir l’ordre', 'Abrir orden', 'Abrir ordem'],
    ['— Material / Ersatzteil wählen —', '— Choose material / spare part —', '— Choisir matériel / pièce —', '— Elegir material / repuesto —', '— Escolher material / peça —'],
    ['— Material aus dem Bestand verbauen —', '— Fit material from stock —', '— Monter du matériel du stock —', '— Montar material del stock —', '— Montar material do stock —'],
    ['Kratzer am Rumpf', 'Scratches on hull', 'Rayures sur la coque', 'Arañazos en el casco', 'Riscos no casco'],
    ['Riss im Gelcoat', 'Crack in gelcoat', 'Fissure dans le gelcoat', 'Grieta en el gelcoat', 'Fissura no gelcoat'],
    ['Delle am Bug', 'Dent at bow', 'Bosse à la proue', 'Abolladura en la proa', 'Mossa na proa'],
    ['Naht undicht', 'Seam leaking', 'Couture non étanche', 'Costura con fuga', 'Costura com fuga'],
    ['Ventil undicht', 'Valve leaking', 'Valve non étanche', 'Válvula con fuga', 'Válvula com fuga'],
    ['Steuerseil gerissen', 'Rudder cable broken', 'Câble de gouvernail cassé', 'Cable de timón roto', 'Cabo do leme partido'],
    ['Sitz lose', 'Seat loose', 'Siège desserré', 'Asiento suelto', 'Assento solto'],
    ['Fußstütze defekt', 'Footrest broken', 'Cale-pied défectueux', 'Reposapiés roto', 'Apoio de pé avariado'],
    ['Lukendeckel spröde', 'Hatch cover brittle', 'Couvercle de trappe cassant', 'Tapa de escotilla quebradiza', 'Tampa da escotilha quebradiça'],
    ['Keine sichtbaren Schäden', 'No visible damage', 'Aucun dommage visible', 'Sin daños visibles', 'Sem danos visíveis'],
    ['Paddel', 'Paddle', 'Pagaie', 'Pala', 'Pagaia'],
    ['Spritzdecke', 'Spray deck', 'Jupe', 'Cubrebañeras', 'Saia'],
    ['Lukendeckel', 'Hatch cover', 'Couvercle de trappe', 'Tapa de escotilla', 'Tampa da escotilha'],
    ['Pumpe', 'Pump', 'Pompe', 'Bomba', 'Bomba'],
    ['Finne', 'Fin', 'Aileron', 'Quilla', 'Quilha'],
    ['Tragegurte', 'Carry straps', 'Sangles', 'Correas', 'Alças'],
    ['Bootswagen', 'Boat trolley', 'Chariot', 'Carro', 'Carrinho'],
    ['Packsack', 'Dry bag', 'Sac étanche', 'Bolsa estanca', 'Saco estanque'],
    ['Kein Zubehör', 'No accessories', 'Aucun accessoire', 'Sin accesorios', 'Sem acessórios'],
    ['Kostenvoranschlag vor Reparatur', 'Estimate before repair', 'Devis avant réparation', 'Presupuesto antes de reparar', 'Orçamento antes da reparação'],
    ['Bis zum Wochenende fertig', 'Ready by the weekend', 'Prêt pour le week-end', 'Listo para el fin de semana', 'Pronto até ao fim de semana'],
    ['Anruf vor Arbeitsbeginn', 'Call before starting', 'Appeler avant de commencer', 'Llamar antes de empezar', 'Ligar antes de começar'],
    ['Altteile zurück', 'Return old parts', 'Rendre les pièces usagées', 'Devolver piezas viejas', 'Devolver peças velhas'],
    ['Jahreswartung', 'Annual service', 'Entretien annuel', 'Mantenimiento anual', 'Manutenção anual'],
    ['Nur prüfen, nicht reparieren', 'Check only, do not repair', 'Contrôler seulement', 'Solo revisar, no reparar', 'Só verificar, não reparar'],
    ['Arbeiten mit dem Kunden durchgesprochen.', 'Work discussed with the customer.', 'Travaux expliqués au client.', 'Trabajos explicados al cliente.', 'Trabalhos explicados ao cliente.'],
    ['Boot gereinigt übergeben.', 'Boat handed over clean.', 'Bateau rendu nettoyé.', 'Barco entregado limpio.', 'Barco entregue limpo.'],
    ['Dichtigkeit geprüft, ohne Befund.', 'Leak test passed.', 'Étanchéité contrôlée, sans défaut.', 'Estanqueidad comprobada, sin fallos.', 'Estanquidade verificada, sem defeitos.'],
    ['Altteile an den Kunden übergeben.', 'Old parts given to the customer.', 'Pièces usagées remises au client.', 'Piezas viejas entregadas al cliente.', 'Peças velhas entregues ao cliente.'],
    ['Pflegehinweise erklärt.', 'Care instructions explained.', 'Conseils d’entretien expliqués.', 'Instrucciones de cuidado explicadas.', 'Instruções de cuidado explicadas.'],
    ['Nächste Wartung in 12 Monaten empfohlen.', 'Next service recommended in 12 months.', 'Prochain entretien conseillé dans 12 mois.', 'Próximo mantenimiento en 12 meses.', 'Próxima manutenção em 12 meses.'],
    ['Arbeiten mit dem Kunden durchgesprochen. Boot gereinigt übergeben.', 'Work discussed with the customer. Boat handed over clean.', 'Travaux expliqués au client. Bateau rendu nettoyé.', 'Trabajos explicados al cliente. Barco entregado limpio.', 'Trabalhos explicados ao cliente. Barco entregue limpo.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.29 Urlaub, Standorte & Feiertage */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Baden-Württemberg', 'Baden-Württemberg', 'Bade-Wurtemberg', 'Baden-Wurtemberg', 'Baden-Württemberg'],
    ['Bayern', 'Bavaria', 'Bavière', 'Baviera', 'Baviera'],
    ['Berlin', 'Berlin', 'Berlin', 'Berlín', 'Berlim'],
    ['Brandenburg', 'Brandenburg', 'Brandebourg', 'Brandeburgo', 'Brandemburgo'],
    ['Bremen', 'Bremen', 'Brême', 'Bremen', 'Bremen'],
    ['Hamburg', 'Hamburg', 'Hambourg', 'Hamburgo', 'Hamburgo'],
    ['Hessen', 'Hesse', 'Hesse', 'Hesse', 'Hesse'],
    ['Mecklenburg-Vorpommern', 'Mecklenburg-Western Pomerania', 'Mecklembourg-Poméranie-Occidentale', 'Mecklemburgo-Pomerania Occidental', 'Meclemburgo-Pomerânia Ocidental'],
    ['Niedersachsen', 'Lower Saxony', 'Basse-Saxe', 'Baja Sajonia', 'Baixa Saxónia'],
    ['Nordrhein-Westfalen', 'North Rhine-Westphalia', 'Rhénanie-du-Nord-Westphalie', 'Renania del Norte-Westfalia', 'Renânia do Norte-Vestefália'],
    ['Rheinland-Pfalz', 'Rhineland-Palatinate', 'Rhénanie-Palatinat', 'Renania-Palatinado', 'Renânia-Palatinado'],
    ['Saarland', 'Saarland', 'Sarre', 'Sarre', 'Sarre'],
    ['Sachsen', 'Saxony', 'Saxe', 'Sajonia', 'Saxónia'],
    ['Sachsen-Anhalt', 'Saxony-Anhalt', 'Saxe-Anhalt', 'Sajonia-Anhalt', 'Saxónia-Anhalt'],
    ['Schleswig-Holstein', 'Schleswig-Holstein', 'Schleswig-Holstein', 'Schleswig-Holstein', 'Schleswig-Holstein'],
    ['Thüringen', 'Thuringia', 'Thuringe', 'Turingia', 'Turíngia'],
    ['Stempeln', 'Clock in/out', 'Pointage', 'Fichar', 'Picar ponto'],
    ['Urlaub', 'Leave', 'Congés', 'Vacaciones', 'Férias'],
    ['Urlaub beantragen', 'Request leave', 'Demander un congé', 'Solicitar vacaciones', 'Pedir férias'],
    ['Antrag stellen', 'Submit request', 'Envoyer la demande', 'Enviar solicitud', 'Enviar pedido'],
    ['Meine Anträge', 'My requests', 'Mes demandes', 'Mis solicitudes', 'Os meus pedidos'],
    ['Noch keine Anträge.', 'No requests yet.', 'Aucune demande.', 'Aún no hay solicitudes.', 'Ainda sem pedidos.'],
    ['Offene Urlaubsanträge', 'Open leave requests', 'Demandes de congé en attente', 'Solicitudes pendientes', 'Pedidos de férias pendentes'],
    ['Genehmigen', 'Approve', 'Approuver', 'Aprobar', 'Aprovar'],
    ['Ablehnen', 'Reject', 'Refuser', 'Rechazar', 'Recusar'],
    ['Genehmigt', 'Approved', 'Approuvé', 'Aprobado', 'Aprovado'],
    ['Beantragt', 'Requested', 'Demandé', 'Solicitado', 'Pedido'],
    ['Abgelehnt', 'Rejected', 'Refusé', 'Rechazado', 'Recusado'],
    ['Keine offenen Anträge.', 'No open requests.', 'Aucune demande en attente.', 'No hay solicitudes pendientes.', 'Sem pedidos pendentes.'],
    ['Genehmigen oder ablehnen – genehmigter Urlaub erscheint im Kalender.', 'Approve or reject – approved leave appears in the calendar.', 'Approuver ou refuser – les congés approuvés apparaissent dans le calendrier.', 'Aprobar o rechazar: las vacaciones aprobadas aparecen en el calendario.', 'Aprovar ou recusar – as férias aprovadas aparecem no calendário.'],
    ['Urlaubsübersicht aller Mitarbeitenden', 'Leave overview of all staff', 'Aperçu des congés du personnel', 'Resumen de vacaciones del personal', 'Resumo de férias de todos'],
    ['Anspruch, Rest aus dem Vorjahr und Arbeitstage je Woche (Teilzeit) pflegen. Feiertage nach dem Bundesland des Standorts.', 'Maintain entitlement, carry-over and working days per week (part-time). Public holidays follow the location’s state.', 'Gérer droits, report et jours travaillés par semaine (temps partiel). Jours fériés selon le Land du site.', 'Gestionar derecho, remanente y días laborables por semana (tiempo parcial). Festivos según el estado de la sede.', 'Gerir direito, saldo do ano anterior e dias úteis por semana (tempo parcial). Feriados conforme o estado da loja.'],
    ['Nur Ansicht – Ansprüche pflegen Admin und Filialleitung.', 'View only – entitlements are maintained by admin and branch management.', 'Lecture seule – droits gérés par l’admin et la direction.', 'Solo lectura: el derecho lo gestionan admin y gerencia.', 'Só leitura – direitos geridos por admin e gerência.'],
    ['Entschiedene Anträge', 'Decided requests', 'Demandes traitées', 'Solicitudes resueltas', 'Pedidos decididos'],
    ['Anspruch', 'Entitlement', 'Droit', 'Derecho', 'Direito'],
    ['Rest Vorjahr', 'Carry-over', 'Report N-1', 'Remanente año anterior', 'Saldo ano anterior'],
    ['Genommen', 'Taken', 'Pris', 'Tomados', 'Gozados'],
    ['Geplant (genehmigt)', 'Planned (approved)', 'Prévu (approuvé)', 'Planificado (aprobado)', 'Planeado (aprovado)'],
    ['Rest', 'Remaining', 'Reste', 'Restante', 'Restante'],
    ['Tage', 'days', 'jours', 'días', 'dias'],
    ['Tage/Woche', 'Days/week', 'Jours/semaine', 'Días/semana', 'Dias/semana'],
    ['Vorjahr', 'Previous year', 'Année N-1', 'Año anterior', 'Ano anterior'],
    ['Geplant', 'Planned', 'Prévu', 'Planificado', 'Planeado'],
    ['Standort', 'Location', 'Site', 'Sede', 'Local'],
    ['Standorte & Feiertage', 'Locations & public holidays', 'Sites et jours fériés', 'Sedes y festivos', 'Locais e feriados'],
    ['Bundesland je Standort – danach richten sich die gesetzlichen Feiertage beim Zählen der Urlaubstage. Standard: Berlin.', 'State per location – public holidays for counting leave days follow it. Default: Berlin.', 'Land par site – les jours fériés pour le décompte des congés en dépendent. Par défaut : Berlin.', 'Estado por sede: determina los festivos al contar vacaciones. Predeterminado: Berlín.', 'Estado por local – define os feriados na contagem de férias. Padrão: Berlim.'],
    ['Antrag prüfen', 'Review request', 'Examiner la demande', 'Revisar solicitud', 'Rever pedido'],
    ['Urlaub genehmigen', 'Approve leave', 'Approuver les congés', 'Aprobar vacaciones', 'Aprovar férias'],
    ['Urlaubsanspruch pflegen', 'Maintain leave entitlement', 'Gérer les droits à congés', 'Gestionar derecho a vacaciones', 'Gerir direito a férias'],
    ['Im Zeitraum liegen keine Arbeitstage.', 'There are no working days in this period.', 'Aucun jour travaillé dans cette période.', 'No hay días laborables en el periodo.', 'Não há dias úteis no período.'],
    ['Für diesen Zeitraum gibt es schon einen Antrag.', 'There is already a request for this period.', 'Une demande existe déjà pour cette période.', 'Ya existe una solicitud para este periodo.', 'Já existe um pedido para este período.'],
    ['Das Systemkonto hat keinen Urlaubsanspruch.', 'The system account has no leave entitlement.', 'Le compte système n’a pas de droit à congés.', 'La cuenta del sistema no tiene vacaciones.', 'A conta de sistema não tem férias.'],
    ['Kommen und Gehen stempeln, Stunden und Saldo je Mitarbeitende – und Urlaub beantragen und genehmigen.', 'Clock in and out, hours and balance per employee – and request and approve leave.', 'Pointer arrivées et départs, heures et solde par personne – et demander/approuver les congés.', 'Fichar entradas y salidas, horas y saldo por persona, y solicitar y aprobar vacaciones.', 'Picar entradas e saídas, horas e saldo por pessoa – e pedir e aprovar férias.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^(\d+) Arbeitstage$/, {en: '$1 working days', fr: '$1 jours ouvrés', es: '$1 días laborables', pt: '$1 dias úteis'}]);
  I.muster.push([/^= (\d+) Arbeitstage \(ohne Wochenenden und Feiertage in (.+)\)$/, {en: '= $1 working days (excl. weekends and public holidays in $2)', fr: '= $1 jours ouvrés (hors week-ends et jours fériés en $2)', es: '= $1 días laborables (sin fines de semana ni festivos en $2)', pt: '= $1 dias úteis (sem fins de semana e feriados em $2)'}]);
  I.muster.push([/^Mein Urlaub (\d{4}) · (.+)$/, {en: 'My leave $1 · $2', fr: 'Mes congés $1 · $2', es: 'Mis vacaciones $1 · $2', pt: 'As minhas férias $1 · $2'}]);
  I.muster.push([/^Urlaubsantrag (.+): (.+)$/, {en: 'Leave request $1: $2', fr: 'Demande de congé $1 : $2', es: 'Solicitud de vacaciones $1: $2', pt: 'Pedido de férias $1: $2'}]);
  I.muster.push([/^Urlaub (.+)$/, {en: 'Leave $1', fr: 'Congé $1', es: 'Vacaciones $1', pt: 'Férias $1'}]);
  I.muster.push([/^Antrag gestellt: (\d+) Arbeitstage\. Er liegt jetzt bei der Leitung zur Genehmigung\.$/, {en: 'Request submitted: $1 working days. It is now with management for approval.', fr: 'Demande envoyée : $1 jours ouvrés. Elle attend l’approbation de la direction.', es: 'Solicitud enviada: $1 días laborables. Pendiente de aprobación.', pt: 'Pedido enviado: $1 dias úteis. Aguarda aprovação da gerência.'}]);
})();

/* v12.32 Werkstatt-Beleg Bon/Rechnung */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Bon (80 mm)', 'Receipt (80 mm)', 'Ticket (80 mm)', 'Ticket (80 mm)', 'Talão (80 mm)'],
    ['Rechnung (A4)', 'Invoice (A4)', 'Facture (A4)', 'Factura (A4)', 'Fatura (A4)'],
    ['Beleg:', 'Document:', 'Justificatif :', 'Comprobante:', 'Documento:'],
    ['Bon anzeigen', 'Show receipt', 'Afficher le ticket', 'Mostrar ticket', 'Mostrar talão'],
    ['Rechnung anzeigen', 'Show invoice', 'Afficher la facture', 'Mostrar factura', 'Mostrar fatura'],
    ['Bon zur Rechnung erstellen', 'Create receipt for invoice', 'Créer un ticket pour la facture', 'Crear ticket para la factura', 'Criar talão para a fatura'],
    ['Rechnung zum Bon erstellen', 'Create invoice for receipt', 'Créer une facture pour le ticket', 'Crear factura para el ticket', 'Criar fatura para o talão'],
    ['Vorschlag wäre Rechnung', 'Suggestion: invoice', 'Suggestion : facture', 'Sugerencia: factura', 'Sugestão: fatura'],
    ['Rechnungsanschrift', 'Billing address', 'Adresse de facturation', 'Dirección de facturación', 'Morada de faturação'],
    ['Name / Firma', 'Name / company', 'Nom / société', 'Nombre / empresa', 'Nome / empresa'],
    ['Straße und Hausnummer', 'Street and number', 'Rue et numéro', 'Calle y número', 'Rua e número'],
    ['PLZ und Ort', 'Postcode and town', 'CP et ville', 'CP y localidad', 'CP e localidade'],
    ['Gilt für diesen Auftrag; die Kundendaten bleiben unverändert.', 'Applies to this job; customer data stays unchanged.', 'Valable pour cet ordre ; les données client restent inchangées.', 'Vale para esta orden; los datos del cliente no cambian.', 'Aplica-se a esta ordem; os dados do cliente não mudam.'],
    ['Für die Rechnung bitte die Rechnungsanschrift eintragen.', 'Please enter the billing address for the invoice.', 'Veuillez saisir l’adresse de facturation.', 'Introduzca la dirección de facturación.', 'Introduza a morada de faturação.'],
    ['Für die Rechnung bitte zuerst die Rechnungsanschrift eintragen.', 'Please enter the billing address first.', 'Veuillez d’abord saisir l’adresse de facturation.', 'Introduzca primero la dirección de facturación.', 'Introduza primeiro a morada de faturação.'],
    ['— Anschrift fehlt —', '— address missing —', '— adresse manquante —', '— falta la dirección —', '— morada em falta —']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Abgerechnet am ([\d.]+) · (.+)$/, {en: 'Billed on $1 · $2', fr: 'Facturé le $1 · $2', es: 'Cobrado el $1 · $2', pt: 'Faturado em $1 · $2'}]);
})();

/* v12.40 Versand (Fulfillment) mit DHL, UPS und DPD */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Versand', 'Shipping', 'Expédition', 'Envíos', 'Envios'],
    ['Fulfillment', 'Fulfilment', 'Logistique', 'Logística', 'Logística'],
    ['Versandaufträge, Packstation, Etiketten und Retouren – mit DHL, UPS und DPD.', 'Shipping orders, packing station, labels and returns – with DHL, UPS and DPD.', 'Ordres d’expédition, poste d’emballage, étiquettes et retours – avec DHL, UPS et DPD.', 'Órdenes de envío, puesto de embalaje, etiquetas y devoluciones – con DHL, UPS y DPD.', 'Ordens de envio, posto de embalagem, etiquetas e devoluções – com DHL, UPS e DPD.'],
    ['Versandaufträge, Packstation, Etiketten und Retouren mit DHL, UPS und DPD.', 'Shipping orders, packing station, labels and returns with DHL, UPS and DPD.', 'Ordres d’expédition, poste d’emballage, étiquettes et retours avec DHL, UPS et DPD.', 'Órdenes de envío, puesto de embalaje, etiquetas y devoluciones con DHL, UPS y DPD.', 'Ordens de envio, posto de embalagem, etiquetas e devoluções com DHL, UPS e DPD.'],
    ['Versandauftrag anlegen', 'Create shipping order', 'Créer un ordre d’expédition', 'Crear orden de envío', 'Criar ordem de envio'],
    ['Versandauftrag', 'Shipping order', 'Ordre d’expédition', 'Orden de envío', 'Ordem de envio'],
    ['Neuer Versandauftrag', 'New shipping order', 'Nouvel ordre d’expédition', 'Nueva orden de envío', 'Nova ordem de envio'],
    ['Zu packen', 'To pack', 'À emballer', 'Por embalar', 'Por embalar'],
    ['offen und kommissioniert', 'open and picked', 'ouverts et préparés', 'abiertas y preparadas', 'abertas e preparadas'],
    ['Versandbereit', 'Ready to ship', 'Prêt à expédier', 'Listo para enviar', 'Pronto a enviar'],
    ['gepackt oder mit Etikett', 'packed or labelled', 'emballé ou étiqueté', 'embalado o etiquetado', 'embalado ou etiquetado'],
    ['Heute übergeben', 'Handed over today', 'Remis aujourd’hui', 'Entregado hoy', 'Entregue hoje'],
    ['an DHL, UPS und DPD', 'to DHL, UPS and DPD', 'à DHL, UPS et DPD', 'a DHL, UPS y DPD', 'à DHL, UPS e DPD'],
    ['Retouren offen', 'Open returns', 'Retours ouverts', 'Devoluciones abiertas', 'Devoluções abertas'],
    ['angemeldet bis geprüft', 'announced to checked', 'annoncés à contrôlés', 'anunciadas a revisadas', 'anunciadas a verificadas'],
    ['Aufträge', 'Orders', 'Ordres', 'Órdenes', 'Ordens'],
    ['Kommissionieren & Packen', 'Picking & packing', 'Préparation & emballage', 'Preparación y embalaje', 'Preparação e embalagem'],
    ['Etiketten & Tracking', 'Labels & tracking', 'Étiquettes & suivi', 'Etiquetas y seguimiento', 'Etiquetas e rastreio'],
    ['Retouren', 'Returns', 'Retours', 'Devoluciones', 'Devoluções'],
    ['Dienstleister', 'Carriers', 'Transporteurs', 'Transportistas', 'Transportadoras'],
    ['Auftrag, Kunde, Ort oder Sendungsnummer', 'Order, customer, town or tracking number', 'Ordre, client, ville ou numéro de suivi', 'Orden, cliente, localidad o número de seguimiento', 'Ordem, cliente, localidade ou número de rastreio'],
    ['Keine Versandaufträge gefunden.', 'No shipping orders found.', 'Aucun ordre d’expédition trouvé.', 'No se encontraron órdenes de envío.', 'Nenhuma ordem de envio encontrada.'],
    ['Aus Kassenbeleg', 'From till receipt', 'Depuis le ticket de caisse', 'Desde ticket de caja', 'A partir do talão'],
    ['Positionen aus dem Beleg:', 'Items from the receipt:', 'Articles du ticket :', 'Artículos del ticket:', 'Artigos do talão:'],
    ['Auftrag anlegen', 'Create order', 'Créer l’ordre', 'Crear orden', 'Criar ordem'],
    ['— Kunde wählen —', '— choose customer —', '— choisir un client —', '— elegir cliente —', '— escolher cliente —'],
    ['— ohne Beleg, Artikel wählen —', '— no receipt, choose item —', '— sans ticket, choisir l’article —', '— sin ticket, elegir artículo —', '— sem talão, escolher artigo —'],
    ['— keine Belege für diesen Kunden —', '— no receipts for this customer —', '— aucun ticket pour ce client —', '— sin tickets para este cliente —', '— sem talões para este cliente —'],
    ['keine versandfähigen Artikel erkannt', 'no shippable items found', 'aucun article expédiable détecté', 'no se detectaron artículos enviables', 'nenhum artigo enviável detetado'],
    ['← Alle Versandaufträge', '← All shipping orders', '← Tous les ordres d’expédition', '← Todas las órdenes de envío', '← Todas as ordens de envio'],
    ['Verpackung', 'Packaging', 'Emballage', 'Embalaje', 'Embalagem'],
    ['Paket:', 'Parcel:', 'Colis :', 'Paquete:', 'Encomenda:'],
    ['Gewicht laut Waage (kg)', 'Weight from scale (kg)', 'Poids balance (kg)', 'Peso según báscula (kg)', 'Peso da balança (kg)'],
    ['automatisch', 'automatic', 'automatique', 'automático', 'automático'],
    ['Dienstleister und Versandart', 'Carrier and service', 'Transporteur et service', 'Transportista y servicio', 'Transportadora e serviço'],
    ['Zu groß für DHL, UPS und DPD. Boote gehen per Spedition oder werden abgeholt.', 'Too large for DHL, UPS and DPD. Boats go by freight forwarder or are collected.', 'Trop grand pour DHL, UPS et DPD. Les bateaux partent par transporteur ou sont retirés.', 'Demasiado grande para DHL, UPS y DPD. Los barcos van por agencia de transporte o se recogen.', 'Demasiado grande para DHL, UPS e DPD. Os barcos seguem por transitário ou são levantados.'],
    ['Beispielpreise netto. Im Echtbetrieb kommen Preise und Grenzwerte aus den Verträgen und der Preis-Abfrage der Dienstleister.', 'Example net prices. In live operation, prices and limits come from the contracts and the carriers’ rating API.', 'Prix nets d’exemple. En exploitation, prix et limites viennent des contrats et de l’API tarifaire des transporteurs.', 'Precios netos de ejemplo. En producción, precios y límites vienen de los contratos y la API de tarifas.', 'Preços líquidos de exemplo. Em produção, preços e limites vêm dos contratos e da API de tarifas.'],
    ['Als kommissioniert markieren', 'Mark as picked', 'Marquer comme préparé', 'Marcar como preparado', 'Marcar como preparado'],
    ['Zur Packstation', 'To packing station', 'Vers le poste d’emballage', 'Al puesto de embalaje', 'Para o posto de embalagem'],
    ['Etikett erstellen', 'Create label', 'Créer l’étiquette', 'Crear etiqueta', 'Criar etiqueta'],
    ['Etikett drucken', 'Print label', 'Imprimer l’étiquette', 'Imprimir etiqueta', 'Imprimir etiqueta'],
    ['An Dienstleister übergeben', 'Hand over to carrier', 'Remettre au transporteur', 'Entregar al transportista', 'Entregar à transportadora'],
    ['Etikett stornieren', 'Cancel label', 'Annuler l’étiquette', 'Anular etiqueta', 'Anular etiqueta'],
    ['Sendungsstatus abrufen', 'Get tracking status', 'Consulter le suivi', 'Consultar estado del envío', 'Consultar estado do envio'],
    ['Sendungsverfolgung öffnen ↗', 'Open tracking ↗', 'Ouvrir le suivi ↗', 'Abrir seguimiento ↗', 'Abrir rastreio ↗'],
    ['Retoure anlegen', 'Create return', 'Créer un retour', 'Crear devolución', 'Criar devolução'],
    ['Als Speditionsversand markieren', 'Mark as freight shipment', 'Marquer comme envoi par transporteur', 'Marcar como envío por agencia', 'Marcar como envio por transitário'],
    ['Sendungsverlauf', 'Tracking history', 'Historique du suivi', 'Historial del envío', 'Histórico do envio'],
    ['Pickliste', 'Pick list', 'Liste de préparation', 'Lista de preparación', 'Lista de recolha'],
    ['Alle offenen Aufträge, nach Lagerort sortiert', 'All open orders, sorted by location', 'Tous les ordres ouverts, triés par emplacement', 'Todas las órdenes abiertas, por ubicación', 'Todas as ordens abertas, por localização'],
    ['Alles entnommen', 'All picked', 'Tout prélevé', 'Todo retirado', 'Tudo retirado'],
    ['Nichts zu entnehmen.', 'Nothing to pick.', 'Rien à prélever.', 'Nada que retirar.', 'Nada a retirar.'],
    ['Packstation', 'Packing station', 'Poste d’emballage', 'Puesto de embalaje', 'Posto de embalagem'],
    ['Keine Aufträge zum Packen.', 'No orders to pack.', 'Aucun ordre à emballer.', 'No hay órdenes por embalar.', 'Sem ordens para embalar.'],
    ['Artikel scannen oder Artikelnummer eingeben', 'Scan item or enter item number', 'Scanner l’article ou saisir la référence', 'Escanear artículo o introducir referencia', 'Ler artigo ou introduzir referência'],
    ['Ohne Scanner: antippen zum Zählen', 'Without scanner: tap to count', 'Sans scanner : toucher pour compter', 'Sin escáner: toque para contar', 'Sem leitor: toque para contar'],
    ['Paket fertig', 'Parcel done', 'Colis terminé', 'Paquete listo', 'Encomenda pronta'],
    ['Weiter zum Etikett', 'Continue to label', 'Continuer vers l’étiquette', 'Continuar a la etiqueta', 'Continuar para a etiqueta'],
    ['Jeden Artikel scannen. Erst wenn alles gepackt ist, lässt sich das Paket abschließen.', 'Scan every item. The parcel can only be closed once everything is packed.', 'Scannez chaque article. Le colis ne peut être fermé qu’une fois tout emballé.', 'Escanee cada artículo. El paquete solo se cierra cuando todo está embalado.', 'Leia cada artigo. A encomenda só fecha quando tudo estiver embalado.'],
    ['Tagesabschluss und übergeben', 'Close day and hand over', 'Clôturer la journée et remettre', 'Cerrar el día y entregar', 'Fechar o dia e entregar'],
    ['Noch keine Sendungen.', 'No shipments yet.', 'Pas encore d’envois.', 'Aún no hay envíos.', 'Ainda sem envios.'],
    ['Etikett', 'Label', 'Étiquette', 'Etiqueta', 'Etiqueta'],
    ['Verfolgen ↗', 'Track ↗', 'Suivre ↗', 'Seguir ↗', 'Seguir ↗'],
    ['Versendeten Auftrag wählen. Das Retourenetikett kommt vom selben Dienstleister.', 'Choose a shipped order. The return label comes from the same carrier.', 'Choisissez un ordre expédié. L’étiquette retour vient du même transporteur.', 'Elija una orden enviada. La etiqueta de devolución es del mismo transportista.', 'Escolha uma ordem enviada. A etiqueta de devolução é da mesma transportadora.'],
    ['Grund', 'Reason', 'Motif', 'Motivo', 'Motivo'],
    ['Retoure mit Etikett anlegen', 'Create return with label', 'Créer le retour avec étiquette', 'Crear devolución con etiqueta', 'Criar devolução com etiqueta'],
    ['Retourenetikett', 'Return label', 'Étiquette retour', 'Etiqueta de devolución', 'Etiqueta de devolução'],
    ['Eingang buchen', 'Book receipt', 'Enregistrer l’arrivée', 'Registrar entrada', 'Registar entrada'],
    ['Einwandfrei', 'Flawless', 'Impeccable', 'Perfecto', 'Perfeito'],
    ['Beschädigt', 'Damaged', 'Endommagé', 'Dañado', 'Danificado'],
    ['Ins Lager buchen', 'Book into stock', 'Remettre en stock', 'Reingresar al almacén', 'Repor em stock'],
    ['Keine Retouren.', 'No returns.', 'Aucun retour.', 'Sin devoluciones.', 'Sem devoluções.'],
    ['So läuft die Anbindung im Echtbetrieb', 'How the connection works in live operation', 'Fonctionnement de la connexion en exploitation', 'Así funciona la conexión en producción', 'Como funciona a ligação em produção'],
    ['Die Kasse ruft DHL, UPS und DPD nie direkt aus dem Browser auf. Der zykol-Server hält die Zugangsdaten verschlüsselt, holt die Tokens, erstellt Sendungen und Etiketten und fragt den Sendungsstatus ab. Im Prototyp sind alle Aufrufe simuliert; eingegebene Zugangsdaten werden nicht gespeichert.', 'The till never calls DHL, UPS or DPD directly from the browser. The zykol server keeps the credentials encrypted, fetches tokens, creates shipments and labels and queries the tracking status. In the prototype all calls are simulated; entered credentials are not stored.', 'La caisse n’appelle jamais DHL, UPS ou DPD depuis le navigateur. Le serveur zykol conserve les identifiants chiffrés, obtient les jetons, crée envois et étiquettes et consulte le suivi. Dans le prototype, tout est simulé ; les identifiants saisis ne sont pas enregistrés.', 'La caja nunca llama a DHL, UPS o DPD desde el navegador. El servidor zykol guarda las credenciales cifradas, obtiene los tokens, crea envíos y etiquetas y consulta el seguimiento. En el prototipo todo es simulado; las credenciales no se guardan.', 'A caixa nunca chama a DHL, UPS ou DPD a partir do navegador. O servidor zykol guarda as credenciais cifradas, obtém os tokens, cria envios e etiquetas e consulta o rastreio. No protótipo tudo é simulado; as credenciais não são guardadas.'],
    ['Nur Ansicht – Ihre Rolle darf Versanddienstleister nicht konfigurieren.', 'View only – your role may not configure carriers.', 'Lecture seule – votre rôle ne peut pas configurer les transporteurs.', 'Solo lectura: su rol no puede configurar transportistas.', 'Só leitura – a sua função não pode configurar transportadoras.'],
    ['Tägliche Abholung (Uhrzeit)', 'Daily pickup (time)', 'Enlèvement quotidien (heure)', 'Recogida diaria (hora)', 'Recolha diária (hora)'],
    ['Versandarten', 'Services', 'Services', 'Servicios', 'Serviços'],
    ['Nicht verbunden', 'Not connected', 'Non connecté', 'No conectado', 'Não ligado'],
    ['Sandbox verbunden', 'Sandbox connected', 'Sandbox connectée', 'Sandbox conectado', 'Sandbox ligada'],
    ['Live verbunden', 'Live connected', 'Connecté en production', 'Conectado en producción', 'Ligado em produção'],
    ['Versenden', 'Ship', 'Expédier', 'Enviar', 'Enviar'],
    ['In Arbeit', 'In progress', 'En cours', 'En curso', 'Em curso'], ['Unterwegs', 'In transit', 'En transit', 'En tránsito', 'Em trânsito'],
    ['Zugestellt', 'Delivered', 'Livré', 'Entregado', 'Entregue'], ['Kommissioniert', 'Picked', 'Préparé', 'Preparado', 'Preparado'],
    ['Gepackt', 'Packed', 'Emballé', 'Embalado', 'Embalado'], ['gepackt', 'packed', 'emballé', 'embalado', 'embalado'], ['Etikett erstellt', 'Label created', 'Étiquette créée', 'Etiqueta creada', 'Etiqueta criada'],
    ['Spedition', 'Freight', 'Messagerie', 'Agencia de transporte', 'Transitário'], ['nur Spedition', 'freight only', 'messagerie uniquement', 'solo agencia de transporte', 'só transitário'],
    ['Angemeldet', 'Announced', 'Annoncé', 'Anunciada', 'Anunciada'], ['Eingegangen', 'Received', 'Reçu', 'Recibida', 'Recebida'], ['Geprüft', 'Checked', 'Contrôlé', 'Revisada', 'Verificada'], ['Eingebucht', 'Restocked', 'Remis en stock', 'Reingresada', 'Reposta'],
    ['Passt nicht', 'Doesn’t fit', 'Ne convient pas', 'No queda bien', 'Não serve'], ['Defekt', 'Defective', 'Défectueux', 'Defectuoso', 'Defeituoso'], ['Falscher Artikel', 'Wrong item', 'Mauvais article', 'Artículo equivocado', 'Artigo errado'], ['Gefällt nicht', 'Don’t like it', 'Ne plaît pas', 'No gusta', 'Não gosta'],
    ['Versandtasche', 'Mailing bag', 'Pochette d’expédition', 'Bolsa de envío', 'Saco de envio'], ['Karton M', 'Box M', 'Carton M', 'Caja M', 'Caixa M'], ['Karton L', 'Box L', 'Carton L', 'Caja L', 'Caixa L'],
    ['Paddelkarton', 'Paddle box', 'Carton à pagaie', 'Caja de pala', 'Caixa de pagaia'], ['Bootsverpackung (Spedition)', 'Boat packaging (freight)', 'Emballage bateau (messagerie)', 'Embalaje de barco (agencia)', 'Embalagem de barco (transitário)'],
    ['1–2 Werktage', '1–2 working days', '1–2 jours ouvrés', '1–2 días laborables', '1–2 dias úteis'], ['2–3 Werktage', '2–3 working days', '2–3 jours ouvrés', '2–3 días laborables', '2–3 dias úteis'], ['3–6 Werktage', '3–6 working days', '3–6 jours ouvrés', '3–6 días laborables', '3–6 dias úteis'],
    ['nächster Werktag', 'next working day', 'jour ouvré suivant', 'siguiente día laborable', 'próximo dia útil'], ['nächster Werktag bis 12 Uhr', 'next working day by 12 noon', 'jour ouvré suivant avant 12 h', 'siguiente día laborable antes de las 12', 'próximo dia útil até às 12h'],
    ['Sperrgut-Zuschlag', 'Bulky goods surcharge', 'Supplément encombrant', 'Recargo por voluminoso', 'Sobretaxa volumoso'], ['Zuschlag großes Paket', 'Large package surcharge', 'Supplément grand colis', 'Recargo paquete grande', 'Sobretaxa encomenda grande'],
    ['Zu lang oder zu schwer für den Paketversand', 'Too long or too heavy for parcel shipping', 'Trop long ou trop lourd pour le colis', 'Demasiado largo o pesado para paquetería', 'Demasiado comprido ou pesado para encomenda'],
    ['Nur bis 1 kg und 35 × 25 × 8 cm', 'Only up to 1 kg and 35 × 25 × 8 cm', 'Seulement jusqu’à 1 kg et 35 × 25 × 8 cm', 'Solo hasta 1 kg y 35 × 25 × 8 cm', 'Só até 1 kg e 35 × 25 × 8 cm'],
    ['verbunden', 'connected', 'connecté', 'conectado', 'ligado'], ['Sandbox (simuliert)', 'Sandbox (simulated)', 'Sandbox (simulé)', 'Sandbox (simulado)', 'Sandbox (simulado)'],
    ['Etikett erstellt (Sandbox)', 'Label created (sandbox)', 'Étiquette créée (sandbox)', 'Etiqueta creada (sandbox)', 'Etiqueta criada (sandbox)'], ['Im Paketzentrum bearbeitet', 'Processed at parcel centre', 'Traité au centre de tri', 'Procesado en el centro logístico', 'Processado no centro de distribuição'],
    ['In Zustellung', 'Out for delivery', 'En cours de livraison', 'En reparto', 'Em distribuição'], ['Etikett storniert', 'Label cancelled', 'Étiquette annulée', 'Etiqueta anulada', 'Etiqueta anulada'], ['Als Speditionsversand markiert', 'Marked as freight shipment', 'Marqué comme envoi par messagerie', 'Marcado como envío por agencia', 'Marcado como envio por transitário'],
    ['API-Key (DHL Developer Portal)', 'API key (DHL Developer Portal)', 'Clé API (DHL Developer Portal)', 'Clave API (DHL Developer Portal)', 'Chave API (DHL Developer Portal)'], ['Benutzer Geschäftskundenportal', 'Business customer portal user', 'Utilisateur portail clients pro', 'Usuario del portal de empresas', 'Utilizador do portal de empresas'],
    ['Passwort Geschäftskundenportal', 'Business customer portal password', 'Mot de passe portail clients pro', 'Contraseña del portal de empresas', 'Palavra-passe do portal de empresas'], ['Abrechnungsnummer (14-stellig)', 'Billing number (14 digits)', 'Numéro de facturation (14 chiffres)', 'Número de facturación (14 dígitos)', 'Número de faturação (14 dígitos)'],
    ['UPS-Kundennummer (Shipper Number)', 'UPS account number (shipper number)', 'Numéro client UPS (shipper number)', 'Número de cliente UPS (shipper number)', 'Número de cliente UPS (shipper number)'], ['Depotnummer', 'Depot number', 'Numéro de dépôt', 'Número de depósito', 'Número de depósito'],
    ['Versand ansehen', 'View shipping', 'Voir les expéditions', 'Ver envíos', 'Ver envios'], ['Versand bearbeiten & Etiketten drucken', 'Edit shipping & print labels', 'Gérer l’expédition & imprimer les étiquettes', 'Editar envíos e imprimir etiquetas', 'Editar envios e imprimir etiquetas'],
    ['Versanddienstleister konfigurieren', 'Configure carriers', 'Configurer les transporteurs', 'Configurar transportistas', 'Configurar transportadoras'], ['Retouren prüfen & einbuchen', 'Check & restock returns', 'Contrôler & remettre en stock les retours', 'Revisar y reingresar devoluciones', 'Verificar e repor devoluções'],
    ['Versand öffnen', 'Open shipping', 'Ouvrir l’expédition', 'Abrir envíos', 'Abrir envios'], ['Pickliste abgeschlossen: Aufträge sind kommissioniert.', 'Pick list done: orders are picked.', 'Liste terminée : les ordres sont préparés.', 'Lista completada: órdenes preparadas.', 'Lista concluída: ordens preparadas.'],
    ['Bitte Name, Straße und PLZ mit Ort angeben.', 'Please enter name, street and postcode with town.', 'Veuillez indiquer nom, rue, code postal et ville.', 'Indique nombre, calle y CP con localidad.', 'Indique nome, rua e CP com localidade.'],
    ['Bitte zuerst einen zugestellten Auftrag wählen.', 'Please choose a delivered order first.', 'Veuillez d’abord choisir un ordre livré.', 'Elija primero una orden entregada.', 'Escolha primeiro uma ordem entregue.'],
    ['Etikett storniert. Die Sendung kann neu erstellt werden.', 'Label cancelled. The shipment can be created again.', 'Étiquette annulée. L’envoi peut être recréé.', 'Etiqueta anulada. El envío puede crearse de nuevo.', 'Etiqueta anulada. O envio pode ser criado de novo.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(In Arbeit|Unterwegs|Zugestellt|Alle) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}],
    [/^An (DHL|UPS|DPD) übergeben$/, {en: 'Handed over to $1', fr: 'Remis à $1', es: 'Entregado a $1', pt: 'Entregue à $1'}],
    [/^(\d+) Versandaufträge? packen$/, {en: 'Pack $1 shipping order(s)', fr: 'Emballer $1 ordre(s) d’expédition', es: 'Embalar $1 orden(es) de envío', pt: 'Embalar $1 ordem(ns) de envio'}],
    [/^(\d+) Retouren? prüfen$/, {en: 'Check $1 return(s)', fr: 'Contrôler $1 retour(s)', es: 'Revisar $1 devolución(es)', pt: 'Verificar $1 devolução(ões)'}],
    [/^Abholung (\S+) Uhr$/, {en: 'Pickup $1', fr: 'Enlèvement $1', es: 'Recogida $1', pt: 'Recolha $1'}],
    [/^(\d+) Pakete? bereit$/, {en: '$1 parcel(s) ready', fr: '$1 colis prêt(s)', es: '$1 paquete(s) listo(s)', pt: '$1 encomenda(s) pronta(s)'}],
    [/^Sendungsnummer (DHL|UPS|DPD)$/, {en: 'Tracking number $1', fr: 'Numéro de suivi $1', es: 'Número de seguimiento $1', pt: 'Número de rastreio $1'}],
    [/^Versandauftrag (V-\d+) angelegt\.$/, {en: 'Shipping order $1 created.', fr: 'Ordre d’expédition $1 créé.', es: 'Orden de envío $1 creada.', pt: 'Ordem de envio $1 criada.'}],
    [/^Etikett für (DHL|UPS|DPD) erstellt: (\S+)\. Im Prototyp ist das ein Muster\.$/, {en: 'Label for $1 created: $2. In the prototype this is a sample.', fr: 'Étiquette $1 créée : $2. Dans le prototype, c’est un modèle.', es: 'Etiqueta de $1 creada: $2. En el prototipo es una muestra.', pt: 'Etiqueta $1 criada: $2. No protótipo é uma amostra.'}],
    [/^(V-\d+) an (DHL|UPS|DPD) übergeben\.$/, {en: '$1 handed over to $2.', fr: '$1 remis à $2.', es: '$1 entregado a $2.', pt: '$1 entregue à $2.'}],
    [/^Sendungsstatus abgerufen: (.+) \(simuliert\)\.$/, {en: 'Tracking status: §1 (simulated).', fr: 'Statut du suivi : §1 (simulé).', es: 'Estado del envío: §1 (simulado).', pt: 'Estado do envio: §1 (simulado).'}],
    [/^(V-\d+) ist gepackt und versandbereit\. Jetzt das Etikett erstellen und drucken\.$/, {en: '$1 is packed and ready. Now create and print the label.', fr: '$1 est emballé et prêt. Créez et imprimez maintenant l’étiquette.', es: '$1 está embalado y listo. Ahora cree e imprima la etiqueta.', pt: '$1 está embalado e pronto. Agora crie e imprima a etiqueta.'}],
    [/^(V-\d+) ist gepackt und versandbereit\. Etikett unter Aufträge erstellen\.$/, {en: '$1 is packed and ready. Create the label under Orders.', fr: '$1 est emballé et prêt. Créez l’étiquette sous Ordres.', es: '$1 está embalado y listo. Cree la etiqueta en Órdenes.', pt: '$1 está embalado e pronto. Crie a etiqueta em Ordens.'}],
    [/^(V-\d+) ist kommissioniert\. Weiter an der Packstation\.$/, {en: '$1 is picked. Continue at the packing station.', fr: '$1 est préparé. Continuez au poste d’emballage.', es: '$1 está preparado. Continúe en el puesto de embalaje.', pt: '$1 está preparado. Continue no posto de embalagem.'}],
    [/^(.+) gepackt\.$/, {en: '$1 packed.', fr: '$1 emballé.', es: '$1 embalado.', pt: '$1 embalado.'}],
    [/^Retoure zu (V-\d+) · (.+)$/, {en: 'Return for $1 · $2', fr: 'Retour pour $1 · $2', es: 'Devolución de $1 · $2', pt: 'Devolução de $1 · $2'}],
    [/^Retoure (RT-\d+) angelegt\. Das Retourenetikett kann jetzt gedruckt oder an den Kunden geschickt werden\.$/, {en: 'Return $1 created. The return label can now be printed or sent to the customer.', fr: 'Retour $1 créé. L’étiquette retour peut être imprimée ou envoyée au client.', es: 'Devolución $1 creada. La etiqueta puede imprimirse o enviarse al cliente.', pt: 'Devolução $1 criada. A etiqueta pode ser impressa ou enviada ao cliente.'}],
    [/^Tagesabschluss (DHL|UPS|DPD): (\d+) Pakete? übergeben \(Manifest simuliert\)\.$/, {en: 'Day close $1: $2 parcel(s) handed over (manifest simulated).', fr: 'Clôture $1 : $2 colis remis (manifeste simulé).', es: 'Cierre $1: $2 paquete(s) entregado(s) (manifiesto simulado).', pt: 'Fecho $1: $2 encomenda(s) entregue(s) (manifesto simulado).'}],
    [/^(Sandbox|Live)-Zugang geprüft \(simuliert\) · Anmeldung und Etikett-Test erfolgreich$/, {en: '$1 access checked (simulated) · login and label test successful', fr: 'Accès $1 vérifié (simulé) · connexion et test d’étiquette réussis', es: 'Acceso $1 comprobado (simulado) · inicio de sesión y prueba de etiqueta correctos', pt: 'Acesso $1 verificado (simulado) · início de sessão e teste de etiqueta com sucesso'}],
    [/^Es fehlt: (.+)$/, {en: 'Missing: $1', fr: 'Manquant : $1', es: 'Falta: $1', pt: 'Em falta: $1'}],
    [/^angelegt (.+)$/, {en: 'created $1', fr: 'créé $1', es: 'creado $1', pt: 'criado $1'}]
  ].forEach(function (m) { I.muster.push(m); });
})();

/* v12.40 Versand – DHL nach deutschen Vorgaben */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Zustellung', 'Delivery', 'Livraison', 'Entrega', 'Entrega'], ['Hausanschrift', 'Home address', 'Adresse postale', 'Dirección postal', 'Morada'],
    ['DHL Packstation', 'DHL Packstation (locker)', 'DHL Packstation (consigne)', 'DHL Packstation (taquilla)', 'DHL Packstation (cacifo)'], ['DHL Postfiliale', 'DHL post office', 'Bureau de poste DHL', 'Oficina de correos DHL', 'Estação de correios DHL'],
    ['Packstation-Nummer', 'Packstation number', 'Numéro de Packstation', 'Número de Packstation', 'Número da Packstation'], ['Filialnummer', 'Branch number', 'Numéro d’agence', 'Número de oficina', 'Número da loja'],
    ['DHL-Postnummer', 'DHL Postnummer (customer no.)', 'Postnummer DHL (n° client)', 'Postnummer DHL (n.º cliente)', 'Postnummer DHL (n.º cliente)'], ['Postnummer (optional)', 'Postnummer (optional)', 'Postnummer (facultatif)', 'Postnummer (opcional)', 'Postnummer (opcional)'],
    ['6 bis 10 Ziffern', '6 to 10 digits', '6 à 10 chiffres', '6 a 10 dígitos', '6 a 10 dígitos'], ['z. B. 115', 'e.g. 115', 'p. ex. 115', 'p. ej. 115', 'p. ex. 115'],
    ['DHL-Services', 'DHL services', 'Services DHL', 'Servicios DHL', 'Serviços DHL'],
    ['Alterssichtprüfung 18', 'Visual age check 18', 'Contrôle visuel de l’âge 18', 'Control visual de edad 18', 'Verificação visual de idade 18'], ['Nachnahme', 'Cash on delivery', 'Contre-remboursement', 'Contra reembolso', 'Cobrança na entrega'],
    ['Zusatzversicherung bis 2.500 €', 'Additional insurance up to 2,500 €', 'Assurance complémentaire jusqu’à 2 500 €', 'Seguro adicional hasta 2.500 €', 'Seguro adicional até 2.500 €'], ['Retourenlabel beilegen', 'Enclose return label', 'Joindre l’étiquette retour', 'Incluir etiqueta de devolución', 'Incluir etiqueta de devolução'],
    ['Keine Nachbarschaftszustellung', 'No delivery to neighbour', 'Pas de livraison au voisin', 'Sin entrega al vecino', 'Sem entrega ao vizinho'], ['GoGreen Plus', 'GoGreen Plus', 'GoGreen Plus', 'GoGreen Plus', 'GoGreen Plus'],
    ['nur mit DHL Paket', 'only with DHL Paket', 'uniquement avec DHL Paket', 'solo con DHL Paket', 'só com DHL Paket'], ['nicht an Packstation oder Filiale', 'not to Packstation or post office', 'pas en Packstation ni en agence', 'no a Packstation ni oficina', 'não para Packstation ou loja'],
    ['nur an Privatpersonen', 'private persons only', 'particuliers uniquement', 'solo particulares', 'só particulares'], ['Warenwert über 3.500 €', 'Goods value over 3,500 €', 'Valeur au-delà de 3 500 €', 'Valor superior a 3.500 €', 'Valor acima de 3.500 €'], ['Warenwert über 2.500 €', 'Goods value over 2,500 €', 'Valeur au-delà de 2 500 €', 'Valor superior a 2.500 €', 'Valor acima de 2.500 €'],
    ['Packstation und Postfiliale nur mit DHL', 'Packstation and post office only with DHL', 'Packstation et bureau de poste uniquement avec DHL', 'Packstation y oficina solo con DHL', 'Packstation e correios só com DHL'], ['Packstation nur in Deutschland', 'Packstation only in Germany', 'Packstation uniquement en Allemagne', 'Packstation solo en Alemania', 'Packstation só na Alemanha'],
    ['Über 31,5 kg – DHL nimmt das Paket nicht an', 'Over 31.5 kg – DHL won’t accept the parcel', 'Plus de 31,5 kg – refusé par DHL', 'Más de 31,5 kg – DHL no lo acepta', 'Mais de 31,5 kg – a DHL não aceita'],
    ['Längste Seite über 200 cm – auch als Sperrgut nicht möglich', 'Longest side over 200 cm – not possible even as bulky goods', 'Plus grand côté au-delà de 200 cm – impossible même en encombrant', 'Lado mayor de más de 200 cm – ni como voluminoso', 'Lado maior acima de 200 cm – nem como volumoso'],
    ['Gurtmaß über 360 cm', 'Girth over 360 cm', 'Tour de ceinture au-delà de 360 cm', 'Perímetro de más de 360 cm', 'Perímetro acima de 360 cm'], ['Unter dem Mindestmaß 15 × 11 × 1 cm', 'Below the minimum of 15 × 11 × 1 cm', 'En dessous du minimum 15 × 11 × 1 cm', 'Por debajo del mínimo 15 × 11 × 1 cm', 'Abaixo do mínimo 15 × 11 × 1 cm'],
    ['Nur bis 1 kg und 35,3 × 25 × 8 cm', 'Only up to 1 kg and 35.3 × 25 × 8 cm', 'Seulement jusqu’à 1 kg et 35,3 × 25 × 8 cm', 'Solo hasta 1 kg y 35,3 × 25 × 8 cm', 'Só até 1 kg e 35,3 × 25 × 8 cm'],
    ['DHL Sperrgut: über 120 × 60 × 60 cm. Wird mit „Sperrgut“ auf dem Etikett angemeldet; längste Seite höchstens 200 cm, Gurtmaß höchstens 360 cm.', 'DHL bulky goods: over 120 × 60 × 60 cm. Declared as “Sperrgut” on the label; longest side max. 200 cm, girth max. 360 cm.', 'Encombrant DHL : au-delà de 120 × 60 × 60 cm. Déclaré « Sperrgut » sur l’étiquette ; plus grand côté 200 cm max., tour 360 cm max.', 'Voluminoso DHL: más de 120 × 60 × 60 cm. Se declara «Sperrgut» en la etiqueta; lado mayor máx. 200 cm, perímetro máx. 360 cm.', 'Volumoso DHL: acima de 120 × 60 × 60 cm. Declarado «Sperrgut» na etiqueta; lado maior máx. 200 cm, perímetro máx. 360 cm.'],
    ['Über 10 kg: Paket mit Gewichtskennzeichnung „über 10 kg“ versehen.', 'Over 10 kg: mark the parcel “over 10 kg”.', 'Plus de 10 kg : apposer le marquage « plus de 10 kg ».', 'Más de 10 kg: marcar el paquete «más de 10 kg».', 'Mais de 10 kg: marcar a encomenda «mais de 10 kg».'],
    ['Über 20 kg: Paket mit Gewichtskennzeichnung „über 20 kg“ versehen.', 'Over 20 kg: mark the parcel “over 20 kg”.', 'Plus de 20 kg : apposer le marquage « plus de 20 kg ».', 'Más de 20 kg: marcar el paquete «más de 20 kg».', 'Mais de 20 kg: marcar a encomenda «mais de 20 kg».'],
    ['Vorgaben DHL Paket Deutschland (Leistungsbeschreibung 10/2026)', 'DHL Paket Germany rules (service description 10/2026)', 'Règles DHL Paket Allemagne (description de service 10/2026)', 'Reglas DHL Paket Alemania (descripción del servicio 10/2026)', 'Regras DHL Paket Alemanha (descrição do serviço 10/2026)'],
    ['DHL Paket: 15 × 11 × 1 bis 120 × 60 × 60 cm, bis 31,5 kg', 'DHL Paket: 15 × 11 × 1 to 120 × 60 × 60 cm, up to 31.5 kg', 'DHL Paket : 15 × 11 × 1 à 120 × 60 × 60 cm, jusqu’à 31,5 kg', 'DHL Paket: de 15 × 11 × 1 a 120 × 60 × 60 cm, hasta 31,5 kg', 'DHL Paket: de 15 × 11 × 1 a 120 × 60 × 60 cm, até 31,5 kg'],
    ['Sperrgut: über 120 × 60 × 60 cm oder rollenförmig – längste Seite bis 200 cm, Gurtmaß bis 360 cm, Zuschlag', 'Bulky goods: over 120 × 60 × 60 cm or roll-shaped – longest side up to 200 cm, girth up to 360 cm, surcharge', 'Encombrant : au-delà de 120 × 60 × 60 cm ou en rouleau – plus grand côté jusqu’à 200 cm, tour jusqu’à 360 cm, supplément', 'Voluminoso: más de 120 × 60 × 60 cm o en rollo – lado mayor hasta 200 cm, perímetro hasta 360 cm, recargo', 'Volumoso: acima de 120 × 60 × 60 cm ou em rolo – lado maior até 200 cm, perímetro até 360 cm, sobretaxa'],
    ['DHL Kleinpaket: bis 35,3 × 25 × 8 cm und 1 kg', 'DHL Kleinpaket: up to 35.3 × 25 × 8 cm and 1 kg', 'DHL Kleinpaket : jusqu’à 35,3 × 25 × 8 cm et 1 kg', 'DHL Kleinpaket: hasta 35,3 × 25 × 8 cm y 1 kg', 'DHL Kleinpaket: até 35,3 × 25 × 8 cm e 1 kg'],
    ['Pakete über 10 kg und über 20 kg brauchen eine Gewichtskennzeichnung', 'Parcels over 10 kg and over 20 kg need a weight marking', 'Les colis de plus de 10 kg et 20 kg nécessitent un marquage de poids', 'Los paquetes de más de 10 kg y 20 kg necesitan marca de peso', 'Encomendas acima de 10 kg e 20 kg precisam de marcação de peso'],
    ['Abrechnungsnummer = EKP + Verfahren (01 Paket, 62 Kleinpaket, 53 International) + Teilnahme', 'Billing number = EKP + procedure (01 parcel, 62 small parcel, 53 international) + participation', 'Numéro de facturation = EKP + procédure (01 colis, 62 petit colis, 53 international) + participation', 'Número de facturación = EKP + procedimiento (01 paquete, 62 pequeño, 53 internacional) + participación', 'Número de faturação = EKP + procedimento (01 encomenda, 62 pequena, 53 internacional) + participação'],
    ['Packstation nur mit Postnummer; Alterssichtprüfung nur an Privatpersonen, nicht an Packstationen', 'Packstation only with Postnummer; age check only for private persons, not at Packstations', 'Packstation uniquement avec Postnummer ; contrôle d’âge pour particuliers uniquement, pas en Packstation', 'Packstation solo con Postnummer; control de edad solo a particulares, no en Packstation', 'Packstation só com Postnummer; verificação de idade só a particulares, não em Packstation'],
    ['EKP-Nummer (10-stellig)', 'EKP number (10 digits)', 'Numéro EKP (10 chiffres)', 'Número EKP (10 dígitos)', 'Número EKP (10 dígitos)'], ['Teilnahme (2-stellig, z. B. 01)', 'Participation (2 digits, e.g. 01)', 'Participation (2 chiffres, p. ex. 01)', 'Participación (2 dígitos, p. ej. 01)', 'Participação (2 dígitos, p. ex. 01)'],
    ['Bitte den Namen angeben.', 'Please enter the name.', 'Veuillez indiquer le nom.', 'Indique el nombre.', 'Indique o nome.'], ['Bitte PLZ (5 Ziffern) und Ort angeben.', 'Please enter postcode (5 digits) and town.', 'Veuillez indiquer le code postal (5 chiffres) et la ville.', 'Indique CP (5 dígitos) y localidad.', 'Indique o CP (5 dígitos) e a localidade.'],
    ['Bitte Postleitzahl und Ort angeben.', 'Please enter postcode and town.', 'Veuillez indiquer code postal et ville.', 'Indique código postal y localidad.', 'Indique código postal e localidade.'], ['Bitte Straße mit Hausnummer angeben.', 'Please enter street with house number.', 'Veuillez indiquer la rue avec le numéro.', 'Indique calle con número.', 'Indique a rua com número.'],
    ['Packstation und Postfiliale gibt es nur in Deutschland.', 'Packstation and post office are only available in Germany.', 'Packstation et bureau de poste n’existent qu’en Allemagne.', 'Packstation y oficina solo existen en Alemania.', 'Packstation e correios só existem na Alemanha.'],
    ['Bitte die Nummer der Packstation angeben (3 Ziffern).', 'Please enter the Packstation number (3 digits).', 'Veuillez indiquer le numéro de Packstation (3 chiffres).', 'Indique el número de Packstation (3 dígitos).', 'Indique o número da Packstation (3 dígitos).'],
    ['Bitte die Filialnummer angeben (3 Ziffern).', 'Please enter the branch number (3 digits).', 'Veuillez indiquer le numéro d’agence (3 chiffres).', 'Indique el número de oficina (3 dígitos).', 'Indique o número da loja (3 dígitos).'],
    ['Für die Packstation ist die DHL-Postnummer nötig (6 bis 10 Ziffern).', 'Packstation requires the DHL Postnummer (6 to 10 digits).', 'La Packstation nécessite la Postnummer DHL (6 à 10 chiffres).', 'La Packstation requiere la Postnummer DHL (6 a 10 dígitos).', 'A Packstation exige a Postnummer DHL (6 a 10 dígitos).'],
    ['Die Postnummer hat 6 bis 10 Ziffern.', 'The Postnummer has 6 to 10 digits.', 'La Postnummer comporte 6 à 10 chiffres.', 'La Postnummer tiene de 6 a 10 dígitos.', 'A Postnummer tem 6 a 10 dígitos.'],
    ['EKP-Nummer muss 10 Ziffern haben', 'EKP number must have 10 digits', 'Le numéro EKP doit comporter 10 chiffres', 'El número EKP debe tener 10 dígitos', 'O número EKP deve ter 10 dígitos'], ['Teilnahme muss 2 Ziffern haben', 'Participation must have 2 digits', 'La participation doit comporter 2 chiffres', 'La participación debe tener 2 dígitos', 'A participação deve ter 2 dígitos']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Abrechnungsnummern: Paket (\d+) · Kleinpaket (\d+) · International (\d+)$/, {en: 'Billing numbers: parcel $1 · small parcel $2 · international $3', fr: 'Numéros de facturation : colis $1 · petit colis $2 · international $3', es: 'Números de facturación: paquete $1 · pequeño $2 · internacional $3', pt: 'Números de faturação: encomenda $1 · pequena $2 · internacional $3'}]);
  I.muster.push([/^Postnummer (\S+) · (.+)$/, {en: 'Postnummer $1 · $2', fr: 'Postnummer $1 · $2', es: 'Postnummer $1 · $2', pt: 'Postnummer $1 · $2'}]);
})();

/* v12.33 Kassenabschluss */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Kassenabschluss', 'Cash-up', 'Clôture de caisse', 'Cierre de caja', 'Fecho de caixa'],
    ['Kassensturz', 'Cash count', 'Comptage de caisse', 'Arqueo de caja', 'Contagem de caixa'],
    ['Kartenzahlungen und PayPal abgleichen, Bargeld zählen, Z-Bericht drucken.', 'Reconcile card and PayPal payments, count cash, print Z report.', 'Rapprocher cartes et PayPal, compter les espèces, imprimer le rapport Z.', 'Conciliar tarjetas y PayPal, contar efectivo, imprimir informe Z.', 'Conciliar cartões e PayPal, contar dinheiro, imprimir relatório Z.'],
    ['1 · Unbare Zahlungen', '1 · Cashless payments', '1 · Paiements sans espèces', '1 · Pagos sin efectivo', '1 · Pagamentos sem numerário'],
    ['2 · Bargeld zählen', '2 · Count cash', '2 · Compter les espèces', '2 · Contar efectivo', '2 · Contar dinheiro'],
    ['3 · Abschluss', '3 · Close day', '3 · Clôture', '3 · Cierre', '3 · Fecho'],
    ['Verlauf', 'History', 'Historique', 'Historial', 'Histórico'],
    ['Kartenzahlungen', 'Card payments', 'Paiements par carte', 'Pagos con tarjeta', 'Pagamentos com cartão'],
    ['PayPal-Zahlungen', 'PayPal payments', 'Paiements PayPal', 'Pagos PayPal', 'Pagamentos PayPal'],
    ['Summe laut Terminal-Tagesbericht (€)', 'Total per terminal daily report (€)', 'Total selon le rapport du terminal (€)', 'Total según informe del terminal (€)', 'Total segundo relatório do terminal (€)'],
    ['Summe laut PayPal-Tagesbericht (€)', 'Total per PayPal daily report (€)', 'Total selon le rapport PayPal (€)', 'Total según informe PayPal (€)', 'Total segundo relatório PayPal (€)'],
    ['noch nicht abgeglichen', 'not yet reconciled', 'pas encore rapproché', 'aún no conciliado', 'ainda não conciliado'],
    ['stimmt überein', 'matches', 'concorde', 'coincide', 'confere'],
    ['Heute keine Zahlungen.', 'No payments today.', 'Aucun paiement aujourd’hui.', 'Hoy no hay pagos.', 'Sem pagamentos hoje.'],
    ['Scheine', 'Notes', 'Billets', 'Billetes', 'Notas'],
    ['Münzen', 'Coins', 'Pièces', 'Monedas', 'Moedas'],
    ['Rollen', 'Rolls', 'Rouleaux', 'Cartuchos', 'Rolos'],
    ['Soll', 'Expected', 'Théorique', 'Teórico', 'Esperado'],
    ['Ist (gezählt)', 'Actual (counted)', 'Réel (compté)', 'Real (contado)', 'Real (contado)'],
    ['Differenz', 'Difference', 'Écart', 'Diferencia', 'Diferença'],
    ['Kasse stimmt', 'Till balanced', 'Caisse juste', 'Caja cuadrada', 'Caixa certa'],
    ['Überschuss', 'Surplus', 'Excédent', 'Sobrante', 'Excedente'],
    ['Fehlbetrag', 'Shortfall', 'Manque', 'Faltante', 'Falta'],
    ['noch nicht gezählt', 'not counted yet', 'pas encore compté', 'aún sin contar', 'ainda não contado'],
    ['Zurücksetzen', 'Reset', 'Réinitialiser', 'Restablecer', 'Repor'],
    ['Zwischenspeichern', 'Save draft', 'Enregistrer', 'Guardar borrador', 'Guardar rascunho'],
    ['Bargeld', 'Cash', 'Espèces', 'Efectivo', 'Numerário'],
    ['Begründung der Differenz', 'Reason for difference', 'Motif de l’écart', 'Motivo de la diferencia', 'Motivo da diferença'],
    ['Pflicht bei Differenz', 'required if there is a difference', 'obligatoire en cas d’écart', 'obligatorio si hay diferencia', 'obrigatório se houver diferença'],
    ['Wechselgeld für morgen (€)', 'Float for tomorrow (€)', 'Fonds de caisse pour demain (€)', 'Cambio para mañana (€)', 'Troco para amanhã (€)'],
    ['Bankeinzahlung / Entnahme', 'Bank deposit / withdrawal', 'Dépôt bancaire / retrait', 'Ingreso bancario / retirada', 'Depósito bancário / levantamento'],
    ['Entnahmen & Auszahlungen heute', 'Withdrawals & payouts today', 'Retraits et paiements aujourd’hui', 'Retiradas y pagos hoy', 'Levantamentos e pagamentos hoje'],
    ['+ Entnahme', '+ Withdrawal', '+ Retrait', '+ Retirada', '+ Levantamento'],
    ['Grund', 'Reason', 'Motif', 'Motivo', 'Motivo'],
    ['Tag abschließen & Z-Bericht drucken', 'Close day & print Z report', 'Clôturer la journée et imprimer le rapport Z', 'Cerrar el día e imprimir informe Z', 'Fechar o dia e imprimir relatório Z'],
    ['Z-Bon', 'Z receipt', 'Ticket Z', 'Ticket Z', 'Talão Z'],
    ['A4-Bericht', 'A4 report', 'Rapport A4', 'Informe A4', 'Relatório A4'],
    ['Kassenabschluss durchführen', 'Perform cash-up', 'Effectuer la clôture de caisse', 'Realizar cierre de caja', 'Efetuar fecho de caixa'],
    ['Kassenabschluss öffnen', 'Open cash-up', 'Ouvrir la clôture', 'Abrir cierre de caja', 'Abrir fecho de caixa'],
    ['Kassensturz: Bargeld zählen und mit dem Soll vergleichen. Den Tagesabschluss machen Admin, Filialleitung oder Teamleitung.', 'Cash count: count cash and compare with the expected amount. The daily close is done by admin, branch or team management.', 'Comptage : compter les espèces et comparer au théorique. La clôture est faite par l’admin ou la direction.', 'Arqueo: contar el efectivo y compararlo con el teórico. El cierre lo hace admin o gerencia.', 'Contagem: contar o dinheiro e comparar com o esperado. O fecho é feito pelo admin ou gerência.'],
    ['Bitte zuerst das Bargeld zählen.', 'Please count the cash first.', 'Veuillez d’abord compter les espèces.', 'Cuente primero el efectivo.', 'Conte primeiro o dinheiro.'],
    ['Zählung zurückgesetzt.', 'Count reset.', 'Comptage réinitialisé.', 'Conteo restablecido.', 'Contagem reposta.'],
    ['Das Wechselgeld für morgen ist höher als der gezählte Bestand.', 'Tomorrow’s float is higher than the counted cash.', 'Le fonds de caisse dépasse le montant compté.', 'El cambio para mañana supera el efectivo contado.', 'O troco para amanhã excede o dinheiro contado.'],
    ['Für eine Entnahme bitte Betrag und Grund eintragen.', 'Please enter amount and reason for a withdrawal.', 'Veuillez saisir montant et motif du retrait.', 'Introduzca importe y motivo de la retirada.', 'Introduza valor e motivo do levantamento.'],
    ['Tagesumsatz', 'Daily sales', 'Ventes du jour', 'Ventas del día', 'Vendas do dia'],
    ['weniger', 'less', 'moins', 'menos', 'menos'],
    ['mehr', 'more', 'plus', 'más', 'mais']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  I.muster.push([/^Kasse (.+) · ([\d.]+)$/, {en: 'Till $1 · $2', fr: 'Caisse $1 · $2', es: 'Caja $1 · $2', pt: 'Caixa $1 · $2'}]);
  I.muster.push([/^Rolle = (\d+) Stück$/, {en: 'Roll = $1 pcs', fr: 'Rouleau = $1 pièces', es: 'Cartucho = $1 uds.', pt: 'Rolo = $1 unid.'}]);
  I.muster.push([/^(\d+) Zahlung(en)?$/, {en: '$1 payment(s)', fr: '$1 paiement(s)', es: '$1 pago(s)', pt: '$1 pagamento(s)'}]);
  I.muster.push([/^Differenz ([+−-]?[\d.,]+ €)$/, {en: 'Difference $1', fr: 'Écart $1', es: 'Diferencia $1', pt: 'Diferença $1'}]);
  I.muster.push([/^Kassendifferenz (.+) – bitte eine Begründung eintragen\.$/, {en: 'Cash difference $1 – please enter a reason.', fr: 'Écart de caisse $1 – veuillez indiquer un motif.', es: 'Diferencia de caja $1: indique un motivo.', pt: 'Diferença de caixa $1 – indique um motivo.'}]);
  I.muster.push([/^Zwischenstand gespeichert \((.+)\)\.$/, {en: 'Draft saved ($1).', fr: 'Brouillon enregistré ($1).', es: 'Borrador guardado ($1).', pt: 'Rascunho guardado ($1).'}]);
  I.muster.push([/^Tag abgeschlossen am ([\d.]+) um ([\d:]+) von (.+) \((.+)\) – nur noch Ansicht\.$/, {en: 'Day closed on $1 at $2 by $3 ($4) – view only.', fr: 'Journée clôturée le $1 à $2 par $3 ($4) – lecture seule.', es: 'Día cerrado el $1 a las $2 por $3 ($4): solo lectura.', pt: 'Dia fechado em $1 às $2 por $3 ($4) – só leitura.'}]);
})();

/* v12.41 Versand: Etikett-Vorschau, Kacheln */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Etikett-Vorschau', 'Label preview', 'Aperçu de l’étiquette', 'Vista previa de la etiqueta', 'Pré-visualização da etiqueta'],
    ['Zu packen anzeigen', 'Show to pack', 'Afficher à emballer', 'Mostrar por empaquetar', 'Mostrar por embalar'],
    ['Versandbereit anzeigen', 'Show ready to ship', 'Afficher prêt à expédier', 'Mostrar listo para enviar', 'Mostrar pronto a enviar'],
    ['Heute übergeben anzeigen', 'Show handed over today', 'Afficher remis aujourd’hui', 'Mostrar entregado hoy', 'Mostrar entregue hoje'],
    ['Retouren offen anzeigen', 'Show open returns', 'Afficher retours ouverts', 'Mostrar devoluciones abiertas', 'Mostrar devoluções abertas']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.42 Etiketten-Nachbildung */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Vorschau als Nachbildung der Dienstleister-Vorlage (DHL 103 × 199 mm, DPD A6, UPS 4 × 6″). Im Echtbetrieb liefert die Dienstleister-API das offizielle Etikett als PDF/ZPL.', 'Preview as a replica of the carrier template (DHL 103 × 199 mm, DPD A6, UPS 4 × 6″). In production the carrier API supplies the official label as PDF/ZPL.', 'Aperçu reproduisant le modèle du transporteur (DHL 103 × 199 mm, DPD A6, UPS 4 × 6″). En production, l’API du transporteur fournit l’étiquette officielle en PDF/ZPL.', 'Vista previa como réplica de la plantilla del transportista (DHL 103 × 199 mm, DPD A6, UPS 4 × 6″). En producción, la API del transportista entrega la etiqueta oficial en PDF/ZPL.', 'Pré-visualização como réplica do modelo da transportadora (DHL 103 × 199 mm, DPD A6, UPS 4 × 6″). Em produção, a API da transportadora fornece a etiqueta oficial em PDF/ZPL.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.43 Kanu-News im Dashboard */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['News', 'News', 'Actus', 'Noticias', 'Notícias'],
    ['Kanu-', 'Canoe ', 'Canoë · ', 'Canoa · ', 'Canoagem · '],
    ['Alle News', 'All news', 'Toutes les actus', 'Todas las noticias', 'Todas as notícias'],
    ['Artikel öffnen →', 'Open article →', 'Ouvrir l’article →', 'Abrir artículo →', 'Abrir artigo →'],
    ['Sport', 'Sport', 'Sport', 'Deporte', 'Desporto'],
    ['Produkte', 'Products', 'Produits', 'Productos', 'Produtos'],
    ['Revier', 'Waters', 'Plan d’eau', 'Aguas', 'Águas'],
    ['Beispielmeldung', 'Sample item', 'Exemple', 'Ejemplo', 'Exemplo'],
    ['Beispielmeldungen', 'Sample news', 'Actus d’exemple', 'Noticias de ejemplo', 'Notícias de exemplo'],
    ['Beispielmeldungen · n8n-Adresse in den Einstellungen eintragen', 'Sample news · enter the n8n address in Settings', 'Actus d’exemple · saisir l’adresse n8n dans les paramètres', 'Noticias de ejemplo · introduzca la dirección n8n en Ajustes', 'Notícias de exemplo · introduza o endereço n8n nas Definições'],
    ['Kanu-News im Dashboard', 'Canoe news on the dashboard', 'Actus canoë sur le tableau de bord', 'Noticias de canoa en el panel', 'Notícias de canoagem no painel'],
    ['Newsticker für alle Mitarbeitenden. Die Meldungen kommen täglich aus dem n8n-Workflow „Kanu-News“ (Adresse der Daten-API, endet auf /webhook/pos/news).', 'News ticker for all staff. Items arrive daily from the n8n workflow “Kanu-News” (data API address, ends in /webhook/pos/news).', 'Fil d’actus pour tout le personnel. Les infos arrivent chaque jour du workflow n8n « Kanu-News » (adresse de l’API, se termine par /webhook/pos/news).', 'Teletipo de noticias para todo el personal. Las noticias llegan a diario desde el flujo n8n «Kanu-News» (dirección de la API, termina en /webhook/pos/news).', 'Faixa de notícias para toda a equipa. As notícias chegam diariamente do fluxo n8n «Kanu-News» (endereço da API, termina em /webhook/pos/news).'],
    ['n8n-Adresse', 'n8n address', 'Adresse n8n', 'Dirección n8n', 'Endereço n8n'],
    ['Verbindung testen', 'Test connection', 'Tester la connexion', 'Probar conexión', 'Testar ligação'],
    ['Wird abgerufen …', 'Fetching …', 'Récupération …', 'Obteniendo …', 'A obter …'],
    ['Keine Adresse eingetragen.', 'No address entered.', 'Aucune adresse saisie.', 'No se ha introducido ninguna dirección.', 'Nenhum endereço introduzido.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.43 Wetter im Kalender */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ["Wetter im Kalender", "Weather in the calendar", "Météo dans le calendrier", "Tiempo en el calendario", "Meteorologia no calendário"],
    ["Tageswetter für jeden Tag im Kalender: 16 Tage Vorhersage, für vergangene Tage die gemessenen Werte. Ohne Eingabe gilt der Ort aus den Shopdaten.", "Daily weather for every calendar day: 16-day forecast, measured values for past days. If left empty, the town from the shop details is used.", "Météo pour chaque jour du calendrier : prévisions sur 16 jours, valeurs mesurées pour les jours passés. Sans saisie, la ville des données du magasin est utilisée.", "Tiempo diario para cada día del calendario: previsión de 16 días y valores medidos para los días pasados. Si se deja vacío, se usa la localidad de los datos de la tienda.", "Meteorologia diária para cada dia do calendário: previsão de 16 dias e valores medidos para dias passados. Se vazio, usa-se a localidade dos dados da loja."],
    ["Ort für das Wetter", "Location for weather", "Lieu pour la météo", "Lugar para el tiempo", "Local para a meteorologia"],
    ["Noch keine Wetterdaten geladen.", "No weather data loaded yet.", "Aucune donnée météo chargée.", "Aún no hay datos meteorológicos.", "Ainda sem dados meteorológicos."],
    ["Sonnig", "Sunny", "Ensoleillé", "Soleado", "Ensolarado"],
    ["Heiter", "Mostly sunny", "Éclaircies", "Poco nuboso", "Pouco nublado"],
    ["Bewölkt", "Cloudy", "Nuageux", "Nublado", "Nublado"],
    ["Nebel", "Fog", "Brouillard", "Niebla", "Nevoeiro"],
    ["Nieselregen", "Drizzle", "Bruine", "Llovizna", "Chuvisco"],
    ["Regen", "Rain", "Pluie", "Lluvia", "Chuva"],
    ["Schnee", "Snow", "Neige", "Nieve", "Neve"],
    ["Regenschauer", "Showers", "Averses", "Chubascos", "Aguaceiros"],
    ["Schneeschauer", "Snow showers", "Averses de neige", "Chubascos de nieve", "Aguaceiros de neve"],
    ["Gewitter", "Thunderstorm", "Orage", "Tormenta", "Trovoada"],
    ["Vorhersage", "Forecast", "Prévision", "Previsión", "Previsão"],
    ["Gemessen", "Measured", "Mesuré", "Medido", "Medido"]
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.45 Wetter-Standort je Kasse */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [["Wetter-Standort je Kasse", "Weather location per register", "Lieu météo par caisse", "Ubicación del tiempo por caja", "Local do tempo por caixa"], ["Ort suchen (Name oder PLZ) oder Koordinaten eingeben, z. B. 52.52, 13.40. Das Dashboard zeigt das Wetter am Ort der gerade gewählten Kasse.", "Search for a place (name or postcode) or enter coordinates, e.g. 52.52, 13.40. The dashboard shows the weather at the location of the currently selected register.", "Rechercher un lieu (nom ou code postal) ou saisir des coordonnées, p. ex. 52.52, 13.40. Le tableau de bord affiche la météo du lieu de la caisse sélectionnée.", "Busque un lugar (nombre o código postal) o introduzca coordenadas, p. ej. 52.52, 13.40. El panel muestra el tiempo en la ubicación de la caja seleccionada.", "Procure um local (nome ou código postal) ou introduza coordenadas, p. ex. 52.52, 13.40. O painel mostra o tempo no local da caixa selecionada."], ["Ort, PLZ oder Koordinaten", "Place, postcode or coordinates", "Lieu, code postal ou coordonnées", "Lugar, código postal o coordenadas", "Local, código postal ou coordenadas"], ["Standard verwenden", "Use default", "Utiliser la valeur par défaut", "Usar predeterminado", "Usar predefinição"], ["Standard-Ort (gilt für Kassen ohne eigenen Wetter-Standort)", "Default location (for registers without their own weather location)", "Lieu par défaut (pour les caisses sans lieu météo propre)", "Ubicación predeterminada (para cajas sin ubicación propia)", "Local predefinido (para caixas sem local próprio)"], ["Suche läuft …", "Searching …", "Recherche en cours …", "Buscando …", "A procurar …"], ["Kein Ort gefunden – anders schreiben oder Koordinaten eingeben (z. B. 52.52, 13.40).", "No place found – try a different spelling or enter coordinates (e.g. 52.52, 13.40).", "Aucun lieu trouvé – essayez une autre orthographe ou saisissez des coordonnées (p. ex. 52.52, 13.40).", "No se encontró ningún lugar: pruebe otra grafía o introduzca coordenadas (p. ej. 52.52, 13.40).", "Nenhum local encontrado – tente outra grafia ou introduza coordenadas (p. ex. 52.52, 13.40)."], ["Ortssuche gerade nicht erreichbar – Koordinaten eingeben (z. B. 52.52, 13.40).", "Place search currently unavailable – enter coordinates (e.g. 52.52, 13.40).", "Recherche de lieu momentanément indisponible – saisissez des coordonnées (p. ex. 52.52, 13.40).", "Búsqueda de lugares no disponible ahora: introduzca coordenadas (p. ej. 52.52, 13.40).", "Pesquisa de locais indisponível de momento – introduza coordenadas (p. ex. 52.52, 13.40)."], ["Wetter gerade nicht verfügbar – es wird automatisch erneut versucht.", "Weather currently unavailable – it will retry automatically.", "Météo momentanément indisponible – nouvel essai automatique.", "El tiempo no está disponible ahora; se reintentará automáticamente.", "Tempo indisponível de momento – será tentado novamente de forma automática."], ["Wetter gerade nicht abrufbar (offline)", "Weather currently unavailable (offline)", "Météo momentanément indisponible (hors ligne)", "El tiempo no está disponible ahora (sin conexión)", "Tempo indisponível de momento (offline)"]].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.50 Bestand per CSV importieren */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['CSV-Import', 'CSV import', 'Import CSV', 'Importar CSV', 'Importar CSV'],
    ['Bestand per CSV importieren', 'Import stock from CSV', 'Importer le stock par CSV', 'Importar existencias por CSV', 'Importar stock por CSV'],
    ['Für den Start oder nach einer Inventur: Datei aus Excel oder der Warenwirtschaft hochladen. Die Kasse ordnet jede Zeile über die Artikelnummer zu. Ohne Lagerort wird der Standardplatz des Artikels genommen.', 'For go-live or after a stocktake: upload a file from Excel or your inventory system. Each row is matched by item number. Without a location, the item’s default location is used.', 'Pour le démarrage ou après un inventaire : importez un fichier Excel ou de votre gestion des stocks. Chaque ligne est associée par la référence. Sans emplacement, l’emplacement par défaut est utilisé.', 'Para el arranque o tras un inventario: suba un archivo de Excel o de su gestión de stock. Cada fila se asigna por la referencia. Sin ubicación se usa la ubicación predeterminada.', 'Para o arranque ou após um inventário: carregue um ficheiro do Excel ou da gestão de stock. Cada linha é associada pela referência. Sem localização, usa-se a localização predefinida.'],
    ['1 · Vorlage herunterladen', '1 · Download template', '1 · Télécharger le modèle', '1 · Descargar plantilla', '1 · Descarregar modelo'],
    ['Spalten: Artikelnummer; Hersteller; Bezeichnung; Lagerort; Bestand. Semikolon getrennt, UTF-8, passt für Excel und Numbers.', 'Columns: Artikelnummer; Hersteller; Bezeichnung; Lagerort; Bestand. Semicolon-separated, UTF-8, works with Excel and Numbers.', 'Colonnes : Artikelnummer ; Hersteller ; Bezeichnung ; Lagerort ; Bestand. Séparateur point-virgule, UTF-8, compatible Excel et Numbers.', 'Columnas: Artikelnummer; Hersteller; Bezeichnung; Lagerort; Bestand. Separado por punto y coma, UTF-8, válido para Excel y Numbers.', 'Colunas: Artikelnummer; Hersteller; Bezeichnung; Lagerort; Bestand. Separado por ponto e vírgula, UTF-8, compatível com Excel e Numbers.'],
    ['Vorlage mit allen Artikeln', 'Template with all items', 'Modèle avec tous les articles', 'Plantilla con todos los artículos', 'Modelo com todos os artigos'],
    ['Leere Vorlage', 'Empty template', 'Modèle vide', 'Plantilla vacía', 'Modelo vazio'],
    ['2 · Art des Imports', '2 · Import type', '2 · Type d’import', '2 · Tipo de importación', '2 · Tipo de importação'],
    ['Bestand setzen', 'Set stock', 'Définir le stock', 'Fijar existencias', 'Definir stock'],
    ['Anfangsbestand oder Inventur: Menge am Lagerort wird ersetzt', 'Opening stock or stocktake: quantity at the location is replaced', 'Stock initial ou inventaire : la quantité à l’emplacement est remplacée', 'Existencias iniciales o inventario: se sustituye la cantidad en la ubicación', 'Stock inicial ou inventário: a quantidade na localização é substituída'],
    ['Bestand addieren', 'Add to stock', 'Ajouter au stock', 'Sumar existencias', 'Somar ao stock'],
    ['Zugang: Menge kommt zum vorhandenen Bestand dazu', 'Receipt: quantity is added to existing stock', 'Entrée : la quantité s’ajoute au stock existant', 'Entrada: la cantidad se suma a las existencias', 'Entrada: a quantidade soma-se ao stock existente'],
    ['3 · Datei wählen', '3 · Choose file', '3 · Choisir le fichier', '3 · Elegir archivo', '3 · Escolher ficheiro'],
    ['CSV-Datei auswählen', 'Choose CSV file', 'Choisir le fichier CSV', 'Elegir archivo CSV', 'Escolher ficheiro CSV'],
    ['Datei: ', 'File: ', 'Fichier : ', 'Archivo: ', 'Ficheiro: '],
    ['Unbekannte Artikelnummern werden nicht angelegt, sondern als Fehler gemeldet. Neue Artikel zuerst unter „Neuer Artikel“ anlegen.', 'Unknown item numbers are not created but reported as errors. Create new items first under “New item”.', 'Les références inconnues ne sont pas créées mais signalées en erreur. Créez d’abord les nouveaux articles via « Nouvel article ».', 'Las referencias desconocidas no se crean, se notifican como error. Cree primero los artículos nuevos en «Nuevo artículo».', 'As referências desconhecidas não são criadas, são assinaladas como erro. Crie primeiro os novos artigos em «Novo artigo».'],
    ['Zeilen', 'Rows', 'Lignes', 'Filas', 'Linhas'], ['Änderungen', 'Changes', 'Modifications', 'Cambios', 'Alterações'], ['Unverändert', 'Unchanged', 'Inchangé', 'Sin cambios', 'Sem alterações'],
    ['Nicht übernehmbar', 'Cannot import', 'Non importable', 'No importable', 'Não importável'], ['Fehler', 'Errors', 'Erreurs', 'Errores', 'Erros'],
    ['wird geändert', 'will change', 'sera modifié', 'se cambiará', 'será alterado'], ['unverändert', 'unchanged', 'inchangé', 'sin cambios', 'sem alterações'],
    ['Keine Zeilen in dieser Ansicht.', 'No rows in this view.', 'Aucune ligne dans cette vue.', 'No hay filas en esta vista.', 'Sem linhas nesta vista.'],
    ['Fehlerliste herunterladen', 'Download error list', 'Télécharger la liste des erreurs', 'Descargar lista de errores', 'Descarregar lista de erros'],
    ['Andere Datei', 'Other file', 'Autre fichier', 'Otro archivo', 'Outro ficheiro'],
    ['Fehlerhafte Zeilen werden beim Übernehmen übersprungen. Lagerorte, die nicht in der Datei stehen, bleiben unverändert. Jede Änderung steht danach in der Bestandshistorie.', 'Rows with errors are skipped. Locations not in the file stay unchanged. Every change is recorded in the stock history.', 'Les lignes en erreur sont ignorées. Les emplacements absents du fichier restent inchangés. Chaque modification figure dans l’historique du stock.', 'Las filas con error se omiten. Las ubicaciones que no están en el archivo no cambian. Cada cambio queda en el historial de existencias.', 'As linhas com erro são ignoradas. As localizações fora do ficheiro não mudam. Cada alteração fica no histórico de stock.'],
    ['Die Datei ist leer.', 'The file is empty.', 'Le fichier est vide.', 'El archivo está vacío.', 'O ficheiro está vazio.'],
    ['Spalte „Bestand“ fehlt. Bitte die Vorlage verwenden oder die Spalte so benennen.', 'Column “Bestand” is missing. Please use the template or name the column accordingly.', 'La colonne « Bestand » manque. Utilisez le modèle ou renommez la colonne.', 'Falta la columna «Bestand». Use la plantilla o renombre la columna.', 'Falta a coluna «Bestand». Use o modelo ou renomeie a coluna.'],
    ['Spalte „Artikelnummer“ fehlt. Bitte die Vorlage verwenden.', 'Column “Artikelnummer” is missing. Please use the template.', 'La colonne « Artikelnummer » manque. Utilisez le modèle.', 'Falta la columna «Artikelnummer». Use la plantilla.', 'Falta a coluna «Artikelnummer». Use o modelo.'],
    ['Die Datei ist größer als 5 MB.', 'The file is larger than 5 MB.', 'Le fichier dépasse 5 Mo.', 'El archivo supera los 5 MB.', 'O ficheiro tem mais de 5 MB.'],
    ['Artikel nicht gefunden', 'Item not found', 'Article introuvable', 'Artículo no encontrado', 'Artigo não encontrado'], ['Bestand fehlt', 'Stock missing', 'Stock manquant', 'Faltan existencias', 'Falta o stock'],
    ['CSV-Import', 'CSV import', 'Import CSV', 'Importación CSV', 'Importação CSV']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Artikelnummer (.+) gibt es nicht$/, {en: 'Item number $1 does not exist', fr: 'La référence $1 n’existe pas', es: 'La referencia $1 no existe', pt: 'A referência $1 não existe'}],
    [/^Bestand „(.*)“ ist keine ganze Zahl ab 0$/, {en: 'Stock “$1” is not a whole number ≥ 0', fr: 'Stock « $1 » n’est pas un entier ≥ 0', es: 'Existencias «$1» no es un entero ≥ 0', pt: 'Stock «$1» não é um inteiro ≥ 0'}],
    [/^Lagerort „(.*)“ gibt es nicht$/, {en: 'Location “$1” does not exist', fr: 'L’emplacement « $1 » n’existe pas', es: 'La ubicación «$1» no existe', pt: 'A localização «$1» não existe'}],
    [/^Lagerort „(.*)“ ist mehrdeutig – bitte ganzen Pfad angeben$/, {en: 'Location “$1” is ambiguous – please give the full path', fr: 'Emplacement « $1 » ambigu – indiquez le chemin complet', es: 'Ubicación «$1» ambigua: indique la ruta completa', pt: 'Localização «$1» ambígua – indique o caminho completo'}],
    [/^Doppelt – gleicher Artikel und Lagerort wie Zeile (\d+)$/, {en: 'Duplicate – same item and location as row $1', fr: 'Doublon – même article et emplacement que la ligne $1', es: 'Duplicado: mismo artículo y ubicación que la fila $1', pt: 'Duplicado – mesmo artigo e localização que a linha $1'}],
    [/^Import übernehmen \((\d+) Änderungen?\)$/, {en: 'Apply import ($1 changes)', fr: 'Appliquer l’import ($1 modifications)', es: 'Aplicar importación ($1 cambios)', pt: 'Aplicar importação ($1 alterações)'}],
    [/^Angezeigt: (\d+) von (\d+) Zeilen$/, {en: 'Showing $1 of $2 rows', fr: 'Affichées : $1 sur $2 lignes', es: 'Mostrando $1 de $2 filas', pt: 'A mostrar $1 de $2 linhas'}],
    [/^Mehr als (\d+) Zeilen\. Bitte die Datei aufteilen\.$/, {en: 'More than $1 rows. Please split the file.', fr: 'Plus de $1 lignes. Veuillez diviser le fichier.', es: 'Más de $1 filas. Divida el archivo.', pt: 'Mais de $1 linhas. Divida o ficheiro.'}],
    [/^(\d+) Bestände? geändert \(([+−-]?\d+) Stück\), (\d+) unverändert, (\d+) nicht übernommen\.$/, {en: '$1 stock level(s) changed ($2 pcs), $3 unchanged, $4 not imported.', fr: '$1 stock(s) modifié(s) ($2 pièces), $3 inchangé(s), $4 non importé(s).', es: '$1 existencia(s) cambiada(s) ($2 uds.), $3 sin cambios, $4 no importada(s).', pt: '$1 stock(s) alterado(s) ($2 un.), $3 sem alterações, $4 não importado(s).'}],
    [/^Datei (.+) · Einträge stehen in der Bestandshistorie mit Art „CSV-Import“\.$/, {en: 'File $1 · entries are in the stock history as “CSV import”.', fr: 'Fichier $1 · les entrées figurent dans l’historique comme « Import CSV ».', es: 'Archivo $1 · las entradas están en el historial como «Importación CSV».', pt: 'Ficheiro $1 · as entradas estão no histórico como «Importação CSV».'}],
    [/^(.+) \(Standardplatz\)$/, {en: '$1 (default location)', fr: '$1 (emplacement par défaut)', es: '$1 (ubicación predeterminada)', pt: '$1 (localização predefinida)'}]
  ].forEach(function (m) { I.muster.push(m); });
})();

/* v12.46 Inventur & Import */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [["Inventur & Import", "Stocktake & import", "Inventaire & import", "Inventario e importación", "Inventário e importação"], ["Bestände per CSV anlegen, Inventur zählen und Differenzen buchen – jede Änderung steht in der Bestandshistorie.", "Create stock via CSV, count a stocktake and post differences – every change is recorded in the stock history.", "Créer les stocks par CSV, compter l’inventaire et comptabiliser les écarts – chaque modification figure dans l’historique.", "Crear existencias por CSV, contar el inventario y contabilizar diferencias: cada cambio queda en el historial.", "Criar stock por CSV, contar o inventário e lançar diferenças – cada alteração fica no histórico."], ["CSV-Vorlage & Export", "CSV template & export", "Modèle CSV & export", "Plantilla CSV y exportación", "Modelo CSV e exportação"], ["Semikolon, UTF-8 – öffnet in Excel (Mac und Windows) mit Umlauten. Spalten: Art.-Nr., EAN, Artikelname, je Lagerebene eine Spalte, Lagerort-Pfad, Lagertyp, Soll-Menge, Ist-Menge, EK, Bemerkung. Ausgefüllt direkt wieder importierbar.", "Semicolon, UTF-8 – opens correctly in Excel (Mac and Windows). Columns: item no., EAN, item name, one column per storage level, location path, location type, target qty, counted qty, purchase price, note. Can be re-imported directly once filled in.", "Point-virgule, UTF-8 – s’ouvre correctement dans Excel (Mac et Windows). Colonnes : réf., EAN, désignation, une colonne par niveau, chemin d’emplacement, type, quantité théorique, quantité comptée, PA, remarque. Réimportable directement une fois rempli.", "Punto y coma, UTF-8: se abre bien en Excel (Mac y Windows). Columnas: ref., EAN, nombre, una columna por nivel, ruta de ubicación, tipo, cantidad teórica, cantidad contada, coste, nota. Se puede reimportar directamente.", "Ponto e vírgula, UTF-8 – abre corretamente no Excel (Mac e Windows). Colunas: ref., EAN, nome, uma coluna por nível, caminho do local, tipo, quantidade teórica, quantidade contada, custo, nota. Pode ser reimportado diretamente."], ["Leere Vorlage", "Empty template", "Modèle vide", "Plantilla vacía", "Modelo vazio"], ["Mit aktuellem Bestand", "With current stock", "Avec le stock actuel", "Con existencias actuales", "Com stock atual"], ["Beispiel-CSV (fremdes Format)", "Sample CSV (other format)", "CSV d’exemple (autre format)", "CSV de ejemplo (otro formato)", "CSV de exemplo (outro formato)"], ["Bestand importieren", "Import stock", "Importer le stock", "Importar existencias", "Importar stock"], ["CSV hierher ziehen oder auswählen. Die Menge ist der neue Bestand am Lagerort; gebucht wird nur die Differenz.", "Drag a CSV here or choose one. The quantity is the new stock at the location; only the difference is posted.", "Glissez un CSV ici ou sélectionnez-le. La quantité est le nouveau stock de l’emplacement ; seul l’écart est comptabilisé.", "Arrastre un CSV aquí o selecciónelo. La cantidad es la nueva existencia en la ubicación; solo se contabiliza la diferencia.", "Arraste um CSV para aqui ou selecione-o. A quantidade é o novo stock no local; só a diferença é lançada."], ["CSV auswählen", "Choose CSV", "Choisir un CSV", "Elegir CSV", "Escolher CSV"], ["zykol.POS-Vorlage erkannt – Spalten sind automatisch zugeordnet (Ist-Menge = neuer Bestand, leere Ist-Mengen werden übersprungen).", "zykol.POS template detected – columns mapped automatically (counted qty = new stock, empty counts are skipped).", "Modèle zykol.POS reconnu – colonnes associées automatiquement (quantité comptée = nouveau stock, les vides sont ignorées).", "Plantilla de zykol.POS detectada: columnas asignadas automáticamente (cantidad contada = nueva existencia; las vacías se omiten).", "Modelo zykol.POS detetado – colunas associadas automaticamente (quantidade contada = novo stock, vazias são ignoradas)."], ["Spalten zuordnen (Vorschlag)", "Map columns (suggested)", "Associer les colonnes (proposition)", "Asignar columnas (sugerencia)", "Associar colunas (sugestão)"], ["Unbekannte Artikel anlegen", "Create unknown items", "Créer les articles inconnus", "Crear artículos desconocidos", "Criar artigos desconhecidos"], ["Unbekannte Lagerorte anlegen", "Create unknown locations", "Créer les emplacements inconnus", "Crear ubicaciones desconocidas", "Criar locais desconhecidos"], ["Ändert Bestand", "Changes stock", "Modifie le stock", "Cambia existencias", "Altera stock"], ["Unverändert", "Unchanged", "Inchangé", "Sin cambios", "Inalterado"], ["Neu", "New", "Nouveau", "Nuevo", "Novo"], ["Fehler", "Error", "Erreur", "Error", "Erro"], ["Keine Ist-Menge", "No count", "Pas de quantité comptée", "Sin cantidad contada", "Sem contagem"], ["Inventur", "Stocktake", "Inventaire", "Inventario", "Inventário"], ["Soll-Bestände werden zum Stichtag eingefroren. Gezählt wird per Eingabe, Scanner oder CSV-Rückimport der Zählliste.", "Target stock is frozen at the cut-off date. Count by typing, scanning or re-importing the count sheet as CSV.", "Les stocks théoriques sont figés à la date de référence. Comptage par saisie, scanner ou réimport CSV de la liste.", "Las existencias teóricas se congelan en la fecha de corte. Se cuenta escribiendo, escaneando o reimportando la lista en CSV.", "O stock teórico é congelado na data de referência. Conta-se por introdução, scanner ou reimportação da lista em CSV."], ["Inventur starten", "Start stocktake", "Démarrer l’inventaire", "Iniciar inventario", "Iniciar inventário"], ["Umfang wählen", "Choose scope", "Choisir le périmètre", "Elegir alcance", "Escolher âmbito"], ["Ganzer Shop", "Whole shop", "Toute la boutique", "Toda la tienda", "Loja inteira"], ["Stichtag setzen & starten", "Set cut-off & start", "Fixer la date & démarrer", "Fijar fecha y empezar", "Definir data e iniciar"], ["Zählliste drucken", "Print count sheet", "Imprimer la liste de comptage", "Imprimir lista de recuento", "Imprimir lista de contagem"], ["Zählliste als CSV", "Count sheet as CSV", "Liste de comptage en CSV", "Lista de recuento en CSV", "Lista de contagem em CSV"], ["Gezählte CSV einlesen", "Read counted CSV", "Importer le CSV compté", "Leer CSV contado", "Ler CSV contado"], ["Scannen oder Art.-Nr. + Enter (zählt +1)", "Scan or item no. + Enter (counts +1)", "Scanner ou réf. + Entrée (compte +1)", "Escanear o ref. + Intro (cuenta +1)", "Digitalizar ou ref. + Enter (conta +1)"], ["Zählplatz automatisch", "Counting location automatic", "Emplacement automatique", "Ubicación automática", "Local automático"], ["Alle Plätze der Inventur", "All locations in this stocktake", "Tous les emplacements de l’inventaire", "Todas las ubicaciones del inventario", "Todos os locais do inventário"], ["Alle Lagerorte", "All locations", "Tous les emplacements", "Todas las ubicaciones", "Todos os locais"], ["Artikel suchen", "Search items", "Rechercher un article", "Buscar artículo", "Procurar artigo"], ["Differenzliste", "Differences", "Liste des écarts", "Lista de diferencias", "Lista de diferenças"], ["Bisher keine Abweichung zum Soll.", "No difference to target so far.", "Aucun écart pour l’instant.", "Sin diferencias por ahora.", "Sem diferenças até agora."], ["Begründung (Pflicht ab 100 €)", "Reason (required from €100)", "Motif (obligatoire dès 100 €)", "Motivo (obligatorio desde 100 €)", "Motivo (obrigatório a partir de 100 €)"], ["Rest wie Soll übernehmen", "Set rest to target", "Reprendre le reste comme théorique", "Resto igual al teórico", "Restante igual ao teórico"], ["Inventur abschließen", "Close stocktake", "Clôturer l’inventaire", "Cerrar inventario", "Fechar inventário"], ["Protokoll (PDF)", "Report (PDF)", "Procès-verbal (PDF)", "Acta (PDF)", "Relatório (PDF)"], ["abgeschlossen", "closed", "clôturé", "cerrado", "fechado"], ["Grund: Import", "Reason: import", "Motif : import", "Motivo: importación", "Motivo: importação"], ["Grund: Inventur", "Reason: stocktake", "Motif : inventaire", "Motivo: inventario", "Motivo: inventário"], ["Bestand übernehmen?", "Apply stock?", "Appliquer le stock ?", "¿Aplicar existencias?", "Aplicar stock?"], ["Inventur verwerfen?", "Discard stocktake?", "Abandonner l’inventaire ?", "¿Descartar inventario?", "Descartar inventário?"], ["Gezählte Mengen gehen verloren, gebucht wird nichts.", "Counted quantities are lost, nothing is posted.", "Les quantités comptées sont perdues, rien n’est comptabilisé.", "Se pierden las cantidades contadas; no se contabiliza nada.", "As quantidades contadas perdem-se; nada é lançado."], ["Keine Zeile ändert den Bestand – nichts zu buchen.", "No row changes the stock – nothing to post.", "Aucune ligne ne modifie le stock – rien à comptabiliser.", "Ninguna fila cambia las existencias: nada que contabilizar.", "Nenhuma linha altera o stock – nada a lançar."], ["Die Datei enthält keine Datenzeilen.", "The file contains no data rows.", "Le fichier ne contient aucune ligne de données.", "El archivo no contiene filas de datos.", "O ficheiro não contém linhas de dados."], ["Bitte die Zählliste bzw. Vorlage von zykol.POS verwenden (Spalten Art.-Nr., Lagerort-Pfad, Ist-Menge).", "Please use the zykol.POS count sheet or template (columns item no., location path, counted qty).", "Utilisez la liste de comptage ou le modèle zykol.POS (colonnes réf., chemin, quantité comptée).", "Use la lista de recuento o la plantilla de zykol.POS (columnas ref., ruta, cantidad contada).", "Use a lista de contagem ou o modelo zykol.POS (colunas ref., caminho, quantidade contada)."], ["Art.-Nr.", "Item no.", "Réf.", "Ref.", "Ref."], ["Lagerort (Pfad)", "Location (path)", "Emplacement (chemin)", "Ubicación (ruta)", "Local (caminho)"], ["Menge (neuer Bestand)", "Quantity (new stock)", "Quantité (nouveau stock)", "Cantidad (nueva existencia)", "Quantidade (novo stock)"], ["Name (optional)", "Name (optional)", "Nom (facultatif)", "Nombre (opcional)", "Nome (opcional)"], ["EK (optional)", "Purchase price (optional)", "Prix d’achat (facultatif)", "Coste (opcional)", "Custo (opcional)"], ["VK (optional)", "Sales price (optional)", "Prix de vente (facultatif)", "Precio de venta (opcional)", "Preço de venda (opcional)"], ["Lieferant (optional)", "Supplier (optional)", "Fournisseur (facultatif)", "Proveedor (opcional)", "Fornecedor (opcional)"], ["– nicht verwenden –", "– do not use –", "– ne pas utiliser –", "– no usar –", "– não usar –"], ["Bestand importieren", "Import stock", "Importer le stock", "Importar existencias", "Importar stock"], ["Ist", "Count", "Compté", "Contado", "Contado"], ["Verwerfen", "Discard", "Abandonner", "Descartar", "Descartar"], ["Bestand setzen", "Set stock", "Définir le stock", "Fijar existencias", "Definir stock"], ["Menge addieren (Zugang)", "Add quantity (receipt)", "Ajouter la quantité (entrée)", "Sumar cantidad (entrada)", "Somar quantidade (entrada)"], ["Die Menge kommt zum vorhandenen Bestand dazu (Grund „Zugang“).", "The quantity is added to the existing stock (reason “receipt”).", "La quantité s’ajoute au stock existant (motif « entrée »).", "La cantidad se suma a las existencias (motivo «entrada»).", "A quantidade é somada ao stock existente (motivo «entrada»)."], ["Die Menge ist der neue Bestand am Lagerort; gebucht wird nur die Differenz.", "The quantity is the new stock at the location; only the difference is posted.", "La quantité est le nouveau stock de l’emplacement ; seul l’écart est comptabilisé.", "La cantidad es la nueva existencia en la ubicación; solo se contabiliza la diferencia.", "A quantidade é o novo stock no local; só a diferença é lançada."], ["CSV hierher ziehen oder auswählen. Wählbar: Bestand setzen (Anfangsbestand, Inventur) oder Menge addieren (Zugang).", "Drag a CSV here or choose one. Options: set stock (opening stock, stocktake) or add quantity (receipt).", "Glissez un CSV ici ou sélectionnez-le. Au choix : définir le stock (stock initial, inventaire) ou ajouter la quantité (entrée).", "Arrastre un CSV aquí o selecciónelo. Opciones: fijar existencias (inicial, inventario) o sumar cantidad (entrada).", "Arraste um CSV para aqui ou selecione-o. Opções: definir stock (inicial, inventário) ou somar quantidade (entrada)."], ["CSV-Import", "CSV import", "Import CSV", "Importación CSV", "Importação CSV"], ["Inventur durchführen", "Carry out stocktake", "Réaliser l’inventaire", "Realizar inventario", "Realizar inventário"], ["Inventur zählen", "Count stocktake", "Compter l’inventaire", "Contar inventario", "Contar inventário"], ["Bestand per CSV importieren, Inventur zählen und buchen.", "Import stock via CSV, count and post a stocktake.", "Importer le stock par CSV, compter et comptabiliser l’inventaire.", "Importar existencias por CSV, contar y contabilizar el inventario.", "Importar stock por CSV, contar e lançar o inventário."]].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.53 Module */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [["Module", "Modules", "Modules", "Módulos", "Módulos"], ["Alle an", "All on", "Tout activer", "Todo activado", "Tudo ligado"], ["Alle aus", "All off", "Tout désactiver", "Todo desactivado", "Tudo desligado"], ["An", "On", "Activé", "Activado", "Ligado"], ["Aus", "Off", "Désactivé", "Desactivado", "Desligado"], ["Kanu-spezifisch", "Canoe-specific", "Spécifique canoë", "Específico de piragüismo", "Específico de canoagem"], ["Ausgeschaltete Module verschwinden aus Menü, Dashboard, Kalender und Rechte-Tabelle. Daten bleiben erhalten. Immer an (Kern): Kasse, Kunden, Artikel, Belege, Dashboard, Versand, E-Rechnung, Kundenbestellungen & Angebote, Kalender mit Wetter.", "Disabled modules disappear from the menu, dashboard, calendar and permissions table. Data is kept. Always on (core): till, customers, items, receipts, dashboard, shipping, e-invoicing, customer orders & quotes, calendar with weather.", "Les modules désactivés disparaissent du menu, du tableau de bord, du calendrier et du tableau des droits. Les données sont conservées. Toujours actif (base) : caisse, clients, articles, justificatifs, tableau de bord, expédition, facture électronique, commandes clients & devis, calendrier avec météo.", "Los módulos desactivados desaparecen del menú, el panel, el calendario y la tabla de permisos. Los datos se conservan. Siempre activo (núcleo): caja, clientes, artículos, comprobantes, panel, envíos, factura electrónica, pedidos de clientes y presupuestos, calendario con el tiempo.", "Os módulos desligados desaparecem do menu, painel, calendário e tabela de permissões. Os dados mantêm-se. Sempre ligado (núcleo): caixa, clientes, artigos, documentos, painel, envios, fatura eletrónica, encomendas de clientes e orçamentos, calendário com o tempo."], ["Lager & Bestand", "Warehouse & stock", "Entrepôt & stock", "Almacén y existencias", "Armazém e stock"], ["Bestände je Lagerort, Wareneingang, Umlagern, Inventur & Import, Lieferanten und Lieferantenbestellungen. Aus: Verkauf und Werkstatt buchen keinen Bestand.", "Stock per location, goods receipt, transfers, stocktake & import, suppliers and supplier orders. Off: sales and workshop do not post stock.", "Stock par emplacement, réception, transferts, inventaire & import, fournisseurs et commandes fournisseurs. Désactivé : ventes et atelier ne mouvementent pas le stock.", "Existencias por ubicación, entradas, traslados, inventario e importación, proveedores y pedidos a proveedores. Desactivado: ventas y taller no mueven existencias.", "Stock por local, receção, transferências, inventário e importação, fornecedores e encomendas. Desligado: vendas e oficina não movimentam stock."], ["Personal & Urlaub", "Staff & leave", "Personnel & congés", "Personal y vacaciones", "Pessoal e férias"], ["Urlaubsanträge, Genehmigung, Urlaubskonten und Urlaub im Kalender.", "Leave requests, approval, leave balances and leave in the calendar.", "Demandes de congés, validation, soldes et congés dans le calendrier.", "Solicitudes de vacaciones, aprobación, saldos y vacaciones en el calendario.", "Pedidos de férias, aprovação, saldos e férias no calendário."], ["Arbeitszeiterfassung", "Time tracking", "Saisie du temps de travail", "Registro de jornada", "Registo de horas"], ["Kommen, Gehen und Pausen stempeln.", "Clock in, clock out and breaks.", "Pointer arrivée, départ et pauses.", "Fichar entrada, salida y pausas.", "Registar entrada, saída e pausas."], ["Kanu-News", "Canoe news", "Actus canoë", "Noticias de piragüismo", "Notícias de canoagem"], ["Newsticker im Dashboard und Einstellung der n8n-Quelle.", "News ticker on the dashboard and n8n source setting.", "Fil d’actualités sur le tableau de bord et réglage de la source n8n.", "Teletipo de noticias en el panel y ajuste de la fuente n8n.", "Faixa de notícias no painel e definição da fonte n8n."], ["Öffentliche Ausschreibungen, Fristen im Kalender und Hinweis im Dashboard.", "Public tenders, deadlines in the calendar and a dashboard notice.", "Appels d’offres publics, échéances dans le calendrier et rappel sur le tableau de bord.", "Licitaciones públicas, plazos en el calendario y aviso en el panel.", "Concursos públicos, prazos no calendário e aviso no painel."], ["Reparaturaufträge, Voranschlag, Abrechnung und Werkstatt-Aufgaben.", "Repair orders, estimate, billing and workshop tasks.", "Ordres de réparation, devis, facturation et tâches d’atelier.", "Órdenes de reparación, presupuesto, facturación y tareas de taller.", "Ordens de reparação, orçamento, faturação e tarefas de oficina."], ["Tagesabschluss mit Bargeldzählung, Kartenabgleich und Z-Bericht.", "End of day with cash count, card reconciliation and Z report.", "Clôture journalière avec comptage, rapprochement carte et rapport Z.", "Cierre diario con recuento de efectivo, conciliación de tarjetas e informe Z.", "Fecho do dia com contagem, conciliação de cartões e relatório Z."], ["Schnittstelle zur Warenwirtschaft mit Feldzuordnung und Abgleich.", "Interface to the ERP with field mapping and sync.", "Interface vers l’ERP avec correspondance des champs et synchronisation.", "Interfaz con el ERP con asignación de campos y sincronización.", "Interface com o ERP com mapeamento de campos e sincronização."], ["Großhandel", "Wholesale", "Vente en gros", "Venta al por mayor", "Venda por grosso"], ["Händlerpreise, Staffeln und Großkunden.", "Dealer prices, tiers and key accounts.", "Prix revendeurs, paliers et grands comptes.", "Precios de distribuidor, escalas y grandes clientes.", "Preços de revenda, escalões e grandes clientes."], ["Boote & Paddel", "Boats & paddles", "Bateaux & pagaies", "Barcos y palas", "Barcos e pás"], ["Verkaufte Boote, Bootsakten, Seriennummern und Paddel-ID (QR-Etiketten).", "Sold boats, boat records, serial numbers and paddle ID (QR labels).", "Bateaux vendus, dossiers, numéros de série et ID de pagaie (étiquettes QR).", "Barcos vendidos, fichas, números de serie e ID de pala (etiquetas QR).", "Barcos vendidos, fichas, números de série e ID de pá (etiquetas QR)."], ["Regatten", "Regattas", "Régates", "Regatas", "Regatas"], ["Regatta-Termine aus Kai Kalender im Kalender.", "Regatta dates from Kai Kalender in the calendar.", "Dates de régates de Kai Kalender dans le calendrier.", "Fechas de regatas de Kai Kalender en el calendario.", "Datas de regatas do Kai Kalender no calendário."], ["In Vorbereitung – bisher nur der Schalter.", "In preparation – only the switch for now.", "En préparation – seulement l’interrupteur pour l’instant.", "En preparación: por ahora solo el interruptor.", "Em preparação – por agora só o interruptor."], ["Braucht: Lager & Bestand", "Requires: warehouse & stock", "Nécessite : entrepôt & stock", "Requiere: almacén y existencias", "Requer: armazém e stock"], ["Alle Module aus – es bleibt der Kern.", "All modules off – only the core remains.", "Tous les modules désactivés – seule la base reste.", "Todos los módulos desactivados: queda el núcleo.", "Todos os módulos desligados – fica o núcleo."], ["Alle Module an (Großhandel bleibt in Vorbereitung aus).", "All modules on (wholesale stays off while in preparation).", "Tous les modules activés (la vente en gros reste désactivée, en préparation).", "Todos los módulos activados (la venta al por mayor sigue desactivada, en preparación).", "Todos os módulos ligados (a venda por grosso fica desligada, em preparação)."]].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v12.58 Einstellungen: Firma & Kasse, Lagerorte & Standorte, Versand */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Firma & Kasse', 'Company & POS', 'Entreprise & caisse', 'Empresa y caja', 'Empresa e caixa'],
    ['Lagerorte & Standorte', 'Storage locations & sites', 'Emplacements & sites', 'Ubicaciones y sedes', 'Localizações e locais'],
    ['Versanddienstleister', 'Shipping carriers', 'Transporteurs', 'Transportistas', 'Transportadoras'],
    ['DHL, UPS und DPD anbinden', 'Connect DHL, UPS and DPD', 'Connecter DHL, UPS et DPD', 'Conectar DHL, UPS y DPD', 'Ligar DHL, UPS e DPD'],
    ['DHL, UPS und DPD mit Zugangsdaten anbinden und die Verbindung testen. Dieselben Angaben stehen im Versand unter „Dienstleister“.', 'Connect DHL, UPS and DPD with your credentials and test the connection. The same details are under “Carriers” in Shipping.', 'Connectez DHL, UPS et DPD avec vos identifiants et testez la connexion. Les mêmes données figurent dans Expédition sous « Transporteurs ».', 'Conecte DHL, UPS y DPD con sus credenciales y pruebe la conexión. Los mismos datos están en Envíos, en «Transportistas».', 'Ligue DHL, UPS e DPD com as suas credenciais e teste a ligação. Os mesmos dados estão em Envios, em «Transportadoras».'],
    ['Zum Versand', 'Go to shipping', 'Vers l’expédition', 'Ir a envíos', 'Ir para envios']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Simuliert', 'Simulated', 'Simulé', 'Simulado', 'Simulado'],
    ['DHL-Sandbox (echt)', 'DHL sandbox (real)', 'Sandbox DHL (réelle)', 'Sandbox DHL (real)', 'Sandbox DHL (real)'],
    ['Anleitung', 'Guide', 'Guide', 'Guía', 'Guia'],
    ['Inaktiv', 'Inactive', 'Inactif', 'Inactivo', 'Inativo'],
    ['Inaktiv – steht im Versand nicht zur Auswahl', 'Inactive – not offered in Shipping', 'Inactif – non proposé dans Expédition', 'Inactivo – no se ofrece en Envíos', 'Inativo – não é oferecido em Envios'],
    ['DHL-Sandbox verbunden (echt)', 'DHL sandbox connected (real)', 'Sandbox DHL connectée (réelle)', 'Sandbox DHL conectada (real)', 'Sandbox DHL ligada (real)'],
    ['Verbindung wird getestet …', 'Testing connection …', 'Test de la connexion …', 'Probando conexión …', 'A testar a ligação …'],
    ['Die Kasse spricht über den Server-Baustein api/dhl.php mit der DHL Developer API (nur Sandbox). API-Key und Sandbox-Zugang stehen in api/dhl-konfig.php auf dem Webspace, nicht im Browser.', 'The POS talks to the DHL Developer API via the server module api/dhl.php (sandbox only). API key and sandbox account are in api/dhl-konfig.php on the web space, not in the browser.', 'La caisse communique avec l’API DHL Developer via le module serveur api/dhl.php (sandbox uniquement). La clé API et l’accès sandbox se trouvent dans api/dhl-konfig.php sur l’hébergement, pas dans le navigateur.', 'La caja se comunica con la API de DHL Developer mediante el módulo de servidor api/dhl.php (solo sandbox). La clave API y el acceso sandbox están en api/dhl-konfig.php en el alojamiento, no en el navegador.', 'A caixa comunica com a API DHL Developer através do módulo de servidor api/dhl.php (só sandbox). A chave API e o acesso sandbox estão em api/dhl-konfig.php no alojamento, não no navegador.'],
    ["Die Kasse ruft DHL, UPS und DPD nie direkt aus dem Browser auf. Der zykol-Server hält die Zugangsdaten verschlüsselt, holt die Tokens, erstellt Sendungen und Etiketten und fragt den Sendungsstatus ab. Im Prototyp sind UPS und DPD simuliert; DHL lässt sich mit „DHL-Sandbox (echt)“ über die DHL Developer API testen. Eingegebene Zugangsdaten werden nicht gespeichert.", "The till never calls DHL, UPS or DPD directly from the browser. The zykol server keeps the credentials encrypted, fetches tokens, creates shipments and labels and queries the tracking status. In the prototype UPS and DPD are simulated; DHL can be tested via the DHL Developer API with “DHL sandbox (real)”. Entered credentials are not stored.", "La caisse n’appelle jamais DHL, UPS ou DPD depuis le navigateur. Le serveur zykol conserve les identifiants chiffrés, obtient les jetons, crée envois et étiquettes et consulte le suivi. Dans le prototype, UPS et DPD sont simulés ; DHL peut être testé via l’API DHL Developer avec « Sandbox DHL (réelle) ». Les identifiants saisis ne sont pas enregistrés.", "La caja nunca llama a DHL, UPS o DPD desde el navegador. El servidor zykol guarda las credenciales cifradas, obtiene los tokens, crea envíos y etiquetas y consulta el seguimiento. En el prototipo UPS y DPD son simulados; DHL se puede probar con la API de DHL Developer mediante «Sandbox DHL (real)». Las credenciales no se guardan.", "A caixa nunca chama a DHL, UPS ou DPD a partir do navegador. O servidor zykol guarda as credenciais cifradas, obtém os tokens, cria envios e etiquetas e consulta o rastreio. No protótipo UPS e DPD são simulados; a DHL pode ser testada com a API DHL Developer através de «Sandbox DHL (real)». As credenciais não são guardadas."],
    ['Live-Versand ist im Prototyp gesperrt.', 'Live shipping is locked in the prototype.', 'L’expédition réelle est bloquée dans le prototype.', 'El envío real está bloqueado en el prototipo.', 'O envio real está bloqueado no protótipo.']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  D['Etikett wird bei der DHL-Sandbox angelegt …'] = {en: 'Creating label in the DHL sandbox …', fr: 'Création de l’étiquette dans la sandbox DHL …', es: 'Creando etiqueta en la sandbox de DHL …', pt: 'A criar etiqueta na sandbox DHL …'};
  [
    [/^DHL-Sandbox-Zugang geprüft \(echt\) · (.+)$/, {en: 'DHL sandbox access checked (real) · $1', fr: 'Accès sandbox DHL vérifié (réel) · $1', es: 'Acceso sandbox DHL comprobado (real) · $1', pt: 'Acesso sandbox DHL verificado (real) · $1'}],
    [/^DHL-Sandbox: (.+)$/, {en: 'DHL sandbox: $1', fr: 'Sandbox DHL : $1', es: 'Sandbox DHL: $1', pt: 'Sandbox DHL: $1'}],
    [/^DHL-Sandbox hat die Sendung (\S+) angelegt(.*)\. Das PDF ist zum Drucken geöffnet\.$/, {en: 'DHL sandbox created shipment $1$2. The PDF is open for printing.', fr: 'La sandbox DHL a créé l’envoi $1$2. Le PDF est ouvert pour l’impression.', es: 'La sandbox de DHL creó el envío $1$2. El PDF está abierto para imprimir.', pt: 'A sandbox DHL criou o envio $1$2. O PDF está aberto para impressão.'}],
    [/^DHL-Sandbox hat die Sendung (\S+) angelegt(.*)\. Mit „Etikett drucken“ das PDF von DHL öffnen\.$/, {en: 'DHL sandbox created shipment $1$2. Use “Print label” to open the PDF from DHL.', fr: 'La sandbox DHL a créé l’envoi $1$2. « Imprimer l’étiquette » ouvre le PDF de DHL.', es: 'La sandbox de DHL creó el envío $1$2. «Imprimir etiqueta» abre el PDF de DHL.', pt: 'A sandbox DHL criou o envio $1$2. «Imprimir etiqueta» abre o PDF da DHL.'}]
  ].forEach(function (m) { I.muster.push(m); });
})();

/* v12.59 DHL-Etikettformate */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Etikettformat (Original von DHL)', 'Label format (DHL original)', 'Format d’étiquette (original DHL)', 'Formato de etiqueta (original de DHL)', 'Formato da etiqueta (original DHL)'],
    ['DHL liefert das Etikett als PDF in diesem Format, die Kasse gibt es unverändert aus.', 'DHL delivers the label as a PDF in this format; the POS outputs it unchanged.', 'DHL fournit l’étiquette en PDF dans ce format ; la caisse l’imprime sans modification.', 'DHL entrega la etiqueta en PDF en este formato; la caja la emite sin cambios.', 'A DHL entrega a etiqueta em PDF neste formato; a caixa emite-a sem alterações.'],
    ['A4 Normalpapier', 'A4 plain paper', 'A4 papier normal', 'A4 papel normal', 'A4 papel normal'],
    ['Thermo 103 × 199 mm (910-300-610)', 'Thermal 103 × 199 mm (910-300-610)', 'Thermique 103 × 199 mm (910-300-610)', 'Térmica 103 × 199 mm (910-300-610)', 'Térmica 103 × 199 mm (910-300-610)'],
    ['Thermo 103 × 199 mm (910-300-600)', 'Thermal 103 × 199 mm (910-300-600)', 'Thermique 103 × 199 mm (910-300-600)', 'Térmica 103 × 199 mm (910-300-600)', 'Térmica 103 × 199 mm (910-300-600)'],
    ['Thermo 103 × 150 mm (910-300-410)', 'Thermal 103 × 150 mm (910-300-410)', 'Thermique 103 × 150 mm (910-300-410)', 'Térmica 103 × 150 mm (910-300-410)', 'Térmica 103 × 150 mm (910-300-410)'],
    ['Thermo 103 × 150 mm (910-300-400)', 'Thermal 103 × 150 mm (910-300-400)', 'Thermique 103 × 150 mm (910-300-400)', 'Térmica 103 × 150 mm (910-300-400)', 'Térmica 103 × 150 mm (910-300-400)'],
    ['Laser-Etikett (910-300-700)', 'Laser label (910-300-700)', 'Étiquette laser (910-300-700)', 'Etiqueta láser (910-300-700)', 'Etiqueta laser (910-300-700)'],
    ['Laser-Etikett (910-300-710)', 'Laser label (910-300-710)', 'Étiquette laser (910-300-710)', 'Etiqueta láser (910-300-710)', 'Etiqueta laser (910-300-710)'],
    ['Laser A6 (910-300-300)', 'Laser A6 (910-300-300)', 'Laser A6 (910-300-300)', 'Láser A6 (910-300-300)', 'Laser A6 (910-300-300)'],
    ['100 × 70 mm (nur Kleinpaket)', '100 × 70 mm (small parcel only)', '100 × 70 mm (petit colis uniquement)', '100 × 70 mm (solo paquete pequeño)', '100 × 70 mm (só pacote pequeno)']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Kleinpaket-Karton', 'Small parcel box', 'Carton petit colis', 'Caja de paquete pequeño', 'Caixa de pacote pequeno'],
    ['Nur bis 1 kg (DHL-Vorgabe)', 'Only up to 1 kg (DHL rule)', 'Jusqu’à 1 kg seulement (règle DHL)', 'Solo hasta 1 kg (norma DHL)', 'Só até 1 kg (regra DHL)'],
    ['Nur bis 35,3 × 25 × 8 cm – Verpackung „Kleinpaket-Karton“ oder „Versandtasche“ wählen', 'Only up to 35.3 × 25 × 8 cm – choose packaging “Small parcel box” or “Mailing bag”', 'Seulement jusqu’à 35,3 × 25 × 8 cm – choisir l’emballage « Carton petit colis » ou « Pochette d’expédition »', 'Solo hasta 35,3 × 25 × 8 cm – elija el embalaje «Caja de paquete pequeño» o «Bolsa de envío»', 'Só até 35,3 × 25 × 8 cm – escolha a embalagem «Caixa de pacote pequeno» ou «Saco de envio»']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  I.dict['DHL-Aufkleber A5 (910-300-700)'] = {en: 'DHL sticker A5 (910-300-700)', fr: 'Étiquette DHL A5 (910-300-700)', es: 'Etiqueta DHL A5 (910-300-700)', pt: 'Etiqueta DHL A5 (910-300-700)'};
})();
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  I.dict['Das DHL-PDF zu dieser Sendung ist nicht mehr da (z. B. nach dem Neuladen). Bitte Etikett stornieren und neu erstellen.'] = {en: 'The DHL PDF for this shipment is no longer available (e.g. after reloading). Please cancel the label and create it again.', fr: 'Le PDF DHL de cet envoi n’est plus disponible (p. ex. après rechargement). Annulez l’étiquette et recréez-la.', es: 'El PDF de DHL de este envío ya no está disponible (p. ej. tras recargar). Anule la etiqueta y vuelva a crearla.', pt: 'O PDF da DHL deste envio já não está disponível (p. ex. após recarregar). Anule a etiqueta e crie-a de novo.'};
})();

/* v12.60 Testetikett */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Testetikett erstellen', 'Create test label', 'Créer une étiquette test', 'Crear etiqueta de prueba', 'Criar etiqueta de teste'],
    ['Testetikett öffnen (PDF)', 'Open test label (PDF)', 'Ouvrir l’étiquette test (PDF)', 'Abrir etiqueta de prueba (PDF)', 'Abrir etiqueta de teste (PDF)'],
    ['Testetikett wird bei der DHL-Sandbox erstellt …', 'Creating test label in the DHL sandbox …', 'Création de l’étiquette test dans la sandbox DHL …', 'Creando etiqueta de prueba en la sandbox de DHL …', 'A criar etiqueta de teste na sandbox DHL …'],
    ['DHL-Testetikett', 'DHL test label', 'Étiquette test DHL', 'Etiqueta de prueba DHL', 'Etiqueta de teste DHL']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Testetikett (\S+) · Format (\S+) · bei DHL wieder storniert$/, {en: 'Test label $1 · format $2 · cancelled again at DHL', fr: 'Étiquette test $1 · format $2 · annulée chez DHL', es: 'Etiqueta de prueba $1 · formato $2 · anulada de nuevo en DHL', pt: 'Etiqueta de teste $1 · formato $2 · anulada de novo na DHL'}],
    [/^Testetikett (\S+) · Format (\S+)$/, {en: 'Test label $1 · format $2', fr: 'Étiquette test $1 · format $2', es: 'Etiqueta de prueba $1 · formato $2', pt: 'Etiqueta de teste $1 · formato $2'}],
    [/^DHL-Sandbox: kein Etikett erhalten$/, {en: 'DHL sandbox: no label received', fr: 'Sandbox DHL : aucune étiquette reçue', es: 'Sandbox de DHL: no se recibió etiqueta', pt: 'Sandbox DHL: nenhuma etiqueta recebida'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.66 – Kasse: freie Positionen, Retoure, Teilzahlung, Terminal/PayPal, Kunden-Archiv, Lieferadresse, Anfangsbestand
  [
    ['In den Warenkorb', 'Add to cart', 'Ajouter au panier', 'Añadir al carrito', 'Adicionar ao carrinho'],
    ['Anfangsbestand', 'Opening balance', 'Fonds de caisse initial', 'Saldo inicial', 'Saldo inicial'],
    ['Bargeld bei Kassenöffnung (€)', 'Cash at register opening (€)', 'Espèces à l’ouverture (€)', 'Efectivo al abrir la caja (€)', 'Dinheiro na abertura da caixa (€)'],
    ['Beim Abschluss festgehalten.', 'Recorded at closing.', 'Enregistré à la clôture.', 'Registrado en el cierre.', 'Registado no fecho.'],
    ['Übernommen aus dem Wechselgeld des letzten Abschlusses. Bei Abweichung hier den gezählten Betrag eintragen.', 'Taken from the change float of the last closing. If it differs, enter the counted amount here.', 'Repris du fonds de caisse de la dernière clôture. En cas d’écart, saisissez ici le montant compté.', 'Tomado del cambio del último cierre. Si no coincide, introduzca aquí el importe contado.', 'Retirado do troco do último fecho. Se for diferente, introduza aqui o valor contado.'],
    ['Retoure aktiv', 'Return active', 'Retour actif', 'Devolución activa', 'Devolução ativa'],
    ['Artikel antippen oder scannen: Sie werden zurückgenommen, der Betrag wird ausgezahlt und der Bestand zurückgebucht.', 'Tap or scan items: they are taken back, the amount is refunded and stock is booked back.', 'Touchez ou scannez les articles : ils sont repris, le montant est remboursé et le stock réintégré.', 'Toque o escanee artículos: se devuelven, se reembolsa el importe y se repone el stock.', 'Toque ou digitalize artigos: são devolvidos, o valor é reembolsado e o stock é reposto.'],
    ['Freie Position', 'Custom line', 'Ligne libre', 'Línea libre', 'Linha livre'],
    ['Betrag (€, brutto)', 'Amount (€, gross)', 'Montant (€, TTC)', 'Importe (€, bruto)', 'Valor (€, bruto)'],
    ['+ Freier Betrag', '+ Custom amount', '+ Montant libre', '+ Importe libre', '+ Valor livre'],
    ['Freier Betrag', 'Custom amount', 'Montant libre', 'Importe libre', 'Valor livre'],
    ['Freier Artikel', 'Custom item', 'Article libre', 'Artículo libre', 'Artigo livre'],
    ['Gutschein verkaufen', 'Sell gift voucher', 'Vendre un bon d’achat', 'Vender vale regalo', 'Vender vale-oferta'],
    ['Gutschein (Verkauf)', 'Voucher (sale)', 'Bon d’achat (vente)', 'Vale (venta)', 'Vale (venda)'],
    ['Dienstleistung', 'Service', 'Prestation', 'Servicio', 'Serviço'],
    ['Restzahlung', 'Final payment', 'Solde', 'Pago final', 'Pagamento final'],
    ['Rückgabe', 'Return', 'Retour', 'Devolución', 'Devolução'],
    ['Retoure', 'Return', 'Retour', 'Devolución', 'Devolução'],
    ['Retoure beenden', 'End return', 'Terminer le retour', 'Terminar devolución', 'Terminar devolução'],
    ['Verwerfen', 'Discard', 'Abandonner', 'Descartar', 'Descartar'],
    ['Warenkorb verwerfen?', 'Discard cart?', 'Abandonner le panier ?', '¿Descartar el carrito?', 'Descartar o carrinho?'],
    ['Alle Positionen, Notizen und der zugeordnete Kunde werden entfernt. Gebucht wird nichts.', 'All lines, notes and the assigned customer are removed. Nothing is booked.', 'Toutes les lignes, notes et le client associé sont supprimés. Rien n’est comptabilisé.', 'Se eliminan todas las líneas, notas y el cliente asignado. No se registra nada.', 'Todas as linhas, notas e o cliente atribuído são removidos. Nada é registado.'],
    ['Mehrzweckgutschein: Der Betrag wird erst bei der Einlösung als Umsatz versteuert. Der Gutscheincode steht auf dem Bon.', 'Multi-purpose voucher: the amount is taxed as revenue only when redeemed. The voucher code is printed on the receipt.', 'Bon polyvalent : le montant n’est imposé qu’à l’utilisation. Le code figure sur le ticket.', 'Vale polivalente: el importe tributa al canjearse. El código figura en el ticket.', 'Vale polivalente: o valor só é tributado no resgate. O código consta do talão.'],
    ['Für Artikel ohne Stammdaten, z. B. Einzelstücke, Gebühren oder Dienstleistungen.', 'For items without master data, e.g. one-offs, fees or services.', 'Pour les articles sans fiche, p. ex. pièces uniques, frais ou prestations.', 'Para artículos sin ficha, p. ej. piezas únicas, tasas o servicios.', 'Para artigos sem ficha, p. ex. peças únicas, taxas ou serviços.'],
    ['Gutschein, freier Betrag oder Dienstleistung', 'Voucher, custom amount or service', 'Bon, montant libre ou prestation', 'Vale, importe libre o servicio', 'Vale, valor livre ou serviço'],
    ['Ware zurücknehmen und auszahlen', 'Take back goods and refund', 'Reprendre la marchandise et rembourser', 'Recoger mercancía y reembolsar', 'Receber mercadoria e reembolsar'],
    ['Warenkorb leeren, ohne zu buchen', 'Empty cart without booking', 'Vider le panier sans comptabiliser', 'Vaciar el carrito sin registrar', 'Esvaziar o carrinho sem registar'],
    ['Bitte einen Betrag über 0 € eintragen.', 'Please enter an amount above €0.', 'Veuillez saisir un montant supérieur à 0 €.', 'Introduzca un importe superior a 0 €.', 'Introduza um valor superior a 0 €.'],
    ['Bitte eine Bezeichnung eintragen.', 'Please enter a description.', 'Veuillez saisir une désignation.', 'Introduzca una descripción.', 'Introduza uma designação.'],
    ['Freie Beträge brauchen das Recht „Preis manuell ändern“.', 'Custom amounts require the “Change price manually” permission.', 'Les montants libres nécessitent le droit « Modifier le prix manuellement ».', 'Los importes libres requieren el permiso «Cambiar precio manualmente».', 'Valores livres exigem a permissão «Alterar preço manualmente».'],
    ['Für Retouren fehlt das Recht „Storno / Retoure“.', 'Returns require the “Void / Return” permission.', 'Les retours nécessitent le droit « Annulation / Retour ».', 'Las devoluciones requieren el permiso «Anulación / Devolución».', 'As devoluções exigem a permissão «Anulação / Devolução».'],
    ['Für Storno fehlt das Recht „Storno / Retoure“.', 'Voiding requires the “Void / Return” permission.', 'L’annulation nécessite le droit « Annulation / Retour ».', 'La anulación requiere el permiso «Anulación / Devolución».', 'A anulação exige a permissão «Anulação / Devolução».'],
    ['Warengruppen:', 'Product groups:', 'Groupes d’articles :', 'Grupos de artículos:', 'Grupos de artigos:'],
    ['Filter entfernen', 'Remove filter', 'Retirer le filtre', 'Quitar filtro', 'Remover filtro'],
    ['Nasenklammer', 'Nose clip', 'Pince-nez', 'Pinza nasal', 'Mola nasal'],
    ['Auszuzahlen', 'To refund', 'À rembourser', 'A reembolsar', 'A reembolsar'],
    ['Teilbetrag', 'Partial amount', 'Montant partiel', 'Importe parcial', 'Valor parcial'],
    ['Nur einen Teil mit dieser Zahlart zahlen (€, optional)', 'Pay only part with this method (€, optional)', 'Payer seulement une partie avec ce moyen (€, facultatif)', 'Pagar solo una parte con este método (€, opcional)', 'Pagar só uma parte com este método (€, opcional)'],
    ['Leer lassen, um den ganzen Betrag zu zahlen.', 'Leave empty to pay the full amount.', 'Laisser vide pour payer le montant total.', 'Déjelo vacío para pagar el importe total.', 'Deixe vazio para pagar o valor total.'],
    ['Bargeldauszahlung (Cashback, €)', 'Cash withdrawal (cashback, €)', 'Retrait d’espèces (cashback, €)', 'Retirada de efectivo (cashback, €)', 'Levantamento de dinheiro (cashback, €)'],
    ['Kunde möchte Bargeld abheben? Betrag eintragen (höchstens 200 €).', 'Customer wants cash? Enter the amount (max. €200).', 'Le client veut des espèces ? Saisissez le montant (200 € max.).', '¿El cliente quiere efectivo? Introduzca el importe (máx. 200 €).', 'O cliente quer dinheiro? Introduza o valor (máx. 200 €).'],
    ['Höchstens 200 € Bargeld pro Zahlung.', 'At most €200 cash per payment.', '200 € d’espèces maximum par paiement.', 'Máximo 200 € de efectivo por pago.', 'Máximo 200 € em dinheiro por pagamento.'],
    ['Kartenterminal', 'Card terminal', 'Terminal de paiement', 'Terminal de tarjetas', 'Terminal de cartões'],
    ['Terminal verbunden', 'Terminal connected', 'Terminal connecté', 'Terminal conectado', 'Terminal ligado'],
    ['Karte vorhalten oder stecken', 'Tap or insert card', 'Présenter ou insérer la carte', 'Acerque o inserte la tarjeta', 'Aproxime ou insira o cartão'],
    ['Karte vorhalten, stecken oder Handy auflegen', 'Tap, insert card or hold phone', 'Présenter, insérer la carte ou poser le téléphone', 'Acerque, inserte la tarjeta o el móvil', 'Aproxime, insira o cartão ou o telemóvel'],
    ['Zahlung genehmigt', 'Payment approved', 'Paiement accepté', 'Pago aprobado', 'Pagamento aprovado'],
    ['Gutschrift bestätigt', 'Refund confirmed', 'Remboursement confirmé', 'Reembolso confirmado', 'Reembolso confirmado'],
    ['Zahlung am Terminal starten', 'Start payment on terminal', 'Lancer le paiement sur le terminal', 'Iniciar pago en el terminal', 'Iniciar pagamento no terminal'],
    ['Am Terminal abbrechen', 'Cancel on terminal', 'Annuler sur le terminal', 'Cancelar en el terminal', 'Cancelar no terminal'],
    ['Terminal hat bestätigt – jetzt abschließen.', 'Terminal confirmed – complete now.', 'Le terminal a confirmé – finalisez maintenant.', 'El terminal ha confirmado: finalice ahora.', 'O terminal confirmou – conclua agora.'],
    ['Zahlung eingegangen', 'Payment received', 'Paiement reçu', 'Pago recibido', 'Pagamento recebido'],
    ['Warte auf Bestätigung in der App …', 'Waiting for confirmation in the app …', 'En attente de confirmation dans l’app …', 'Esperando confirmación en la app …', 'A aguardar confirmação na app …'],
    ['Noch keine Zahlung eingegangen', 'No payment received yet', 'Aucun paiement reçu', 'Aún no se ha recibido el pago', 'Ainda não foi recebido pagamento'],
    ['Zahlungseingang prüfen', 'Check payment', 'Vérifier le paiement', 'Comprobar pago', 'Verificar pagamento'],
    ['Erstatten', 'Refund', 'Rembourser', 'Reembolsar', 'Reembolsar'],
    ['Teilbetrag buchen', 'Book partial amount', 'Enregistrer le montant partiel', 'Registrar importe parcial', 'Registar valor parcial'],
    ['Bar auszahlen', 'Pay out in cash', 'Rembourser en espèces', 'Pagar en efectivo', 'Pagar em dinheiro'],
    ['Gutschrift auf die Karte', 'Refund to card', 'Remboursement sur la carte', 'Abono en la tarjeta', 'Reembolso no cartão'],
    ['Über PayPal erstatten', 'Refund via PayPal', 'Rembourser via PayPal', 'Reembolsar por PayPal', 'Reembolsar via PayPal'],
    ['Als Gutschein auszahlen', 'Refund as voucher', 'Rembourser en bon d’achat', 'Reembolsar como vale', 'Reembolsar como vale'],
    ['Betrag erstatten', 'Refund amount', 'Rembourser le montant', 'Reembolsar importe', 'Reembolsar valor'],
    ['Anzahlung erhalten', 'Deposit received', 'Acompte reçu', 'Anticipo recibido', 'Sinal recebido'],
    ['Legt den Bestellbeleg ab und kassiert an der Kasse nur die Anzahlung. Den Rest kassieren Sie später unter „Bestellungen“.', 'Files the order slip and charges only the deposit at the register. Collect the rest later under “Orders”.', 'Classe le bon de commande et n’encaisse que l’acompte. Encaissez le solde plus tard sous « Commandes ».', 'Archiva el comprobante y cobra solo el anticipo. Cobre el resto más tarde en «Pedidos».', 'Arquiva a nota de encomenda e cobra só o sinal. Cobre o resto mais tarde em «Encomendas».'],
    ['Rechnungsadresse', 'Billing address', 'Adresse de facturation', 'Dirección de facturación', 'Morada de faturação'],
    ['Lieferadresse', 'Delivery address', 'Adresse de livraison', 'Dirección de entrega', 'Morada de entrega'],
    ['Versandadresse', 'Shipping address', 'Adresse d’expédition', 'Dirección de envío', 'Morada de envio'],
    ['wie Rechnungsadresse', 'same as billing address', 'identique à l’adresse de facturation', 'igual que la de facturación', 'igual à de faturação'],
    ['Lieferadresse (falls abweichend): Name', 'Delivery address (if different): name', 'Adresse de livraison (si différente) : nom', 'Dirección de entrega (si es distinta): nombre', 'Morada de entrega (se diferente): nome'],
    ['Lieferadresse: Straße und Hausnummer', 'Delivery address: street and number', 'Adresse de livraison : rue et numéro', 'Dirección de entrega: calle y número', 'Morada de entrega: rua e número'],
    ['Lieferadresse: PLZ / Ort', 'Delivery address: postcode / city', 'Adresse de livraison : code postal / ville', 'Dirección de entrega: CP / ciudad', 'Morada de entrega: código postal / localidade'],
    ['leer = wie Rechnungsadresse', 'empty = same as billing address', 'vide = adresse de facturation', 'vacío = la de facturación', 'vazio = morada de faturação'],
    ['Name, Straße und Hausnummer, PLZ Ort', 'Name, street and number, postcode city', 'Nom, rue et numéro, code postal ville', 'Nombre, calle y número, CP ciudad', 'Nome, rua e número, código postal localidade'],
    ['Nur nötig, wenn nicht an die Rechnungsadresse geliefert wird.', 'Only needed if not delivered to the billing address.', 'Uniquement si la livraison ne se fait pas à l’adresse de facturation.', 'Solo si no se entrega en la dirección de facturación.', 'Só se a entrega não for na morada de faturação.'],
    ['Archivieren', 'Archive', 'Archiver', 'Archivar', 'Arquivar'],
    ['Aus dem Archiv holen', 'Restore from archive', 'Restaurer depuis l’archive', 'Recuperar del archivo', 'Recuperar do arquivo'],
    ['Kunde archivieren?', 'Archive customer?', 'Archiver le client ?', '¿Archivar cliente?', 'Arquivar cliente?'],
    ['Kunde endgültig löschen?', 'Delete customer permanently?', 'Supprimer définitivement le client ?', '¿Eliminar cliente definitivamente?', 'Eliminar cliente definitivamente?'],
    ['Archiviert – erscheint nicht mehr in der Kundensuche an der Kasse.', 'Archived – no longer appears in the customer search at the register.', 'Archivé – n’apparaît plus dans la recherche client à la caisse.', 'Archivado: ya no aparece en la búsqueda de clientes de la caja.', 'Arquivado – já não aparece na pesquisa de clientes da caixa.'],
    ['Löschen nicht möglich: Es gibt Belege zu diesem Kunden. Bitte archivieren.', 'Cannot delete: there are receipts for this customer. Please archive instead.', 'Suppression impossible : des pièces existent pour ce client. Veuillez archiver.', 'No se puede eliminar: hay comprobantes de este cliente. Archívelo.', 'Não é possível eliminar: existem documentos deste cliente. Arquive-o.']
  ].forEach(function (r) { D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Archiv \((\d+)\)$/, {en: 'Archive ($1)', fr: 'Archive ($1)', es: 'Archivo ($1)', pt: 'Arquivo ($1)'}],
    [/^Geschenkgutschein (\S+)$/, {en: 'Gift voucher $1', fr: 'Bon cadeau $1', es: 'Vale regalo $1', pt: 'Vale-oferta $1'}],
    [/^Anzahlung Bestellbeleg (\S+)$/, {en: 'Deposit order slip $1', fr: 'Acompte bon de commande $1', es: 'Anticipo pedido $1', pt: 'Sinal encomenda $1'}],
    [/^Restzahlung Bestellbeleg (\S+)$/, {en: 'Final payment order slip $1', fr: 'Solde bon de commande $1', es: 'Pago final pedido $1', pt: 'Pagamento final encomenda $1'}],
    [/^Restzahlung (.+) an der Kasse kassieren$/, {en: 'Collect final payment $1 at the register', fr: 'Encaisser le solde $1 à la caisse', es: 'Cobrar pago final $1 en caja', pt: 'Cobrar pagamento final $1 na caixa'}],
    [/^Ablegen & Anzahlung (.+) kassieren$/, {en: 'File & collect deposit $1', fr: 'Classer & encaisser l’acompte $1', es: 'Archivar y cobrar anticipo $1', pt: 'Arquivar e cobrar sinal $1'}],
    [/^Betrag am Terminal (.+)$/, {en: 'Amount on terminal $1', fr: 'Montant au terminal $1', es: 'Importe en el terminal $1', pt: 'Valor no terminal $1'}],
    [/^Gutschrift ([\d.,]+ €)$/, {en: 'Refund $1', fr: 'Remboursement $1', es: 'Reembolso $1', pt: 'Reembolso $1'}],
    [/^Teilzahlung: (.+) jetzt, (.+) danach mit einer weiteren Zahlart\.$/, {en: 'Partial payment: $1 now, $2 afterwards with another method.', fr: 'Paiement partiel : $1 maintenant, $2 ensuite avec un autre moyen.', es: 'Pago parcial: $1 ahora, $2 después con otro método.', pt: 'Pagamento parcial: $1 agora, $2 depois com outro método.'}],
    [/^Retoure: (.+) an den Kunden erstatten\. Der Bestand wird zurückgebucht\.$/, {en: 'Return: refund $1 to the customer. Stock is booked back.', fr: 'Retour : rembourser $1 au client. Le stock est réintégré.', es: 'Devolución: reembolsar $1 al cliente. Se repone el stock.', pt: 'Devolução: reembolsar $1 ao cliente. O stock é reposto.'}],
    [/^Kunde scannt den Code mit der PayPal-App und bestätigt (.+)\.$/, {en: 'Customer scans the code with the PayPal app and confirms $1.', fr: 'Le client scanne le code avec l’app PayPal et confirme $1.', es: 'El cliente escanea el código con la app de PayPal y confirma $1.', pt: 'O cliente lê o código com a app PayPal e confirma $1.'}],
    [/^Warengruppe: (.+) ×$/, {en: 'Product group: §1 ×', fr: 'Groupe : §1 ×', es: 'Grupo: §1 ×', pt: 'Grupo: §1 ×'}],
    [/^Bereits bezahlt: (.+) · Rest (.+)$/, {en: 'Already paid: $1 · balance $2', fr: 'Déjà payé : $1 · reste $2', es: 'Ya pagado: $1 · resto $2', pt: 'Já pago: $1 · restante $2'}],
    [/^Gesamt (.+) · bereits bezahlt: (.+)$/, {en: 'Total $1 · already paid: $2', fr: 'Total $1 · déjà payé : $2', es: 'Total $1 · ya pagado: $2', pt: 'Total $1 · já pago: $2'}],
    [/^Terminal belastet (.+) · (.+) bar an den Kunden auszahlen\.$/, {en: 'Terminal charges $1 · pay $2 cash to the customer.', fr: 'Le terminal débite $1 · remettre $2 en espèces au client.', es: 'El terminal cobra $1 · entregar $2 en efectivo al cliente.', pt: 'O terminal cobra $1 · entregar $2 em dinheiro ao cliente.'}],
    [/^Teilzahlung (\S+) (.+) erfasst – Rest (.+) mit einer weiteren Zahlart kassieren\.$/, {en: 'Partial payment §1 $2 recorded – collect the balance $3 with another method.', fr: 'Paiement partiel §1 $2 enregistré – encaisser le reste $3 avec un autre moyen.', es: 'Pago parcial §1 $2 registrado: cobre el resto $3 con otro método.', pt: 'Pagamento parcial §1 $2 registado – cobre o restante $3 com outro método.'}],
    [/^Bei der Kassenöffnung eingetragen \(Wechselgeld vom Vortag: (.+)\)\.$/, {en: 'Entered at register opening (previous day’s float: $1).', fr: 'Saisi à l’ouverture (fonds de la veille : $1).', es: 'Introducido al abrir la caja (cambio del día anterior: $1).', pt: 'Introduzido na abertura (troco do dia anterior: $1).'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.67 – OP-Liste, Versand (Picker, Pickliste, eigene Auslieferung), Kundenbestellungen (Vorgang), Artikel „Lieferung“
  [
    ['Offene Posten', 'Open items', 'Postes ouverts', 'Partidas abiertas', 'Partidas em aberto'],
    ['OP-Liste', 'Open items', 'Postes ouverts', 'Partidas abiertas', 'Partidas em aberto'],
    ['Buchhaltung', 'Accounting', 'Comptabilité', 'Contabilidad', 'Contabilidade'],
    ['Offene Rechnungen mit Fälligkeit, Mahnstufe und Zahlungseingang.', 'Open invoices with due date, dunning level and payment receipt.', 'Factures ouvertes avec échéance, niveau de relance et encaissement.', 'Facturas abiertas con vencimiento, nivel de reclamación y cobro.', 'Faturas em aberto com vencimento, nível de cobrança e recebimento.'],
    ['OP-Liste als CSV', 'Open items as CSV', 'Postes ouverts en CSV', 'Partidas abiertas en CSV', 'Partidas em aberto em CSV'],
    ['Summe offen', 'Total open', 'Total ouvert', 'Total abierto', 'Total em aberto'],
    ['Davon überfällig', 'Of which overdue', 'Dont en retard', 'De ello vencido', 'Dos quais vencidos'],
    ['Ø Tage überfällig', 'Avg. days overdue', 'Jours de retard (moy.)', 'Días de retraso (media)', 'Dias de atraso (média)'],
    ['nur überfällige', 'overdue only', 'en retard uniquement', 'solo vencidas', 'só vencidas'],
    ['offene Rechnungen', 'open invoices', 'factures ouvertes', 'facturas abiertas', 'faturas em aberto'],
    ['Rechnung, Kunde oder Kundennummer', 'Invoice, customer or customer number', 'Facture, client ou numéro client', 'Factura, cliente o número de cliente', 'Fatura, cliente ou número de cliente'],
    ['Zahlung erfasst', 'Payment received', 'Paiement reçu', 'Pago recibido', 'Pagamento recebido'],
    ['Erinnerung drucken', 'Print reminder', 'Imprimer le rappel', 'Imprimir recordatorio', 'Imprimir lembrete'],
    ['1. Mahnung drucken', 'Print 1st dunning letter', 'Imprimer la 1re relance', 'Imprimir 1.ª reclamación', 'Imprimir 1.ª cobrança'],
    ['2. Mahnung drucken', 'Print 2nd dunning letter', 'Imprimer la 2e relance', 'Imprimir 2.ª reclamación', 'Imprimir 2.ª cobrança'],
    ['Letzte Mahnung drucken', 'Print final notice', 'Imprimer la dernière relance', 'Imprimir último aviso', 'Imprimir último aviso'],
    ['1. Mahnung fällig', '1st dunning due', '1re relance à envoyer', '1.ª reclamación pendiente', '1.ª cobrança pendente'],
    ['2. Mahnung fällig', '2nd dunning due', '2e relance à envoyer', '2.ª reclamación pendiente', '2.ª cobrança pendente'],
    ['Letzte Mahnung fällig', 'Final notice due', 'Dernière relance à envoyer', 'Último aviso pendiente', 'Último aviso pendente'],
    ['keine Mahnung', 'no dunning', 'aucune relance', 'sin reclamación', 'sem cobrança'],
    ['Keine offenen Posten.', 'No open items.', 'Aucun poste ouvert.', 'No hay partidas abiertas.', 'Sem partidas em aberto.'],
    ['Heute fällig', 'Due today', 'Échéance aujourd’hui', 'Vence hoy', 'Vence hoje'],
    ['Zahlungseingänge erfassen Filialleitung oder Admin (Recht „Transaktionsstatus ändern“).', 'Payments are recorded by the store manager or admin (“Change transaction status” permission).', 'Les encaissements sont saisis par le responsable ou l’admin (droit « Modifier le statut »).', 'Los cobros los registra el encargado o el admin (permiso «Cambiar estado»).', 'Os recebimentos são registados pelo gerente ou admin (permissão «Alterar estado»).'],
    ['Wer pickt?', 'Who picks?', 'Qui prépare ?', '¿Quién prepara?', 'Quem separa?'],
    ['Ich übernehme', 'I’ll take it', 'Je m’en charge', 'Me encargo yo', 'Fico com este'],
    ['— niemand zugewiesen —', '— not assigned —', '— non attribué —', '— sin asignar —', '— não atribuído —'],
    ['Noch nicht gepickt', 'Not picked yet', 'Pas encore préparé', 'Aún no preparado', 'Ainda não separado'],
    ['Pickliste drucken / PDF', 'Print pick list / PDF', 'Imprimer la liste de préparation / PDF', 'Imprimir lista de picking / PDF', 'Imprimir lista de separação / PDF'],
    ['Selbst ausliefern', 'Deliver ourselves', 'Livrer nous-mêmes', 'Entregar nosotros', 'Entregar nós mesmos'],
    ['Als ausgeliefert markieren', 'Mark as delivered', 'Marquer comme livré', 'Marcar como entregado', 'Marcar como entregue'],
    ['Eigene Auslieferung', 'Own delivery', 'Livraison propre', 'Entrega propia', 'Entrega própria'],
    ['eigene Auslieferung', 'own delivery', 'livraison propre', 'entrega propia', 'entrega própria'],
    ['Bootsverpackung (eigene Auslieferung)', 'Boat packaging (own delivery)', 'Emballage bateau (livraison propre)', 'Embalaje de barco (entrega propia)', 'Embalagem de barco (entrega própria)'],
    ['Zu groß für DHL, UPS und DPD. Boote liefern wir selbst aus oder sie werden abgeholt.', 'Too large for DHL, UPS and DPD. We deliver boats ourselves or they are collected.', 'Trop grand pour DHL, UPS et DPD. Nous livrons les bateaux nous-mêmes ou ils sont retirés.', 'Demasiado grande para DHL, UPS y DPD. Los barcos los entregamos nosotros o se recogen.', 'Demasiado grande para DHL, UPS e DPD. Os barcos são entregues por nós ou levantados.'],
    ['VORGANG', 'PROCESS', 'DOSSIER', 'PROCESO', 'PROCESSO'],
    ['Bedarf', 'Requirement', 'Besoin', 'Necesidad', 'Necessidade'],
    ['nicht angefordert', 'not requested', 'non demandé', 'no solicitado', 'não pedido'],
    ['noch kein Auftrag', 'no order yet', 'pas encore d’ordre', 'aún sin orden', 'ainda sem ordem'],
    ['noch keine', 'none yet', 'pas encore', 'aún ninguna', 'ainda nenhuma'],
    ['auf Rechnung', 'on invoice', 'sur facture', 'a factura', 'por fatura'],
    ['abholbereit', 'ready for pickup', 'prêt à retirer', 'listo para recoger', 'pronto para levantar'],
    ['übergeben', 'handed over', 'remis', 'entregado', 'entregue'],
    ['Bedarf anfordern', 'Request stock', 'Demander le réapprovisionnement', 'Solicitar reposición', 'Pedir reposição'],
    ['Lieferauftrag anlegen', 'Create delivery order', 'Créer un ordre de livraison', 'Crear orden de entrega', 'Criar ordem de entrega'],
    ['Versandauftrag anlegen', 'Create shipping order', 'Créer un ordre d’expédition', 'Crear orden de envío', 'Criar ordem de envio'],
    ['Rechnungsentwurf', 'Draft invoice', 'Projet de facture', 'Borrador de factura', 'Rascunho de fatura'],
    ['Rechnung ansehen', 'View invoice', 'Voir la facture', 'Ver factura', 'Ver fatura'],
    ['Ändern', 'Edit', 'Modifier', 'Modificar', 'Alterar'],
    ['Stornieren', 'Cancel', 'Annuler', 'Anular', 'Anular'],
    ['Jede Zahlung', 'Any payment', 'Tout paiement', 'Cualquier pago', 'Qualquer pagamento'],
    ['Lieferkosten (€)', 'Delivery costs (€)', 'Frais de livraison (€)', 'Gastos de entrega (€)', 'Custos de entrega (€)'],
    ['Versandkosten (€)', 'Shipping costs (€)', 'Frais d’expédition (€)', 'Gastos de envío (€)', 'Custos de envio (€)'],
    ['Preis frei', 'Price on entry', 'Prix libre', 'Precio libre', 'Preço livre'],
    ['Lieferung', 'Delivery', 'Livraison', 'Entrega', 'Entrega'],
    ['Auslieferung durch uns, z. B. für Boote. Preis je nach Entfernung und Aufwand eintragen.', 'Delivered by us, e.g. boats. Enter the price based on distance and effort.', 'Livraison par nos soins, p. ex. bateaux. Saisir le prix selon la distance et l’effort.', 'Entrega propia, p. ej. barcos. Introduzca el precio según distancia y esfuerzo.', 'Entrega por nós, p. ex. barcos. Introduza o preço conforme distância e esforço.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(Alle|Noch nicht fällig|Überfällig|Mahnung fällig) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}],
    [/^(Offen|Anzahlung|Bezahlt|Rechnung) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}],
    [/^(\d+) Posten · (.+)$/, {en: '$1 items · $2', fr: '$1 postes · $2', es: '$1 partidas · $2', pt: '$1 partidas · $2'}],
    [/^Überfällig seit (\d+) Tag(en)?$/, {en: 'Overdue for $1 days', fr: 'En retard depuis $1 jours', es: 'Vencida hace $1 días', pt: 'Vencida há $1 dias'}],
    [/^Fällig in (\d+) Tag(en)?$/, {en: 'Due in $1 days', fr: 'Échéance dans $1 jours', es: 'Vence en $1 días', pt: 'Vence em $1 dias'}],
    [/^Rechnung vom (\S+) · fällig (\S+) · (\d+) Tage Ziel$/, {en: 'Invoice of $1 · due $2 · $3 days terms', fr: 'Facture du $1 · échéance $2 · $3 jours', es: 'Factura del $1 · vence $2 · $3 días', pt: 'Fatura de $1 · vence $2 · $3 dias'}],
    [/^(.+) gedruckt am (\S+)$/, {en: '§1 printed on $2', fr: '§1 imprimée le $2', es: '§1 impresa el $2', pt: '§1 impressa em $2'}],
    [/^Zahlung für (\S+) erfassen\?$/, {en: 'Record payment for $1?', fr: 'Enregistrer le paiement de $1 ?', es: '¿Registrar el pago de $1?', pt: 'Registar o pagamento de $1?'}],
    [/^(\d+) Rechnung(en)?$/, {en: '$1 invoices', fr: '$1 factures', es: '$1 facturas', pt: '$1 faturas'}],
    [/^Gepickt: (.+)$/, {en: 'Picked: $1', fr: 'Préparé : $1', es: 'Preparado: $1', pt: 'Separado: $1'}],
    [/^Gepackt: (.+)$/, {en: 'Packed: $1', fr: 'Emballé : $1', es: 'Embalado: $1', pt: 'Embalado: $1'}],
    [/^Picker: (.+)$/, {en: 'Picker: $1', fr: 'Préparateur : $1', es: 'Preparador: $1', pt: 'Separador: $1'}],
    [/^Zur Bestellung (\S+)$/, {en: 'To order $1', fr: 'Vers la commande $1', es: 'Al pedido $1', pt: 'Para a encomenda $1'}],
    [/^Zum Auftrag (\S+)$/, {en: 'To order $1', fr: 'Vers l’ordre $1', es: 'A la orden $1', pt: 'Para a ordem $1'}],
    [/^Mir zugewiesen \((\d+)\)$/, {en: 'Assigned to me ($1)', fr: 'Attribués à moi ($1)', es: 'Asignados a mí ($1)', pt: 'Atribuídos a mim ($1)'}],
    [/^Bestellung (\S+) stornieren\?$/, {en: 'Cancel order $1?', fr: 'Annuler la commande $1 ?', es: '¿Anular el pedido $1?', pt: 'Anular a encomenda $1?'}],
    [/^(V-\d+) · (.+)$/, {en: '$1 · §2', fr: '$1 · §2', es: '$1 · §2', pt: '$1 · §2'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.68 – Varianten, Zusatzbedarf, Umlagerung, Lieferanten-Kontakte, Auftragsbestätigung
  [
    ['Varianten', 'Variants', 'Variantes', 'Variantes', 'Variantes'],
    ['Farben', 'Colours', 'Couleurs', 'Colores', 'Cores'],
    ['Größen', 'Sizes', 'Tailles', 'Tallas', 'Tamanhos'],
    ['Neue Farbe', 'New colour', 'Nouvelle couleur', 'Nuevo color', 'Nova cor'],
    ['Neue Größe', 'New size', 'Nouvelle taille', 'Nueva talla', 'Novo tamanho'],
    ['Variante', 'Variant', 'Variante', 'Variante', 'Variante'],
    ['Lagerplatz', 'Storage location', 'Emplacement', 'Ubicación', 'Localização'],
    ['Einheitsausführung. Mit einer zweiten Farbe oder Größe entstehen Varianten mit eigenem Bestand und Lagerplatz.', 'Single version. A second colour or size creates variants with their own stock and location.', 'Version unique. Une deuxième couleur ou taille crée des variantes avec leur propre stock et emplacement.', 'Versión única. Un segundo color o talla crea variantes con stock y ubicación propios.', 'Versão única. Uma segunda cor ou tamanho cria variantes com stock e localização próprios.'],
    ['Zusatzbedarf', 'Add-on items', 'Articles complémentaires', 'Artículos complementarios', 'Artigos complementares'],
    ['Artikel, die oft dazugehören. Die Kasse schlägt sie beim Verkauf vor.', 'Items that often go with it. The register suggests them at checkout.', 'Articles souvent associés. La caisse les propose à la vente.', 'Artículos que suelen acompañarlo. La caja los sugiere en la venta.', 'Artigos que costumam acompanhar. A caixa sugere-os na venda.'],
    ['+ Artikel als Zusatzbedarf verknüpfen …', '+ Link item as add-on …', '+ Lier un article complémentaire …', '+ Vincular artículo complementario …', '+ Ligar artigo complementar …'],
    ['Nachbestellen beim Lieferanten', 'Reorder from supplier', 'Recommander chez le fournisseur', 'Volver a pedir al proveedor', 'Encomendar de novo ao fornecedor'],
    ['Dazu?', 'Add?', 'En plus ?', '¿Añadir?', 'Juntar?'],
    ['Bestellvorschlag', 'Order proposal', 'Proposition de commande', 'Propuesta de pedido', 'Proposta de encomenda'],
    ['Umlagerung', 'Transfer', 'Transfert', 'Traslado', 'Transferência'],
    ['Neuer Umlagerungsauftrag', 'New transfer order', 'Nouvel ordre de transfert', 'Nueva orden de traslado', 'Nova ordem de transferência'],
    ['Umlagerungsaufträge', 'Transfer orders', 'Ordres de transfert', 'Órdenes de traslado', 'Ordens de transferência'],
    ['— Artikel wählen —', '— Choose item —', '— Choisir un article —', '— Elegir artículo —', '— Escolher artigo —'],
    ['ohne Variante', 'no variant', 'sans variante', 'sin variante', 'sem variante'],
    ['— von Lagerort —', '— from location —', '— depuis l’emplacement —', '— desde ubicación —', '— da localização —'],
    ['— nach Lagerort —', '— to location —', '— vers l’emplacement —', '— a ubicación —', '— para a localização —'],
    ['Von', 'From', 'De', 'Desde', 'De'],
    ['Nach', 'To', 'Vers', 'A', 'Para'],
    ['z. B. für die Regatta am Wochenende', 'e.g. for the regatta this weekend', 'p. ex. pour la régate du week-end', 'p. ej. para la regata del fin de semana', 'p. ex. para a regata do fim de semana'],
    ['Auftrag anlegen', 'Create order', 'Créer l’ordre', 'Crear orden', 'Criar ordem'],
    ['Ware ist unterwegs', 'Goods in transit', 'Marchandise en route', 'Mercancía en camino', 'Mercadoria a caminho'],
    ['Eingelagert buchen', 'Book as stored', 'Enregistrer l’entrée', 'Registrar almacenado', 'Registar armazenado'],
    ['Angelegt', 'Created', 'Créé', 'Creado', 'Criado'],
    ['Unterwegs', 'In transit', 'En route', 'En camino', 'A caminho'],
    ['Eingelagert', 'Stored', 'Stocké', 'Almacenado', 'Armazenado'],
    ['Bitte einen Artikel wählen.', 'Please choose an item.', 'Veuillez choisir un article.', 'Elija un artículo.', 'Escolha um artigo.'],
    ['Bitte zwei verschiedene Lagerorte wählen.', 'Please choose two different locations.', 'Veuillez choisir deux emplacements différents.', 'Elija dos ubicaciones distintas.', 'Escolha duas localizações diferentes.'],
    ['Ansprechpartner', 'Contacts', 'Interlocuteurs', 'Contactos', 'Contactos'],
    ['+ Kontakt', '+ Contact', '+ Contact', '+ Contacto', '+ Contacto'],
    ['Funktion', 'Role', 'Fonction', 'Cargo', 'Função'],
    ['Hauptkontakt', 'Main contact', 'Contact principal', 'Contacto principal', 'Contacto principal'],
    ['Kontakt entfernen', 'Remove contact', 'Supprimer le contact', 'Quitar contacto', 'Remover contacto'],
    ['Neue Bestellung', 'New order', 'Nouvelle commande', 'Nuevo pedido', 'Nova encomenda'],
    ['Noch keine Bestellung bei diesem Lieferanten.', 'No orders with this supplier yet.', 'Aucune commande chez ce fournisseur.', 'Aún no hay pedidos a este proveedor.', 'Ainda sem encomendas a este fornecedor.'],
    ['Im Sortiment suchen: Name, Artikelnummer, Warengruppe', 'Search range: name, item number, product group', 'Rechercher : nom, référence, groupe', 'Buscar: nombre, referencia, grupo', 'Pesquisar: nome, referência, grupo'],
    ['Liefertermin', 'Delivery date', 'Date de livraison', 'Fecha de entrega', 'Data de entrega'],
    ['Auftragsbestätigung erfassen', 'Record order confirmation', 'Saisir la confirmation de commande', 'Registrar confirmación de pedido', 'Registar confirmação de encomenda'],
    ['AB-Nummer des Lieferanten', 'Supplier confirmation no.', 'N° de confirmation fournisseur', 'N.º de confirmación del proveedor', 'N.º de confirmação do fornecedor'],
    ['Bestätigter Liefertermin', 'Confirmed delivery date', 'Date de livraison confirmée', 'Fecha de entrega confirmada', 'Data de entrega confirmada'],
    ['z. B. Farbe Rot erst KW 3', 'e.g. red only in week 3', 'p. ex. rouge seulement semaine 3', 'p. ej. rojo solo semana 3', 'p. ex. vermelho só na semana 3'],
    ['Bestätigung speichern', 'Save confirmation', 'Enregistrer la confirmation', 'Guardar confirmación', 'Guardar confirmação'],
    ['je Variante ↓', 'per variant ↓', 'par variante ↓', 'por variante ↓', 'por variante ↓']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Summe der Varianten (\d+) Stück$/, {en: 'Variants total $1 pcs', fr: 'Total des variantes $1 pièces', es: 'Total de variantes $1 uds.', pt: 'Total das variantes $1 un.'}],
    [/^Summe der Varianten (\d+) Stück · Gesamtbestand (\d+) Stück \(Rest ohne Zuordnung, z\. B\. aus Buchungen ohne Variante\)$/, {en: 'Variants total $1 pcs · total stock $2 pcs (rest unassigned)', fr: 'Total des variantes $1 · stock total $2 (reste non attribué)', es: 'Total variantes $1 · stock total $2 (resto sin asignar)', pt: 'Total variantes $1 · stock total $2 (resto sem atribuição)'}],
    [/^(\d+) offen$/, {en: '$1 open', fr: '$1 ouverts', es: '$1 abiertas', pt: '$1 em aberto'}],
    [/^Bestellungen · (\d+) Bestellung(en)? · (\d+) offen$/, {en: 'Orders · $1 · $3 open', fr: 'Commandes · $1 · $3 ouvertes', es: 'Pedidos · $1 · $3 abiertos', pt: 'Encomendas · $1 · $3 em aberto'}],
    [/^Termin (\S+) · (.+)$/, {en: 'Date $1 · §2', fr: 'Date $1 · §2', es: 'Fecha $1 · §2', pt: 'Data $1 · §2'}],
    [/^(\d+) von (\d+) Artikeln$/, {en: '$1 of $2 items', fr: '$1 sur $2 articles', es: '$1 de $2 artículos', pt: '$1 de $2 artigos'}],
    [/^Auftragsbestätigung (\S+) vom (\S+)(.*)$/, {en: 'Order confirmation $1 of $2$3', fr: 'Confirmation $1 du $2$3', es: 'Confirmación $1 del $2$3', pt: 'Confirmação $1 de $2$3'}],
    [/^Terminänderungen: (.+)$/, {en: 'Date changes: $1', fr: 'Changements de date : $1', es: 'Cambios de fecha: $1', pt: 'Alterações de data: $1'}],
    [/^Angelegt (\S+ \S+) von (.+)$/, {en: 'Created $1 by $2', fr: 'Créé le $1 par $2', es: 'Creado $1 por $2', pt: 'Criado $1 por $2'}],
    [/^Menge 1 bis (\d+) \(Bestand am Quellort\)\.$/, {en: 'Quantity 1 to $1 (stock at source).', fr: 'Quantité 1 à $1 (stock à l’origine).', es: 'Cantidad 1 a $1 (stock en origen).', pt: 'Quantidade 1 a $1 (stock na origem).'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.69 – Angebote (Kundendaten, Varianten, Sonderrabatt), Verkaufte Artikel, Einstellungsreiter Werkstatt
  [
    ['Zahlungsbedingung', 'Payment terms', 'Conditions de paiement', 'Condiciones de pago', 'Condições de pagamento'],
    ['Straße', 'Street', 'Rue', 'Calle', 'Rua'],
    ['Zahlung:', 'Payment:', 'Paiement :', 'Pago:', 'Pagamento:'],
    ['Sofort ohne Abzug', 'Immediately, no deduction', 'Immédiat sans escompte', 'Inmediato sin descuento', 'Imediato sem desconto'],
    ['2 % Skonto bei Zahlung in 10 Tagen, 30 Tage netto', '2 % discount within 10 days, 30 days net', '2 % d’escompte sous 10 jours, 30 jours net', '2 % de descuento en 10 días, 30 días neto', '2 % de desconto em 10 dias, 30 dias líquido'],
    ['Anzahlung 30 %, Rest bei Übergabe', '30 % deposit, rest on handover', 'Acompte 30 %, solde à la remise', 'Anticipo 30 %, resto a la entrega', 'Sinal 30 %, resto na entrega'],
    ['Geänderte Felder gelten nur für dieses Angebot.', 'Changed fields apply to this quote only.', 'Les champs modifiés ne valent que pour ce devis.', 'Los campos cambiados solo valen para este presupuesto.', 'Os campos alterados só valem para este orçamento.'],
    ['In den Kundenstamm übernehmen', 'Save to customer record', 'Reprendre dans la fiche client', 'Guardar en la ficha del cliente', 'Guardar na ficha do cliente'],
    ['Zurücksetzen', 'Reset', 'Réinitialiser', 'Restablecer', 'Repor'],
    ['Kundenrabatt:', 'Customer discount:', 'Remise client :', 'Descuento cliente:', 'Desconto cliente:'],
    ['Sonderrabatt', 'Special discount', 'Remise spéciale', 'Descuento especial', 'Desconto especial'],
    ['Zusätzlicher Rabatt auf das ganze Angebot', 'Additional discount on the whole quote', 'Remise supplémentaire sur tout le devis', 'Descuento adicional sobre todo el presupuesto', 'Desconto adicional sobre todo o orçamento'],
    ['Kundendaten im Kundenstamm übernommen.', 'Customer data saved to the record.', 'Données reprises dans la fiche client.', 'Datos guardados en la ficha del cliente.', 'Dados guardados na ficha do cliente.'],
    ['Verkaufte Artikel', 'Sold items', 'Articles vendus', 'Artículos vendidos', 'Artigos vendidos'],
    ['Artikelakten', 'Item records', 'Dossiers articles', 'Fichas de artículos', 'Fichas de artigos'],
    ['Jeder verkaufte Artikel mit Seriennummer: Kaufdatum, Garantie, Wartungen und Reparaturen.', 'Every sold item with serial number: purchase date, warranty, maintenance and repairs.', 'Chaque article vendu avec n° de série : date d’achat, garantie, entretiens et réparations.', 'Cada artículo vendido con número de serie: fecha de compra, garantía, mantenimientos y reparaciones.', 'Cada artigo vendido com número de série: data de compra, garantia, manutenções e reparações.'],
    ['Artikel, Seriennummer, Kunde oder Beleg', 'Item, serial number, customer or receipt', 'Article, n° de série, client ou ticket', 'Artículo, n.º de serie, cliente o ticket', 'Artigo, n.º de série, cliente ou talão'],
    ['Kein verkaufter Artikel gefunden.', 'No sold item found.', 'Aucun article vendu trouvé.', 'No se encontró ningún artículo vendido.', 'Nenhum artigo vendido encontrado.'],
    ['Design-Prototyp — Artikelakten und Servicehistorien sind Beispieldaten.', 'Design prototype — item records and service histories are sample data.', 'Prototype — dossiers et historiques sont des données d’exemple.', 'Prototipo — fichas e historiales son datos de ejemplo.', 'Protótipo — fichas e históricos são dados de exemplo.'],
    ['Weitere Artikel', 'Other items', 'Autres articles', 'Otros artículos', 'Outros artigos'],
    ['mit Seriennummer, seit 2023', 'with serial number, since 2023', 'avec n° de série, depuis 2023', 'con n.º de serie, desde 2023', 'com n.º de série, desde 2023'],
    ['Umsatz', 'Revenue', 'Chiffre d’affaires', 'Facturación', 'Faturação']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(Alle|Boote|Paddel|Weitere Artikel) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}],
    [/^Sonderrabatt ([\d,]+) %$/, {en: 'Special discount $1 %', fr: 'Remise spéciale $1 %', es: 'Descuento especial $1 %', pt: 'Desconto especial $1 %'}],
    [/^Konditionen (\S+)$/, {en: 'Terms $1', fr: 'Conditions $1', es: 'Condiciones $1', pt: 'Condições $1'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.70 – Zeiterfassung (Mein Bereich, Urlaubskalender, Krankheit & Vertretung, Team), Schichtplanung, Geräte & Kassenbindung, Filialen, Anlagevermögen
  [
    ['· angeschafft', '· acquired', '· acquis le', '· adquirido', '· adquirido'],
    ['Bereiche ein- und ausschalten', 'Switch areas on and off', 'Activer et désactiver des modules', 'Activar y desactivar áreas', 'Ativar e desativar áreas'],
    ['Mein Bereich', 'My area', 'Mon espace', 'Mi área', 'A minha área'],
    ['Urlaubskalender', 'Leave calendar', 'Calendrier des congés', 'Calendario de vacaciones', 'Calendário de férias'],
    ['Urlaubskalender ·', 'Leave calendar ·', 'Calendrier des congés ·', 'Calendario de vacaciones ·', 'Calendário de férias ·'],
    ['Krankheit & Vertretung', 'Sickness & cover', 'Maladie & remplacement', 'Baja & sustitución', 'Doença & substituição'],
    ['Team', 'Team', 'Équipe', 'Equipo', 'Equipa'],
    ['Stempeln, Monatsstunden und Über-/Unterstunden, Schichtplan, Urlaub, Krankheit und Vertretung – für jede Person und das ganze Team.', 'Clock in/out, monthly hours and overtime, shift plan, leave, sickness and cover – for each person and the whole team.', 'Pointage, heures mensuelles et heures sup./manquantes, planning, congés, maladie et remplacement – pour chacun et toute l’équipe.', 'Fichaje, horas mensuales y horas extra/faltantes, turnos, vacaciones, bajas y sustituciones – por persona y para todo el equipo.', 'Ponto, horas mensais e horas extra/em falta, turnos, férias, doença e substituição – por pessoa e para toda a equipa.'],
    ['Ansicht für', 'View for', 'Vue pour', 'Vista para', 'Vista para'],
    ['Krank melden', 'Report sick', 'Déclarer malade', 'Comunicar baja', 'Comunicar doença'],
    ['Diese Woche', 'This week', 'Cette semaine', 'Esta semana', 'Esta semana'],
    ['gearbeitet', 'worked', 'travaillé', 'trabajado', 'trabalhado'],
    ['Über-/Unterstunden', 'Overtime / undertime', 'Heures sup. / manquantes', 'Horas extra / faltantes', 'Horas extra / em falta'],
    ['Stand bis gestern', 'As of yesterday', 'État à hier', 'Hasta ayer', 'Até ontem'],
    ['Resturlaub', 'Remaining leave', 'Congés restants', 'Vacaciones restantes', 'Férias restantes'],
    ['Arbeitstage', 'Working days', 'Jours ouvrés', 'Días laborables', 'Dias úteis'],
    ['Monatsstunden', 'Monthly hours', 'Heures mensuelles', 'Horas mensuales', 'Horas mensais'],
    ['Ist gegen Soll je Monat. Urlaub und Krankheit werden mit der Sollzeit gutgeschrieben.', 'Actual vs. target per month. Leave and sickness are credited with the target time.', 'Réel contre prévu par mois. Congés et maladie sont crédités du temps prévu.', 'Real frente a previsto por mes. Vacaciones y bajas se abonan con el tiempo previsto.', 'Real vs. previsto por mês. Férias e doença são creditadas com o tempo previsto.'],
    ['Soll', 'Target', 'Prévu', 'Previsto', 'Previsto'],
    ['Ist', 'Actual', 'Réel', 'Real', 'Real'],
    ['Saldo', 'Balance', 'Solde', 'Saldo', 'Saldo'],
    ['Meine Abwesenheiten', 'My absences', 'Mes absences', 'Mis ausencias', 'As minhas ausências'],
    ['Keine Abwesenheiten geplant.', 'No absences planned.', 'Aucune absence prévue.', 'No hay ausencias previstas.', 'Sem ausências previstas.'],
    ['Krank', 'Sick', 'Malade', 'De baja', 'Doente'],
    ['Urlaub (genehmigt)', 'Leave (approved)', 'Congé (approuvé)', 'Vacaciones (aprobadas)', 'Férias (aprovadas)'],
    ['Urlaub (beantragt)', 'Leave (requested)', 'Congé (demandé)', 'Vacaciones (solicitadas)', 'Férias (pedidas)'],
    ['Heute', 'Today', 'Aujourd’hui', 'Hoy', 'Hoje'],
    ['Voriger Monat', 'Previous month', 'Mois précédent', 'Mes anterior', 'Mês anterior'],
    ['Nächster Monat', 'Next month', 'Mois suivant', 'Mes siguiente', 'Mês seguinte'],
    ['Heute sind alle Mitarbeitenden da.', 'Everyone is in today.', 'Tout le monde est présent aujourd’hui.', 'Hoy están todos.', 'Hoje estão todos.'],
    ['U = Urlaub genehmigt', 'U = leave approved', 'U = congé approuvé', 'U = vacaciones aprobadas', 'U = férias aprovadas'],
    ['B = Urlaub beantragt', 'B = leave requested', 'B = congé demandé', 'B = vacaciones solicitadas', 'B = férias pedidas'],
    ['K = krank', 'K = sick', 'K = malade', 'K = de baja', 'K = doente'],
    ['frei / Feiertag', 'off / holiday', 'libre / férié', 'libre / festivo', 'folga / feriado'],
    ['Krankmeldung erfassen', 'Record sick leave', 'Saisir un arrêt maladie', 'Registrar baja', 'Registar baixa'],
    ['Ohne Diagnose – nur Zeitraum, Bescheinigung und Vertretung. Schichtplan und Urlaubskalender werden automatisch angepasst.', 'No diagnosis – only period, certificate and cover. Shift plan and leave calendar update automatically.', 'Sans diagnostic – seulement période, certificat et remplacement. Planning et calendrier sont mis à jour automatiquement.', 'Sin diagnóstico – solo periodo, certificado y sustitución. Turnos y calendario se ajustan automáticamente.', 'Sem diagnóstico – apenas período, atestado e substituição. Turnos e calendário são ajustados automaticamente.'],
    ['Bis voraussichtlich', 'Expected until', 'Jusqu’au (prévu)', 'Hasta (previsto)', 'Até (previsto)'],
    ['Vertretung', 'Cover', 'Remplacement', 'Sustitución', 'Substituição'],
    ['Keine Vertretung', 'No cover', 'Pas de remplacement', 'Sin sustitución', 'Sem substituição'],
    ['AU-Bescheinigung liegt vor', 'Sick note received', 'Arrêt de travail reçu', 'Parte de baja recibido', 'Atestado recebido'],
    ['ohne AU-Bescheinigung', 'no sick note', 'sans arrêt de travail', 'sin parte de baja', 'sem atestado'],
    ['Krankmeldung speichern', 'Save sick leave', 'Enregistrer l’arrêt', 'Guardar baja', 'Guardar baixa'],
    ['Zeitraum wählen – Arbeitstage werden automatisch gezählt.', 'Choose a period – working days are counted automatically.', 'Choisissez une période – les jours ouvrés sont comptés automatiquement.', 'Elija un periodo – los días laborables se cuentan solos.', 'Escolha um período – os dias úteis são contados automaticamente.'],
    ['Niemand ist an allen betroffenen Tagen frei – bitte Vertretung einzeln abstimmen.', 'Nobody is free on all affected days – please arrange cover day by day.', 'Personne n’est libre tous les jours concernés – organisez le remplacement au cas par cas.', 'Nadie está libre todos los días afectados – organice la sustitución día a día.', 'Ninguém está livre em todos os dias afetados – combine a substituição dia a dia.'],
    ['Vertretungen diese Woche', 'Cover this week', 'Remplacements cette semaine', 'Sustituciones esta semana', 'Substituições esta semana'],
    ['Schichten von krank gemeldeten Mitarbeitenden und wer sie übernimmt.', 'Shifts of staff on sick leave and who covers them.', 'Postes des personnes malades et qui les reprend.', 'Turnos del personal de baja y quién los cubre.', 'Turnos de quem está doente e quem os assume.'],
    ['Diese Woche fällt keine Schicht wegen Krankheit aus.', 'No shift is lost to sickness this week.', 'Aucun poste n’est annulé pour maladie cette semaine.', 'Esta semana no se pierde ningún turno por baja.', 'Esta semana nenhum turno falha por doença.'],
    ['Offen – bitte Vertretung eintragen', 'Open – please add cover', 'Ouvert – indiquez un remplaçant', 'Abierto – indique sustituto', 'Em aberto – indique substituto'],
    ['Aktuelle Krankmeldungen', 'Current sick leave', 'Arrêts en cours', 'Bajas actuales', 'Baixas atuais'],
    ['Niemand ist krank gemeldet.', 'Nobody is off sick.', 'Personne n’est en arrêt.', 'Nadie está de baja.', 'Ninguém está de baixa.'],
    ['Gemeldet', 'Reported', 'Déclaré', 'Comunicada', 'Comunicada'],
    ['Beendet', 'Ended', 'Terminé', 'Finalizada', 'Terminada'],
    ['Keine früheren Krankmeldungen.', 'No earlier sick leave.', 'Aucun arrêt antérieur.', 'No hay bajas anteriores.', 'Sem baixas anteriores.'],
    ['AU eingegangen', 'Sick note received', 'Arrêt reçu', 'Parte recibido', 'Atestado recebido'],
    ['AU zurücknehmen', 'Undo sick note', 'Annuler l’arrêt reçu', 'Anular parte', 'Anular atestado'],
    ['Gesund melden', 'Report fit', 'Déclarer guéri', 'Dar de alta', 'Dar alta'],
    ['Keine Vertretung eingetragen', 'No cover entered', 'Aucun remplacement saisi', 'Sin sustitución', 'Sem substituição'],
    ['Bitte Mitarbeitende wählen.', 'Please choose a staff member.', 'Veuillez choisir une personne.', 'Elija una persona.', 'Escolha uma pessoa.'],
    ['Bitte einen gültigen Zeitraum wählen.', 'Please choose a valid period.', 'Veuillez choisir une période valide.', 'Elija un periodo válido.', 'Escolha um período válido.'],
    ['Für diesen Zeitraum gibt es schon eine Krankmeldung.', 'There is already sick leave for this period.', 'Un arrêt existe déjà pour cette période.', 'Ya hay una baja para este periodo.', 'Já existe uma baixa para este período.'],
    ['Eingestempelt', 'Clocked in', 'Pointé', 'Fichado', 'Com ponto'],
    ['Krank heute', 'Sick today', 'Malades aujourd’hui', 'De baja hoy', 'Doentes hoje'],
    ['Urlaub heute', 'On leave today', 'En congé aujourd’hui', 'De vacaciones hoy', 'De férias hoje'],
    ['Überstunden gesamt', 'Total overtime', 'Heures sup. totales', 'Horas extra totales', 'Horas extra totais'],
    ['Unterstunden gesamt', 'Total undertime', 'Heures manquantes totales', 'Horas faltantes totales', 'Horas em falta totais'],
    ['Schichtplan bearbeiten', 'Edit shift plan', 'Modifier le planning', 'Editar turnos', 'Editar turnos'],
    ['Stunden exportieren (CSV)', 'Export hours (CSV)', 'Exporter les heures (CSV)', 'Exportar horas (CSV)', 'Exportar horas (CSV)'],
    ['Nicht da', 'Not in', 'Absent', 'No está', 'Ausente'],
    ['Keine Schicht', 'No shift', 'Pas de poste', 'Sin turno', 'Sem turno'],
    ['Woche Ist / Soll', 'Week actual / target', 'Semaine réel / prévu', 'Semana real / previsto', 'Semana real / previsto'],
    ['Monat Ist / Soll', 'Month actual / target', 'Mois réel / prévu', 'Mes real / previsto', 'Mês real / previsto'],
    ['Details ansehen', 'View details', 'Voir le détail', 'Ver detalles', 'Ver detalhes'],
    ['Schichtplanung', 'Shift planning', 'Planning des équipes', 'Planificación de turnos', 'Planeamento de turnos'],
    ['Wochenplan, Schichtarten, Krankheit und Vertretung', 'Weekly plan, shift types, sickness and cover', 'Planning hebdo, types de poste, maladie et remplacement', 'Plan semanal, tipos de turno, bajas y sustituciones', 'Plano semanal, tipos de turno, doença e substituição'],
    ['Urlaub, Krankheit und Vertretungen erscheinen automatisch im Plan. Krankmeldungen erfassen Sie in der Zeiterfassung.', 'Leave, sickness and cover appear in the plan automatically. Record sick leave in time tracking.', 'Congés, maladie et remplacements apparaissent automatiquement. Saisissez les arrêts dans le pointage.', 'Vacaciones, bajas y sustituciones aparecen solas en el plan. Las bajas se registran en el control horario.', 'Férias, doença e substituições aparecem automaticamente. Registe baixas no registo de horas.'],
    ['Krankheit & Vertretung öffnen', 'Open sickness & cover', 'Ouvrir maladie & remplacement', 'Abrir bajas y sustituciones', 'Abrir doença & substituição'],
    ['Geräte & Kassenbindung', 'Devices & register binding', 'Appareils & liaison caisse', 'Dispositivos y vinculación de caja', 'Dispositivos & ligação à caixa'],
    ['Browser, Rechner und Mandant an Kassen binden', 'Bind browsers, computers and tenant to registers', 'Lier navigateurs, ordinateurs et mandant aux caisses', 'Vincular navegadores, equipos y cliente a cajas', 'Ligar navegadores, computadores e inquilino às caixas'],
    ['Dieses Gerät', 'This device', 'Cet appareil', 'Este dispositivo', 'Este dispositivo'],
    ['Browser und Rechner werden über eine Geräte-ID erkannt. Ist eine Kasse fest gebunden, kann an diesem Gerät keine andere Kasse gewählt werden.', 'Browsers and computers are recognised by a device ID. If a register is locked to it, no other register can be chosen on this device.', 'Navigateurs et ordinateurs sont reconnus par un ID d’appareil. Si une caisse est liée, aucune autre ne peut être choisie ici.', 'Navegadores y equipos se reconocen por un ID. Si una caja está vinculada, no se puede elegir otra en este dispositivo.', 'Navegadores e computadores são reconhecidos por um ID. Com uma caixa fixa, não se pode escolher outra neste dispositivo.'],
    ['Geräte-ID', 'Device ID', 'ID appareil', 'ID de dispositivo', 'ID do dispositivo'],
    ['Nicht registriert', 'Not registered', 'Non enregistré', 'No registrado', 'Não registado'],
    ['Registriert, keine Kasse gebunden', 'Registered, no register bound', 'Enregistré, aucune caisse liée', 'Registrado, sin caja', 'Registado, sem caixa'],
    ['Rechnername', 'Computer name', 'Nom de l’ordinateur', 'Nombre del equipo', 'Nome do computador'],
    ['z. B. iPad Verkaufsraum', 'e.g. iPad sales floor', 'p. ex. iPad surface de vente', 'p. ej. iPad sala de ventas', 'p. ex. iPad loja'],
    ['Kasse an dieses Gerät binden', 'Bind register to this device', 'Lier une caisse à cet appareil', 'Vincular caja a este dispositivo', 'Ligar caixa a este dispositivo'],
    ['Keine Kasse binden', 'Don’t bind a register', 'Ne lier aucune caisse', 'No vincular caja', 'Não ligar caixa'],
    ['Keine Kasse', 'No register', 'Aucune caisse', 'Sin caja', 'Sem caixa'],
    ['keine Kasse', 'no register', 'aucune caisse', 'sin caja', 'sem caixa'],
    ['Kassenwechsel an diesem Gerät sperren (feste Bindung)', 'Lock register switching on this device (fixed binding)', 'Bloquer le changement de caisse ici (liaison fixe)', 'Bloquear cambio de caja aquí (vinculación fija)', 'Bloquear troca de caixa aqui (ligação fixa)'],
    ['Anmeldung nur an freigegebenen Geräten (Rechnerbindung)', 'Sign-in only on approved devices (computer binding)', 'Connexion uniquement sur appareils autorisés (liaison poste)', 'Acceso solo en dispositivos aprobados (vinculación de equipo)', 'Acesso só em dispositivos aprovados (ligação ao computador)'],
    ['Bindung lösen', 'Remove binding', 'Supprimer la liaison', 'Quitar vinculación', 'Remover ligação'],
    ['Mandant (Tenant)', 'Tenant', 'Mandant (tenant)', 'Cliente (tenant)', 'Inquilino (tenant)'],
    ['Alle Kassen, Geräte und Filialen gehören zu diesem Mandanten (Tenant). Daten anderer Mandanten sind getrennt.', 'All registers, devices and branches belong to this tenant. Other tenants’ data is kept separate.', 'Toutes les caisses, appareils et filiales appartiennent à ce mandant. Les données des autres sont séparées.', 'Todas las cajas, dispositivos y sucursales pertenecen a este cliente. Los datos de otros están separados.', 'Todas as caixas, dispositivos e filiais pertencem a este inquilino. Os dados de outros ficam separados.'],
    ['Registrierte Geräte', 'Registered devices', 'Appareils enregistrés', 'Dispositivos registrados', 'Dispositivos registados'],
    ['Neue Browser melden sich mit „Wartet auf Freigabe“. Freigeben, einer Kasse zuordnen oder sperren.', 'New browsers appear as “Awaiting approval”. Approve, assign to a register or block.', 'Les nouveaux navigateurs apparaissent « En attente ». Autoriser, affecter à une caisse ou bloquer.', 'Los navegadores nuevos aparecen como «Pendiente». Aprobar, asignar a una caja o bloquear.', 'Novos navegadores aparecem como «A aguardar». Aprovar, atribuir a uma caixa ou bloquear.'],
    ['Freigegeben', 'Approved', 'Autorisé', 'Aprobado', 'Aprovado'],
    ['Wartet auf Freigabe', 'Awaiting approval', 'En attente d’autorisation', 'Pendiente de aprobación', 'A aguardar aprovação'],
    ['Gesperrt', 'Blocked', 'Bloqué', 'Bloqueado', 'Bloqueado'],
    ['Freigeben', 'Approve', 'Autoriser', 'Aprobar', 'Aprovar'],
    ['Sperren', 'Block', 'Bloquer', 'Bloquear', 'Bloquear'],
    ['Entfernen', 'Remove', 'Supprimer', 'Quitar', 'Remover'],
    ['Keine Geräte registriert.', 'No devices registered.', 'Aucun appareil enregistré.', 'No hay dispositivos registrados.', 'Sem dispositivos registados.'],
    ['Unbekanntes Gerät', 'Unknown device', 'Appareil inconnu', 'Dispositivo desconocido', 'Dispositivo desconhecido'],
    ['Im Prototyp gilt die Bindung für diesen Browser (lokal gespeichert). Die Freigabe-Pflicht wird angezeigt, aber noch nicht serverseitig erzwungen.', 'In the prototype the binding applies to this browser (stored locally). Approval is shown but not yet enforced by a server.', 'Dans le prototype, la liaison vaut pour ce navigateur (stockée localement). L’autorisation est affichée mais pas encore imposée par un serveur.', 'En el prototipo la vinculación vale para este navegador (local). La aprobación se muestra pero aún no la impone un servidor.', 'No protótipo a ligação vale para este navegador (local). A aprovação é mostrada mas ainda não imposta por servidor.'],
    ['Filialen', 'Branches', 'Filiales', 'Sucursales', 'Filiais'],
    ['Filiale', 'Branch', 'Filiale', 'Sucursal', 'Filial'],
    ['Standorte mit Lager, Bestand und Bestellungen', 'Locations with storage, stock and orders', 'Sites avec stock, inventaire et commandes', 'Sedes con almacén, stock y pedidos', 'Locais com armazém, stock e encomendas'],
    ['Jede Filiale hat eigene Kassen und Lagerorte. Bestand, Umlagerungen und Bestellungen werden je Filiale ausgewiesen; im Bestand lässt sich nach Filiale filtern.', 'Each branch has its own registers and storage locations. Stock, transfers and orders are shown per branch; stock can be filtered by branch.', 'Chaque filiale a ses caisses et emplacements. Stock, transferts et commandes sont indiqués par filiale ; le stock se filtre par filiale.', 'Cada sucursal tiene sus cajas y ubicaciones. Stock, traslados y pedidos se muestran por sucursal; el stock se filtra por sucursal.', 'Cada filial tem caixas e locais próprios. Stock, transferências e encomendas são indicados por filial; o stock filtra-se por filial.'],
    ['Ort / Hinweis', 'Location / note', 'Lieu / remarque', 'Lugar / nota', 'Local / nota'],
    ['Artikel am Lager', 'Items in stock', 'Articles en stock', 'Artículos en stock', 'Artigos em stock'],
    ['Stück', 'Units', 'Pièces', 'Unidades', 'Unidades'],
    ['Warenwert (VK)', 'Stock value (retail)', 'Valeur du stock (vente)', 'Valor del stock (venta)', 'Valor do stock (venda)'],
    ['Umlagerungen', 'Transfers', 'Transferts', 'Traslados', 'Transferências'],
    ['Offene Bestellungen', 'Open orders', 'Commandes ouvertes', 'Pedidos abiertos', 'Encomendas em aberto'],
    ['Mitarbeitende', 'Staff', 'Personnel', 'Personal', 'Colaboradores'],
    ['Mitarbeitende:', 'Staff:', 'Personnel :', 'Personal:', 'Colaboradores:'],
    ['Lagerorte', 'Storage locations', 'Emplacements', 'Ubicaciones', 'Locais de armazém'],
    ['Bestand der Filiale', 'Branch stock', 'Stock de la filiale', 'Stock de la sucursal', 'Stock da filial'],
    ['Filiale entfernen', 'Remove branch', 'Supprimer la filiale', 'Quitar sucursal', 'Remover filial'],
    ['Name der neuen Filiale', 'Name of the new branch', 'Nom de la nouvelle filiale', 'Nombre de la nueva sucursal', 'Nome da nova filial'],
    ['+ Filiale anlegen', '+ Add branch', '+ Créer une filiale', '+ Crear sucursal', '+ Criar filial'],
    ['Offene Lieferantenbestellungen je Filiale', 'Open supplier orders per branch', 'Commandes fournisseurs ouvertes par filiale', 'Pedidos a proveedores abiertos por sucursal', 'Encomendas a fornecedores em aberto por filial'],
    ['Legt fest, in welcher Filiale die Ware ankommt. Waren zwischen Filialen bewegen Sie per Umlagerung im Bestand.', 'Sets which branch receives the goods. Move goods between branches with a stock transfer.', 'Définit la filiale qui reçoit la marchandise. Déplacez-la entre filiales par transfert de stock.', 'Indica qué sucursal recibe la mercancía. Muévala entre sucursales con un traslado.', 'Define que filial recebe a mercadoria. Mova-a entre filiais com uma transferência.'],
    ['Keine offenen Bestellungen.', 'No open orders.', 'Aucune commande ouverte.', 'No hay pedidos abiertos.', 'Sem encomendas em aberto.'],
    ['Zur Umlagerung im Bestand', 'Go to stock transfer', 'Vers le transfert de stock', 'Ir al traslado de stock', 'Ir para transferência de stock'],
    ['Zentrale', 'Head office', 'Siège', 'Central', 'Sede'],
    ['Hauptstandort', 'Main site', 'Site principal', 'Sede principal', 'Local principal'],
    ['Bootshalle & Regatta', 'Boat hall & regatta', 'Hangar à bateaux & régate', 'Nave de barcos y regata', 'Hangar de barcos & regata'],
    ['Außenlager und mobiler Stand', 'External store and mobile stand', 'Entrepôt externe et stand mobile', 'Almacén externo y puesto móvil', 'Armazém externo e banca móvel'],
    ['Anlagevermögen', 'Fixed assets', 'Immobilisations', 'Activo fijo', 'Ativo fixo'],
    ['Maschinen, Fahrzeuge und Ausstattung mit AfA', 'Machines, vehicles and equipment with depreciation', 'Machines, véhicules et équipements avec amortissement', 'Máquinas, vehículos y equipos con amortización', 'Máquinas, veículos e equipamento com amortização'],
    ['Anlagegüter im Einsatz', 'Assets in use', 'Immobilisations en service', 'Activos en uso', 'Ativos em uso'],
    ['Anschaffungswert', 'Acquisition value', 'Valeur d’acquisition', 'Valor de adquisición', 'Valor de aquisição'],
    ['Buchwert heute', 'Book value today', 'Valeur comptable', 'Valor contable hoy', 'Valor contabilístico hoje'],
    ['Wartung fällig', 'Maintenance due', 'Entretien dû', 'Mantenimiento pendiente', 'Manutenção devida'],
    ['+ Anlagegut erfassen', '+ Add asset', '+ Saisir une immobilisation', '+ Registrar activo', '+ Registar ativo'],
    ['Anlagenverzeichnis (CSV)', 'Asset register (CSV)', 'Tableau des immobilisations (CSV)', 'Registro de activos (CSV)', 'Registo de ativos (CSV)'],
    ['Neues Anlagegut', 'New asset', 'Nouvelle immobilisation', 'Nuevo activo', 'Novo ativo'],
    ['Bezeichnung', 'Description', 'Désignation', 'Denominación', 'Designação'],
    ['z. B. Bandsäge', 'e.g. band saw', 'p. ex. scie à ruban', 'p. ej. sierra de cinta', 'p. ex. serra de fita'],
    ['Kategorie', 'Category', 'Catégorie', 'Categoría', 'Categoria'],
    ['Anschaffung', 'Acquisition', 'Acquisition', 'Adquisición', 'Aquisição'],
    ['Anschaffungskosten netto (€)', 'Acquisition cost net (€)', 'Coût d’acquisition HT (€)', 'Coste de adquisición neto (€)', 'Custo de aquisição líquido (€)'],
    ['Nutzungsdauer (Jahre)', 'Useful life (years)', 'Durée d’utilisation (ans)', 'Vida útil (años)', 'Vida útil (anos)'],
    ['Nutzungsdauer', 'Useful life', 'Durée d’utilisation', 'Vida útil', 'Vida útil'],
    ['Nächste Wartung (optional)', 'Next maintenance (optional)', 'Prochain entretien (facultatif)', 'Próximo mantenimiento (opcional)', 'Próxima manutenção (opcional)'],
    ['Lineare Abschreibung monatsgenau ab dem Anschaffungsmonat. Bis 800 € netto als geringwertiges Wirtschaftsgut sofort abgeschrieben. Nutzungsdauer ist ein Vorschlag – bitte mit der Steuerberatung abstimmen.', 'Straight-line depreciation by month from the month of acquisition. Up to €800 net written off at once as a low-value asset. Useful life is a suggestion – please agree it with your tax adviser.', 'Amortissement linéaire au mois près dès le mois d’acquisition. Jusqu’à 800 € HT, passé immédiatement en charge. La durée est une proposition – à valider avec votre expert-comptable.', 'Amortización lineal mensual desde el mes de adquisición. Hasta 800 € netos se amortiza de inmediato. La vida útil es una propuesta – consúltela con su asesor fiscal.', 'Amortização linear mensal desde o mês de aquisição. Até 800 € líquidos amortiza-se de imediato. A vida útil é uma sugestão – confirme com o contabilista.'],
    ['Bitte Bezeichnung, Anschaffungsdatum und Kosten angeben.', 'Please enter description, acquisition date and cost.', 'Indiquez désignation, date et coût d’acquisition.', 'Indique denominación, fecha y coste.', 'Indique designação, data e custo.'],
    ['Anlagegut speichern', 'Save asset', 'Enregistrer l’immobilisation', 'Guardar activo', 'Guardar ativo'],
    ['Maschine', 'Machine', 'Machine', 'Máquina', 'Máquina'],
    ['Fahrzeug', 'Vehicle', 'Véhicule', 'Vehículo', 'Veículo'],
    ['Anhänger', 'Trailer', 'Remorque', 'Remolque', 'Reboque'],
    ['Betriebs- und Geschäftsausstattung', 'Office and business equipment', 'Mobilier et équipement', 'Mobiliario y equipo', 'Mobiliário e equipamento'],
    ['IT & Kassenhardware', 'IT & POS hardware', 'Informatique & matériel de caisse', 'TI y hardware de caja', 'TI & hardware de caixa'],
    ['Im Einsatz', 'In use', 'En service', 'En uso', 'Em uso'],
    ['Ausgeschieden', 'Disposed', 'Sorti', 'Dado de baja', 'Abatido'],
    ['AfA lfd. Jahr', 'Depreciation this year', 'Amortissement de l’année', 'Amortización del año', 'Amortização do ano'],
    ['GWG · sofort abgeschrieben', 'Low-value asset · written off', 'Bien de faible valeur · amorti', 'Bien de escaso valor · amortizado', 'Bem de baixo valor · amortizado'],
    ['Wartung erledigt', 'Maintenance done', 'Entretien fait', 'Mantenimiento hecho', 'Manutenção feita'],
    ['Ausscheiden', 'Dispose', 'Sortir', 'Dar de baja', 'Abater'],
    ['Wieder in Einsatz', 'Back in use', 'Remettre en service', 'Volver a usar', 'Voltar ao uso'],
    ['Keine Anlagegüter in dieser Kategorie.', 'No assets in this category.', 'Aucune immobilisation dans cette catégorie.', 'No hay activos en esta categoría.', 'Sem ativos nesta categoria.'],
    ['Schichtplan bearbeiten', 'Edit shift plan', 'Modifier le planning', 'Editar turnos', 'Editar turnos'],
    ['Krankmeldungen verwalten', 'Manage sick leave', 'Gérer les arrêts maladie', 'Gestionar bajas', 'Gerir baixas'],
    ['Geräte & Kassenbindung verwalten', 'Manage devices & register binding', 'Gérer appareils & liaison caisse', 'Gestionar dispositivos y cajas', 'Gerir dispositivos & caixas'],
    ['Filialen verwalten', 'Manage branches', 'Gérer les filiales', 'Gestionar sucursales', 'Gerir filiais'],
    ['Anlagevermögen verwalten', 'Manage fixed assets', 'Gérer les immobilisations', 'Gestionar activo fijo', 'Gerir ativo fixo']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(Früh|Spät|Ganztag|Regatta|Individuell) · (.+)$/, {en: '§1 · $2', fr: '§1 · $2', es: '§1 · $2', pt: '§1 · $2'}],
    [/^(\d+) Jahre · bis (\S+) (\d{4})$/, {en: '$1 years · until §2 $3', fr: '$1 ans · jusqu’en §2 $3', es: '$1 años · hasta §2 $3', pt: '$1 anos · até §2 $3'}],
    [/^(\d+) Tage$/, {en: '$1 days', fr: '$1 jours', es: '$1 días', pt: '$1 dias'}],
    [/^(-?\d+) Tage Rest$/, {en: '$1 days left', fr: '$1 jours restants', es: 'quedan $1 días', pt: 'restam $1 dias'}],
    [/^(\d+) geplant · (\d+) beantragt$/, {en: '$1 planned · $2 requested', fr: '$1 prévus · $2 demandés', es: '$1 previstos · $2 solicitados', pt: '$1 previstos · $2 pedidos'}],
    [/^= (\d+) Arbeitstage · betroffene Schichten diese Woche: (.+)$/, {en: '= $1 working days · shifts affected this week: $2', fr: '= $1 jours ouvrés · postes concernés cette semaine : $2', es: '= $1 días laborables · turnos afectados esta semana: $2', pt: '= $1 dias úteis · turnos afetados esta semana: $2'}],
    [/^= (\d+) Arbeitstage · keine Schicht in dieser Woche betroffen$/, {en: '= $1 working days · no shift affected this week', fr: '= $1 jours ouvrés · aucun poste concerné cette semaine', es: '= $1 días laborables · ningún turno afectado esta semana', pt: '= $1 dias úteis · nenhum turno afetado esta semana'}],
    [/^(\d+) rein · (\d+) raus$/, {en: '$1 in · $2 out', fr: '$1 entrants · $2 sortants', es: '$1 entrada · $2 salida', pt: '$1 entrada · $2 saída'}],
    [/^(.+) \(Vorschlag (\d+) J\.\)$/, {en: '§1 (suggested $2 yrs)', fr: '§1 (proposé $2 ans)', es: '§1 (propuesta $2 años)', pt: '§1 (sugestão $2 anos)'}],
    [/^AfA (\d{4}) \(Plan\)$/, {en: 'Depreciation $1 (plan)', fr: 'Amortissement $1 (prévu)', es: 'Amortización $1 (plan)', pt: 'Amortização $1 (plano)'}],
    [/^Heute abwesend: (.+)$/, {en: 'Absent today: $1', fr: 'Absents aujourd’hui : $1', es: 'Ausentes hoy: $1', pt: 'Ausentes hoje: $1'}],
    [/^Krankheitstage (\d{4})$/, {en: 'Sick days $1', fr: 'Jours de maladie $1', es: 'Días de baja $1', pt: 'Dias de doença $1'}],
    [/^Mein Schichtplan · KW (\d+) \((.+)\)$/, {en: 'My shifts · week $1 ($2)', fr: 'Mon planning · sem. $1 ($2)', es: 'Mis turnos · sem. $1 ($2)', pt: 'Os meus turnos · sem. $1 ($2)'}],
    [/^Schichtplanung · KW (\d+) \((.+)\)$/, {en: 'Shift planning · week $1 ($2)', fr: 'Planning · sem. $1 ($2)', es: 'Turnos · sem. $1 ($2)', pt: 'Turnos · sem. $1 ($2)'}],
    [/^Monat (\S+)$/, {en: 'Month §1', fr: 'Mois §1', es: 'Mes §1', pt: 'Mês §1'}],
    [/^(\S+) (\d{4}) \(bis gestern\)$/, {en: '§1 $2 (until yesterday)', fr: '§1 $2 (jusqu’à hier)', es: '§1 $2 (hasta ayer)', pt: '§1 $2 (até ontem)'}],
    [/^Nächste Wartung (\S+)$/, {en: 'Next maintenance $1', fr: 'Prochain entretien $1', es: 'Próximo mantenimiento $1', pt: 'Próxima manutenção $1'}],
    [/^Wartung fällig seit (\S+)$/, {en: 'Maintenance due since $1', fr: 'Entretien dû depuis le $1', es: 'Mantenimiento pendiente desde $1', pt: 'Manutenção devida desde $1'}],
    [/^Soll ([\d:]+ h)$/, {en: 'Target $1', fr: 'Prévu $1', es: 'Previsto $1', pt: 'Previsto $1'}],
    [/^Soll bis gestern ([\d:]+ h)$/, {en: 'Target to yesterday $1', fr: 'Prévu jusqu’à hier $1', es: 'Previsto hasta ayer $1', pt: 'Previsto até ontem $1'}],
    [/^Da seit (\S+)$/, {en: 'In since $1', fr: 'Présent depuis $1', es: 'Presente desde $1', pt: 'Presente desde $1'}],
    [/^Zuletzt heute (\S+)$/, {en: 'Last seen today $1', fr: 'Vu aujourd’hui $1', es: 'Visto hoy $1', pt: 'Visto hoje $1'}],
    [/^Zuletzt gestern (\S+)$/, {en: 'Last seen yesterday $1', fr: 'Vu hier $1', es: 'Visto ayer $1', pt: 'Visto ontem $1'}],
    [/^Zuletzt vor (\d+) Tagen$/, {en: 'Last seen $1 days ago', fr: 'Vu il y a $1 jours', es: 'Visto hace $1 días', pt: 'Visto há $1 dias'}],
    [/^Vertretung (\S+)$/, {en: 'Covering $1', fr: 'Remplace $1', es: 'Sustituye a $1', pt: 'Substitui $1'}],
    [/^Vertretung: (.+)$/, {en: 'Cover: $1', fr: 'Remplacement : $1', es: 'Sustitución: $1', pt: 'Substituição: $1'}],
    [/^Filiale (.+)$/, {en: 'Branch §1', fr: 'Filiale §1', es: 'Sucursal §1', pt: 'Filial §1'}],
    [/^(.+) · Filiale (.+)$/, {en: '$1 · Branch §2', fr: '$1 · Filiale §2', es: '$1 · Sucursal §2', pt: '$1 · Filial §2'}],
    [/^Fest gebunden an (.+)$/, {en: 'Locked to $1', fr: 'Lié à $1', es: 'Vinculado a $1', pt: 'Ligado a $1'}],
    [/^Vorauswahl (.+) · Wechsel erlaubt$/, {en: 'Preset $1 · switching allowed', fr: 'Présélection $1 · changement autorisé', es: 'Preselección $1 · cambio permitido', pt: 'Pré-seleção $1 · troca permitida'}],
    [/^Gerät ist an (.+) gebunden$/, {en: 'Device is bound to $1', fr: 'Appareil lié à $1', es: 'Dispositivo vinculado a $1', pt: 'Dispositivo ligado a $1'}],
    [/^(.+) · Mandant (\S+)$/, {en: '$1 · Tenant $2', fr: '$1 · Mandant $2', es: '$1 · Cliente $2', pt: '$1 · Inquilino $2'}],
    [/^Übertrag aus früheren Monaten: (.+)$/, {en: 'Carried over from earlier months: $1', fr: 'Report des mois précédents : $1', es: 'Arrastre de meses anteriores: $1', pt: 'Transitado de meses anteriores: $1'}],
    [/^(\d+) Arbeitstage · (\d+) abwesend$/, {en: '$1 working days · $2 absent', fr: '$1 jours ouvrés · $2 absent', es: '$1 días laborables · $2 ausente', pt: '$1 dias úteis · $2 ausente'}],
    [/^Schicht (\S+) entfällt$/, {en: 'Shift §1 cancelled', fr: 'Poste §1 annulé', es: 'Turno §1 cancelado', pt: 'Turno §1 cancelado'}],
    [/^statt (\S+)$/, {en: 'instead of §1', fr: 'au lieu de §1', es: 'en lugar de §1', pt: 'em vez de §1'}],
    [/^Frei an diesen Tagen: (.+)$/, {en: 'Free on these days: $1', fr: 'Libres ces jours : $1', es: 'Libres esos días: $1', pt: 'Livres nesses dias: $1'}],
    [/^Krankmeldung für (.+?) gespeichert · Vertretung (.+)\. Schichtplan und Kalender sind angepasst\.$/, {en: 'Sick leave for $1 saved · cover $2. Shift plan and calendar updated.', fr: 'Arrêt de $1 enregistré · remplacement $2. Planning et calendrier mis à jour.', es: 'Baja de $1 guardada · sustitución $2. Turnos y calendario actualizados.', pt: 'Baixa de $1 guardada · substituição $2. Turnos e calendário atualizados.'}],
    [/^Krankmeldung für (.+?) gespeichert\. Schichtplan und Kalender sind angepasst\.$/, {en: 'Sick leave for $1 saved. Shift plan and calendar updated.', fr: 'Arrêt de $1 enregistré. Planning et calendrier mis à jour.', es: 'Baja de $1 guardada. Turnos y calendario actualizados.', pt: 'Baixa de $1 guardada. Turnos e calendário atualizados.'}],
    [/^(.+) ist ab morgen wieder eingeplant\.$/, {en: '$1 is scheduled again from tomorrow.', fr: '$1 est replanifié dès demain.', es: '$1 vuelve a estar en el plan desde mañana.', pt: '$1 volta ao plano a partir de amanhã.'}],
    [/^(.+) · (Bestellt|Bestätigt|Teilgeliefert|Entwurf) · Liefertermin (\S+)$/, {en: '$1 · §2 · delivery $3', fr: '$1 · §2 · livraison $3', es: '$1 · §2 · entrega $3', pt: '$1 · §2 · entrega $3'}],
    [/^Eingewilligt am (\S+)$/, {en: 'Consent given on $1', fr: 'Consentement donné le $1', es: 'Consentimiento dado el $1', pt: 'Consentimento dado em $1'}],
    [/^Abgemeldet am (\S+)$/, {en: 'Unsubscribed on $1', fr: 'Désinscrit le $1', es: 'Baja el $1', pt: 'Cancelado em $1'}],
    [/^Ja, seit (\S+) · (.+)$/, {en: 'Yes, since $1 · $2', fr: 'Oui, depuis le $1 · $2', es: 'Sí, desde el $1 · $2', pt: 'Sim, desde $1 · $2'}],
    [/^Nein, abgemeldet am (\S+)$/, {en: 'No, unsubscribed on $1', fr: 'Non, désinscrit le $1', es: 'No, baja el $1', pt: 'Não, cancelado em $1'}],
    [/^(\d+) von (\d+)$/, {en: '$1 of $2', fr: '$1 sur $2', es: '$1 de $2', pt: '$1 de $2'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.92 – Mahnung per E-Mail aus der OP-Liste
  [
    ['Per E-Mail senden', 'Send by email', 'Envoyer par e-mail', 'Enviar por correo', 'Enviar por e-mail'],
    ['Mahnung als PDF per E-Mail an den Kunden senden', 'Email the dunning letter to the customer as PDF', 'Envoyer la relance au client par e-mail en PDF', 'Enviar la reclamación al cliente por correo en PDF', 'Enviar a cobrança ao cliente por e-mail em PDF'],
    ['Offene Posten · E-Mail', 'Open items · Email', 'Postes ouverts · E-mail', 'Partidas abiertas · Correo', 'Partidas em aberto · E-mail'],
    ['Empfänger', 'Recipient', 'Destinataire', 'Destinatario', 'Destinatário'],
    ['Betreff', 'Subject', 'Objet', 'Asunto', 'Assunto'],
    ['Ansehen', 'View', 'Voir', 'Ver', 'Ver'],
    ['Senden', 'Send', 'Envoyer', 'Enviar', 'Enviar'],
    ['Beim Kunden ist keine E-Mail-Adresse hinterlegt. Bitte hier eingeben – dauerhaft speichern geht unter Kunden › Bearbeiten.', 'No email address is stored for this customer. Enter one here – to save it permanently use Customers › Edit.', 'Aucune adresse e-mail n’est enregistrée pour ce client. Saisissez-la ici – pour l’enregistrer durablement : Clients › Modifier.', 'El cliente no tiene correo guardado. Introdúzcalo aquí; para guardarlo de forma permanente: Clientes › Editar.', 'O cliente não tem e-mail guardado. Introduza-o aqui – para o guardar de vez: Clientes › Editar.'],
    ['Bitte eine gültige E-Mail-Adresse eingeben.', 'Please enter a valid email address.', 'Veuillez saisir une adresse e-mail valide.', 'Introduzca un correo válido.', 'Introduza um e-mail válido.'],
    ['Simuliert: Im Prototyp wird keine E-Mail verschickt. Die Mahnung wird in der OP-Liste vermerkt.', 'Simulated: the prototype sends no email. The dunning letter is noted in the open items list.', 'Simulé : le prototype n’envoie aucun e-mail. La relance est notée dans les postes ouverts.', 'Simulado: el prototipo no envía correos. La reclamación se anota en las partidas abiertas.', 'Simulado: o protótipo não envia e-mails. A cobrança fica registada nas partidas em aberto.'],
    ['Zahlungserinnerung', 'Payment reminder', 'Rappel de paiement', 'Recordatorio de pago', 'Lembrete de pagamento'],
    ['1. Mahnung', '1st dunning letter', '1re relance', '1.ª reclamación', '1.ª cobrança'],
    ['2. Mahnung', '2nd dunning letter', '2e relance', '2.ª reclamación', '2.ª cobrança'],
    ['Letzte Mahnung', 'Final notice', 'Dernière relance', 'Último aviso', 'Último aviso']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(Zahlungserinnerung|1\. Mahnung|2\. Mahnung|Letzte Mahnung) per E-Mail$/, {en: '§1 by email', fr: '§1 par e-mail', es: '§1 por correo', pt: '§1 por e-mail'}],
    [/^Anhang: (.+)$/, {en: 'Attachment: $1', fr: 'Pièce jointe : $1', es: 'Adjunto: $1', pt: 'Anexo: $1'}],
    [/^(.+) per E-Mail am (\S+)$/, {en: '§1 sent by email on $2', fr: '§1 envoyée par e-mail le $2', es: '§1 enviada por correo el $2', pt: '§1 enviada por e-mail em $2'}],
    [/^(.+) per E-Mail an (\S+) gesendet · (.+)$/, {en: '§1 emailed to $2 · $3', fr: '§1 envoyée à $2 · $3', es: '§1 enviada a $2 · $3', pt: '§1 enviada para $2 · $3'}],
    [/^(Zahlungserinnerung|1\. Mahnung|2\. Mahnung|Letzte Mahnung) (\S+) an (\S+) gesendet \(simuliert, im Prototyp geht keine E-Mail raus\)\.$/, {en: '§1 $2 sent to $3 (simulated, the prototype sends no email).', fr: '§1 $2 envoyée à $3 (simulé, le prototype n’envoie aucun e-mail).', es: '§1 $2 enviada a $3 (simulado, el prototipo no envía correos).', pt: '§1 $2 enviada para $3 (simulado, o protótipo não envia e-mails).'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
(function () {
  // v12.93 / neutral v1.32 – Packstation ein- und ausschaltbar
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Kommissionieren und Packen: Pickliste, Artikel scannen, Verpackung wählen, Etikett drucken.', 'Picking and packing: pick list, scan items, choose packaging, print label.', 'Préparation et emballage : liste de prélèvement, scanner les articles, choisir l’emballage, imprimer l’étiquette.', 'Preparación y embalaje: lista de picking, escanear artículos, elegir embalaje, imprimir etiqueta.', 'Preparação e embalagem: lista de recolha, ler artigos, escolher embalagem, imprimir etiqueta.'],
    ['Gepackt – Etikett erstellen und drucken', 'Packed – create and print label', 'Emballé – créer et imprimer l’étiquette', 'Embalado – crear e imprimir etiqueta', 'Embalado – criar e imprimir etiqueta'],
    ['An: Im Menü gibt es den Bereich „Packstation“ mit Pickliste, Artikel-Scan, Verpackung und Etikettdruck.', 'On: the menu has a “Packing station” area with pick list, item scan, packaging and label printing.', 'Activé : le menu contient l’espace « Poste d’emballage » avec liste de prélèvement, scan des articles, emballage et impression d’étiquettes.', 'Activado: el menú tiene el área «Puesto de embalaje» con lista de picking, escaneo, embalaje e impresión de etiquetas.', 'Ligado: o menu tem a área «Posto de embalagem» com lista de recolha, leitura de artigos, embalagem e impressão de etiquetas.'],
    ['Aus: Kein eigener Packschritt. Im Versandauftrag Verpackung wählen und mit „Gepackt – Etikett erstellen und drucken“ abschließen.', 'Off: no separate packing step. Choose the packaging in the shipping order and finish with “Packed – create and print label”.', 'Désactivé : pas d’étape d’emballage séparée. Choisir l’emballage dans l’ordre d’expédition et terminer avec « Emballé – créer et imprimer l’étiquette ».', 'Desactivado: sin paso de embalaje propio. Elija el embalaje en la orden de envío y termine con «Embalado – crear e imprimir etiqueta».', 'Desligado: sem passo de embalagem próprio. Escolha a embalagem na ordem de envio e conclua com «Embalado – criar e imprimir etiqueta».'],
    ['Eigener Bereich „Packstation“ im Menü: Pickliste, Artikel scannen, Verpackung wählen, Etikett drucken. Aus: gepackt wird direkt im Versandauftrag, dort gleich das Etikett drucken – für Läden ohne Packplatz.', 'Own “Packing station” area in the menu: pick list, scan items, choose packaging, print label. Off: packing happens right in the shipping order, label printed there – for shops without a packing desk.', 'Espace « Poste d’emballage » dans le menu : liste de prélèvement, scan, emballage, étiquette. Désactivé : on emballe directement dans l’ordre d’expédition et on imprime l’étiquette – pour les boutiques sans poste d’emballage.', 'Área propia «Puesto de embalaje» en el menú: lista de picking, escaneo, embalaje, etiqueta. Desactivado: se embala directamente en la orden de envío y se imprime la etiqueta – para tiendas sin puesto de embalaje.', 'Área própria «Posto de embalagem» no menu: lista de recolha, leitura, embalagem, etiqueta. Desligado: embala-se diretamente na ordem de envio e imprime-se a etiqueta – para lojas sem posto de embalagem.'],
    ['Kommissionieren und Packen: Pickliste, Artikel scannen, Verpackung wählen, Etikett drucken', 'Picking and packing: pick list, scan items, choose packaging, print label', 'Préparation et emballage : liste de prélèvement, scan, emballage, étiquette', 'Preparación y embalaje: lista de picking, escaneo, embalaje, etiqueta', 'Preparação e embalagem: lista de recolha, leitura, embalagem, etiqueta']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(.+) ist kommissioniert\. Jetzt packen und das Etikett drucken\.$/, {en: '$1 is picked. Now pack it and print the label.', fr: '$1 est préparé. Emballez-le et imprimez l’étiquette.', es: '$1 está preparado. Embálelo e imprima la etiqueta.', pt: '$1 está preparado. Embale e imprima a etiqueta.'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
(function () {
  // v12.94 / neutral v1.33 – Lieferung an DHL-Packstation schaltbar
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Lieferung an DHL-Packstation', 'Delivery to DHL Packstation', 'Livraison en Packstation DHL', 'Entrega en Packstation DHL', 'Entrega em Packstation DHL'],
    ['An: Beim Versandauftrag lässt sich „DHL Packstation“ mit Packstation-Nummer und DHL-Postnummer als Lieferziel wählen.', 'On: “DHL Packstation” with locker number and DHL post number can be chosen as destination in the shipping order.', 'Activé : « DHL Packstation » avec numéro de consigne et numéro postal DHL peut être choisi comme destination.', 'Activado: «DHL Packstation» con número de taquilla y número postal DHL se puede elegir como destino.', 'Ligado: «DHL Packstation» com número do cacifo e número postal DHL pode ser escolhido como destino.'],
    ['Aus: Lieferziel ist eine Hausanschrift oder eine DHL-Postfiliale. „DHL Packstation“ ist nicht wählbar.', 'Off: the destination is a street address or a DHL post office. “DHL Packstation” cannot be chosen.', 'Désactivé : la destination est une adresse ou un bureau de poste DHL. « DHL Packstation » n’est pas disponible.', 'Desactivado: el destino es una dirección o una oficina DHL. «DHL Packstation» no se puede elegir.', 'Desligado: o destino é uma morada ou uma loja DHL. «DHL Packstation» não pode ser escolhido.'],
    ['Lieferung an DHL-Packstationen ist ausgeschaltet (Einstellungen › Versand).', 'Delivery to DHL Packstations is switched off (Settings › Shipping).', 'La livraison en Packstation DHL est désactivée (Paramètres › Expédition).', 'La entrega en Packstation DHL está desactivada (Ajustes › Envíos).', 'A entrega em Packstation DHL está desligada (Definições › Envios).'],
    [' · Die DHL-Postnummer des Empfängers prüft DHL auch in der Sandbox. Bitte im Auftrag die echte Postnummer eintragen.', ' · DHL checks the recipient’s post number even in the sandbox. Please enter the real post number in the order.', ' · DHL vérifie le numéro postal du destinataire même en sandbox. Saisissez le vrai numéro dans l’ordre.', ' · DHL comprueba el número postal también en la sandbox. Introduzca el número real en la orden.', ' · A DHL verifica o número postal também na sandbox. Introduza o número real na ordem.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
(function () {
  // v12.95 / neutral v1.34 – QR-Etikettendrucker Zebra ZD411t, ein Format 51 × 25 mm
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Preisetiketten mit Barcode für die Verkaufsfläche', 'Price tags with barcode for the sales floor', 'Étiquettes de prix avec code-barres pour la surface de vente', 'Etiquetas de precio con código de barras para la tienda', 'Etiquetas de preço com código de barras para a loja'],
    ['Ein Format für Paddel, Boote und Lager: QR-Etikett 51 × 25 mm, wasserfest, wird beim Erstellen der Rechnung angesteuert', 'One format for paddles, boats and warehouse: QR label 51 × 25 mm, waterproof, printed when the invoice is created', 'Un seul format pour pagaies, bateaux et stock : étiquette QR 51 × 25 mm, étanche, imprimée à la création de la facture', 'Un formato para palas, barcos y almacén: etiqueta QR de 51 × 25 mm, resistente al agua, se imprime al crear la factura', 'Um formato para pagaias, barcos e armazém: etiqueta QR 51 × 25 mm, à prova de água, impressa ao criar a fatura'],
    ['Ein Format für Etiketten: QR-Etikett 51 × 25 mm, wasserfest', 'One label format: QR label 51 × 25 mm, waterproof', 'Un seul format d’étiquette : étiquette QR 51 × 25 mm, étanche', 'Un formato de etiqueta: etiqueta QR de 51 × 25 mm, resistente al agua', 'Um formato de etiqueta: etiqueta QR 51 × 25 mm, à prova de água']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
(function () {
  // v12.96 – Newsletter über Brevo (Einstellungen › Newsletter (Brevo))
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Newsletter (Brevo)', 'Newsletter (Brevo)', 'Newsletter (Brevo)', 'Newsletter (Brevo)', 'Newsletter (Brevo)'],
    ['Einwilligungen mit Brevo abgleichen', 'Sync consents with Brevo', 'Synchroniser les consentements avec Brevo', 'Sincronizar consentimientos con Brevo', 'Sincronizar consentimentos com o Brevo'],
    ['Einwilligungen der Kunden mit einer Brevo-Liste abgleichen, Abmeldungen aus Brevo übernehmen. Aus: Einwilligungen werden weiter in der Kundenakte festgehalten, aber nicht übertragen.', 'Sync customer consents with a Brevo list and take over unsubscribes from Brevo. Off: consents are still recorded in the customer file but not transferred.', 'Synchroniser les consentements clients avec une liste Brevo et reprendre les désinscriptions de Brevo. Désactivé : les consentements restent enregistrés dans la fiche client, sans transfert.', 'Sincronizar los consentimientos de clientes con una lista de Brevo y adoptar las bajas de Brevo. Desactivado: los consentimientos se siguen registrando en la ficha del cliente, pero no se transfieren.', 'Sincronizar os consentimentos dos clientes com uma lista do Brevo e assumir os cancelamentos do Brevo. Desligado: os consentimentos continuam registados na ficha do cliente, mas não são transferidos.'],
    ['Brevo-Verbindung', 'Brevo connection', 'Connexion Brevo', 'Conexión con Brevo', 'Ligação ao Brevo'],
    ['Die Kasse hält fest, wer wann eingewilligt hat. Versand, Abmeldelink und Double-Opt-in laufen bei Brevo. Abmeldungen aus Brevo kommen in die Kundenakte zurück.', 'The POS records who consented and when. Sending, the unsubscribe link and double opt-in run at Brevo. Unsubscribes from Brevo come back into the customer file.', 'La caisse enregistre qui a consenti et quand. L’envoi, le lien de désinscription et le double opt-in se font chez Brevo. Les désinscriptions Brevo reviennent dans la fiche client.', 'La caja registra quién dio su consentimiento y cuándo. El envío, el enlace de baja y el doble opt-in se gestionan en Brevo. Las bajas de Brevo vuelven a la ficha del cliente.', 'A caixa regista quem consentiu e quando. O envio, o link de cancelamento e o duplo opt-in correm no Brevo. Os cancelamentos do Brevo voltam para a ficha do cliente.'],
    ['API-Schlüssel', 'API key', 'Clé API', 'Clave API', 'Chave API'],
    ['Beispielschlüssel', 'Sample key', 'Clé d’exemple', 'Clave de ejemplo', 'Chave de exemplo'],
    ['Trennen', 'Disconnect', 'Déconnecter', 'Desconectar', 'Desligar'],
    ['Nicht verbunden', 'Not connected', 'Non connecté', 'No conectado', 'Não ligado'],
    ['Verbunden', 'Connected', 'Connecté', 'Conectado', 'Ligado'],
    ['Liste in Brevo', 'List in Brevo', 'Liste dans Brevo', 'Lista en Brevo', 'Lista no Brevo'],
    ['Absendername', 'Sender name', 'Nom de l’expéditeur', 'Nombre del remitente', 'Nome do remetente'],
    ['Absender-E-Mail (in Brevo bestätigt)', 'Sender e-mail (verified in Brevo)', 'E-mail de l’expéditeur (validé dans Brevo)', 'Correo del remitente (verificado en Brevo)', 'E-mail do remetente (verificado no Brevo)'],
    ['Double-Opt-in-Vorlage (ID)', 'Double opt-in template (ID)', 'Modèle double opt-in (ID)', 'Plantilla de doble opt-in (ID)', 'Modelo de duplo opt-in (ID)'],
    ['Die Absender-E-Mail ist ungültig.', 'The sender e-mail is invalid.', 'L’e-mail de l’expéditeur n’est pas valide.', 'El correo del remitente no es válido.', 'O e-mail do remetente é inválido.'],
    ['Anmeldungen über die Website laufen über ein Brevo-Formular mit Double-Opt-in. In der Kasse steht dann der Weg „Online-Formular (Double-Opt-in)“.', 'Sign-ups on the website go through a Brevo form with double opt-in. The POS then shows the channel “Online form (double opt-in)”.', 'Les inscriptions sur le site passent par un formulaire Brevo avec double opt-in. La caisse indique alors le canal « Formulaire en ligne (double opt-in) ».', 'Las altas en la web pasan por un formulario de Brevo con doble opt-in. En la caja figura entonces el canal «Formulario online (doble opt-in)».', 'As inscrições no site passam por um formulário do Brevo com duplo opt-in. Na caixa aparece então o canal «Formulário online (duplo opt-in)».'],
    ['Abgleich', 'Sync', 'Synchronisation', 'Sincronización', 'Sincronização'],
    ['Jede Änderung einer Einwilligung geht sofort an Brevo.', 'Every change to a consent goes to Brevo right away.', 'Chaque modification d’un consentement part aussitôt chez Brevo.', 'Cada cambio de un consentimiento se envía de inmediato a Brevo.', 'Cada alteração de um consentimento vai de imediato para o Brevo.'],
    ['Änderungen gehen nur mit „Jetzt abgleichen“ an Brevo.', 'Changes only go to Brevo with “Sync now”.', 'Les modifications ne partent chez Brevo qu’avec « Synchroniser ».', 'Los cambios solo llegan a Brevo con «Sincronizar ahora».', 'As alterações só vão para o Brevo com «Sincronizar agora».'],
    ['Automatisch:', 'Automatic:', 'Automatique :', 'Automático:', 'Automático:'],
    ['Automatisch: An', 'Automatic: On', 'Automatique : activé', 'Automático: activado', 'Automático: ligado'],
    ['Automatisch: Aus', 'Automatic: Off', 'Automatique : désactivé', 'Automático: desactivado', 'Automático: desligado'],
    ['Automatischer Abgleich', 'Automatic sync', 'Synchronisation automatique', 'Sincronización automática', 'Sincronização automática'],
    ['Kunden mit Einwilligung', 'Customers with consent', 'Clients ayant consenti', 'Clientes con consentimiento', 'Clientes com consentimento'],
    ['Offen für Brevo', 'Pending for Brevo', 'En attente pour Brevo', 'Pendiente para Brevo', 'Pendente para o Brevo'],
    ['Letzter Abgleich', 'Last sync', 'Dernière synchronisation', 'Última sincronización', 'Última sincronização'],
    ['noch nie', 'never', 'jamais', 'nunca', 'nunca'],
    ['Alles abgeglichen', 'All in sync', 'Tout est synchronisé', 'Todo sincronizado', 'Tudo sincronizado'],
    ['Jetzt abgleichen', 'Sync now', 'Synchroniser', 'Sincronizar ahora', 'Sincronizar agora'],
    ['Kunden mit Einwilligung zeigen', 'Show customers with consent', 'Afficher les clients ayant consenti', 'Mostrar clientes con consentimiento', 'Mostrar clientes com consentimento'],
    ['Protokoll', 'Log', 'Journal', 'Registro', 'Registo'],
    ['Feldzuordnung', 'Field mapping', 'Correspondance des champs', 'Asignación de campos', 'Mapeamento de campos'],
    ['Diese Kundendaten gehen an Brevo. Mehr nicht: keine Umsätze, keine Belege.', 'These customer data go to Brevo. Nothing else: no sales, no receipts.', 'Ces données client vont chez Brevo. Rien d’autre : ni chiffre d’affaires, ni tickets.', 'Estos datos del cliente van a Brevo. Nada más: ni ventas ni tiques.', 'Estes dados do cliente vão para o Brevo. Mais nada: nem vendas, nem talões.'],
    ['Name / Firma', 'Name / company', 'Nom / société', 'Nombre / empresa', 'Nome / empresa'],
    ['Kundentyp', 'Customer type', 'Type de client', 'Tipo de cliente', 'Tipo de cliente'],
    ['Eingewilligt am', 'Consent given on', 'Consentement le', 'Consentimiento el', 'Consentimento em'],
    ['Weg der Einwilligung', 'Consent channel', 'Canal du consentement', 'Canal del consentimiento', 'Canal do consentimento'],
    ['email (Schlüssel)', 'email (key)', 'email (clé)', 'email (clave)', 'email (chave)'],
    ['NACHNAME bzw. FIRMA', 'NACHNAME or FIRMA', 'NACHNAME ou FIRMA', 'NACHNAME o FIRMA', 'NACHNAME ou FIRMA'],
    ['Simuliert: Im Prototyp wird nichts an Brevo gesendet und der API-Schlüssel nicht gespeichert. Im Betrieb liegt der Schlüssel nur auf dem Server, nie im Browser.', 'Simulated: the prototype sends nothing to Brevo and does not store the API key. In operation the key lives only on the server, never in the browser.', 'Simulé : le prototype n’envoie rien à Brevo et n’enregistre pas la clé API. En production, la clé reste uniquement sur le serveur, jamais dans le navigateur.', 'Simulado: el prototipo no envía nada a Brevo ni guarda la clave API. En producción, la clave solo está en el servidor, nunca en el navegador.', 'Simulado: o protótipo não envia nada para o Brevo nem guarda a chave API. Em produção, a chave fica só no servidor, nunca no navegador.'],
    ['Bitte zuerst den API-Schlüssel eintragen und die Verbindung testen.', 'Please enter the API key and test the connection first.', 'Veuillez d’abord saisir la clé API et tester la connexion.', 'Introduzca primero la clave API y pruebe la conexión.', 'Introduza primeiro a chave API e teste a ligação.'],
    ['Das ist kein Brevo-API-Schlüssel. Er beginnt mit „xkeysib-“ (Brevo › SMTP & API › API-Schlüssel).', 'This is not a Brevo API key. It starts with “xkeysib-” (Brevo › SMTP & API › API keys).', 'Ce n’est pas une clé API Brevo. Elle commence par « xkeysib- » (Brevo › SMTP & API › Clés API).', 'No es una clave API de Brevo. Empieza por «xkeysib-» (Brevo › SMTP & API › Claves API).', 'Não é uma chave API do Brevo. Começa por «xkeysib-» (Brevo › SMTP & API › Chaves API).'],
    ['Verbindung wird geprüft …', 'Checking connection …', 'Vérification de la connexion …', 'Comprobando la conexión …', 'A verificar a ligação …'],
    ['Verbunden (simuliert). Listen und Absender wurden geladen.', 'Connected (simulated). Lists and senders were loaded.', 'Connecté (simulé). Listes et expéditeurs chargés.', 'Conectado (simulado). Se han cargado las listas y los remitentes.', 'Ligado (simulado). Listas e remetentes carregados.'],
    ['Verbindung steht (simuliert).', 'Connection is up (simulated).', 'La connexion est établie (simulé).', 'La conexión está activa (simulado).', 'A ligação está ativa (simulado).'],
    ['Verbindung getrennt. Die Einwilligungen bleiben in der Kasse erhalten.', 'Disconnected. The consents stay in the POS.', 'Déconnecté. Les consentements restent dans la caisse.', 'Desconectado. Los consentimientos se conservan en la caja.', 'Desligado. Os consentimentos ficam na caixa.'],
    ['Noch nicht übertragen', 'Not transferred yet', 'Pas encore transféré', 'Aún no transferido', 'Ainda não transferido'],
    ['Abgemeldet (Link im Newsletter, über Brevo)', 'Unsubscribed (link in the newsletter, via Brevo)', 'Désinscrit (lien dans la newsletter, via Brevo)', 'Baja (enlace en la newsletter, vía Brevo)', 'Cancelado (link na newsletter, via Brevo)']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Verbunden · (.+)$/, {en: 'Connected · $1', fr: 'Connecté · $1', es: 'Conectado · $1', pt: 'Ligado · $1'}],
    [/^(\d+) neu, (\d+) abzumelden$/, {en: '$1 new, $2 to unsubscribe', fr: '$1 nouveaux, $2 à désinscrire', es: '$1 nuevos, $2 por dar de baja', pt: '$1 novos, $2 a cancelar'}],
    [/^Abgleich fertig: (\d+) übertragen · (\d+) abgemeldet · (\d+) Abmeldungen aus Brevo\.$/, {en: 'Sync done: $1 transferred · $2 unsubscribed · $3 unsubscribes from Brevo.', fr: 'Synchronisation terminée : $1 transférés · $2 désinscrits · $3 désinscriptions venant de Brevo.', es: 'Sincronización terminada: $1 transferidos · $2 dados de baja · $3 bajas desde Brevo.', pt: 'Sincronização concluída: $1 transferidos · $2 cancelados · $3 cancelamentos do Brevo.'}],
    [/^(\d+) übertragen · (\d+) abgemeldet · (\d+) Abmeldungen aus Brevo$/, {en: '$1 transferred · $2 unsubscribed · $3 unsubscribes from Brevo', fr: '$1 transférés · $2 désinscrits · $3 désinscriptions venant de Brevo', es: '$1 transferidos · $2 dados de baja · $3 bajas desde Brevo', pt: '$1 transferidos · $2 cancelados · $3 cancelamentos do Brevo'}],
    [/^(\d+) übertragen · (\d+) abgemeldet · (\d+) Abmeldungen aus Brevo \(automatisch\)$/, {en: '$1 transferred · $2 unsubscribed · $3 unsubscribes from Brevo (automatic)', fr: '$1 transférés · $2 désinscrits · $3 désinscriptions venant de Brevo (automatique)', es: '$1 transferidos · $2 dados de baja · $3 bajas desde Brevo (automático)', pt: '$1 transferidos · $2 cancelados · $3 cancelamentos do Brevo (automático)'}],
    [/^Auf der Liste „(.+)“ · Abgleich (.+)$/, {en: 'On the list “$1” · synced $2', fr: 'Sur la liste « $1 » · synchronisé $2', es: 'En la lista «$1» · sincronizado $2', pt: 'Na lista «$1» · sincronizado $2'}],
    [/^Abgemeldet · Abgleich (.+)$/, {en: 'Unsubscribed · synced $1', fr: 'Désinscrit · synchronisé $1', es: 'Baja · sincronizado $1', pt: 'Cancelado · sincronizado $1'}]
  ].forEach(function (m) { I.muster.push(m); });
  // v12.99 Liquiditäts-Dashboard
  [
    ['Liquidität', 'Liquidity', 'Trésorerie', 'Liquidez', 'Liquidez'],
    ['Finanzen', 'Finance', 'Finances', 'Finanzas', 'Finanças'],
    ['Planung als CSV', 'Plan as CSV', 'Plan en CSV', 'Plan en CSV', 'Plano em CSV'],
    ['30 Tage', '30 days', '30 jours', '30 días', '30 dias'],
    ['60 Tage', '60 days', '60 jours', '60 días', '60 dias'],
    ['90 Tage', '90 days', '90 jours', '90 días', '90 dias'],
    ['Liquide Mittel heute', 'Cash today', 'Trésorerie aujourd’hui', 'Liquidez hoy', 'Liquidez hoje'],
    ['Tiefster Stand', 'Lowest balance', 'Solde le plus bas', 'Saldo más bajo', 'Saldo mais baixo'],
    ['Verlauf je Woche', 'Weekly trend', 'Évolution par semaine', 'Evolución semanal', 'Evolução semanal'],
    ['Zuflüsse', 'Inflows', 'Entrées', 'Entradas', 'Entradas'],
    ['Abflüsse', 'Outflows', 'Sorties', 'Salidas', 'Saídas'],
    ['Reserve', 'Reserve', 'Réserve', 'Reserva', 'Reserva'],
    ['Fälligkeiten', 'Due dates', 'Échéances', 'Vencimientos', 'Vencimentos'],
    ['bis 7 Tage', 'up to 7 days', 'jusqu’à 7 jours', 'hasta 7 días', 'até 7 dias'],
    ['8–30 Tage', '8–30 days', '8–30 jours', '8–30 días', '8–30 dias'],
    ['31–60 Tage', '31–60 days', '31–60 jours', '31–60 días', '31–60 dias'],
    ['61–90 Tage', '61–90 days', '61–90 jours', '61–90 días', '61–90 dias'],
    ['Kundenbestellungen', 'Customer orders', 'Commandes clients', 'Pedidos de clientes', 'Encomendas de clientes'],
    ['Ladenumsatz (erwartet)', 'Store sales (expected)', 'Ventes en magasin (prévues)', 'Ventas en tienda (previstas)', 'Vendas na loja (previstas)'],
    ['Summe Zuflüsse', 'Total inflows', 'Total des entrées', 'Total de entradas', 'Total de entradas'],
    ['Summe Abflüsse', 'Total outflows', 'Total des sorties', 'Total de salidas', 'Total de saídas'],
    ['Bestellobligo', 'Purchase commitments', 'Engagements de commande', 'Compromisos de compra', 'Compromissos de compra'],
    ['Regelmäßige Zahlungen', 'Recurring payments', 'Paiements récurrents', 'Pagos periódicos', 'Pagamentos recorrentes'],
    ['Erwartete Zahlungen', 'Expected payments', 'Paiements prévus', 'Pagos previstos', 'Pagamentos previstos'],
    ['Keine Zahlungen in dieser Auswahl.', 'No payments in this selection.', 'Aucun paiement dans cette sélection.', 'No hay pagos en esta selección.', 'Sem pagamentos nesta seleção.'],
    ['Kunde, Lieferant, Rechnung oder Bestellung', 'Customer, supplier, invoice or order', 'Client, fournisseur, facture ou commande', 'Cliente, proveedor, factura o pedido', 'Cliente, fornecedor, fatura ou encomenda'],
    ['Annahmen', 'Assumptions', 'Hypothèses', 'Supuestos', 'Pressupostos'],
    ['Werte, die das POS nicht kennt. Im Prototyp nur im Browser gespeichert.', 'Values the POS does not know. In the prototype stored in the browser only.', 'Valeurs que la caisse ne connaît pas. Dans le prototype, enregistrées uniquement dans le navigateur.', 'Valores que el TPV no conoce. En el prototipo solo se guardan en el navegador.', 'Valores que o POS não conhece. No protótipo guardados apenas no navegador.'],
    ['Beispielwerte', 'Sample values', 'Valeurs d’exemple', 'Valores de ejemplo', 'Valores de exemplo'],
    ['Kontostand Bank (€)', 'Bank balance (€)', 'Solde bancaire (€)', 'Saldo bancario (€)', 'Saldo bancário (€)'],
    ['Reserve – nicht unterschreiten (€)', 'Reserve – do not go below (€)', 'Réserve – ne pas descendre en dessous (€)', 'Reserva – no bajar de (€)', 'Reserva – não descer abaixo de (€)'],
    ['Ladenumsatz je Woche (€)', 'Store sales per week (€)', 'Ventes en magasin par semaine (€)', 'Ventas en tienda por semana (€)', 'Vendas na loja por semana (€)'],
    ['Eingerechnet', 'Included', 'Inclus', 'Incluido', 'Incluído'],
    ['Nicht eingerechnet', 'Not included', 'Non inclus', 'No incluido', 'Não incluído'],
    ['Ø übernehmen', 'Use average', 'Reprendre la moyenne', 'Usar promedio', 'Usar média'],
    ['Überfällige Kundenzahlungen', 'Overdue customer payments', 'Paiements clients en retard', 'Pagos de clientes vencidos', 'Pagamentos de clientes em atraso'],
    ['Offene Kundenrechnungen und Restzahlungen, deren Fälligkeit vorbei ist. Eingerechnet: als Eingang heute.', 'Open customer invoices and balances past their due date. Included: counted as received today.', 'Factures clients et soldes échus. Inclus : comptés comme encaissés aujourd’hui.', 'Facturas de clientes y saldos vencidos. Incluido: se cuentan como cobrados hoy.', 'Faturas de clientes e saldos vencidos. Incluído: contados como recebidos hoje.'],
    ['Regelmäßige Zahlungen (monatlich)', 'Recurring payments (monthly)', 'Paiements récurrents (mensuels)', 'Pagos periódicos (mensuales)', 'Pagamentos recorrentes (mensais)'],
    ['Zahlung hinzufügen', 'Add payment', 'Ajouter un paiement', 'Añadir pago', 'Adicionar pagamento'],
    ['Annahmen zurücksetzen?', 'Reset assumptions?', 'Réinitialiser les hypothèses ?', '¿Restablecer supuestos?', 'Repor pressupostos?'],
    ['Kontostand, Reserve, Ladenumsatz und regelmäßige Zahlungen gehen auf die Beispielwerte zurück.', 'Bank balance, reserve, store sales and recurring payments go back to the sample values.', 'Solde, réserve, ventes en magasin et paiements récurrents reviennent aux valeurs d’exemple.', 'Saldo, reserva, ventas en tienda y pagos periódicos vuelven a los valores de ejemplo.', 'Saldo, reserva, vendas na loja e pagamentos recorrentes voltam aos valores de exemplo.'],
    ['Liquidität einsehen', 'View liquidity', 'Voir la trésorerie', 'Ver liquidez', 'Ver liquidez'],
    ['Liquiditätsplanung bearbeiten', 'Edit liquidity planning', 'Modifier le plan de trésorerie', 'Editar planificación de liquidez', 'Editar planeamento de liquidez'],
    ['Ändern dürfen Admin und Filialleitung (Recht „Liquiditätsplanung bearbeiten“).', 'Admin and store manager may change this (permission “Edit liquidity planning”).', 'Modifiable par l’admin et le responsable (droit « Modifier le plan de trésorerie »).', 'Pueden cambiarlo admin y encargado (permiso «Editar planificación de liquidez»).', 'Podem alterar admin e gerente (permissão «Editar planeamento de liquidez»).'],
    ['Der Stand bleibt im gewählten Zeitraum über der Reserve von', 'The balance stays above the reserve of', 'Le solde reste au-dessus de la réserve de', 'El saldo se mantiene por encima de la reserva de', 'O saldo mantém-se acima da reserva de'],
    ['Miete Laden & Bootshalle', 'Rent store & boat hall', 'Loyer magasin & hangar', 'Alquiler tienda y nave', 'Renda loja e hangar'],
    ['Umsatzsteuer-Vorauszahlung', 'VAT prepayment', 'Acompte de TVA', 'Pago a cuenta del IVA', 'Pagamento antecipado de IVA'],
    ['Versicherungen & Leasing', 'Insurance & leasing', 'Assurances & leasing', 'Seguros y leasing', 'Seguros e leasing'],
    ['Löhne & Gehälter', 'Wages & salaries', 'Salaires', 'Sueldos y salarios', 'Salários'],,
    ['Kein gültiger Betrag – gerechnet wird mit 0 €.', 'Not a valid amount – calculated as 0 €.', 'Montant non valide – calculé avec 0 €.', 'Importe no válido: se calcula con 0 €.', 'Valor inválido – calculado com 0 €.'],
    ['Kein gültiger Betrag – diese Zahlung wird nicht eingerechnet.', 'Not a valid amount – this payment is not included.', 'Montant non valide – ce paiement n’est pas pris en compte.', 'Importe no válido: este pago no se incluye.', 'Valor inválido – este pagamento não é incluído.'],
    ['Tag im Monat', 'Day of month', 'Jour du mois', 'Día del mes', 'Dia do mês'],
    ['unter der Reserve', 'below the reserve', 'sous la réserve', 'por debajo de la reserva', 'abaixo da reserva'],
    ['Kontostand', 'Balance', 'Solde', 'Saldo', 'Saldo'],
    ['am', 'on day', 'le', 'el día', 'no dia'],
    ['Zu- und Abflüsse je Woche mit Kontostand', 'Inflows and outflows per week with balance', 'Entrées et sorties par semaine avec solde', 'Entradas y salidas por semana con saldo', 'Entradas e saídas por semana com saldo'],
    ['Überfällige Posten sind für heute eingeplant (überfällige Kundenzahlungen lassen sich unter Annahmen herausnehmen). Bestellobligo = bestellte Ware, zu der noch keine Eingangsrechnung erfasst ist (fällig nach Liefertermin und Zahlungsziel des Lieferanten).', 'Overdue items are planned for today (overdue customer payments can be excluded under Assumptions). Purchase commitments = ordered goods without a supplier invoice yet (due after delivery date plus the supplier’s payment terms).', 'Les postes échus sont prévus pour aujourd’hui (les paiements clients en retard peuvent être exclus dans Hypothèses). Engagements de commande = marchandises commandées sans facture fournisseur (échéance : date de livraison + délai de paiement du fournisseur).', 'Las partidas vencidas se planifican para hoy (los pagos de clientes vencidos se pueden excluir en Supuestos). Compromisos de compra = mercancía pedida aún sin factura de proveedor (vence tras la fecha de entrega más el plazo de pago del proveedor).', 'Os itens vencidos são planeados para hoje (os pagamentos de clientes em atraso podem ser excluídos em Pressupostos). Compromissos de compra = mercadoria encomendada ainda sem fatura do fornecedor (vence após a data de entrega mais o prazo de pagamento do fornecedor).']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Zuflüsse bis (\d\d\.\d\d\.)$/, {en: 'Inflows until $1', fr: 'Entrées jusqu’au $1', es: 'Entradas hasta $1', pt: 'Entradas até $1'}],
    [/^Abflüsse bis (\d\d\.\d\d\.)$/, {en: 'Outflows until $1', fr: 'Sorties jusqu’au $1', es: 'Salidas hasta $1', pt: 'Saídas até $1'}],
    [/^Stand am (\d\d\.\d\d\.)$/, {en: 'Balance on $1', fr: 'Solde au $1', es: 'Saldo el $1', pt: 'Saldo em $1'}],
    [/^(\d+) Posten$/, {en: '$1 items', fr: '$1 postes', es: '$1 partidas', pt: '$1 itens'}],
    [/^Bank (.+) · Kasse (.+)$/, {en: 'Bank $1 · till $2', fr: 'Banque $1 · caisse $2', es: 'Banco $1 · caja $2', pt: 'Banco $1 · caixa $2'}],
    [/^(.+) gegenüber heute$/, {en: '$1 vs. today', fr: '$1 par rapport à aujourd’hui', es: '$1 respecto a hoy', pt: '$1 face a hoje'}],
    [/^Stand (\S+) · Prognose bis (\S+) · im Prototyp simuliert$/, {en: 'As of $1 · forecast until $2 · simulated in the prototype', fr: 'État au $1 · prévision jusqu’au $2 · simulé dans le prototype', es: 'A $1 · previsión hasta $2 · simulado en el prototipo', pt: 'A $1 · previsão até $2 · simulado no protótipo'}],
    [/^Zuflüsse \((\d+)\)$/, {en: 'Inflows ($1)', fr: 'Entrées ($1)', es: 'Entradas ($1)', pt: 'Entradas ($1)'}],
    [/^Abflüsse \((\d+)\)$/, {en: 'Outflows ($1)', fr: 'Sorties ($1)', es: 'Salidas ($1)', pt: 'Saídas ($1)'}],
    [/^seit (\S+) fällig \((\d+) Tage?\)$/, {en: 'due since $1 ($2 d)', fr: 'échu depuis le $1 ($2 j)', es: 'vencido desde $1 ($2 d)', pt: 'vencido desde $1 ($2 d)'}],
    [/^Tag im Monat bitte zwischen 1 und 31 – gerechnet wird mit (\d+)\.$/, {en: 'Day of month must be 1 to 31 – calculated with $1.', fr: 'Jour du mois entre 1 et 31 – calculé avec $1.', es: 'Día del mes entre 1 y 31: se calcula con $1.', pt: 'Dia do mês entre 1 e 31 – calculado com $1.'}],
    [/^Woche ab (\d\d\.\d\d\.)$/, {en: 'Week from $1', fr: 'Semaine du $1', es: 'Semana desde $1', pt: 'Semana a partir de $1'}],
    [/^am (\d\d\.\d\d\.\d{4})$/, {en: 'on $1', fr: 'le $1', es: 'el $1', pt: 'em $1'}],
    [/^Woche ab (\d\d\.\d\d\.): Zuflüsse (.+)$/, {en: 'Week from $1: inflows $2', fr: 'Semaine du $1 : entrées $2', es: 'Semana desde $1: entradas $2', pt: 'Semana a partir de $1: entradas $2'}],
    [/^Woche ab (\d\d\.\d\d\.): Abflüsse (.+)$/, {en: 'Week from $1: outflows $2', fr: 'Semaine du $1 : sorties $2', es: 'Semana desde $1: salidas $2', pt: 'Semana a partir de $1: saídas $2'}],
    [/^Stand heute: (.+)$/, {en: 'Balance today: $1', fr: 'Solde aujourd’hui : $1', es: 'Saldo hoy: $1', pt: 'Saldo hoje: $1'}],
    [/^Stand Ende Woche ab (\d\d\.\d\d\.): (.+)$/, {en: 'Balance end of week from $1: $2', fr: 'Solde fin de la semaine du $1 : $2', es: 'Saldo al final de la semana desde $1: $2', pt: 'Saldo no fim da semana a partir de $1: $2'}],
    [/^Die liquiden Mittel liegen schon heute unter der Reserve von (.+)\.$/, {en: 'Cash is already below the reserve of $1 today.', fr: 'La trésorerie est déjà sous la réserve de $1 aujourd’hui.', es: 'La liquidez ya está hoy por debajo de la reserva de $1.', pt: 'A liquidez já está hoje abaixo da reserva de $1.'}],
    [/^Am (\S+) fällt der Stand voraussichtlich unter die Reserve von (.+)\. Tiefster Stand (.+) am (\S+)\.$/, {en: 'On $1 the balance is expected to fall below the reserve of $2. Lowest balance $3 on $4.', fr: 'Le $1, le solde devrait passer sous la réserve de $2. Solde le plus bas $3 le $4.', es: 'El $1 el saldo caerá previsiblemente por debajo de la reserva de $2. Saldo más bajo $3 el $4.', pt: 'Em $1 o saldo deverá ficar abaixo da reserva de $2. Saldo mais baixo $3 em $4.'}],
    [/^Der Stand bleibt im gewählten Zeitraum über der Reserve von (.+)\.$/, {en: 'The balance stays above the reserve of $1 in the selected period.', fr: 'Le solde reste au-dessus de la réserve de $1 sur la période choisie.', es: 'El saldo se mantiene por encima de la reserva de $1 en el periodo elegido.', pt: 'O saldo mantém-se acima da reserva de $1 no período escolhido.'}],
    [/^Ø der letzten 4 Wochen: (.+) je Woche \(bar und Karte, ohne Rechnungsverkäufe\)\.$/, {en: 'Average of the last 4 weeks: $1 per week (cash and card, without invoice sales).', fr: 'Moyenne des 4 dernières semaines : $1 par semaine (espèces et carte, sans ventes sur facture).', es: 'Promedio de las últimas 4 semanas: $1 por semana (efectivo y tarjeta, sin ventas a factura).', pt: 'Média das últimas 4 semanas: $1 por semana (dinheiro e cartão, sem vendas a fatura).'}],
    [/^Ø der letzten 4 Wochen: (.+) je Woche \(bar und Karte, ohne Rechnungsverkäufe\)\. Eigener Wert eingetragen\.$/, {en: 'Average of the last 4 weeks: $1 per week (cash and card, without invoice sales). Own value entered.', fr: 'Moyenne des 4 dernières semaines : $1 par semaine (espèces et carte, sans ventes sur facture). Valeur propre saisie.', es: 'Promedio de las últimas 4 semanas: $1 por semana (efectivo y tarjeta, sin ventas a factura). Valor propio introducido.', pt: 'Média das últimas 4 semanas: $1 por semana (dinheiro e cartão, sem vendas a fatura). Valor próprio introduzido.'}],
    [/^Alle (\d+) Zahlungen zeigen$/, {en: 'Show all $1 payments', fr: 'Afficher les $1 paiements', es: 'Mostrar los $1 pagos', pt: 'Mostrar os $1 pagamentos'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
(function () {
  // Kanu v13.03 / neutral v1.42 – Einstellungen › Schriften
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Schriften', 'Fonts', 'Polices', 'Fuentes', 'Tipos de letra'],
    ['Eigene Schriften hochladen und festlegen, wo sie erscheinen', 'Upload your own fonts and choose where they appear', 'Importer vos polices et choisir où elles apparaissent', 'Subir fuentes propias y elegir dónde aparecen', 'Carregar tipos de letra próprios e escolher onde aparecem'],
    ['Eigene Schriften', 'Your own fonts', 'Vos polices', 'Fuentes propias', 'Tipos de letra próprios'],
    ['Schriftdateien hochladen (WOFF2, WOFF, TTF oder OTF, je höchstens 3 MB). Mehrere Schnitte einer Familie, z. B. Regular und Bold, gehören zusammen.', 'Upload font files (WOFF2, WOFF, TTF or OTF, max. 3 MB each). Several weights of one family, e.g. Regular and Bold, are grouped.', 'Importer des fichiers de police (WOFF2, WOFF, TTF ou OTF, 3 Mo max. chacun). Plusieurs graisses d’une famille, p. ex. Regular et Bold, sont regroupées.', 'Subir archivos de fuente (WOFF2, WOFF, TTF u OTF, máx. 3 MB cada uno). Varios pesos de una familia, p. ej. Regular y Bold, se agrupan.', 'Carregar ficheiros de letra (WOFF2, WOFF, TTF ou OTF, máx. 3 MB cada). Vários pesos de uma família, p. ex. Regular e Bold, ficam juntos.'],
    ['Schrift hochladen', 'Upload font', 'Importer une police', 'Subir fuente', 'Carregar tipo de letra'],
    ['Noch keine eigene Schrift hochgeladen. Bis dahin stehen die eingebauten Schriften zur Wahl.', 'No font uploaded yet. Until then, the built-in fonts are available.', 'Aucune police importée. En attendant, les polices intégrées sont disponibles.', 'Aún no se ha subido ninguna fuente. Mientras tanto, están disponibles las fuentes integradas.', 'Ainda não foi carregado nenhum tipo de letra. Até lá, estão disponíveis os tipos integrados.'],
    ['Laut Schriftdatei ist das Einbetten nicht erlaubt (Restricted License). Nur verwenden, wenn Ihre Lizenz die Nutzung als Webfont ausdrücklich erlaubt.', 'The font file does not allow embedding (Restricted License). Only use it if your licence explicitly allows web font use.', 'Le fichier interdit l’incorporation (Restricted License). À n’utiliser que si votre licence autorise expressément l’usage en webfont.', 'El archivo no permite incrustar la fuente (Restricted License). Úsela solo si su licencia permite expresamente el uso como webfont.', 'O ficheiro não permite incorporação (Restricted License). Use apenas se a sua licença permitir expressamente o uso como webfont.'],
    ['Lizenz: Laden Sie nur Schriften hoch, deren Lizenz die Einbettung in Webseiten oder Apps erlaubt (Webfont-Lizenz). Fürs Bon-PDF wird die Schrift eingebettet; das geht nur mit TTF-Dateien.', 'Licence: only upload fonts whose licence allows embedding in websites or apps (web font licence). The receipt PDF embeds the font; this only works with TTF files.', 'Licence : n’importez que des polices dont la licence autorise l’incorporation dans des sites ou applications (licence webfont). Le PDF du ticket incorpore la police ; cela ne fonctionne qu’avec des fichiers TTF.', 'Licencia: suba solo fuentes cuya licencia permita incrustarlas en webs o apps (licencia webfont). El PDF del tique incrusta la fuente; solo funciona con archivos TTF.', 'Licença: carregue apenas tipos de letra cuja licença permita a incorporação em sites ou apps (licença webfont). O PDF do talão incorpora a letra; só funciona com ficheiros TTF.'],
    ['Wo welche Schrift', 'Which font where', 'Quelle police où', 'Qué fuente dónde', 'Que letra onde'],
    ['Die Änderung wirkt sofort auf dieser Kasse. Rechnungen und andere A4-Dokumente behalten ihre Schrift.', 'Changes apply immediately on this register. Invoices and other A4 documents keep their font.', 'La modification s’applique immédiatement à cette caisse. Les factures et autres documents A4 gardent leur police.', 'El cambio se aplica al instante en esta caja. Las facturas y demás documentos A4 conservan su fuente.', 'A alteração aplica-se de imediato a esta caixa. Faturas e outros documentos A4 mantêm a sua letra.'],
    ['Alles auf Vorgabe', 'Reset all to default', 'Tout par défaut', 'Todo por defecto', 'Tudo por defeito'],
    ['Vorgabe', 'Default', 'Par défaut', 'Por defecto', 'Padrão'],
    ['Prototyp: Schriften und Zuordnung liegen nur in diesem Browser. Im Betrieb liegen sie auf dem Server und gelten für alle Kassen.', 'Prototype: fonts and assignments are stored only in this browser. In production they are stored on the server and apply to all registers.', 'Prototype : les polices et leur affectation ne sont stockées que dans ce navigateur. En production, elles sont sur le serveur et valent pour toutes les caisses.', 'Prototipo: las fuentes y su asignación solo se guardan en este navegador. En producción están en el servidor y valen para todas las cajas.', 'Protótipo: as letras e a atribuição ficam só neste navegador. Em produção ficam no servidor e valem para todas as caixas.'],
    ['Oberfläche', 'Interface', 'Interface', 'Interfaz', 'Interface'],
    ['Menüs, Beschriftungen, Fließtext', 'Menus, labels, body text', 'Menus, libellés, texte courant', 'Menús, etiquetas, texto', 'Menus, etiquetas, texto corrido'],
    ['Überschriften', 'Headings', 'Titres', 'Títulos', 'Títulos'],
    ['Seiten-, Karten- und Dialogtitel', 'Page, card and dialog titles', 'Titres de pages, cartes et dialogues', 'Títulos de páginas, tarjetas y diálogos', 'Títulos de páginas, cartões e diálogos'],
    ['Artikelnummern', 'Item numbers', 'Références', 'Números de artículo', 'Referências'],
    ['SKU in der Kasse', 'SKU at the checkout', 'SKU à la caisse', 'SKU en la caja', 'SKU no caixa'],
    ['Preise und Summen', 'Prices and totals', 'Prix et totaux', 'Precios y totales', 'Preços e totais'],
    ['Beträge und Mengen in der Kasse', 'Amounts and quantities at the checkout', 'Montants et quantités à la caisse', 'Importes y cantidades en la caja', 'Montantes e quantidades no caixa'],
    ['Statusanzeigen', 'Status indicators', 'Indicateurs d’état', 'Indicadores de estado', 'Indicadores de estado'],
    ['Status-Pillen in der Kasse', 'Status pills at the checkout', 'Pastilles d’état à la caisse', 'Píldoras de estado en la caja', 'Etiquetas de estado no caixa'],
    ['Eingabefelder', 'Input fields', 'Champs de saisie', 'Campos de entrada', 'Campos de entrada'],
    ['Textfelder und Suche in der Kasse', 'Text fields and search at the checkout', 'Champs texte et recherche à la caisse', 'Campos de texto y búsqueda en la caja', 'Campos de texto e pesquisa no caixa'],
    ['Bons', 'Receipts', 'Tickets', 'Tiques', 'Talões'],
    ['Kassenbon, Z-Bon und Bon-PDF', 'Receipt, Z report and receipt PDF', 'Ticket, rapport Z et PDF du ticket', 'Tique, informe Z y PDF del tique', 'Talão, relatório Z e PDF do talão'],
    ['Bon-PDF: wird eingebettet.', 'Receipt PDF: embedded.', 'PDF du ticket : incorporée.', 'PDF del tique: se incrusta.', 'PDF do talão: incorporada.'],
    ['Bon-PDF: nicht einbettbar (dafür eine TTF-Datei hochladen). Im PDF steht dann Inter.', 'Receipt PDF: cannot be embedded (upload a TTF file for that). The PDF then uses Inter.', 'PDF du ticket : incorporation impossible (importer un fichier TTF). Le PDF utilise alors Inter.', 'PDF del tique: no se puede incrustar (suba un archivo TTF). El PDF usa entonces Inter.', 'PDF do talão: não incorporável (carregue um ficheiro TTF). O PDF usa então Inter.'],
    ['Diese Schrift lässt sich nicht ins Bon-PDF einbetten (nur TTF). Kassenbon und Z-Bon zeigen sie, im PDF steht Inter.', 'This font cannot be embedded in the receipt PDF (TTF only). Receipt and Z report show it; the PDF uses Inter.', 'Cette police ne peut pas être incorporée au PDF du ticket (TTF uniquement). Ticket et rapport Z l’affichent, le PDF utilise Inter.', 'Esta fuente no se puede incrustar en el PDF del tique (solo TTF). Tique e informe Z la muestran; el PDF usa Inter.', 'Esta letra não pode ser incorporada no PDF do talão (só TTF). Talão e relatório Z mostram-na; o PDF usa Inter.'],
    ['Alle Bereiche zeigen wieder ihre Vorgabe. Hochgeladene Schriften bleiben erhalten.', 'All areas show their default again. Uploaded fonts are kept.', 'Toutes les zones reprennent leur valeur par défaut. Les polices importées sont conservées.', 'Todas las áreas vuelven a su valor por defecto. Las fuentes subidas se conservan.', 'Todas as áreas voltam ao padrão. As letras carregadas mantêm-se.'],
    ['Systemschrift', 'System font', 'Police système', 'Fuente del sistema', 'Letra do sistema'],
    ['Monospace (System)', 'Monospace (system)', 'Monospace (système)', 'Monoespaciada (sistema)', 'Monoespaçada (sistema)'],
    ['Name der Schrift', 'Font name', 'Nom de la police', 'Nombre de la fuente', 'Nome da letra'],
    ['Schnitt entfernen', 'Remove weight', 'Retirer la graisse', 'Quitar peso', 'Remover peso']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

/* v13.06 OP-Liste: Brutto und Netto */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['brutto', 'gross', 'TTC', 'bruto', 'bruto'],
    ['netto', 'net', 'HT', 'neto', 'líquido']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^(.+ €) brutto$/, {en: '$1 gross', fr: '$1 TTC', es: '$1 bruto', pt: '$1 bruto'}],
    [/^(.+ €) netto$/, {en: '$1 net', fr: '$1 HT', es: '$1 neto', pt: '$1 líquido'}],
    [/^Rechnung vom (\S+) · fällig (\S+)$/, {en: 'Invoice of $1 · due $2', fr: 'Facture du $1 · échéance $2', es: 'Factura del $1 · vence $2', pt: 'Fatura de $1 · vence $2'}]
  ].forEach(function (m) { I.muster.push(m); });
})();

/* v13.08 / neutral v1.46 Module: Kasse, E-Rechnung, Zahlungseingang, Eingangsrechnungen, Liquidität */
(function () {
  var I = window.ZYKOL_I18N; if (!I) return;
  var D = I.dict;
  [
    ['Kasse', 'Checkout', 'Caisse', 'Caja', 'Caixa'],
    ['Verkauf am Tresen: Warenkorb, Bezahlen, Bon mit TSE; Angebote, Bestellungen und Restzahlungen an der Kasse kassieren. Aus: kein Menüpunkt Kasse, kein Warenkorb in der Fußleiste, Start auf dem Dashboard; der Kassenabschluss ist dann ebenfalls aus.',
     'Counter sales: cart, payment, receipt with TSE; collect quotes, orders and remaining payments at the till. Off: no Checkout menu item, no cart in the footer, start on the dashboard; register closing is then off too.',
     'Vente au comptoir : panier, paiement, ticket avec TSE ; encaisser devis, commandes et soldes à la caisse. Désactivé : pas de menu Caisse, pas de panier en bas de page, démarrage sur le tableau de bord ; la clôture de caisse est alors aussi désactivée.',
     'Venta en mostrador: carrito, pago, ticket con TSE; cobrar presupuestos, pedidos y pagos pendientes en caja. Desactivado: sin menú Caja, sin carrito en el pie, inicio en el panel; el cierre de caja también se desactiva.',
     'Venda ao balcão: carrinho, pagamento, talão com TSE; cobrar orçamentos, encomendas e pagamentos em falta na caixa. Desligado: sem menu Caixa, sem carrinho no rodapé, início no painel; o fecho de caixa também fica desligado.'],
    ['E-Rechnung', 'E-invoice', 'Facture électronique', 'Factura electrónica', 'Fatura eletrónica'],
    ['Rechnungen an Firmen und Behörden als ZUGFeRD oder XRechnung, Reiter „E-Rechnung“ in den Einstellungen, Rechnungsformat und Leitweg-ID am Kunden. Aus: Rechnungen nur als PDF.',
     'Invoices to companies and authorities as ZUGFeRD or XRechnung, “E-invoice” tab in settings, invoice format and Leitweg ID on the customer. Off: invoices as PDF only.',
     'Factures aux entreprises et administrations en ZUGFeRD ou XRechnung, onglet « Facture électronique » dans les réglages, format de facture et identifiant Leitweg sur le client. Désactivé : factures en PDF uniquement.',
     'Facturas a empresas y administraciones como ZUGFeRD o XRechnung, pestaña «Factura electrónica» en ajustes, formato de factura e ID Leitweg en el cliente. Desactivado: facturas solo en PDF.',
     'Faturas a empresas e entidades públicas em ZUGFeRD ou XRechnung, separador «Fatura eletrónica» nas definições, formato da fatura e ID Leitweg no cliente. Desligado: faturas só em PDF.'],
    ['Zahlungseingang & Mahnwesen', 'Incoming payments & dunning', 'Encaissements & relances', 'Cobros y reclamaciones', 'Recebimentos e cobranças'],
    ['OP-Liste der Kundenrechnungen: Fälligkeit, Zahlungseingang buchen, Mahnstufen, Mahnsperre und Mahnung per E-Mail.',
     'Open items of customer invoices: due dates, record incoming payments, dunning levels, dunning block and reminders by email.',
     'Liste des factures clients ouvertes : échéances, enregistrer les encaissements, niveaux de relance, blocage et relance par e-mail.',
     'Lista de facturas de clientes pendientes: vencimientos, registrar cobros, niveles de reclamación, bloqueo y reclamación por correo.',
     'Lista de faturas de clientes em aberto: vencimentos, registar recebimentos, níveis de cobrança, bloqueio e cobrança por e-mail.'],
    ['Eingangsrechnungen', 'Supplier invoices', 'Factures fournisseurs', 'Facturas de proveedores', 'Faturas de fornecedores'],
    ['Rechnungen von Lieferanten zu Bestellungen erfassen (E-Rechnung, PDF oder Scan), prüfen und bezahlen; eigener Reiter in der OP-Liste.',
     'Record supplier invoices for orders (e-invoice, PDF or scan), check and pay them; own tab in the open items list.',
     'Saisir les factures fournisseurs liées aux commandes (facture électronique, PDF ou scan), les vérifier et les payer ; onglet dédié dans la liste des postes ouverts.',
     'Registrar facturas de proveedores de pedidos (factura electrónica, PDF o escaneo), revisarlas y pagarlas; pestaña propia en la lista de partidas abiertas.',
     'Registar faturas de fornecedores das encomendas (fatura eletrónica, PDF ou digitalização), verificar e pagar; separador próprio na lista de pendentes.'],
    ['Liquidität', 'Liquidity', 'Trésorerie', 'Liquidez', 'Liquidez'],
    ['Liquiditäts-Dashboard: liquide Mittel, erwartete Zu- und Abflüsse und Prognose für 30, 60 und 90 Tage.',
     'Liquidity dashboard: cash, expected inflows and outflows and forecast for 30, 60 and 90 days.',
     'Tableau de trésorerie : disponibilités, entrées et sorties attendues et prévision à 30, 60 et 90 jours.',
     'Panel de liquidez: fondos disponibles, cobros y pagos previstos y previsión a 30, 60 y 90 días.',
     'Painel de liquidez: disponibilidades, entradas e saídas previstas e previsão a 30, 60 e 90 dias.'],
    ['Braucht: Kasse', 'Requires: checkout', 'Nécessite : caisse', 'Requiere: caja', 'Requer: caixa'],
    ['Braucht: Kasse (aus)', 'Requires: checkout (off)', 'Nécessite : caisse (désactivée)', 'Requiere: caja (desactivada)', 'Requer: caixa (desligada)'],
    ['Braucht: Lager & Bestand (aus)', 'Requires: warehouse & stock (off)', 'Nécessite : entrepôt & stock (désactivé)', 'Requiere: almacén y existencias (desactivado)', 'Requer: armazém e stock (desligado)'],
    ['Kassenabschluss wurde ebenfalls ausgeschaltet (braucht Kasse).', 'Register closing was switched off too (requires checkout).', 'La clôture de caisse a aussi été désactivée (nécessite la caisse).', 'El cierre de caja también se ha desactivado (requiere caja).', 'O fecho de caixa também foi desligado (requer caixa).'],
    ['Eingangsrechnungen wurde ebenfalls ausgeschaltet (braucht Lager & Bestand).', 'Supplier invoices were switched off too (requires warehouse & stock).', 'Les factures fournisseurs ont aussi été désactivées (nécessite entrepôt & stock).', 'Las facturas de proveedores también se han desactivado (requiere almacén y existencias).', 'As faturas de fornecedores também foram desligadas (requer armazém e stock).'],
    ['Ausgeschaltete Module verschwinden aus Menü, Dashboard, Kalender und Rechte-Tabelle. Daten bleiben erhalten. Immer an (Kern): Kunden, Artikel, Belege & Ausgangsrechnungen, Dashboard, Versand, Kundenbestellungen & Angebote, Kalender mit Wetter.',
     'Disabled modules disappear from the menu, dashboard, calendar and permissions table. Data is kept. Always on (core): customers, items, receipts & outgoing invoices, dashboard, shipping, customer orders & quotes, calendar with weather.',
     'Les modules désactivés disparaissent du menu, du tableau de bord, du calendrier et du tableau des droits. Les données sont conservées. Toujours actif (base) : clients, articles, justificatifs & factures sortantes, tableau de bord, expédition, commandes clients & devis, calendrier avec météo.',
     'Los módulos desactivados desaparecen del menú, el panel, el calendario y la tabla de permisos. Los datos se conservan. Siempre activo (núcleo): clientes, artículos, comprobantes y facturas emitidas, panel, envíos, pedidos de clientes y presupuestos, calendario con el tiempo.',
     'Os módulos desligados desaparecem do menu, painel, calendário e tabela de permissões. Os dados mantêm-se. Sempre ligado (núcleo): clientes, artigos, documentos e faturas emitidas, painel, envios, encomendas de clientes e orçamentos, calendário com o tempo.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
// Kanu v13.09 / neutral v1.47: Rückstellungen im Liquiditäts-Dashboard
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Rückstellungen', 'Provisions', 'Provisions', 'Provisiones', 'Provisões'],
    ['Frei verfügbar', 'Freely available', 'Disponible', 'Disponible', 'Disponível'],
    ['Frei verfügbar heute', 'Freely available today', 'Disponible aujourd’hui', 'Disponible hoy', 'Disponível hoje'],
    ['Tiefster Wert frei verfügbar', 'Lowest freely available', 'Disponible au plus bas', 'Mínimo disponible', 'Mínimo disponível'],
    ['Stand am Spaltenende', 'Balance at column end', 'Solde en fin de colonne', 'Saldo al final de la columna', 'Saldo no fim da coluna'],
    ['Gebunden in Rückstellungen', 'Tied up in provisions', 'Immobilisé en provisions', 'Comprometido en provisiones', 'Retido em provisões'],
    ['Frei verfügbar = Stand minus Geld, das in Rückstellungen gebunden ist. Eine Rückstellung mit eingeplanter Zahlung wird am Fälligkeitstag aufgelöst und als Abfluss gebucht.',
     'Freely available = balance minus money tied up in provisions. A provision with a planned payment is released on its due date and booked as an outflow.',
     'Disponible = solde moins l’argent immobilisé en provisions. Une provision avec paiement prévu est reprise à l’échéance et comptée comme sortie.',
     'Disponible = saldo menos el dinero comprometido en provisiones. Una provisión con pago previsto se libera en su vencimiento y se contabiliza como salida.',
     'Disponível = saldo menos o dinheiro retido em provisões. Uma provisão com pagamento previsto é libertada na data de vencimento e lançada como saída.'],
    ['Geld für eine bekannte spätere Zahlung, z. B. Steuern, Urlaub und Überstunden, Gewährleistung oder Jahresabschluss. Es zählt zum Kontostand, ist aber nicht frei verfügbar.',
     'Money for a known future payment, e.g. taxes, holidays and overtime, warranty or annual accounts. It counts towards the balance but is not freely available.',
     'Argent réservé à un paiement futur connu, p. ex. impôts, congés et heures supplémentaires, garantie ou clôture annuelle. Il compte dans le solde mais n’est pas disponible.',
     'Dinero para un pago futuro conocido, p. ej. impuestos, vacaciones y horas extra, garantía o cierre anual. Cuenta en el saldo, pero no está disponible.',
     'Dinheiro para um pagamento futuro conhecido, p. ex. impostos, férias e horas extra, garantia ou fecho anual. Conta para o saldo, mas não está disponível.'],
    ['Beispielwerte – bitte durch eigene Werte ersetzen. Im Prototyp nur im Browser gespeichert.', 'Sample values – please replace with your own. In the prototype stored in the browser only.', 'Valeurs d’exemple – à remplacer par vos propres valeurs. Dans le prototype, enregistrées uniquement dans le navigateur.', 'Valores de ejemplo: sustitúyalos por los suyos. En el prototipo solo se guardan en el navegador.', 'Valores de exemplo – substitua pelos seus. No protótipo, guardados apenas no navegador.'],
    ['Im Prototyp nur im Browser gespeichert.', 'In the prototype stored in the browser only.', 'Dans le prototype, enregistré uniquement dans le navigateur.', 'En el prototipo solo se guarda en el navegador.', 'No protótipo, guardado apenas no navegador.'],
    ['Noch keine Rückstellungen eingetragen.', 'No provisions entered yet.', 'Aucune provision saisie.', 'Todavía no hay provisiones.', 'Ainda sem provisões.'],
    ['Bezeichnung', 'Description', 'Désignation', 'Denominación', 'Designação'],
    ['Art', 'Type', 'Type', 'Tipo', 'Tipo'],
    ['Betrag (€)', 'Amount (€)', 'Montant (€)', 'Importe (€)', 'Valor (€)'],
    ['Fällig am', 'Due on', 'Échéance', 'Vence el', 'Vence em'],
    ['TT.MM.JJJJ', 'DD.MM.YYYY', 'JJ.MM.AAAA', 'DD.MM.AAAA', 'DD.MM.AAAA'],
    ['Aufbau', 'Build-up', 'Constitution', 'Dotación', 'Constituição'],
    ['Schon angespart (€)', 'Already set aside (€)', 'Déjà mis de côté (€)', 'Ya ahorrado (€)', 'Já poupado (€)'],
    ['Bei Fälligkeit', 'When due', 'À l’échéance', 'Al vencimiento', 'No vencimento'],
    ['Sofort voll binden', 'Tie up in full now', 'Immobiliser en totalité', 'Comprometer todo ya', 'Reter tudo já'],
    ['Monatlich ansparen', 'Set aside monthly', 'Constituer chaque mois', 'Ahorrar cada mes', 'Poupar mensalmente'],
    ['Zahlung einplanen', 'Plan payment', 'Prévoir le paiement', 'Prever pago', 'Prever pagamento'],
    ['Nur binden', 'Tie up only', 'Immobiliser seulement', 'Solo comprometer', 'Apenas reter'],
    ['Rückstellung hinzufügen', 'Add provision', 'Ajouter une provision', 'Añadir provisión', 'Adicionar provisão'],
    ['Rückstellung', 'Provision', 'Provision', 'Provisión', 'Provisão'],
    ['Neue Rückstellung', 'New provision', 'Nouvelle provision', 'Nueva provisión', 'Nova provisão'],
    ['Steuern', 'Taxes', 'Impôts', 'Impuestos', 'Impostos'],
    ['Urlaub & Überstunden', 'Holidays & overtime', 'Congés & heures supplémentaires', 'Vacaciones y horas extra', 'Férias e horas extra'],
    ['Gewährleistung', 'Warranty', 'Garantie', 'Garantía', 'Garantia'],
    ['Jahresabschluss & Beratung', 'Annual accounts & advice', 'Clôture annuelle & conseil', 'Cierre anual y asesoría', 'Fecho anual e consultoria'],
    ['Sonstiges', 'Other', 'Autre', 'Otros', 'Outros'],
    ['Gewerbesteuer-Nachzahlung', 'Trade tax back payment', 'Rappel de taxe professionnelle', 'Pago atrasado del impuesto de actividades', 'Pagamento adicional de imposto municipal'],
    ['Jahresabschluss & Steuererklärung', 'Annual accounts & tax return', 'Clôture annuelle & déclaration fiscale', 'Cierre anual y declaración de impuestos', 'Fecho anual e declaração fiscal'],
    ['Resturlaub & Überstunden', 'Remaining holidays & overtime', 'Congés restants & heures supplémentaires', 'Vacaciones pendientes y horas extra', 'Férias por gozar e horas extra'],
    ['Gewährleistung verkaufte Boote', 'Warranty on boats sold', 'Garantie bateaux vendus', 'Garantía de barcos vendidos', 'Garantia de barcos vendidos'],
    ['keine Zahlung eingeplant', 'no payment planned', 'aucun paiement prévu', 'sin pago previsto', 'sem pagamento previsto'],
    ['ohne Fälligkeit', 'no due date', 'sans échéance', 'sin vencimiento', 'sem vencimento'],
    ['Kein gültiger Betrag – diese Rückstellung wird nicht eingerechnet.', 'Not a valid amount – this provision is not included.', 'Montant non valide – cette provision n’est pas prise en compte.', 'Importe no válido: esta provisión no se incluye.', 'Valor inválido – esta provisão não é incluída.'],
    ['Fälligkeit bitte als TT.MM.JJJJ – ohne gültiges Datum wird keine Zahlung eingeplant.', 'Please enter the due date as DD.MM.YYYY – without a valid date no payment is planned.', 'Échéance au format JJ.MM.AAAA – sans date valide, aucun paiement n’est prévu.', 'Vencimiento como DD.MM.AAAA: sin fecha válida no se prevé ningún pago.', 'Vencimento como DD.MM.AAAA – sem data válida não é previsto pagamento.'],
    ['Ohne Fälligkeit wird keine Zahlung eingeplant – der Betrag bleibt gebunden.', 'Without a due date no payment is planned – the amount stays tied up.', 'Sans échéance, aucun paiement n’est prévu – le montant reste immobilisé.', 'Sin vencimiento no se prevé pago: el importe sigue comprometido.', 'Sem vencimento não é previsto pagamento – o valor fica retido.'],
    ['Monatlich ansparen braucht eine Fälligkeit nach heute – der Betrag wird sofort voll gebunden.', 'Setting aside monthly needs a due date after today – the full amount is tied up now.', 'La constitution mensuelle nécessite une échéance future – le montant est immobilisé en totalité.', 'Ahorrar cada mes requiere un vencimiento posterior a hoy: el importe se compromete entero ya.', 'Poupar mensalmente requer um vencimento depois de hoje – o valor é retido na totalidade já.'],
    ['Schon angespart: kein gültiger Betrag – gerechnet wird mit 0 €.', 'Already set aside: not a valid amount – calculated as 0 €.', 'Déjà mis de côté : montant non valide – calculé avec 0 €.', 'Ya ahorrado: importe no válido, se calcula con 0 €.', 'Já poupado: valor inválido – calculado com 0 €.'],
    ['Kontostand, Reserve, Ladenumsatz, regelmäßige Zahlungen und Rückstellungen gehen auf die Beispielwerte zurück.', 'Bank balance, reserve, store sales, recurring payments and provisions go back to the sample values.', 'Solde, réserve, ventes en magasin, paiements récurrents et provisions reviennent aux valeurs d’exemple.', 'Saldo, reserva, ventas en tienda, pagos periódicos y provisiones vuelven a los valores de ejemplo.', 'Saldo, reserva, vendas na loja, pagamentos recorrentes e provisões voltam aos valores de exemplo.'],
    ['Kontostand, Reserve, Ladenumsatz, regelmäßige Zahlungen und Rückstellungen gehen auf die Grundeinstellung zurück.', 'Bank balance, reserve, store sales, recurring payments and provisions go back to the default settings.', 'Solde, réserve, ventes en magasin, paiements récurrents et provisions reviennent aux réglages de base.', 'Saldo, reserva, ventas en tienda, pagos periódicos y provisiones vuelven a la configuración inicial.', 'Saldo, reserva, vendas na loja, pagamentos recorrentes e provisões voltam à configuração inicial.'],
    ['Liquiditäts-Dashboard: liquide Mittel, erwartete Zu- und Abflüsse, Rückstellungen und Prognose für 30, 60 und 90 Tage.', 'Liquidity dashboard: cash, expected inflows and outflows, provisions and forecast for 30, 60 and 90 days.', 'Tableau de trésorerie : disponibilités, entrées et sorties attendues, provisions et prévision à 30, 60 et 90 jours.', 'Panel de liquidez: fondos disponibles, cobros y pagos previstos, provisiones y previsión a 30, 60 y 90 días.', 'Painel de liquidez: disponibilidades, entradas e saídas previstas, provisões e previsão a 30, 60 e 90 dias.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^nach Rückstellungen von (.+)$/, {en: 'after provisions of $1', fr: 'après provisions de $1', es: 'tras provisiones de $1', pt: 'após provisões de $1'}],
    [/^frei verfügbar heute (.+)$/, {en: 'freely available today $1', fr: 'disponible aujourd’hui $1', es: 'disponible hoy $1', pt: 'disponível hoje $1'}],
    [/^frei verfügbar (.+)$/, {en: 'freely available $1', fr: 'disponible $1', es: 'disponible $1', pt: 'disponível $1'}],
    [/^fällig (\d\d\.\d\d\.\d{4})$/, {en: 'due $1', fr: 'échéance $1', es: 'vence $1', pt: 'vence $1'}],
    [/^gebunden heute (.+)$/, {en: 'tied up today $1', fr: 'immobilisé aujourd’hui $1', es: 'comprometido hoy $1', pt: 'retido hoje $1'}],
    [/^Gebunden heute (.+)$/, {en: 'Tied up today $1', fr: 'Immobilisé aujourd’hui $1', es: 'Comprometido hoy $1', pt: 'Retido hoje $1'}],
    [/^Aufbau (.+) je Monat bis (\S+)$/, {en: 'build-up $1 per month until $2', fr: 'constitution $1 par mois jusqu’au $2', es: 'dotación $1 al mes hasta $2', pt: 'constituição $1 por mês até $2'}],
    [/^Aufbau (.+) je Monat$/, {en: 'build-up $1 per month', fr: 'constitution $1 par mois', es: 'dotación $1 al mes', pt: 'constituição $1 por mês'}],
    [/^Zahlung am (\S+) eingeplant$/, {en: 'payment planned on $1', fr: 'paiement prévu le $1', es: 'pago previsto el $1', pt: 'pagamento previsto em $1'}],
    [/^Frei verfügbar \(nach Rückstellungen\) liegt schon heute unter der Reserve von (.+)\.$/, {en: 'Freely available (after provisions) is already below the reserve of $1 today.', fr: 'Le disponible (après provisions) est déjà sous la réserve de $1 aujourd’hui.', es: 'Lo disponible (tras provisiones) ya está hoy por debajo de la reserva de $1.', pt: 'O disponível (após provisões) já está hoje abaixo da reserva de $1.'}],
    [/^Am (\S+) fällt der frei verfügbare Betrag \(nach Rückstellungen\) voraussichtlich unter die Reserve von (.+)\. Tiefster Wert (.+) am (\S+)\.$/, {en: 'On $1 the freely available amount (after provisions) is expected to fall below the reserve of $2. Lowest value $3 on $4.', fr: 'Le $1, le disponible (après provisions) devrait passer sous la réserve de $2. Valeur la plus basse $3 le $4.', es: 'El $1 lo disponible (tras provisiones) bajará previsiblemente de la reserva de $2. Valor mínimo $3 el $4.', pt: 'Em $1 o disponível (após provisões) deverá descer abaixo da reserva de $2. Valor mínimo $3 em $4.'}],
    [/^Frei verfügbar \(nach Rückstellungen\) bleibt im gewählten Zeitraum über der Reserve von (.+)\.$/, {en: 'Freely available (after provisions) stays above the reserve of $1 in the selected period.', fr: 'Le disponible (après provisions) reste au-dessus de la réserve de $1 sur la période choisie.', es: 'Lo disponible (tras provisiones) se mantiene por encima de la reserva de $1 en el periodo elegido.', pt: 'O disponível (após provisões) mantém-se acima da reserva de $1 no período escolhido.'}],
    [/^Frei verfügbar heute: (.+)$/, {en: 'Freely available today: $1', fr: 'Disponible aujourd’hui : $1', es: 'Disponible hoy: $1', pt: 'Disponível hoje: $1'}],
    [/^Frei verfügbar Ende Woche ab (\d\d\.\d\d\.): (.+)$/, {en: 'Freely available end of week from $1: $2', fr: 'Disponible fin de la semaine du $1 : $2', es: 'Disponible al final de la semana desde $1: $2', pt: 'Disponível no fim da semana a partir de $1: $2'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
// Kanu v13.10 / neutral v1.48: Rücklage für eine Lieferantenbestellung
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Wareneinkauf', 'Purchasing', 'Achats de marchandises', 'Compra de mercancía', 'Compra de mercadoria'],
    ['Rücklage für diese Bestellung', 'Reserve for this order', 'Réserve pour cette commande', 'Reserva para este pedido', 'Reserva para esta encomenda'],
    ['Rücklage bilden', 'Set up reserve', 'Constituer une réserve', 'Crear reserva', 'Criar reserva'],
    ['In Liquidität ansehen', 'View in liquidity', 'Voir dans la trésorerie', 'Ver en liquidez', 'Ver na liquidez'],
    ['Bestellung öffnen', 'Open order', 'Ouvrir la commande', 'Abrir pedido', 'Abrir encomenda'],
    ['wird bei Zahlung der Bestellung aufgelöst', 'released when the order is paid', 'reprise au paiement de la commande', 'se libera al pagar el pedido', 'libertada no pagamento da encomenda'],
    ['Bestellung storniert', 'order cancelled', 'commande annulée', 'pedido anulado', 'encomenda anulada'],
    ['Bestellung bezahlt', 'order paid', 'commande payée', 'pedido pagado', 'encomenda paga'],
    ['Bestellung nicht gefunden', 'order not found', 'commande introuvable', 'pedido no encontrado', 'encomenda não encontrada']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Noch zu zahlen (.+) brutto, voraussichtlich am (\S+)\. Eine Rücklage bindet den Betrag bis dahin in der Liquidität\.$/, {en: 'Still to pay $1 gross, expected on $2. A reserve ties up the amount in liquidity until then.', fr: 'Reste à payer $1 TTC, prévu le $2. Une réserve immobilise le montant dans la trésorerie jusque-là.', es: 'Pendiente de pago $1 bruto, previsto el $2. Una reserva compromete el importe en la liquidez hasta entonces.', pt: 'Ainda a pagar $1 bruto, previsto em $2. Uma reserva retém o valor na liquidez até lá.'}],
    [/^(.+) als Rücklage gebunden$/, {en: '$1 tied up as reserve', fr: '$1 immobilisé en réserve', es: '$1 comprometido como reserva', pt: '$1 retido como reserva'}],
    [/^wird aufgelöst, sobald die Bestellung bezahlt ist \(voraussichtlich (\S+)\)\.$/, {en: 'released once the order is paid (expected $1).', fr: 'reprise dès que la commande est payée (prévu le $1).', es: 'se libera cuando se pague el pedido (previsto el $1).', pt: 'libertada quando a encomenda for paga (previsto em $1).'}],
    [/^Rücklage aufgelöst – (.+)\.$/, {en: 'Reserve released – §1.', fr: 'Réserve reprise – §1.', es: 'Reserva liberada: §1.', pt: 'Reserva libertada – §1.'}],
    [/^aufgelöst – (.+)$/, {en: 'released – §1', fr: 'reprise – §1', es: 'liberada: §1', pt: 'libertada – §1'}],
    [/^Rücklage (\S+)$/, {en: 'Reserve $1', fr: 'Réserve $1', es: 'Reserva $1', pt: 'Reserva $1'}],
    [/^Bestellung (\S+-\d{4}-\d+)$/, {en: 'Order $1', fr: 'Commande $1', es: 'Pedido $1', pt: 'Encomenda $1'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
// Kanu v13.10 / neutral v1.48: Rücklagenkonto mit Umbuchungsvorschlag
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Rücklagenkonto (€)', 'Reserve account (€)', 'Compte de réserve (€)', 'Cuenta de reserva (€)', 'Conta de reserva (€)'],
    ['Umbuchung vermerken', 'Record transfer', 'Noter le virement', 'Registrar traspaso', 'Registar transferência'],
    ['Rückbuchung vermerken', 'Record transfer back', 'Noter le retour', 'Registrar devolución', 'Registar devolução'],
    ['Umbuchung vermerken?', 'Record transfer?', 'Noter le virement ?', '¿Registrar traspaso?', 'Registar transferência?'],
    ['Rückbuchung vermerken?', 'Record transfer back?', 'Noter le retour ?', '¿Registrar devolución?', 'Registar devolução?'],
    ['im Prototyp simuliert, keine echte Überweisung', 'simulated in the prototype, no real transfer', 'simulé dans le prototype, aucun virement réel', 'simulado en el prototipo, sin transferencia real', 'simulado no protótipo, sem transferência real']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Vorschlag: (.+?) auf das Rücklagenkonto umbuchen, damit das gebundene Geld nicht für den laufenden Betrieb ausgegeben wird\. Danach monatlich (.+) per Dauerauftrag\.$/, {en: 'Suggestion: transfer $1 to the reserve account so the tied-up money is not spent on day-to-day business. Then $2 monthly by standing order.', fr: 'Suggestion : virer $1 sur le compte de réserve pour que l’argent immobilisé ne soit pas dépensé dans l’exploitation courante. Ensuite $2 par mois par virement permanent.', es: 'Sugerencia: traspasar $1 a la cuenta de reserva para que el dinero comprometido no se gaste en la actividad diaria. Después $2 al mes por orden permanente.', pt: 'Sugestão: transferir $1 para a conta de reserva para que o dinheiro retido não seja gasto na atividade corrente. Depois $2 por mês por ordem permanente.'}],
    [/^Vorschlag: (.+?) auf das Rücklagenkonto umbuchen, damit das gebundene Geld nicht für den laufenden Betrieb ausgegeben wird\.$/, {en: 'Suggestion: transfer $1 to the reserve account so the tied-up money is not spent on day-to-day business.', fr: 'Suggestion : virer $1 sur le compte de réserve pour que l’argent immobilisé ne soit pas dépensé dans l’exploitation courante.', es: 'Sugerencia: traspasar $1 a la cuenta de reserva para que el dinero comprometido no se gaste en la actividad diaria.', pt: 'Sugestão: transferir $1 para a conta de reserva para que o dinheiro retido não seja gasto na atividade corrente.'}],
    [/^Auf dem Rücklagenkonto liegen (.+) mehr als gebunden – Vorschlag: zurück auf das Geschäftskonto umbuchen\.$/, {en: 'The reserve account holds $1 more than is tied up – suggestion: transfer it back to the business account.', fr: 'Le compte de réserve contient $1 de plus que le montant immobilisé – suggestion : le reverser sur le compte professionnel.', es: 'La cuenta de reserva tiene $1 más de lo comprometido: sugerencia, devolverlo a la cuenta de la empresa.', pt: 'A conta de reserva tem $1 a mais do que o retido – sugestão: devolver à conta da empresa.'}],
    [/^Rücklagenkonto deckt die gebundenen (.+?)\. Monatlich (.+) nachbuchen\.$/, {en: 'The reserve account covers the $1 tied up. Add $2 monthly.', fr: 'Le compte de réserve couvre les $1 immobilisés. Ajouter $2 par mois.', es: 'La cuenta de reserva cubre los $1 comprometidos. Añadir $2 al mes.', pt: 'A conta de reserva cobre os $1 retidos. Acrescentar $2 por mês.'}],
    [/^Rücklagenkonto deckt die gebundenen (.+)\.$/, {en: 'The reserve account covers the $1 tied up.', fr: 'Le compte de réserve couvre les $1 immobilisés.', es: 'La cuenta de reserva cubre los $1 comprometidos.', pt: 'A conta de reserva cobre os $1 retidos.'}],
    [/^Rücklagenkonto heute (.+)$/, {en: 'Reserve account today $1', fr: 'Compte de réserve aujourd’hui $1', es: 'Cuenta de reserva hoy $1', pt: 'Conta de reserva hoje $1'}],
    [/^Rücklagenkonto ([−\d.,]+ €)$/, {en: 'reserve account $1', fr: 'compte de réserve $1', es: 'cuenta de reserva $1', pt: 'conta de reserva $1'}],
    [/^Bank ([−\d.,]+ €)$/, {en: 'Bank $1', fr: 'Banque $1', es: 'Banco $1', pt: 'Banco $1'}],
    [/^Kasse ([−\d.,]+ €)$/, {en: 'till $1', fr: 'caisse $1', es: 'caja $1', pt: 'caixa $1'}],
    [/^(.+) gehen vom Bankkonto auf das Rücklagenkonto\. Im Prototyp werden nur die Annahmen angepasst, es wird nichts überwiesen\.$/, {en: '$1 move from the bank account to the reserve account. In the prototype only the assumptions are adjusted, nothing is transferred.', fr: '$1 passent du compte bancaire au compte de réserve. Dans le prototype, seules les hypothèses sont modifiées, rien n’est viré.', es: '$1 pasan de la cuenta bancaria a la cuenta de reserva. En el prototipo solo se ajustan los supuestos, no se transfiere nada.', pt: '$1 passam da conta bancária para a conta de reserva. No protótipo só os pressupostos são ajustados, nada é transferido.'}],
    [/^(.+) gehen vom Rücklagenkonto zurück auf das Bankkonto\. Im Prototyp werden nur die Annahmen angepasst, es wird nichts überwiesen\.$/, {en: '$1 move from the reserve account back to the bank account. In the prototype only the assumptions are adjusted, nothing is transferred.', fr: '$1 reviennent du compte de réserve au compte bancaire. Dans le prototype, seules les hypothèses sont modifiées, rien n’est viré.', es: '$1 vuelven de la cuenta de reserva a la cuenta bancaria. En el prototipo solo se ajustan los supuestos, no se transfiere nada.', pt: '$1 voltam da conta de reserva para a conta bancária. No protótipo só os pressupostos são ajustados, nada é transferido.'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
// Kanu v13.10 / neutral v1.48: Rücklagen manuell anlegen, Herkunft
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Rückstellungen & Rücklagen', 'Provisions & reserves', 'Provisions & réserves', 'Provisiones y reservas', 'Provisões e reservas'],
    ['Rücklage manuell anlegen', 'Add reserve manually', 'Créer une réserve manuellement', 'Crear reserva manualmente', 'Criar reserva manualmente'],
    ['Noch keine Rückstellungen oder Rücklagen eingetragen.', 'No provisions or reserves entered yet.', 'Aucune provision ni réserve saisie.', 'Todavía no hay provisiones ni reservas.', 'Ainda sem provisões nem reservas.'],
    ['aus Bestellung', 'from order', 'de commande', 'de pedido', 'de encomenda'],
    ['manuell', 'manual', 'manuel', 'manual', 'manual'],
    ['Neue Rücklage', 'New reserve', 'Nouvelle réserve', 'Nueva reserva', 'Nova reserva']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();
// Kanu v13.11 / neutral v1.49: Korrekturen Rückstellungen (negativer Betrag, Fälligkeit erreicht, Knopf „Vermerken“, Steuerhinweis Rücklage)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Vermerken', 'Record', 'Noter', 'Registrar', 'Registar'],
    ['Kein gültiger Betrag – negative Beträge werden nicht eingerechnet.', 'Not a valid amount – negative amounts are not included.', 'Montant non valide – les montants négatifs ne sont pas pris en compte.', 'Importe no válido: los importes negativos no se incluyen.', 'Valor inválido – valores negativos não são incluídos.'],
    ['Fälligkeit ist erreicht – monatlich ansparen entfällt. Die Zahlung ist für heute eingeplant, gebunden ist nichts mehr.', 'Due date reached – no more monthly saving. The payment is planned for today, nothing is tied up any more.', 'Échéance atteinte – plus de constitution mensuelle. Le paiement est prévu pour aujourd’hui, plus rien n’est immobilisé.', 'Vencimiento alcanzado: ya no se ahorra cada mes. El pago está previsto para hoy, ya no hay nada comprometido.', 'Vencimento atingido – deixa de haver poupança mensal. O pagamento está previsto para hoje, já nada está retido.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Noch zu zahlen (.+) \(ohne deutsche USt, Lieferant in (.+)\), voraussichtlich am (\S+)\. Eine Rücklage bindet den Betrag bis dahin in der Liquidität\.$/, {en: 'Still to pay $1 (no German VAT, supplier in §2), expected on $3. A reserve ties up the amount in liquidity until then.', fr: 'Reste à payer $1 (sans TVA allemande, fournisseur en §2), prévu le $3. Une réserve immobilise le montant dans la trésorerie jusque-là.', es: 'Pendiente de pago $1 (sin IVA alemán, proveedor en §2), previsto el $3. Una reserva compromete el importe en la liquidez hasta entonces.', pt: 'Ainda a pagar $1 (sem IVA alemão, fornecedor em §2), previsto em $3. Uma reserva retém o valor na liquidez até lá.'}],
    [/^Noch zu zahlen (.+) \(ohne Einfuhrumsatzsteuer – fällt beim Zoll an, hier nicht eingerechnet\), voraussichtlich am (\S+)\. Eine Rücklage bindet den Betrag bis dahin in der Liquidität\.$/, {en: 'Still to pay $1 (without import VAT – due at customs, not included here), expected on $2. A reserve ties up the amount in liquidity until then.', fr: 'Reste à payer $1 (sans TVA à l’importation – due en douane, non comprise ici), prévu le $2. Une réserve immobilise le montant dans la trésorerie jusque-là.', es: 'Pendiente de pago $1 (sin IVA de importación – se paga en aduana, no incluido aquí), previsto el $2. Una reserva compromete el importe en la liquidez hasta entonces.', pt: 'Ainda a pagar $1 (sem IVA de importação – pago na alfândega, não incluído aqui), previsto em $2. Uma reserva retém o valor na liquidez até lá.'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
// Kanu v13.12 / neutral v1.50: manuelle Rücklagen sofort sichtbar
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['heute noch nichts gebunden – erst der Aufbau zählt', 'nothing tied up yet today – only the build-up counts', 'rien d’immobilisé aujourd’hui – seule la constitution compte', 'hoy aún no hay nada comprometido: solo cuenta la dotación', 'hoje ainda nada retido – só conta a constituição']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Zahlung liegt nach dem gewählten Zeitraum \(bis (\S+)\) – längeren Zeitraum wählen$/, {en: 'payment falls after the selected period (until $1) – choose a longer period', fr: 'le paiement tombe après la période choisie (jusqu’au $1) – choisir une période plus longue', es: 'el pago cae después del periodo elegido (hasta $1): elija un periodo más largo', pt: 'o pagamento fica depois do período escolhido (até $1) – escolher um período mais longo'}],
    [/^Rückstellungen \((\d+)\)$/, {en: 'Provisions ($1)', fr: 'Provisions ($1)', es: 'Provisiones ($1)', pt: 'Provisões ($1)'}]
  ].forEach(function (m) { I.muster.push(m); });
})();
// Kanu v13.13 / neutral v1.51: Bereich FIBU, Seite Rückstellungen & Rücklagen
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['FIBU', 'Accounting', 'Comptabilité', 'Contabilidad', 'Contabilidade'],
    ['Finanzbuchhaltung: offene Posten, Liquidität, Rückstellungen und Rücklagen an einem Ort.', 'Accounting: open items, liquidity, provisions and reserves in one place.', 'Comptabilité : postes ouverts, trésorerie, provisions et réserves au même endroit.', 'Contabilidad: partidas abiertas, liquidez, provisiones y reservas en un solo lugar.', 'Contabilidade: partidas em aberto, liquidez, provisões e reservas num só lugar.'],
    ['Alle Rückstellungen ansehen', 'View all provisions', 'Voir toutes les provisions', 'Ver todas las provisiones', 'Ver todas as provisões'],
    ['Alle Rückstellungen', 'All provisions', 'Toutes les provisions', 'Todas las provisiones', 'Todas as provisões'],
    ['Rückstellungen bearbeiten', 'Edit provisions', 'Modifier les provisions', 'Editar provisiones', 'Editar provisões'],
    ['Unter Rückstellungen ansehen', 'View under provisions', 'Voir dans les provisions', 'Ver en provisiones', 'Ver nas provisões'],
    ['Zur Liquidität', 'To liquidity', 'Vers la trésorerie', 'A liquidez', 'Para a liquidez'],
    ['Liste als CSV', 'List as CSV', 'Liste en CSV', 'Lista como CSV', 'Lista em CSV'],
    ['Nach Art', 'By type', 'Par type', 'Por tipo', 'Por tipo'],
    ['Bezeichnung, Art oder Bestellnummer', 'Description, type or order number', 'Désignation, type ou numéro de commande', 'Denominación, tipo o número de pedido', 'Designação, tipo ou número de encomenda'],
    ['Rückstellungen und Rücklagen sind Geld für eine bekannte spätere Zahlung. Es zählt zum Kontostand, ist aber nicht frei verfügbar. Liquiditätssicht, keine Buchung nach HGB.',
     'Provisions and reserves are money for a known future payment. It counts towards the balance but is not freely available. Liquidity view, not a booking under German GAAP (HGB).',
     'Les provisions et réserves sont de l’argent destiné à un paiement futur connu. Il compte dans le solde mais n’est pas disponible. Vue trésorerie, pas une écriture selon le HGB.',
     'Las provisiones y reservas son dinero para un pago futuro conocido. Cuenta en el saldo, pero no está disponible. Vista de liquidez, no un asiento según el HGB.',
     'Provisões e reservas são dinheiro para um pagamento futuro conhecido. Conta para o saldo, mas não está disponível. Visão de liquidez, não um lançamento segundo o HGB.'],
    ['Summe offen', 'Total open', 'Total ouvert', 'Total abierto', 'Total em aberto'],
    ['Gebunden heute', 'Tied up today', 'Immobilisé aujourd’hui', 'Comprometido hoy', 'Retido hoje'],
    ['Fällig in 90 Tagen', 'Due within 90 days', 'Échéance sous 90 jours', 'Vence en 90 días', 'Vence em 90 dias'],
    ['Aufbau je Monat', 'Build-up per month', 'Constitution par mois', 'Dotación al mes', 'Constituição por mês'],
    ['Rücklagenkonto', 'Reserve account', 'Compte de réserve', 'Cuenta de reserva', 'Conta de reserva'],
    ['deckt das gebundene Geld', 'covers the money tied up', 'couvre l’argent immobilisé', 'cubre el dinero comprometido', 'cobre o dinheiro retido'],
    ['Keine Einträge für diesen Filter.', 'No entries for this filter.', 'Aucune entrée pour ce filtre.', 'No hay entradas para este filtro.', 'Sem entradas para este filtro.'],
    ['sofort voll gebunden', 'tied up in full now', 'immobilisé en totalité', 'comprometido en su totalidad', 'retido na totalidade'],
    ['Aufgelöst', 'Released', 'Reprise', 'Liberada', 'Libertada'],
    ['Fällig', 'Due', 'Échue', 'Vencida', 'Vencida'],
    ['Offen', 'Open', 'Ouvert', 'Abierto', 'Em aberto'],
    ['Alle', 'All', 'Tous', 'Todos', 'Todos'],
    ['Ohne Fälligkeit', 'No due date', 'Sans échéance', 'Sin vencimiento', 'Sem vencimento'],
    ['Aus Bestellungen', 'From orders', 'De commandes', 'De pedidos', 'De encomendas'],
    ['Übersicht', 'Overview', 'Aperçu', 'Resumen', 'Visão geral'],
    ['Öffnen', 'Open', 'Ouvrir', 'Abrir', 'Abrir']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    // v13.15 / v1.53: Einzahl „1 Eintrag“ (vorher „1 entries“)
    [/^1 Eintrag$/, {en: '1 entry', fr: '1 entrée', es: '1 entrada', pt: '1 entrada'}],
    [/^1 Eintrag monatlich$/, {en: '1 monthly', fr: '1 mensuelle', es: '1 mensual', pt: '1 mensal'}],
    [/^1 Eintrag offen · Summe (.+) · gebunden heute (.+) · frei verfügbar heute (.+)$/, {en: '1 open · total $1 · tied up today $2 · freely available today $3', fr: '1 ouverte · total $1 · immobilisé aujourd’hui $2 · disponible aujourd’hui $3', es: '1 abierta · total $1 · comprometido hoy $2 · disponible hoy $3', pt: '1 em aberto · total $1 · retido hoje $2 · disponível hoje $3'}],
    [/^Zahlung liegt nach dem Prognosezeitraum der Liquidität \(bis (\S+)\) und erscheint dort erst später$/, {en: 'payment falls after the liquidity forecast period (until $1) and only appears there later', fr: 'le paiement tombe après la période de prévision de trésorerie (jusqu’au $1) et n’y apparaîtra que plus tard', es: 'el pago cae después del periodo de previsión de liquidez (hasta $1) y aparecerá allí más tarde', pt: 'o pagamento fica depois do período de previsão de liquidez (até $1) e só aparece lá mais tarde'}],
    [/^Stand (\d\d\.\d\d\.\d{4}) · (\d+) (?:Eintrag|Einträge) · im Prototyp nur im Browser gespeichert$/, {en: 'As of $1 · $2 entries · stored in the browser only in the prototype', fr: 'Au $1 · $2 entrées · enregistré uniquement dans le navigateur (prototype)', es: 'A $1 · $2 entradas · en el prototipo solo en el navegador', pt: 'Em $1 · $2 entradas · no protótipo apenas no navegador'}],
    [/^(\d+) (?:Eintrag|Einträge)$/, {en: '$1 entries', fr: '$1 entrées', es: '$1 entradas', pt: '$1 entradas'}],
    [/^(\d+) (?:Eintrag|Einträge) monatlich$/, {en: '$1 monthly', fr: '$1 mensuelles', es: '$1 mensuales', pt: '$1 mensais'}],
    [/^(\d+) (?:Eintrag|Einträge) offen · Summe (.+) · gebunden heute (.+) · frei verfügbar heute (.+)$/, {en: '$1 open · total $2 · tied up today $3 · freely available today $4', fr: '$1 ouvertes · total $2 · immobilisé aujourd’hui $3 · disponible aujourd’hui $4', es: '$1 abiertas · total $2 · comprometido hoy $3 · disponible hoy $4', pt: '$1 em aberto · total $2 · retido hoje $3 · disponível hoje $4'}],
    [/^Summe (.+) · gebunden heute (.+)$/, {en: 'Total $1 · tied up today $2', fr: 'Total $1 · immobilisé aujourd’hui $2', es: 'Total $1 · comprometido hoy $2', pt: 'Total $1 · retido hoje $2'}],
    [/^Stand (\d\d\.\d\d\.\d{4})$/, {en: 'As of $1', fr: 'Au $1', es: 'A $1', pt: 'Em $1'}],
    [/^Summe ([−\d.,]+ €)$/, {en: 'Total $1', fr: 'Total $1', es: 'Total $1', pt: 'Total $1'}],
    [/^im Prototyp nur im Browser gespeichert$/, {en: 'stored in the browser only in the prototype', fr: 'enregistré uniquement dans le navigateur (prototype)', es: 'en el prototipo solo en el navegador', pt: 'no protótipo apenas no navegador'}],
    [/^fehlen (.+)$/, {en: '$1 missing', fr: 'il manque $1', es: 'faltan $1', pt: 'faltam $1'}],
    [/^monatlich (.+) ansparen$/, {en: 'set aside $1 monthly', fr: 'mettre de côté $1 par mois', es: 'ahorrar $1 al mes', pt: 'poupar $1 por mês'}],
    [/^(Alle|Offen|Fällig in 90 Tagen|Ohne Fälligkeit|Aus Bestellungen|Aufgelöst) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });  // vor allgemeine Muster wie „(\d+) Wort“
})();
// Kanu v13.14 / neutral v1.52: Umbuchungsvorschlag höchstens bis zum Kontostand Bank
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    [/^Gebunden sind (.+) mehr als auf dem Rücklagenkonto, auf dem Bankkonto liegen aber nur (.+) – keine Umbuchung möglich\. Bitte zuerst den Kontostand Bank unter Annahmen prüfen\.$/, {en: '$1 more is tied up than is in the reserve account, but the bank account only holds $2 – no transfer possible. Please check the bank balance under assumptions first.', fr: '$1 de plus est immobilisé que sur le compte de réserve, mais le compte bancaire ne contient que $2 – aucun virement possible. Vérifiez d’abord le solde bancaire dans les hypothèses.', es: 'Hay $1 más comprometido que en la cuenta de reserva, pero en la cuenta bancaria solo hay $2: no es posible traspasar. Revise primero el saldo bancario en los supuestos.', pt: 'Estão retidos $1 a mais do que na conta de reserva, mas a conta bancária só tem $2 – transferência impossível. Verifique primeiro o saldo bancário nos pressupostos.'}],
    [/^Vorschlag: (.+) auf das Rücklagenkonto umbuchen, damit das gebundene Geld nicht für den laufenden Betrieb ausgegeben wird\. Mehr liegt nicht auf dem Bankkonto – es fehlen noch (.+?)\.$/, {en: 'Suggestion: transfer $1 to the reserve account so the tied-up money is not spent on day-to-day business. The bank account holds no more – $2 is still missing.', fr: 'Proposition : virer $1 sur le compte de réserve afin que l’argent immobilisé ne soit pas dépensé pour l’activité courante. Le compte bancaire n’en contient pas plus – il manque encore $2.', es: 'Propuesta: traspasar $1 a la cuenta de reserva para que el dinero comprometido no se gaste en la actividad diaria. No hay más en la cuenta bancaria: faltan todavía $2.', pt: 'Sugestão: transferir $1 para a conta de reserva, para que o dinheiro retido não seja gasto na atividade corrente. A conta bancária não tem mais – faltam ainda $2.'}],
    [/^Vorschlag: (.+) auf das Rücklagenkonto umbuchen, damit das gebundene Geld nicht für den laufenden Betrieb ausgegeben wird\. Mehr liegt nicht auf dem Bankkonto – es fehlen noch (.+?)\. Danach monatlich (.+) per Dauerauftrag\.$/, {en: 'Suggestion: transfer $1 to the reserve account so the tied-up money is not spent on day-to-day business. The bank account holds no more – $2 is still missing. Then monthly standing order: $3.', fr: 'Proposition : virer $1 sur le compte de réserve afin que l’argent immobilisé ne soit pas dépensé pour l’activité courante. Le compte bancaire n’en contient pas plus – il manque encore $2. Ensuite virement permanent mensuel : $3.', es: 'Propuesta: traspasar $1 a la cuenta de reserva para que el dinero comprometido no se gaste en la actividad diaria. No hay más en la cuenta bancaria: faltan todavía $2. Después, orden permanente mensual: $3.', pt: 'Sugestão: transferir $1 para a conta de reserva, para que o dinheiro retido não seja gasto na atividade corrente. A conta bancária não tem mais – faltam ainda $2. Depois, ordem permanente mensal: $3.'}]
  ].forEach(function (m) { I.muster.unshift(m); });
})();
// Kanu v13.17 / neutral v1.55: Rechnungen (Kern, auch ohne Kasse) und Modulzuschnitt
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  var D = I.dict;
  [
    ['Rechnungen', 'Invoices', 'Factures', 'Facturas', 'Faturas'],
    ['Verkauf', 'Sales', 'Vente', 'Venta', 'Venda'],
    ['Alle Ausgangsrechnungen – von der Kasse, aus der Werkstatt oder hier geschrieben, auch ohne Kasse.', 'All outgoing invoices – from the till, from the workshop or written here, even without a till.', 'Toutes les factures sortantes – de la caisse, de l’atelier ou rédigées ici, même sans caisse.', 'Todas las facturas emitidas – de la caja, del taller o escritas aquí, incluso sin caja.', 'Todas as faturas emitidas – da caixa, da oficina ou escritas aqui, mesmo sem caixa.'],
    ['Ausgangsrechnungen schreiben – frei, aus einem Angebot oder einer Bestellung, auch ohne Kasse.', 'Write outgoing invoices – free, from a quote or an order, even without a till.', 'Rédiger des factures – libre, depuis un devis ou une commande, même sans caisse.', 'Escribir facturas – libre, desde un presupuesto o un pedido, incluso sin caja.', 'Escrever faturas – livre, a partir de um orçamento ou encomenda, mesmo sem caixa.'],
    ['Neue Rechnung', 'New invoice', 'Nouvelle facture', 'Nueva factura', 'Nova fatura'],
    ['Kunde', 'Customer', 'Client', 'Cliente', 'Cliente'],
    ['Grundlage', 'Based on', 'Base', 'Base', 'Base'],
    ['Ohne Vorlage', 'Blank', 'Sans modèle', 'Sin plantilla', 'Sem modelo'],
    ['bucht Bestand ab', 'deducts stock', 'déduit le stock', 'descuenta existencias', 'abate stock'],
    ['Anschrift fehlt', 'Address missing', 'Adresse manquante', 'Falta la dirección', 'Falta a morada'],
    ['Aus Angebot', 'From quote', 'Depuis un devis', 'Desde presupuesto', 'De orçamento'],
    ['Aus Bestellung', 'From order', 'Depuis une commande', 'Desde pedido', 'De encomenda'],
    ['– Kunde wählen –', '– Choose customer –', '– Choisir le client –', '– Elegir cliente –', '– Escolher cliente –'],
    ['– Angebot wählen –', '– Choose quote –', '– Choisir le devis –', '– Elegir presupuesto –', '– Escolher orçamento –'],
    ['– Bestellung wählen –', '– Choose order –', '– Choisir la commande –', '– Elegir pedido –', '– Escolher encomenda –'],
    ['Angebot übernehmen (angenommen oder versendet)', 'Take over quote (accepted or sent)', 'Reprendre un devis (accepté ou envoyé)', 'Tomar presupuesto (aceptado o enviado)', 'Usar orçamento (aceite ou enviado)'],
    ['Kundenbestellung übernehmen', 'Take over customer order', 'Reprendre une commande client', 'Tomar pedido del cliente', 'Usar encomenda do cliente'],
    ['Positionen', 'Line items', 'Positions', 'Posiciones', 'Posições'],
    ['Preise brutto inkl. USt', 'Prices gross incl. VAT', 'Prix TTC', 'Precios brutos con IVA', 'Preços brutos com IVA'],
    ['Noch keine Position. Artikel suchen oder eine freie Position anlegen.', 'No line yet. Search for a product or add a free line.', 'Aucune position. Cherchez un article ou ajoutez une position libre.', 'Aún no hay posiciones. Busque un artículo o añada una posición libre.', 'Ainda sem posições. Procure um artigo ou adicione uma posição livre.'],
    ['Bezeichnung', 'Description', 'Désignation', 'Descripción', 'Descrição'],
    ['Menge', 'Qty', 'Qté', 'Cant.', 'Qtd.'],
    ['Einzelpreis €', 'Unit price €', 'Prix unitaire €', 'Precio unitario €', 'Preço unitário €'],
    ['USt', 'VAT', 'TVA', 'IVA', 'IVA'],
    ['Artikel suchen (Name, Artikelnummer, EAN)', 'Search product (name, item number, EAN)', 'Rechercher un article (nom, référence, EAN)', 'Buscar artículo (nombre, referencia, EAN)', 'Procurar artigo (nome, referência, EAN)'],
    ['+ Freie Position', '+ Free line', '+ Position libre', '+ Posición libre', '+ Posição livre'],
    ['Kein Artikel gefunden – als freie Position anlegen.', 'No product found – add as a free line.', 'Aucun article trouvé – ajouter en position libre.', 'Ningún artículo encontrado – añadir como posición libre.', 'Nenhum artigo encontrado – adicionar como posição livre.'],
    ['Zahlungsziel in Tagen', 'Payment term in days', 'Délai de paiement en jours', 'Plazo de pago en días', 'Prazo de pagamento em dias'],
    ['Rechnung erstellen', 'Create invoice', 'Créer la facture', 'Crear factura', 'Criar fatura'],
    ['Abbrechen', 'Cancel', 'Annuler', 'Cancelar', 'Cancelar'],
    ['Ansehen', 'View', 'Voir', 'Ver', 'Ver'],
    ['Im Journal', 'In journal', 'Dans le journal', 'En el diario', 'No diário'],
    ['Zahlung erfasst', 'Payment recorded', 'Paiement saisi', 'Pago registrado', 'Pagamento registado'],
    ['Keine Rechnung in dieser Auswahl.', 'No invoice in this selection.', 'Aucune facture dans cette sélection.', 'Ninguna factura en esta selección.', 'Nenhuma fatura nesta seleção.'],
    ['Hier geschriebene Rechnungen sind keine Kassenvorgänge: kein Bon, keine TSE-Signatur, nicht im Kassenabschluss. Storno und Gutschrift laufen wie gewohnt über das Journal.', 'Invoices written here are not till transactions: no receipt, no TSE signature, not in the cash closing. Cancellation and credit notes work via the journal as usual.', 'Les factures rédigées ici ne sont pas des opérations de caisse : pas de ticket, pas de signature TSE, pas dans la clôture. Annulation et avoir passent par le journal comme d’habitude.', 'Las facturas escritas aquí no son operaciones de caja: sin tique, sin firma TSE, fuera del cierre. Anulación y abono como siempre en el diario.', 'As faturas escritas aqui não são operações de caixa: sem talão, sem assinatura TSE, fora do fecho. Anulação e nota de crédito como sempre no diário.'],
    ['Überfällig', 'Overdue', 'En retard', 'Vencida', 'Vencida'],
    ['Bezahlt', 'Paid', 'Payée', 'Pagada', 'Paga'],
    ['Storniert', 'Cancelled', 'Annulée', 'Anulada', 'Anulada'],
    ['Storno', 'Cancellation', 'Annulation', 'Anulación', 'Anulação'],
    ['Ohne Kasse', 'Without till', 'Sans caisse', 'Sin caja', 'Sem caixa'],
    ['Ohne Kasse geschrieben', 'Written without till', 'Rédigées sans caisse', 'Escritas sin caja', 'Escritas sem caixa'],
    ['hier erstellt, ohne Bon und TSE', 'created here, no receipt or TSE', 'créées ici, sans ticket ni TSE', 'creadas aquí, sin tique ni TSE', 'criadas aqui, sem talão nem TSE'],
    ['Diesen Monat geschrieben', 'Written this month', 'Rédigées ce mois', 'Escritas este mes', 'Escritas este mês'],
    ['Stornorechnung', 'Cancellation invoice', 'Facture d’annulation', 'Factura de anulación', 'Fatura de anulação'],
    ['geschrieben', 'written', 'rédigée', 'escrita', 'escrita'],
    ['Kasse', 'Till', 'Caisse', 'Caja', 'Caixa'],
    ['Rechnung schreiben', 'Write invoice', 'Rédiger la facture', 'Escribir factura', 'Escrever fatura'],
    ['Rechnungen schreiben', 'Write invoices', 'Rédiger des factures', 'Escribir facturas', 'Escrever faturas'],
    ['freie Position', 'free line', 'position libre', 'posición libre', 'posição livre'],
    ['ohne Bon und TSE', 'no receipt or TSE', 'sans ticket ni TSE', 'sin tique ni TSE', 'sem talão nem TSE'],
    ['Bitte einen Kunden wählen – eine Rechnung braucht einen Empfänger.', 'Please choose a customer – an invoice needs a recipient.', 'Veuillez choisir un client – une facture a besoin d’un destinataire.', 'Elija un cliente – una factura necesita un destinatario.', 'Escolha um cliente – uma fatura precisa de um destinatário.'],
    ['Bitte mindestens eine Position hinzufügen.', 'Please add at least one line.', 'Veuillez ajouter au moins une position.', 'Añada al menos una posición.', 'Adicione pelo menos uma posição.'],
    ['Jede Position braucht Text, Menge über 0 und einen Preis.', 'Each line needs a text, a quantity above 0 and a price.', 'Chaque position a besoin d’un texte, d’une quantité supérieure à 0 et d’un prix.', 'Cada posición necesita texto, cantidad mayor que 0 y un precio.', 'Cada posição precisa de texto, quantidade acima de 0 e um preço.'],
    ['Die Rechnungssumme muss über 0 € liegen.', 'The invoice total must be above €0.', 'Le total doit être supérieur à 0 €.', 'El total debe ser superior a 0 €.', 'O total tem de ser superior a 0 €.'],
    ['Zahlungsziel bitte in Tagen (0 bis 365).', 'Payment term in days, please (0 to 365).', 'Délai de paiement en jours (0 à 365).', 'Plazo de pago en días (0 a 365).', 'Prazo de pagamento em dias (0 a 365).'],
    ['Ihre Rolle darf keine Rechnungen schreiben (Recht „Rechnungen schreiben“).', 'Your role may not write invoices (permission “Write invoices”).', 'Votre rôle ne peut pas rédiger de factures (droit « Rédiger des factures »).', 'Su rol no puede escribir facturas (permiso «Escribir facturas»).', 'A sua função não pode escrever faturas (permissão «Escrever faturas»).'],
    ['Versand', 'Shipping', 'Expédition', 'Envío', 'Envio'],
    ['Einkauf & Lager', 'Purchasing & stock', 'Achats & stock', 'Compras y almacén', 'Compras e armazém'],
    ['Liquidität & Rückstellungen', 'Liquidity & provisions', 'Trésorerie & provisions', 'Liquidez y provisiones', 'Liquidez e provisões'],
    ['Fremd-ERP-Anbindung', 'Third-party ERP link', 'Connexion ERP tiers', 'Conexión a ERP externo', 'Ligação a ERP externo'],
    ['Fremde Warenwirtschaft anbinden, Feldzuordnung, Abgleich', 'Connect third-party ERP, field mapping, sync', 'Connecter un ERP tiers, mappage, synchronisation', 'Conectar ERP externo, asignación de campos, sincronización', 'Ligar ERP externo, mapeamento de campos, sincronização'],
    ['Immer an (Kern = ERP und Rechnungen): Kunden, Artikel, Angebote, Kundenbestellungen, Rechnungen (auch ohne Kasse), Journal, Dashboard und Kalender mit Wetter.', 'Always on (core = ERP and invoices): customers, products, quotes, customer orders, invoices (even without a till), journal, dashboard and calendar with weather.', 'Toujours actifs (noyau = ERP et factures) : clients, articles, devis, commandes clients, factures (même sans caisse), journal, tableau de bord et calendrier avec météo.', 'Siempre activos (núcleo = ERP y facturas): clientes, artículos, presupuestos, pedidos, facturas (incluso sin caja), diario, panel y calendario con tiempo.', 'Sempre ativos (núcleo = ERP e faturas): clientes, artigos, orçamentos, encomendas, faturas (mesmo sem caixa), diário, painel e calendário com tempo.'],
    ['Verkauf am Tresen: Warenkorb, Bezahlen, Bon mit TSE, Kassenabschluss mit Z-Bericht, DSFinV-K-Export, Geräte und Kassenbindung. Aus: kein Menüpunkt Kasse und Kassenabschluss, kein Warenkorb in der Fußleiste, kein Reiter „TSE & Kassensicherung“; Rechnungen schreibt man dann unter „Rechnungen“.', 'Counter sales: cart, payment, receipt with TSE, cash closing with Z report, DSFinV-K export, devices and till binding. Off: no Till and Cash closing menu, no cart in the footer, no “TSE” tab; invoices are then written under “Invoices”.', 'Vente au comptoir : panier, paiement, ticket avec TSE, clôture avec rapport Z, export DSFinV-K, appareils et liaison caisse. Désactivé : pas de menu Caisse ni Clôture, pas de panier, pas d’onglet « TSE » ; les factures se rédigent sous « Factures ».', 'Venta en mostrador: carrito, cobro, tique con TSE, cierre con informe Z, exportación DSFinV-K, dispositivos y vinculación. Desactivado: sin menú Caja ni Cierre, sin carrito, sin pestaña «TSE»; las facturas se escriben en «Facturas».', 'Venda ao balcão: carrinho, pagamento, talão com TSE, fecho com relatório Z, exportação DSFinV-K, dispositivos e ligação à caixa. Desligado: sem menu Caixa nem Fecho, sem carrinho, sem separador «TSE»; as faturas escrevem-se em «Faturas».'],
    ['Versandaufträge mit DHL, UPS und DPD, Etiketten, Versandpreise und Reiter „Versand“ in den Einstellungen. Aus: kein Menüpunkt Versand, keine Versandaufträge aus Bestellungen und Angeboten.', 'Shipping orders with DHL, UPS and DPD, labels, shipping rates and the “Shipping” settings tab. Off: no Shipping menu, no shipping orders from orders and quotes.', 'Ordres d’expédition DHL, UPS et DPD, étiquettes, tarifs et onglet « Expédition ». Désactivé : pas de menu Expédition, pas d’ordres depuis commandes et devis.', 'Órdenes de envío con DHL, UPS y DPD, etiquetas, tarifas y pestaña «Envío». Desactivado: sin menú Envío ni órdenes desde pedidos y presupuestos.', 'Ordens de envio com DHL, UPS e DPD, etiquetas, tarifas e separador «Envio». Desligado: sem menu Envio nem ordens a partir de encomendas e orçamentos.'],
    ['Schnittstelle zu einer fremden Warenwirtschaft (z. B. DATEV, SAP, Lexware) mit Feldzuordnung und Abgleich. Das eigene ERP mit Kunden, Artikeln und Rechnungen ist immer an.', 'Interface to a third-party ERP (e.g. DATEV, SAP, Lexware) with field mapping and sync. The own ERP with customers, products and invoices is always on.', 'Interface vers un ERP tiers (p. ex. DATEV, SAP, Lexware) avec mappage et synchronisation. L’ERP propre (clients, articles, factures) est toujours actif.', 'Interfaz con un ERP externo (p. ej. DATEV, SAP, Lexware) con asignación y sincronización. El ERP propio con clientes, artículos y facturas siempre está activo.', 'Interface com um ERP externo (p. ex. DATEV, SAP, Lexware) com mapeamento e sincronização. O ERP próprio com clientes, artigos e faturas está sempre ativo.']
  ].forEach(function (r) { if (!D[r[0]]) D[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Zahlung: Rechnung (\d+) Tage$/, {en: 'Payment: invoice $1 days', fr: 'Paiement : facture $1 jours', es: 'Pago: factura $1 días', pt: 'Pagamento: fatura $1 dias'}],
    [/^Kundenrabatt ([\d,]+) %$/, {en: 'Customer discount $1 %', fr: 'Remise client $1 %', es: 'Descuento cliente $1 %', pt: 'Desconto cliente $1 %'}],
    [/^Alle \((\d+)\)$/, {en: 'All ($1)', fr: 'Toutes ($1)', es: 'Todas ($1)', pt: 'Todas ($1)'}],
    [/^(\d+) Rechnung(?:en)? · (.+)$/, {en: '$1 invoices · $2', fr: '$1 factures · $2', es: '$1 facturas · $2', pt: '$1 faturas · $2'}],
    [/^(\d+) Rechnung(?:en)?$/, {en: '$1 invoices', fr: '$1 factures', es: '$1 facturas', pt: '$1 faturas'}],
    [/^fällig (\S+) · (\d+) Tage überfällig$/, {en: 'due $1 · $2 days overdue', fr: 'échéance $1 · $2 jours de retard', es: 'vence $1 · $2 días de retraso', pt: 'vence $1 · $2 dias em atraso'}],
    [/^fällig (\S+)$/, {en: 'due $1', fr: 'échéance $1', es: 'vence $1', pt: 'vence $1'}],
    [/^aus (Angebot|Bestellung) (\S+)$/, {en: 'from §1 $2', fr: 'depuis §1 $2', es: 'desde §1 $2', pt: 'de §1 $2'}],
    [/^Neue Rechnung (Angebot|Bestellung) (\S+)$/, {en: 'New invoice §1 $2', fr: 'Nouvelle facture §1 $2', es: 'Nueva factura §1 $2', pt: 'Nova fatura §1 $2'}],
    [/^Übernommen aus (Angebot|Bestellung) (\S+) – Positionen lassen sich noch ändern\.$/, {en: 'Taken over from §1 $2 – lines can still be changed.', fr: 'Repris de §1 $2 – les positions restent modifiables.', es: 'Tomado de §1 $2 – las posiciones aún se pueden cambiar.', pt: 'Retirado de §1 $2 – as posições ainda podem ser alteradas.'}],
    [/^Rechnung (\S+) ist geschrieben\. Ansehen ›$/, {en: 'Invoice $1 has been written. View ›', fr: 'La facture $1 est rédigée. Voir ›', es: 'La factura $1 está escrita. Ver ›', pt: 'A fatura $1 está escrita. Ver ›'}],
    [/^Rechnung (\S+) an (.+) über (.+) erstellt\. Sie steht offen in den Rechnungen( und in den Offenen Posten)?\.$/, {en: 'Invoice $1 to $2 for $3 created. It is open under Invoices.', fr: 'Facture $1 à $2 de $3 créée. Elle est ouverte dans les factures.', es: 'Factura $1 a $2 por $3 creada. Está abierta en Facturas.', pt: 'Fatura $1 para $2 de $3 criada. Está em aberto em Faturas.'}],
    [/^Zahlungseingang für (\S+) erfasst\.$/, {en: 'Payment for $1 recorded.', fr: 'Paiement de $1 saisi.', es: 'Pago de $1 registrado.', pt: 'Pagamento de $1 registado.'}],
    [/^Artikel (\S+) · bucht Bestand ab$/, {en: 'Product $1 · deducts stock', fr: 'Article $1 · déduit le stock', es: 'Artículo $1 · descuenta existencias', pt: 'Artigo $1 · abate stock'}],
    [/^Artikel (\S+)$/, {en: 'Product $1', fr: 'Article $1', es: 'Artículo $1', pt: 'Artigo $1'}],
    [/^(\d+) \(wie beim Kunden\)$/, {en: '$1 (as for customer)', fr: '$1 (comme le client)', es: '$1 (como el cliente)', pt: '$1 (como no cliente)'}],
    [/^Beim Kunden (.+) fehlt die Anschrift \(Straße, PLZ und Ort\)\. Bitte zuerst unter Kunden ergänzen\.$/, {en: 'Customer $1 has no address (street, postcode and town). Please add it under Customers first.', fr: 'Il manque l’adresse du client $1 (rue, code postal, ville). Complétez-la d’abord sous Clients.', es: 'Falta la dirección del cliente $1 (calle, CP y ciudad). Complétela primero en Clientes.', pt: 'Falta a morada do cliente $1 (rua, código postal e localidade). Complete primeiro em Clientes.'}],
    [/^Kein offenes Angebot( für diesen Kunden)?$/, {en: 'No open quote', fr: 'Aucun devis ouvert', es: 'Ningún presupuesto abierto', pt: 'Nenhum orçamento em aberto'}],
    [/^Keine offene Bestellung( für diesen Kunden)?$/, {en: 'No open order', fr: 'Aucune commande ouverte', es: 'Ningún pedido abierto', pt: 'Nenhuma encomenda em aberto'}],
    [/^Alle (\d+) anzeigen$/, {en: 'Show all $1', fr: 'Afficher les $1', es: 'Mostrar las $1', pt: 'Mostrar as $1'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// neutral v1.56 / Kanu v13.18: Korrekturen Rechnungen (Storno ohne Kasse, Hinweise)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.muster) return;
  [
    [/^Rechnung (\S+) stornieren\?$/, {en: 'Cancel invoice $1?', fr: 'Annuler la facture $1 ?', es: '¿Anular la factura $1?', pt: 'Anular a fatura $1?'}],
    [/^Es wird eine Stornorechnung über (.+) mit eigener Nummer erstellt, ohne Kasse und TSE\. .+$/, {en: 'A cancellation invoice for $1 with its own number is created, without till and TSE. The invoice stays unchanged and is marked as cancelled. Deducted products return to stock. The quote or order can then be invoiced again.', fr: 'Une facture d’annulation de $1 avec son propre numéro est créée, sans caisse ni TSE. La facture reste inchangée et est marquée comme annulée. Les articles déduits reviennent en stock. Le devis ou la commande peut ensuite être facturé à nouveau.', es: 'Se crea una factura de anulación por $1 con número propio, sin caja ni TSE. La factura no cambia y queda marcada como anulada. Los artículos descontados vuelven a existencias. El presupuesto o pedido se puede facturar de nuevo.', pt: 'É criada uma fatura de anulação de $1 com número próprio, sem caixa nem TSE. A fatura mantém-se e fica marcada como anulada. Os artigos abatidos voltam ao stock. O orçamento ou a encomenda pode ser faturado de novo.'}],
    [/^Zu (?:Angebot|Bestellung) (\S+) gibt es schon die Rechnung (\S+)\.$/, {en: 'Invoice $2 already exists for $1.', fr: 'La facture $2 existe déjà pour $1.', es: 'Ya existe la factura $2 para $1.', pt: 'Já existe a fatura $2 para $1.'}],
    [/^Bestellung (\S+) ist schon bezahlt oder storniert\.$/, {en: 'Order $1 is already paid or cancelled.', fr: 'La commande $1 est déjà payée ou annulée.', es: 'El pedido $1 ya está pagado o anulado.', pt: 'A encomenda $1 já está paga ou anulada.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// neutral v1.57 / Kanu v13.19: Zahlungsart und Zahlungsziel aus dem Kunden, Zahlungsart an der Kasse ändern
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.muster) return;
  [
    [/^Zahlungsart ändern$/, {en: 'Change payment method', fr: 'Changer le mode de paiement', es: 'Cambiar forma de pago', pt: 'Alterar forma de pagamento'}],
    [/^Zahlungsart \/ Zahlungsziel$/, {en: 'Payment method / payment term', fr: 'Mode / délai de paiement', es: 'Forma / plazo de pago', pt: 'Forma / prazo de pagamento'}],
    [/^Rechnung (\d+) Tage$/, {en: 'Invoice $1 days', fr: 'Facture $1 jours', es: 'Factura $1 días', pt: 'Fatura $1 dias'}],
    [/^fällig am (\S+)$/, {en: 'due on $1', fr: 'échéance le $1', es: 'vence el $1', pt: 'vence a $1'}],
    [/^sofort fällig$/, {en: 'due immediately', fr: 'exigible immédiatement', es: 'vencimiento inmediato', pt: 'vencimento imediato'}],
    [/^Auf Rechnung \((\d+) Tage\)$/, {en: 'On invoice ($1 days)', fr: 'Sur facture ($1 jours)', es: 'Con factura ($1 días)', pt: 'Com fatura ($1 dias)'}],
    [/^Auf Rechnung \(sofort fällig\)$/, {en: 'On invoice (due immediately)', fr: 'Sur facture (exigible immédiatement)', es: 'Con factura (vencimiento inmediato)', pt: 'Com fatura (vencimento imediato)'}],
    [/^Auf Rechnung vorgemerkt\. Zahlt der Kunde direkt, hier umstellen – dann gibt es nur den Bon\.$/, {en: 'Set to invoice. If the customer pays directly, change it here – then only a receipt is printed.', fr: 'Prévu sur facture. Si le client paie directement, modifiez ici – seul le ticket est alors imprimé.', es: 'Previsto con factura. Si el cliente paga directamente, cámbielo aquí: solo se imprime el tique.', pt: 'Previsto com fatura. Se o cliente pagar diretamente, altere aqui – só é impresso o talão.'}],
    [/^Zahlt der Kunde direkt, gibt es nur den Bon\. Rechnung nur mit Zahlart Rechnung oder auf Wunsch\.$/, {en: 'If the customer pays directly, only a receipt is printed. Invoice only with payment by invoice or on request.', fr: 'Si le client paie directement, seul le ticket est imprimé. Facture uniquement en paiement sur facture ou sur demande.', es: 'Si el cliente paga directamente, solo se imprime el tique. Factura solo con pago por factura o a petición.', pt: 'Se o cliente pagar diretamente, só é impresso o talão. Fatura apenas com pagamento por fatura ou a pedido.'}],
    [/^Zahlungsziel laut Kunde\.$/, {en: 'Payment term as stored for the customer.', fr: 'Délai de paiement selon la fiche client.', es: 'Plazo de pago según la ficha del cliente.', pt: 'Prazo de pagamento conforme a ficha do cliente.'}],
    [/^laut Kunde$/, {en: 'from customer', fr: 'selon client', es: 'según cliente', pt: 'conforme cliente'}],
    [/^(\d+) \(laut Angebot\)$/, {en: '$1 (from quote)', fr: '$1 (selon devis)', es: '$1 (según presupuesto)', pt: '$1 (conforme orçamento)'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.20: fehlende Übersetzungen
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Gezählt und mit dem Soll verglichen wird das Bargeld im nächsten Schritt „Bargeld zählen“.', 'Cash is counted and compared with the expected amount in the next step, “Count cash”.', 'Les espèces sont comptées et comparées au montant attendu à l’étape suivante, « Compter les espèces ».', 'El efectivo se cuenta y se compara con el importe previsto en el siguiente paso, «Contar efectivo».', 'O dinheiro é contado e comparado com o valor previsto no passo seguinte, «Contar dinheiro».'],
    ['Noch nicht fällig', 'Not yet due', 'Pas encore échu', 'Aún no vencido', 'Ainda não vencido'],
    ['Rechnung vom', 'Invoice of', 'Facture du', 'Factura del', 'Fatura de'],
    ['im Prototyp simuliert', 'simulated in the prototype', 'simulé dans le prototype', 'simulado en el prototipo', 'simulado no protótipo'],
    ['noch nicht berechnet', 'not yet invoiced', 'pas encore facturé', 'aún no facturado', 'ainda não faturado']
  ].forEach(function (r) { if (!I.dict[r[0]]) I.dict[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Noch nicht fällig \((\d+)\)$/, {en: 'Not yet due ($1)', fr: 'Pas encore échu ($1)', es: 'Aún no vencido ($1)', pt: 'Ainda não vencido ($1)'}],
    [/^Prognose bis (\S+)$/, {en: 'forecast until $1', fr: 'prévision jusqu’au $1', es: 'previsión hasta $1', pt: 'previsão até $1'}],
    [/^(\d+) Einträge offen$/, {en: '$1 items open', fr: '$1 entrées ouvertes', es: '$1 entradas abiertas', pt: '$1 entradas em aberto'}],
    [/^Kunde (K-\d+)$/, {en: 'Customer $1', fr: 'Client $1', es: 'Cliente $1', pt: 'Cliente $1'}],
    [/^Webshop · Bestellung (\S+)$/, {en: 'Web shop · order $1', fr: 'Boutique en ligne · commande $1', es: 'Tienda web · pedido $1', pt: 'Loja online · encomenda $1'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.21 / neutral v1.60: Sparziel für Rücklagen (Zielbetrag, Zieldatum, Mindestrate)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Sparziel anlegen', 'Add savings goal', 'Créer un objectif d’épargne', 'Crear objetivo de ahorro', 'Criar objetivo de poupança'],
    ['Neues Sparziel', 'New savings goal', 'Nouvel objectif d’épargne', 'Nuevo objetivo de ahorro', 'Novo objetivo de poupança'],
    ['Zielbetrag (€)', 'Target amount (€)', 'Montant cible (€)', 'Importe objetivo (€)', 'Valor objetivo (€)'],
    ['Zieldatum', 'Target date', 'Date cible', 'Fecha objetivo', 'Data objetivo'],
    ['Eigene Monatsrate (€)', 'Own monthly instalment (€)', 'Mensualité choisie (€)', 'Cuota mensual propia (€)', 'Prestação mensal própria (€)'],
    ['Mindestrate', 'Minimum', 'Minimum', 'Mínimo', 'Mínimo'],
    ['Rate vermerken', 'Record instalment', 'Noter la mensualité', 'Anotar cuota', 'Registar prestação'],
    ['Rate vermerken?', 'Record instalment?', 'Noter la mensualité ?', '¿Anotar cuota?', 'Registar prestação?'],
    ['Sonderzahlung', 'Extra payment', 'Versement exceptionnel', 'Aportación extra', 'Pagamento extra'],
    ['Sonderzahlung (€)', 'Extra payment (€)', 'Versement exceptionnel (€)', 'Aportación extra (€)', 'Pagamento extra (€)'],
    ['Einzahlungen', 'Payments', 'Versements', 'Aportaciones', 'Pagamentos'],
    ['Vermerkte Einzahlungen', 'Recorded payments', 'Versements notés', 'Aportaciones anotadas', 'Pagamentos registados'],
    ['Notiz (optional)', 'Note (optional)', 'Note (facultatif)', 'Nota (opcional)', 'Nota (opcional)'],
    ['Rate', 'Instalment', 'Mensualité', 'Cuota', 'Prestação'],
    ['Schließen', 'Close', 'Fermer', 'Cerrar', 'Fechar'],
    ['Zurücknehmen', 'Undo', 'Annuler', 'Deshacer', 'Anular'],
    ['Einzahlung zurücknehmen?', 'Undo payment?', 'Annuler le versement ?', '¿Deshacer la aportación?', 'Anular o pagamento?'],
    ['Zusätzlich zur Monatsrate, z. B. nach einem guten Monat. Die Mindestrate sinkt danach.', 'On top of the monthly instalment, e.g. after a good month. The minimum instalment drops afterwards.', 'En plus de la mensualité, p. ex. après un bon mois. La mensualité minimale baisse ensuite.', 'Además de la cuota mensual, p. ej. tras un buen mes. La cuota mínima baja después.', 'Além da prestação mensal, p. ex. depois de um bom mês. A prestação mínima desce depois.'],
    ['Bitte einen Betrag über 0 € eintragen.', 'Please enter an amount above €0.', 'Veuillez saisir un montant supérieur à 0 €.', 'Indique un importe superior a 0 €.', 'Indique um valor superior a 0 €.'],
    ['Damit ist das Ziel erreicht.', 'This reaches the goal.', 'L’objectif est ainsi atteint.', 'Con esto se alcanza el objetivo.', 'Com isto o objetivo é atingido.'],
    ['Ziel erreicht', 'Goal reached', 'Objectif atteint', 'Objetivo alcanzado', 'Objetivo atingido'],
    ['Sparziel erreicht', 'savings goal reached', 'objectif d’épargne atteint', 'objetivo de ahorro alcanzado', 'objetivo de poupança atingido'],
    ['Zielbetrag und Zieldatum eintragen – die Monatsrate wird ausgerechnet.', 'Enter target amount and target date – the monthly instalment is worked out.', 'Saisissez le montant et la date cibles – la mensualité est calculée.', 'Indique importe y fecha objetivo: la cuota mensual se calcula sola.', 'Indique valor e data objetivo – a prestação mensal é calculada.'],
    ['Monatsrate: kein gültiger Betrag – gerechnet wird mit der Mindestrate.', 'Monthly instalment: not a valid amount – the minimum is used.', 'Mensualité : montant non valide – le minimum est utilisé.', 'Cuota mensual: importe no válido; se usa la mínima.', 'Prestação mensal: valor inválido – é usada a mínima.']
  ].forEach(function (r) { if (!I.dict[r[0]]) I.dict[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Sparziele \((\d+)\)$/, {en: 'Savings goals ($1)', fr: 'Objectifs d’épargne ($1)', es: 'Objetivos de ahorro ($1)', pt: 'Objetivos de poupança ($1)'}],
    [/^Bis zum Ziel fehlen nur noch (.+)\.$/, {en: 'Only $1 is missing to reach the goal.', fr: 'Il ne manque plus que $1 pour atteindre l’objectif.', es: 'Solo faltan $1 para el objetivo.', pt: 'Só faltam $1 para o objetivo.'}],
    [/^Danach mindestens (.+) im Monat statt (.+)\.$/, {en: 'Afterwards at least $1 a month instead of $2.', fr: 'Ensuite au moins $1 par mois au lieu de $2.', es: 'Después, al menos $1 al mes en lugar de $2.', pt: 'Depois, pelo menos $1 por mês em vez de $2.'}],
    [/^(.+) vom (\S+) werden wieder abgezogen\.$/, {en: '$1 from $2 will be deducted again.', fr: '$1 du $2 seront de nouveau déduits.', es: 'Se restarán de nuevo $1 del $2.', pt: '$1 de $2 voltam a ser deduzidos.'}],
    [/^Mindestens (.+) im Monat zurücklegen$/, {en: 'Set aside at least $1 a month', fr: 'Mettre de côté au moins $1 par mois', es: 'Ahorrar al menos $1 al mes', pt: 'Poupar pelo menos $1 por mês'}],
    [/^Noch einmal (.+) zurücklegen$/, {en: 'Set aside $1 once more', fr: 'Mettre encore une fois $1 de côté', es: 'Ahorrar $1 una vez más', pt: 'Poupar $1 mais uma vez'}],
    [/^(.+) ÷ 1 Monat bis (\S+)$/, {en: '$1 ÷ 1 month until $2', fr: '$1 ÷ 1 mois jusqu’au $2', es: '$1 ÷ 1 mes hasta $2', pt: '$1 ÷ 1 mês até $2'}],
    [/^(.+) ÷ (\d+) Monate bis (\S+), jeweils zum 1\.$/, {en: '$1 ÷ $2 months until $3, on the 1st of each month', fr: '$1 ÷ $2 mois jusqu’au $3, le 1er de chaque mois', es: '$1 ÷ $2 meses hasta $3, el día 1 de cada mes', pt: '$1 ÷ $2 meses até $3, no dia 1 de cada mês'}],
    [/^(.+) ÷ (\d+) Monate bis (\S+)$/, {en: '$1 ÷ $2 months until $3', fr: '$1 ÷ $2 mois jusqu’au $3', es: '$1 ÷ $2 meses hasta $3', pt: '$1 ÷ $2 meses até $3'}],
    [/^Mit (.+) im Monat ist das Ziel am (\S+) erreicht\.$/, {en: 'With $1 a month the goal is reached on $2.', fr: 'Avec $1 par mois, l’objectif est atteint le $2.', es: 'Con $1 al mes el objetivo se alcanza el $2.', pt: 'Com $1 por mês, o objetivo é atingido a $2.'}],
    [/^(.+) von (.+) angespart \((\d+) %\)$/, {en: '$1 of $2 set aside ($3 %)', fr: '$1 sur $2 mis de côté ($3 %)', es: '$1 de $2 ahorrados ($3 %)', pt: '$1 de $2 poupados ($3 %)'}],
    [/^nächste Rate (.+) am (\S+)$/, {en: 'next instalment $1 on $2', fr: 'prochaine mensualité $1 le $2', es: 'próxima cuota $1 el $2', pt: 'próxima prestação $1 a $2'}],
    [/^Rate (.+) fällig seit (\S+)$/, {en: 'instalment $1 due since $2', fr: 'mensualité $1 due depuis le $2', es: 'cuota $1 vencida desde el $2', pt: 'prestação $1 vencida desde $2'}],
    [/^Monatsrate zu niedrig: mindestens (.+) je Monat, sonst fehlen am (\S+) noch (.+)\. Gerechnet wird mit der Mindestrate\.$/, {en: 'Monthly instalment too low: at least $1 a month, otherwise $3 is still missing on $2. The minimum is used.', fr: 'Mensualité trop faible : au moins $1 par mois, sinon il manque encore $3 le $2. Le minimum est utilisé.', es: 'Cuota mensual demasiado baja: al menos $1 al mes; si no, el $2 faltan todavía $3. Se usa la mínima.', pt: 'Prestação mensal demasiado baixa: pelo menos $1 por mês, senão a $2 ainda faltam $3. É usada a mínima.'}],
    [/^(.+) für „(.+)“ als zurückgelegt vermerken\. Im Prototyp wird nichts überwiesen\.$/, {en: 'Record $1 for “$2” as set aside. In the prototype nothing is transferred.', fr: 'Noter $1 comme mis de côté pour « $2 ». Dans le prototype, rien n’est viré.', es: 'Anotar $1 como ahorrado para «$2». En el prototipo no se transfiere nada.', pt: 'Registar $1 como poupado para «$2». No protótipo nada é transferido.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.22 / neutral v1.61: Überweisungsvorschlag auf das Unterkonto
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Überweisung auf das Unterkonto', 'Transfer to the sub-account', 'Virement vers le sous-compte', 'Transferencia a la subcuenta', 'Transferência para a subconta'],
    ['Noch kein Unterkonto eingetragen.', 'No sub-account entered yet.', 'Aucun sous-compte saisi.', 'Todavía no hay subcuenta.', 'Ainda sem subconta.'],
    ['Unterkonto ändern', 'Change sub-account', 'Modifier le sous-compte', 'Cambiar subcuenta', 'Alterar subconta'],
    ['Fertig', 'Done', 'Terminé', 'Listo', 'Concluído'],
    ['Kontoinhaber', 'Account holder', 'Titulaire du compte', 'Titular de la cuenta', 'Titular da conta'],
    ['Bank (optional)', 'Bank (optional)', 'Banque (facultatif)', 'Banco (opcional)', 'Banco (opcional)'],
    ['IBAN des Unterkontos', 'IBAN of the sub-account', 'IBAN du sous-compte', 'IBAN de la subcuenta', 'IBAN da subconta'],
    ['Das ist die IBAN des Geschäftskontos – bitte die IBAN des Unterkontos eintragen.', 'This is the IBAN of the business account – please enter the IBAN of the sub-account.', 'C’est l’IBAN du compte professionnel – saisissez celui du sous-compte.', 'Es el IBAN de la cuenta de la empresa: indique el de la subcuenta.', 'É o IBAN da conta da empresa – indique o da subconta.'],
    ['IBAN ist noch nicht vollständig oder nicht gültig.', 'IBAN is incomplete or not valid.', 'IBAN incomplet ou non valide.', 'IBAN incompleto o no válido.', 'IBAN incompleto ou inválido.'],
    ['IBAN ist gültig.', 'IBAN is valid.', 'IBAN valide.', 'IBAN válido.', 'IBAN válido.'],
    ['IBAN des Unterkontos eintragen – dann entsteht der fertige Überweisungsvorschlag.', 'Enter the IBAN of the sub-account – the transfer suggestion is then ready to use.', 'Saisissez l’IBAN du sous-compte – la proposition de virement est alors prête.', 'Indique el IBAN de la subcuenta y la propuesta de transferencia estará lista.', 'Indique o IBAN da subconta – a sugestão de transferência fica pronta.'],
    ['Zurzeit ist nichts zu überweisen.', 'Nothing to transfer at the moment.', 'Rien à virer pour le moment.', 'Ahora no hay nada que transferir.', 'De momento não há nada a transferir.'],
    ['Empfänger', 'Payee', 'Bénéficiaire', 'Beneficiario', 'Beneficiário'],
    ['Betrag', 'Amount', 'Montant', 'Importe', 'Valor'],
    ['Verwendungszweck', 'Reference', 'Motif', 'Concepto', 'Descritivo'],
    ['Kopieren', 'Copy', 'Copier', 'Copiar', 'Copiar'],
    ['Kopiert', 'Copied', 'Copié', 'Copiado', 'Copiado'],
    ['Die IBAN des Geschäftskontos fehlt – bitte unter Einstellungen › Firma & Kasse eintragen.', 'The IBAN of the business account is missing – please enter it under Settings › Company & till.', 'L’IBAN du compte professionnel manque – saisissez-le sous Paramètres › Société & caisse.', 'Falta el IBAN de la cuenta de la empresa: indíquelo en Ajustes › Empresa y caja.', 'Falta o IBAN da conta da empresa – indique-o em Definições › Empresa e caixa.'],
    ['Kein QR-Code: Das ist eine Muster-IBAN. Bitte nicht dorthin überweisen.', 'No QR code: this is a sample IBAN. Please do not transfer money to it.', 'Pas de QR code : c’est un IBAN d’exemple. N’y virez pas d’argent.', 'Sin código QR: es un IBAN de muestra. No transfiera dinero allí.', 'Sem código QR: é um IBAN de exemplo. Não transfira dinheiro para lá.'],
    ['In der Banking-App vom Unterkonto aus überweisen.', 'Make the transfer from the sub-account in your banking app.', 'Effectuez le virement depuis le sous-compte dans l’application bancaire.', 'Haga la transferencia desde la subcuenta en la app del banco.', 'Faça a transferência a partir da subconta na app do banco.'],
    ['QR-Code mit der Banking-App scannen oder die Felder kopieren. Freigegeben wird nur in der Bank.', 'Scan the QR code with your banking app or copy the fields. Approval happens only at your bank.', 'Scannez le QR code avec l’application bancaire ou copiez les champs. La validation se fait uniquement à la banque.', 'Escanee el código QR con la app del banco o copie los campos. Se autoriza solo en el banco.', 'Leia o código QR com a app do banco ou copie os campos. A autorização é dada apenas no banco.'],
    ['Überwiesen – vermerken', 'Transferred – record', 'Viré – noter', 'Transferido: anotar', 'Transferido – registar'],
    ['Überweisung vermerken?', 'Record transfer?', 'Noter le virement ?', '¿Anotar transferencia?', 'Registar transferência?'],
    ['Oder als Dauerauftrag bei der Bank', 'Or as a standing order at your bank', 'Ou en ordre permanent à la banque', 'O como orden permanente en el banco', 'Ou como ordem permanente no banco']
  ].forEach(function (r) { if (!I.dict[r[0]]) I.dict[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Jetzt umbuchen (.+)$/, {en: 'Transfer now $1', fr: 'Virer maintenant $1', es: 'Traspasar ahora $1', pt: 'Transferir agora $1'}],
    [/^Zurückbuchen (.+)$/, {en: 'Transfer back $1', fr: 'Rapatrier $1', es: 'Devolver $1', pt: 'Devolver $1'}],
    [/^Rate (.+) ([\d.,]+\s€)$/, {en: 'Instalment $1 $2', fr: 'Mensualité $1 $2', es: 'Cuota $1 $2', pt: 'Prestação $1 $2'}],
    [/^Auf dem Bankkonto liegen laut Annahmen nur (.+) – die Überweisung würde es überziehen\.$/, {en: 'According to the assumptions the bank account holds only $1 – the transfer would overdraw it.', fr: 'Selon les hypothèses, le compte bancaire ne contient que $1 – le virement le mettrait à découvert.', es: 'Según los supuestos, en la cuenta bancaria solo hay $1; la transferencia la dejaría en descubierto.', pt: 'Segundo os pressupostos, a conta bancária só tem $1 – a transferência deixá-la-ia a descoberto.'}],
    [/^(.+) monatlich zum 1\.$/, {en: '$1 monthly on the 1st', fr: '$1 par mois, le 1er', es: '$1 al mes, el día 1', pt: '$1 por mês, no dia 1'}],
    [/^erste Ausführung (\S+), letzte (\S+)$/, {en: 'first payment $1, last $2', fr: 'première exécution $1, dernière $2', es: 'primera ejecución $1, última $2', pt: 'primeira execução $1, última $2'}],
    [/^Verwendungszweck: (.+)$/, {en: 'Reference: $1', fr: 'Motif : $1', es: 'Concepto: $1', pt: 'Descritivo: $1'}],
    [/^(.+) für „(.+)“: Die Rate gilt als zurückgelegt und wandert in den Annahmen vom Bankkonto auf das Rücklagenkonto\. Hier wird nichts überwiesen\.$/, {en: '$1 for “$2”: the instalment counts as set aside and moves from the bank account to the reserve account in the assumptions. No money is transferred here.', fr: '$1 pour « $2 » : la mensualité est considérée comme mise de côté et passe du compte bancaire au compte de réserve dans les hypothèses. Aucun virement n’est effectué ici.', es: '$1 para «$2»: la cuota se considera ahorrada y pasa de la cuenta bancaria a la cuenta de reserva en los supuestos. Aquí no se transfiere nada.', pt: '$1 para «$2»: a prestação conta como poupada e passa da conta bancária para a conta de reserva nos pressupostos. Aqui nada é transferido.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.25 / neutral v1.63: E-Mail-Postfächer (Einstellungen › E-Mail)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['E-Mail', 'Email', 'E-mail', 'Correo', 'E-mail'],
    ['Mailserver anbinden und Absender festlegen', 'Connect mail servers and set senders', 'Connecter les serveurs de messagerie et définir les expéditeurs', 'Conectar servidores de correo y definir remitentes', 'Ligar servidores de e-mail e definir remetentes'],
    ['Postfächer', 'Mailboxes', 'Boîtes mail', 'Buzones', 'Caixas de correio'],
    ['Über diese Mailserver gehen Rechnungen, Angebote und Mahnungen hinaus. Das erste Postfach ist der Standard.', 'Invoices, quotes and reminders are sent via these mail servers. The first mailbox is the default.', 'Factures, devis et relances partent par ces serveurs. La première boîte est celle par défaut.', 'Las facturas, ofertas y reclamaciones salen por estos servidores. El primer buzón es el predeterminado.', 'Faturas, orçamentos e avisos saem por estes servidores. A primeira caixa é a predefinida.'],
    ['Postfach hinzufügen', 'Add mailbox', 'Ajouter une boîte mail', 'Añadir buzón', 'Adicionar caixa de correio'],
    ['Noch kein Postfach eingerichtet.', 'No mailbox set up yet.', 'Aucune boîte mail configurée.', 'Todavía no hay ningún buzón.', 'Ainda sem caixa de correio.'],
    ['Noch kein Postfach eingerichtet (Einstellungen › E-Mail).', 'No mailbox set up yet (Settings › Email).', 'Aucune boîte mail configurée (Paramètres › E-mail).', 'Todavía no hay ningún buzón (Ajustes › Correo).', 'Ainda sem caixa de correio (Definições › E-mail).'],
    ['Standard', 'Default', 'Par défaut', 'Predeterminado', 'Predefinida'],
    ['Als Standard', 'Make default', 'Par défaut', 'Como predeterminado', 'Predefinir'],
    ['Bearbeiten', 'Edit', 'Modifier', 'Editar', 'Editar'],
    ['Entfernen', 'Remove', 'Supprimer', 'Quitar', 'Remover'],
    ['Speichern', 'Save', 'Enregistrer', 'Guardar', 'Guardar'],
    ['Abbrechen', 'Cancel', 'Annuler', 'Cancelar', 'Cancelar'],
    ['Noch nicht geprüft', 'Not tested yet', 'Pas encore testée', 'Aún sin probar', 'Ainda não testada'],
    ['Neues Postfach', 'New mailbox', 'Nouvelle boîte mail', 'Nuevo buzón', 'Nova caixa de correio'],
    ['Postfach bearbeiten', 'Edit mailbox', 'Modifier la boîte mail', 'Editar buzón', 'Editar caixa de correio'],
    ['Anbieter', 'Provider', 'Fournisseur', 'Proveedor', 'Fornecedor'],
    ['Anderer Anbieter', 'Other provider', 'Autre fournisseur', 'Otro proveedor', 'Outro fornecedor'],
    ['Bezeichnung', 'Description', 'Désignation', 'Denominación', 'Designação'],
    ['z. B. Rechnungen', 'e.g. Invoices', 'p. ex. Factures', 'p. ej. Facturas', 'p. ex. Faturas'],
    ['Absender-E-Mail', 'Sender email', 'E-mail de l’expéditeur', 'Correo del remitente', 'E-mail do remetente'],
    ['Postausgangsserver (SMTP)', 'Outgoing mail server (SMTP)', 'Serveur sortant (SMTP)', 'Servidor de salida (SMTP)', 'Servidor de saída (SMTP)'],
    ['Port', 'Port', 'Port', 'Puerto', 'Porta'],
    ['Benutzername', 'User name', 'Nom d’utilisateur', 'Nombre de usuario', 'Nome de utilizador'],
    ['Passwort', 'Password', 'Mot de passe', 'Contraseña', 'Palavra-passe'],
    ['unverändert', 'unchanged', 'inchangé', 'sin cambios', 'sem alterações'],
    ['Verschlüsselt mit SSL/TLS', 'Encrypted with SSL/TLS', 'Chiffré avec SSL/TLS', 'Cifrado con SSL/TLS', 'Encriptado com SSL/TLS'],
    ['Verschlüsselt mit STARTTLS', 'Encrypted with STARTTLS', 'Chiffré avec STARTTLS', 'Cifrado con STARTTLS', 'Encriptado com STARTTLS'],
    ['Den Servernamen zeigt das KAS bei den E-Mail-Einstellungen. Er endet auf „.kasserver.com“.', 'You will find the server name in the KAS under the email settings. It ends in “.kasserver.com”.', 'Le nom du serveur figure dans le KAS, réglages e-mail. Il se termine par « .kasserver.com ».', 'El nombre del servidor está en el KAS, en los ajustes de correo. Termina en «.kasserver.com».', 'O nome do servidor está no KAS, nas definições de e-mail. Termina em «.kasserver.com».'],
    ['Benutzername ist die vollständige E-Mail-Adresse.', 'The user name is the full email address.', 'Le nom d’utilisateur est l’adresse e-mail complète.', 'El nombre de usuario es la dirección de correo completa.', 'O nome de utilizador é o endereço de e-mail completo.'],
    ['Google verlangt ein App-Passwort. Das normale Passwort des Kontos geht nicht.', 'Google requires an app password. The normal account password does not work.', 'Google exige un mot de passe d’application. Le mot de passe normal du compte ne fonctionne pas.', 'Google exige una contraseña de aplicación. La contraseña normal de la cuenta no sirve.', 'A Google exige uma palavra-passe de aplicação. A palavra-passe normal da conta não funciona.'],
    ['Microsoft schaltet die Anmeldung mit Passwort ab Ende Dezember 2026 standardmäßig aus. Die Verwaltung des Kontos muss sie dann freigeben.', 'Microsoft switches off password sign-in by default from the end of December 2026. The account administrator must then enable it.', 'Microsoft désactive par défaut la connexion par mot de passe à partir de fin décembre 2026. L’administrateur du compte doit alors l’autoriser.', 'Microsoft desactiva por defecto el acceso con contraseña a partir de finales de diciembre de 2026. El administrador de la cuenta debe entonces permitirlo.', 'A Microsoft desativa por predefinição o acesso com palavra-passe a partir do final de dezembro de 2026. O administrador da conta tem então de o autorizar.'],
    ['Servername, Port und Benutzername stehen in der Hilfe Ihres Anbieters unter „Postausgangsserver“ oder „SMTP“.', 'Server name, port and user name are in your provider’s help under “outgoing mail server” or “SMTP”.', 'Serveur, port et nom d’utilisateur figurent dans l’aide de votre fournisseur, sous « serveur sortant » ou « SMTP ».', 'El servidor, el puerto y el usuario están en la ayuda de su proveedor, en «servidor de salida» o «SMTP».', 'Servidor, porta e utilizador estão na ajuda do seu fornecedor, em «servidor de saída» ou «SMTP».'],
    ['Bitte eine Bezeichnung eintragen.', 'Please enter a description.', 'Saisissez une désignation.', 'Indique una denominación.', 'Indique uma designação.'],
    ['Diese Bezeichnung gibt es schon.', 'This description already exists.', 'Cette désignation existe déjà.', 'Esta denominación ya existe.', 'Esta designação já existe.'],
    ['Bitte eine gültige Absender-E-Mail eintragen.', 'Please enter a valid sender email.', 'Saisissez un e-mail d’expéditeur valide.', 'Indique un correo de remitente válido.', 'Indique um e-mail de remetente válido.'],
    ['Der Servername fehlt oder ist ungültig, z. B. smtp.example.de.', 'The server name is missing or invalid, e.g. smtp.example.de.', 'Le nom du serveur manque ou n’est pas valide, p. ex. smtp.example.de.', 'Falta el nombre del servidor o no es válido, p. ej. smtp.example.de.', 'O nome do servidor falta ou é inválido, p. ex. smtp.example.de.'],
    ['Bitte Port 465 oder 587 eintragen.', 'Please enter port 465 or 587.', 'Saisissez le port 465 ou 587.', 'Indique el puerto 465 o 587.', 'Indique a porta 465 ou 587.'],
    ['Bitte den Benutzernamen eintragen.', 'Please enter the user name.', 'Saisissez le nom d’utilisateur.', 'Indique el nombre de usuario.', 'Indique o nome de utilizador.'],
    ['Bitte das Passwort eintragen.', 'Please enter the password.', 'Saisissez le mot de passe.', 'Indique la contraseña.', 'Indique a palavra-passe.'],
    ['Server oder Benutzername geändert: bitte das Passwort neu eintragen.', 'Server or user name changed: please enter the password again.', 'Serveur ou nom d’utilisateur modifié : saisissez à nouveau le mot de passe.', 'Servidor o usuario modificado: indique de nuevo la contraseña.', 'Servidor ou utilizador alterado: indique novamente a palavra-passe.'],
    ['Verbindung testen', 'Test connection', 'Tester la connexion', 'Probar conexión', 'Testar ligação'],
    ['Verbindung wird geprüft …', 'Testing connection …', 'Test de la connexion …', 'Probando la conexión …', 'A testar a ligação …'],
    ['Angaben vollständig (simuliert, im Prototyp gibt es keine Verbindung zum Mailserver).', 'Details complete (simulated, the prototype does not connect to the mail server).', 'Données complètes (simulé, le prototype ne se connecte pas au serveur).', 'Datos completos (simulado, el prototipo no se conecta al servidor).', 'Dados completos (simulado, o protótipo não se liga ao servidor).'],
    ['Postfach gespeichert.', 'Mailbox saved.', 'Boîte mail enregistrée.', 'Buzón guardado.', 'Caixa de correio guardada.'],
    ['Postfach entfernt.', 'Mailbox removed.', 'Boîte mail supprimée.', 'Buzón eliminado.', 'Caixa de correio removida.'],
    ['Postfach entfernen?', 'Remove mailbox?', 'Supprimer la boîte mail ?', '¿Quitar el buzón?', 'Remover a caixa de correio?'],
    ['Welches Postfach sendet was?', 'Which mailbox sends what?', 'Quelle boîte envoie quoi ?', '¿Qué buzón envía qué?', 'Que caixa envia o quê?'],
    ['Ohne eigene Auswahl geht alles über das Standard-Postfach.', 'Without a choice of its own, everything goes through the default mailbox.', 'Sans choix particulier, tout passe par la boîte par défaut.', 'Sin una elección propia, todo sale por el buzón predeterminado.', 'Sem escolha própria, tudo sai pela caixa predefinida.'],
    ['Standard-Postfach', 'Default mailbox', 'Boîte par défaut', 'Buzón predeterminado', 'Caixa predefinida'],
    ['Rechnungen und Belege', 'Invoices and receipts', 'Factures et tickets', 'Facturas y recibos', 'Faturas e recibos'],
    ['Rechnung, Storno, Gutschrift, Kassenbon', 'Invoice, cancellation, credit note, receipt', 'Facture, annulation, avoir, ticket', 'Factura, anulación, abono, recibo', 'Fatura, anulação, nota de crédito, talão'],
    ['Angebote und Aufträge', 'Quotes and orders', 'Devis et commandes', 'Ofertas y pedidos', 'Orçamentos e encomendas'],
    ['Angebot, Auftrag, Lieferschein', 'Quote, order, delivery note', 'Devis, commande, bon de livraison', 'Oferta, pedido, albarán', 'Orçamento, encomenda, guia de remessa'],
    ['Mahnungen', 'Reminders', 'Relances', 'Reclamaciones', 'Avisos de pagamento'],
    ['Zahlungserinnerung und Mahnung aus der OP-Liste', 'Payment reminders from the open items list', 'Rappels et relances de la liste des postes ouverts', 'Recordatorios de pago de la lista de partidas abiertas', 'Lembretes de pagamento da lista de valores em aberto'],
    ['Bestellungen an Lieferanten', 'Orders to suppliers', 'Commandes aux fournisseurs', 'Pedidos a proveedores', 'Encomendas a fornecedores'],
    ['Bestellung und Rückfragen zur Lieferung', 'Orders and delivery queries', 'Commande et questions de livraison', 'Pedido y consultas sobre la entrega', 'Encomenda e perguntas sobre a entrega'],
    ['Voranschlag und Abholbereit-Nachricht', 'Estimate and ready-for-pickup message', 'Devis d’atelier et avis de mise à disposition', 'Presupuesto y aviso de recogida', 'Orçamento de oficina e aviso de levantamento'],
    ['Simuliert: Im Prototyp geht keine E-Mail hinaus und das Passwort wird nicht gespeichert. Im Betrieb liegt es nur auf dem Server, nie im Browser.', 'Simulated: the prototype sends no email and does not store the password. In live operation it is kept only on the server, never in the browser.', 'Simulé : le prototype n’envoie aucun e-mail et n’enregistre pas le mot de passe. En exploitation, il reste uniquement sur le serveur, jamais dans le navigateur.', 'Simulado: el prototipo no envía correos ni guarda la contraseña. En producción solo está en el servidor, nunca en el navegador.', 'Simulado: o protótipo não envia e-mails nem guarda a palavra-passe. Em produção fica apenas no servidor, nunca no navegador.']
  ].forEach(function (r) { if (!I.dict[r[0]]) I.dict[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
  [
    [/^Absender: (.+)$/, {en: 'Sender: $1', fr: 'Expéditeur : $1', es: 'Remitente: $1', pt: 'Remetente: $1'}],
    [/^(\S+) · Port (\d+)$/, {en: '$1 · port $2', fr: '$1 · port $2', es: '$1 · puerto $2', pt: '$1 · porta $2'}],
    [/^Geprüft am (\S+)$/, {en: 'Tested on $1', fr: 'Testée le $1', es: 'Probado el $1', pt: 'Testada em $1'}],
    [/^„(.+)“ wird entfernt\. Was dieses Postfach gesendet hat, geht danach über das Standard-Postfach\.$/, {en: '“$1” will be removed. Whatever this mailbox sent will then go through the default mailbox.', fr: '« $1 » sera supprimée. Ses envois passeront ensuite par la boîte par défaut.', es: 'Se quitará «$1». Lo que enviaba este buzón saldrá después por el predeterminado.', pt: '«$1» será removida. O que esta caixa enviava passa a sair pela predefinida.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.28 / neutral v1.65: Kasse am zykol ERP
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Kasse verbinden', 'Connect register', 'Connecter la caisse', 'Conectar caja', 'Ligar caixa'],
    ['TSE Test', 'TSE test', 'TSE test', 'TSE prueba', 'TSE teste'],
    ['ERP abgeglichen', 'ERP synced', 'ERP synchronisé', 'ERP sincronizado', 'ERP sincronizado'],
    ['Bitte Benutzer wählen und PIN eingeben. Benutzer und Rechte kommen aus dem ERP.', 'Please choose a user and enter your PIN. Users and permissions come from the ERP.', 'Choisissez un utilisateur et saisissez le code PIN. Les utilisateurs et droits viennent de l’ERP.', 'Elija un usuario e introduzca el PIN. Usuarios y permisos vienen del ERP.', 'Escolha um utilizador e introduza o PIN. Utilizadores e permissões vêm do ERP.'],
    ['Im ERP hat noch niemand eine PIN für diese Kasse.', 'Nobody has a PIN for this register in the ERP yet.', 'Personne n’a encore de code PIN pour cette caisse dans l’ERP.', 'Nadie tiene todavía un PIN para esta caja en el ERP.', 'Ainda ninguém tem um PIN para esta caixa no ERP.'],
    ['Bitte neu mit der PIN anmelden.', 'Please sign in again with your PIN.', 'Veuillez vous reconnecter avec votre code PIN.', 'Vuelva a iniciar sesión con su PIN.', 'Inicie sessão novamente com o PIN.'],
    ['PIN muss mindestens 4 Stellen haben.', 'The PIN needs at least 4 digits.', 'Le code PIN doit comporter au moins 4 chiffres.', 'El PIN debe tener al menos 4 cifras.', 'O PIN deve ter pelo menos 4 dígitos.'],
    ['Eine neue PIN vergibt die Verwaltung im ERP.', 'The office sets a new PIN in the ERP.', 'L’administration attribue un nouveau code PIN dans l’ERP.', 'La administración asigna un PIN nuevo en el ERP.', 'A administração atribui um novo PIN no ERP.'],
    ['Diese Ausführung gibt es nicht', 'This version does not exist', 'Cette version n’existe pas', 'Esta versión no existe', 'Esta versão não existe'],
    ['Wird gebucht …', 'Posting …', 'Enregistrement …', 'Registrando …', 'A registar …'],
    ['Nach einer Teilzahlung geht der Rest nicht auf Rechnung. Bitte den Rest kassieren.', 'After a partial payment the rest cannot be invoiced. Please collect the rest.', 'Après un paiement partiel, le reste ne peut pas être facturé. Veuillez encaisser le reste.', 'Tras un pago parcial, el resto no puede ir a factura. Cobre el resto.', 'Após um pagamento parcial, o resto não pode ir para fatura. Cobre o resto.'],
    ['Für die Rechnung bitte zuerst einen Kunden wählen.', 'Please choose a customer for the invoice first.', 'Veuillez d’abord choisir un client pour la facture.', 'Elija primero un cliente para la factura.', 'Escolha primeiro um cliente para a fatura.'],
    ['Die Rechnung gibt es, sobald der Verkauf ans ERP übertragen ist.', 'The invoice is available once the sale has reached the ERP.', 'La facture sera disponible dès que la vente aura été transmise à l’ERP.', 'La factura estará disponible cuando la venta haya llegado al ERP.', 'A fatura fica disponível assim que a venda chegar ao ERP.'],
    ['Dieser Verkauf ist noch nicht ans ERP übertragen. Storno geht erst danach.', 'This sale has not reached the ERP yet. It can only be cancelled afterwards.', 'Cette vente n’a pas encore été transmise à l’ERP. L’annulation est possible ensuite.', 'Esta venta aún no ha llegado al ERP. Solo después se puede anular.', 'Esta venda ainda não chegou ao ERP. Só depois pode ser anulada.'],
    ['Ohne Verbindung zum ERP ist der Kunde gespeichert, der Rabatt aber nicht.', 'Without a connection to the ERP the customer is saved, but not the discount.', 'Sans liaison avec l’ERP, le client est enregistré, mais pas la remise.', 'Sin conexión con el ERP, el cliente queda guardado, pero no el descuento.', 'Sem ligação ao ERP, o cliente fica guardado, mas o desconto não.'],
    ['aus dem ERP', 'from the ERP', 'depuis l’ERP', 'del ERP', 'do ERP'],
    ['noch nicht übertragen', 'not transferred yet', 'pas encore transmis', 'aún no transferido', 'ainda não transferido'],
    ['vom ERP abgelehnt', 'rejected by the ERP', 'refusé par l’ERP', 'rechazado por el ERP', 'rejeitado pelo ERP'],
    ['Der Tagesabschluss braucht eine Verbindung zum ERP.', 'The daily closing needs a connection to the ERP.', 'La clôture journalière nécessite une liaison avec l’ERP.', 'El cierre diario necesita conexión con el ERP.', 'O fecho diário precisa de ligação ao ERP.'],
    ['Es sind noch nicht alle Verkäufe übertragen. Bitte gleich noch einmal versuchen.', 'Not all sales have been transferred yet. Please try again in a moment.', 'Toutes les ventes ne sont pas encore transmises. Veuillez réessayer dans un instant.', 'Aún no se han transferido todas las ventas. Inténtelo de nuevo enseguida.', 'Ainda não foram transferidas todas as vendas. Tente novamente dentro de momentos.'],
    ['Wechselgeld aus dem letzten Abschluss laut ERP. Bei Abweichung hier den gezählten Betrag eintragen und speichern.', 'Change from the last closing according to the ERP. If it differs, enter the counted amount here and save.', 'Fond de caisse de la dernière clôture selon l’ERP. En cas d’écart, saisir ici le montant compté et enregistrer.', 'Cambio del último cierre según el ERP. Si difiere, introduzca aquí el importe contado y guarde.', 'Fundo de caixa do último fecho segundo o ERP. Se diferir, introduza aqui o montante contado e guarde.'],
    ['Entnahme gebucht.', 'Withdrawal posted.', 'Retrait enregistré.', 'Retirada registrada.', 'Retirada registada.']
  ].forEach(function (z) { I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^(\d+) ausstehend$/, {en: '$1 pending', fr: '$1 en attente', es: '$1 pendientes', pt: '$1 pendentes'}],
    [/^(\d+) abgelehnt$/, {en: '$1 rejected', fr: '$1 refusés', es: '$1 rechazados', pt: '$1 rejeitados'}],
    [/^Vorgang (\S+) abgeschlossen\. Bon gedruckt$/, {en: 'Sale $1 completed. Receipt printed', fr: 'Opération $1 terminée. Ticket imprimé', es: 'Operación $1 finalizada. Tique impreso', pt: 'Operação $1 concluída. Talão impresso'}],
    [/^Rechnung (\S+) abgeschlossen\.$/, {en: 'Invoice $1 completed.', fr: 'Facture $1 terminée.', es: 'Factura $1 finalizada.', pt: 'Fatura $1 concluída.'}],
    [/^Retoure (\S+) abgeschlossen\. Bon gedruckt$/, {en: 'Return $1 completed. Receipt printed', fr: 'Retour $1 terminé. Ticket imprimé', es: 'Devolución $1 finalizada. Tique impreso', pt: 'Devolução $1 concluída. Talão impresso'}],
    [/^(?:Vorgang|Rechnung|Retoure) (\S+) abgeschlossen\. (?:.*auszahlen\. )?Keine Verbindung zum ERP: Die Nummer ist vorläufig, der Verkauf wird automatisch übertragen\.(.*)$/, {en: 'Sale $1 completed. No connection to the ERP: the number is provisional, the sale will be transferred automatically.', fr: 'Opération $1 terminée. Pas de liaison avec l’ERP : numéro provisoire, la vente sera transmise automatiquement.', es: 'Operación $1 finalizada. Sin conexión con el ERP: el número es provisional, la venta se transferirá automáticamente.', pt: 'Operação $1 concluída. Sem ligação ao ERP: o número é provisório, a venda será transferida automaticamente.'}],
    [/^Beleg (\S+) storniert, Stornobeleg (\S+)\.$/, {en: 'Receipt $1 cancelled, cancellation receipt $2.', fr: 'Ticket $1 annulé, ticket d’annulation $2.', es: 'Tique $1 anulado, tique de anulación $2.', pt: 'Talão $1 anulado, talão de anulação $2.'}],
    [/^Rechnung an (\S+) gesendet\.$/, {en: 'Invoice sent to $1.', fr: 'Facture envoyée à $1.', es: 'Factura enviada a $1.', pt: 'Fatura enviada para $1.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.31 / neutral v1.67: Rechnungen, offene Posten und Einstellungen am zykol ERP
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Zahlung buchen', 'Post payment', 'Enregistrer le paiement', 'Registrar pago', 'Registar pagamento'],
    ['Zahlung erfassen', 'Record payment', 'Saisir un paiement', 'Anotar pago', 'Lançar pagamento'],
    ['Zahlungseingang', 'Incoming payment', 'Paiement reçu', 'Cobro recibido', 'Pagamento recebido'],
    ['Zahlungen', 'Payments', 'Paiements', 'Pagos', 'Pagamentos'],
    ['Betrag €', 'Amount €', 'Montant €', 'Importe €', 'Montante €'],
    ['Eingang am', 'Received on', 'Reçu le', 'Recibido el', 'Recebido em'],
    ['Zahlungsweg', 'Payment method', 'Mode de paiement', 'Forma de pago', 'Forma de pagamento'],
    ['Überweisung', 'Bank transfer', 'Virement', 'Transferencia', 'Transferência'],
    ['Lastschrift', 'Direct debit', 'Prélèvement', 'Domiciliación', 'Débito direto'],
    ['Karte', 'Card', 'Carte', 'Tarjeta', 'Cartão'],
    ['Rücknahme', 'Reversal', 'Annulation', 'Reversión', 'Reversão'],
    ['Zahlung zurücknehmen?', 'Reverse payment?', 'Annuler le paiement ?', '¿Anular el pago?', 'Reverter o pagamento?'],
    ['vollständig bezahlt', 'paid in full', 'entièrement payée', 'pagada por completo', 'totalmente paga'],
    ['Bitte einen Betrag über 0 eintragen.', 'Please enter an amount above 0.', 'Veuillez saisir un montant supérieur à 0.', 'Introduzca un importe superior a 0.', 'Introduza um montante superior a 0.'],
    ['Der Betrag ist höher als der offene Betrag.', 'The amount is higher than the open amount.', 'Le montant dépasse le solde dû.', 'El importe supera el saldo pendiente.', 'O montante é superior ao valor em aberto.'],
    ['Keine Mahnung', 'No reminder', 'Aucune relance', 'Sin reclamación', 'Sem aviso'],
    ['wieder automatisch', 'automatic again', 'de nouveau automatique', 'de nuevo automático', 'novamente automático'],
    ['Trotzdem noch einmal mahnen?', 'Send another reminder anyway?', 'Relancer malgré tout ?', '¿Reclamar de nuevo de todos modos?', 'Enviar novo aviso mesmo assim?'],
    ['Trotzdem mahnen', 'Remind anyway', 'Relancer quand même', 'Reclamar igualmente', 'Avisar mesmo assim'],
    ['Wird gesendet …', 'Sending …', 'Envoi …', 'Enviando …', 'A enviar …'],
    ['Nummer kommt vom ERP', 'Number comes from the ERP', 'Le numéro vient de l’ERP', 'El número viene del ERP', 'O número vem do ERP'],
    ['Rechnungen · E-Mail', 'Invoices · Email', 'Factures · E-mail', 'Facturas · Correo', 'Faturas · E-mail'],
    ['Dafür braucht die Kasse eine Verbindung zum ERP.', 'The register needs a connection to the ERP for this.', 'La caisse doit être reliée à l’ERP pour cela.', 'Para esto la caja necesita conexión con el ERP.', 'Para isto a caixa precisa de ligação ao ERP.'],
    ['Bei einer Seriennummer ist die Menge immer 1.', 'With a serial number the quantity is always 1.', 'Avec un numéro de série, la quantité est toujours 1.', 'Con número de serie la cantidad es siempre 1.', 'Com número de série a quantidade é sempre 1.'],
    ['Eine Seriennummer steht doppelt in der Rechnung.', 'A serial number appears twice in the invoice.', 'Un numéro de série figure deux fois dans la facture.', 'Un número de serie aparece dos veces en la factura.', 'Um número de série aparece duas vezes na fatura.'],
    ['Firma', 'Company', 'Entreprise', 'Empresa', 'Empresa'],
    ['Dokumente', 'Documents', 'Documents', 'Documentos', 'Documentos'],
    ['Ort', 'City', 'Ville', 'Ciudad', 'Localidade'],
    ['Land (Kürzel)', 'Country (code)', 'Pays (code)', 'País (código)', 'País (código)'],
    ['Telefon', 'Phone', 'Téléphone', 'Teléfono', 'Telefone'],
    ['Website', 'Website', 'Site web', 'Sitio web', 'Website'],
    ['USt-IdNr.', 'VAT ID', 'N° de TVA', 'NIF-IVA', 'N.º de IVA'],
    ['Steuernummer', 'Tax number', 'Numéro fiscal', 'Número fiscal', 'Número fiscal'],
    ['Handelsregister', 'Commercial register', 'Registre du commerce', 'Registro mercantil', 'Registo comercial'],
    ['Geschäftsführung', 'Management', 'Direction', 'Gerencia', 'Gerência'],
    ['Bank', 'Bank', 'Banque', 'Banco', 'Banco'],
    ['Diese Angaben stehen auf Rechnungen, Mahnungen und Bons. Ohne Anschrift und Steuernummer oder USt-IdNr. bucht das ERP keine Rechnung.', 'These details appear on invoices, reminders and receipts. Without an address and a tax number or VAT ID the ERP posts no invoice.', 'Ces données figurent sur les factures, relances et tickets. Sans adresse ni numéro fiscal ou de TVA, l’ERP n’enregistre aucune facture.', 'Estos datos aparecen en facturas, reclamaciones y tiques. Sin dirección y número fiscal o NIF-IVA el ERP no registra facturas.', 'Estes dados constam de faturas, avisos e talões. Sem morada e número fiscal ou de IVA o ERP não regista faturas.'],
    ['Aussehen der Dokumente', 'Document design', 'Apparence des documents', 'Aspecto de los documentos', 'Aspeto dos documentos'],
    ['Gilt für neue Rechnungen, Angebote und Mahnungen aus dem ERP. Schon erzeugte PDFs bleiben, wie sie sind.', 'Applies to new invoices, quotes and reminders from the ERP. Existing PDFs stay as they are.', 'S’applique aux nouveaux documents de l’ERP. Les PDF existants restent inchangés.', 'Vale para nuevas facturas, ofertas y reclamaciones del ERP. Los PDF ya creados no cambian.', 'Aplica-se a novas faturas, propostas e avisos do ERP. Os PDF já criados não mudam.'],
    ['Zusatz unter dem Firmennamen', 'Line below the company name', 'Ligne sous le nom de l’entreprise', 'Línea bajo el nombre de la empresa', 'Linha sob o nome da empresa'],
    ['Akzentfarbe', 'Accent colour', 'Couleur d’accent', 'Color de acento', 'Cor de destaque'],
    ['Danktext am Ende', 'Closing thank-you text', 'Remerciement final', 'Texto final de agradecimiento', 'Texto final de agradecimento'],
    ['Logo', 'Logo', 'Logo', 'Logotipo', 'Logótipo'],
    ['Schrift für Text', 'Font for text', 'Police du texte', 'Fuente del texto', 'Tipo de letra do texto'],
    ['Schrift für fetten Text', 'Font for bold text', 'Police du texte gras', 'Fuente para negrita', 'Tipo de letra a negrito'],
    ['Schrift für Überschriften', 'Font for headings', 'Police des titres', 'Fuente para títulos', 'Tipo de letra dos títulos'],
    ['TrueType-Datei (.ttf), höchstens 3 MB', 'TrueType file (.ttf), 3 MB at most', 'Fichier TrueType (.ttf), 3 Mo maximum', 'Archivo TrueType (.ttf), máximo 3 MB', 'Ficheiro TrueType (.ttf), máximo 3 MB'],
    ['Datei wählen', 'Choose file', 'Choisir un fichier', 'Elegir archivo', 'Escolher ficheiro'],
    ['Musterrechnung ansehen', 'View sample invoice', 'Voir la facture type', 'Ver factura de muestra', 'Ver fatura de exemplo'],
    ['Neue Dokumente nutzen danach wieder den Standard.', 'New documents will then use the default again.', 'Les nouveaux documents reprendront le modèle standard.', 'Los documentos nuevos volverán a usar el estándar.', 'Os novos documentos voltam a usar o padrão.'],
    ['Mahnwesen', 'Reminders', 'Relances', 'Reclamaciones', 'Avisos de pagamento'],
    ['Ab so vielen Tagen Verzug schlägt die OP-Liste die Mahnstufe vor. 0 schaltet eine Stufe aus.', 'After this many days overdue the open items list suggests the reminder level. 0 turns a level off.', 'À partir de ce nombre de jours de retard, la liste propose le niveau de relance. 0 désactive un niveau.', 'A partir de estos días de retraso la lista propone el nivel de reclamación. 0 desactiva un nivel.', 'A partir destes dias de atraso a lista propõe o nível de aviso. 0 desativa um nível.'],
    ['1. Mahnung nach Tagen', '1st reminder after days', '1re relance après (jours)', '1.ª reclamación tras días', '1.º aviso após dias'],
    ['2. Mahnung nach Tagen', '2nd reminder after days', '2e relance après (jours)', '2.ª reclamación tras días', '2.º aviso após dias'],
    ['Letzte Mahnung nach Tagen', 'Final reminder after days', 'Dernière relance après (jours)', 'Última reclamación tras días', 'Último aviso após dias'],
    ['Neue Zahlungsfrist in Tagen', 'New payment period in days', 'Nouveau délai de paiement en jours', 'Nuevo plazo de pago en días', 'Novo prazo de pagamento em dias'],
    ['Gespeichert.', 'Saved.', 'Enregistré.', 'Guardado.', 'Guardado.'],
    ['TSE-Anbieter', 'TSE provider', 'Fournisseur TSE', 'Proveedor TSE', 'Fornecedor TSE'],
    ['Simulator (nur Test)', 'Simulator (test only)', 'Simulateur (test uniquement)', 'Simulador (solo pruebas)', 'Simulador (só testes)'],
    ['Keine TSE', 'No TSE', 'Aucune TSE', 'Sin TSE', 'Sem TSE'],
    ['API-Schlüssel (API Key)', 'API key', 'Clé API (API Key)', 'Clave API (API Key)', 'Chave API (API Key)'],
    ['API-Geheimnis (API Secret)', 'API secret', 'Secret API (API Secret)', 'Secreto API (API Secret)', 'Segredo API (API Secret)'],
    ['fiskaly signiert jeden Verkauf. TSS und Clients werden im fiskaly-Dashboard angelegt, hier stehen nur ihre Kennungen. Der Zugang liegt nur auf dem Server, nie im Browser.', 'fiskaly signs every sale. TSS and clients are created in the fiskaly dashboard, only their IDs go here. The credentials stay on the server, never in the browser.', 'fiskaly signe chaque vente. La TSS et les clients se créent dans le tableau de bord fiskaly, seuls leurs identifiants figurent ici. L’accès reste sur le serveur, jamais dans le navigateur.', 'fiskaly firma cada venta. La TSS y los clientes se crean en el panel de fiskaly, aquí solo van sus identificadores. El acceso queda en el servidor, nunca en el navegador.', 'A fiskaly assina cada venda. A TSS e os clientes são criados no painel fiskaly, aqui ficam só os identificadores. O acesso fica no servidor, nunca no navegador.'],
    ['Bitte API-Schlüssel und TSS-ID eintragen.', 'Please enter the API key and TSS ID.', 'Veuillez saisir la clé API et l’identifiant TSS.', 'Introduzca la clave API y el ID de TSS.', 'Introduza a chave API e o ID da TSS.'],
    ['Bitte das API-Geheimnis eintragen.', 'Please enter the API secret.', 'Veuillez saisir le secret API.', 'Introduzca el secreto API.', 'Introduza o segredo API.'],
    ['TSE wirklich umstellen?', 'Really change the TSE?', 'Vraiment changer de TSE ?', '¿Cambiar realmente la TSE?', 'Mudar mesmo a TSE?'],
    ['Ohne fiskaly werden neue Verkäufe nicht mehr gültig signiert. Der gespeicherte Zugang wird gelöscht.', 'Without fiskaly new sales are no longer validly signed. The stored credentials will be deleted.', 'Sans fiskaly, les nouvelles ventes ne sont plus signées valablement. L’accès enregistré sera supprimé.', 'Sin fiskaly las ventas nuevas ya no se firman válidamente. Se borrará el acceso guardado.', 'Sem a fiskaly as novas vendas deixam de ser assinadas validamente. O acesso guardado será apagado.'],
    ['Verbindung prüfen', 'Check connection', 'Vérifier la connexion', 'Comprobar conexión', 'Verificar ligação'],
    ['Verbindung wird geprüft …', 'Checking connection …', 'Vérification de la connexion …', 'Comprobando conexión …', 'A verificar a ligação …'],
    ['Verbindung steht.', 'Connection works.', 'Connexion établie.', 'La conexión funciona.', 'A ligação funciona.'],
    ['Verbindung steht. Der Mailserver hat die Anmeldung angenommen.', 'Connection works. The mail server accepted the sign-in.', 'Connexion établie. Le serveur de messagerie a accepté l’identification.', 'La conexión funciona. El servidor de correo aceptó el acceso.', 'A ligação funciona. O servidor de e-mail aceitou o acesso.'],
    ['Verbindung steht, aber nur zur Testumgebung von fiskaly.', 'Connection works, but only to the fiskaly test environment.', 'Connexion établie, mais seulement à l’environnement de test fiskaly.', 'La conexión funciona, pero solo con el entorno de pruebas de fiskaly.', 'A ligação funciona, mas só ao ambiente de testes da fiskaly.'],
    ['Die TSE ist noch nicht einsatzbereit.', 'The TSE is not ready yet.', 'La TSE n’est pas encore opérationnelle.', 'La TSE aún no está lista.', 'A TSE ainda não está pronta.'],
    ['Nur für Tests, nicht für den Echtbetrieb.', 'For tests only, not for live operation.', 'Pour les tests uniquement, pas pour l’exploitation réelle.', 'Solo para pruebas, no para uso real.', 'Só para testes, não para uso real.'],
    ['DATEV-Konten', 'DATEV accounts', 'Comptes DATEV', 'Cuentas DATEV', 'Contas DATEV'],
    ['Nummern und Konten nennt das Steuerbüro. Personenkonten sind immer eine Stelle länger als Sachkonten.', 'Your tax adviser provides the numbers and accounts. Personal accounts are always one digit longer than general ledger accounts.', 'Le cabinet fiscal fournit les numéros et comptes. Les comptes de tiers ont toujours un chiffre de plus que les comptes généraux.', 'La asesoría fiscal indica números y cuentas. Las cuentas de terceros tienen siempre una cifra más que las generales.', 'O contabilista indica os números e contas. As contas de terceiros têm sempre mais um dígito do que as gerais.'],
    ['Beraternummer', 'Adviser number', 'Numéro de conseiller', 'Número de asesor', 'Número do consultor'],
    ['Mandantennummer', 'Client number', 'Numéro de mandant', 'Número de cliente DATEV', 'Número do cliente DATEV'],
    ['Wirtschaftsjahr beginnt im Monat', 'Financial year starts in month', 'Mois de début d’exercice', 'Mes de inicio del ejercicio', 'Mês de início do exercício'],
    ['Länge der Sachkonten', 'Length of ledger accounts', 'Longueur des comptes généraux', 'Longitud de las cuentas', 'Comprimento das contas'],
    ['Geldtransit (Karte, PayPal)', 'Cash in transit (card, PayPal)', 'Virements internes (carte, PayPal)', 'Dinero en tránsito (tarjeta, PayPal)', 'Dinheiro em trânsito (cartão, PayPal)'],
    ['Erlöse 19 %', 'Revenue 19%', 'Ventes 19 %', 'Ingresos 19 %', 'Receitas 19 %'],
    ['Erlöse 7 %', 'Revenue 7%', 'Ventes 7 %', 'Ingresos 7 %', 'Receitas 7 %'],
    ['Erlöse steuerfrei', 'Tax-free revenue', 'Ventes exonérées', 'Ingresos exentos', 'Receitas isentas'],
    ['Sammelkonto Kunden', 'Collective account customers', 'Compte collectif clients', 'Cuenta colectiva clientes', 'Conta coletiva clientes'],
    ['Sammelkonto Lieferanten', 'Collective account suppliers', 'Compte collectif fournisseurs', 'Cuenta colectiva proveedores', 'Conta coletiva fornecedores'],
    ['SKR03 einsetzen', 'Use SKR03', 'Utiliser SKR03', 'Usar SKR03', 'Usar SKR03'],
    ['SKR04 einsetzen', 'Use SKR04', 'Utiliser SKR04', 'Usar SKR04', 'Usar SKR04'],
    ['Buchungsstapel für DATEV', 'Posting batch for DATEV', 'Lot d’écritures pour DATEV', 'Lote de asientos para DATEV', 'Lote de lançamentos para DATEV'],
    ['Verkäufe, Rechnungen, Gutschriften, Stornos und Zahlungseingänge als Datei. Das Steuerbüro liest sie in DATEV ein. Den ersten Export bitte dort prüfen lassen.', 'Sales, invoices, credit notes, cancellations and incoming payments as a file. Your tax adviser imports it into DATEV. Please have the first export checked there.', 'Ventes, factures, avoirs, annulations et paiements reçus dans un fichier. Le cabinet fiscal l’importe dans DATEV. Faites-y vérifier le premier export.', 'Ventas, facturas, abonos, anulaciones y cobros en un archivo. La asesoría lo importa en DATEV. Haga revisar allí la primera exportación.', 'Vendas, faturas, notas de crédito, anulações e recebimentos num ficheiro. O contabilista importa-o no DATEV. Peça que verifiquem a primeira exportação.'],
    ['Datei herunterladen', 'Download file', 'Télécharger le fichier', 'Descargar archivo', 'Transferir ficheiro'],
    ['Bitte einen gültigen Zeitraum wählen.', 'Please choose a valid period.', 'Veuillez choisir une période valide.', 'Elija un período válido.', 'Escolha um período válido.'],
    ['Buchungsstapel gespeichert.', 'Posting batch saved.', 'Lot d’écritures enregistré.', 'Lote de asientos guardado.', 'Lote de lançamentos guardado.'],
    ['Von', 'From', 'Du', 'Desde', 'De'],
    ['Bis', 'To', 'Au', 'Hasta', 'Até'],
    ['Anschrift, Steuer und Bankverbindung für Rechnungen', 'Address, tax and bank details for invoices', 'Adresse, fiscalité et banque pour les factures', 'Dirección, impuestos y banco para facturas', 'Morada, impostos e banco para faturas'],
    ['Logo, Schriften, Farbe und Mahnfristen', 'Logo, fonts, colour and reminder periods', 'Logo, polices, couleur et délais de relance', 'Logotipo, fuentes, color y plazos de reclamación', 'Logótipo, tipos de letra, cor e prazos de aviso'],
    ['Zugang zur TSE eintragen und prüfen', 'Enter and check TSE access', 'Saisir et vérifier l’accès TSE', 'Introducir y comprobar el acceso a la TSE', 'Introduzir e verificar o acesso à TSE'],
    ['Konten und Buchungsstapel für das Steuerbüro', 'Accounts and posting batch for the tax adviser', 'Comptes et lot d’écritures pour le cabinet fiscal', 'Cuentas y lote de asientos para la asesoría', 'Contas e lote de lançamentos para o contabilista']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^Danach noch offen: (.+)$/, {en: 'Still open afterwards: $1', fr: 'Reste dû ensuite : $1', es: 'Quedará pendiente: $1', pt: 'Fica em aberto: $1'}],
    [/^Teilzahlung zu (\S+) gebucht\.$/, {en: 'Partial payment for $1 posted.', fr: 'Paiement partiel pour $1 enregistré.', es: 'Pago parcial de $1 registrado.', pt: 'Pagamento parcial de $1 registado.'}],
    [/^(\S+) ist vollständig bezahlt\.$/, {en: '$1 is paid in full.', fr: '$1 est entièrement payée.', es: '$1 está pagada por completo.', pt: '$1 está totalmente paga.'}],
    [/^Zahlung zu (\S+) zurückgenommen\.$/, {en: 'Payment for $1 reversed.', fr: 'Paiement pour $1 annulé.', es: 'Pago de $1 anulado.', pt: 'Pagamento de $1 revertido.'}],
    [/^(.+) vom (\S+) werden zurückgebucht\. Der Betrag ist danach wieder offen\.$/, {en: '$1 from $2 will be reversed. The amount is then open again.', fr: '$1 du $2 seront annulés. Le montant sera de nouveau dû.', es: 'Se anularán $1 del $2. El importe volverá a quedar pendiente.', pt: '$1 de $2 serão revertidos. O montante fica novamente em aberto.'}],
    [/^Rechnung (\S+) an (.+) über (.+) erstellt\.$/, {en: 'Invoice $1 to $2 for $3 created.', fr: 'Facture $1 pour $2 de $3 créée.', es: 'Factura $1 para $2 por $3 creada.', pt: 'Fatura $1 para $2 de $3 criada.'}],
    [/^Rechnung (\S+) an (\S+) gesendet\.$/, {en: 'Invoice $1 sent to $2.', fr: 'Facture $1 envoyée à $2.', es: 'Factura $1 enviada a $2.', pt: 'Fatura $1 enviada para $2.'}],
    [/^Client-ID für Kasse (\S+)$/, {en: 'Client ID for register $1', fr: 'ID client pour la caisse $1', es: 'ID de cliente para la caja $1', pt: 'ID de cliente para a caixa $1'}],
    [/^(SKR0[34]) eingesetzt\. Bitte mit dem Steuerbüro abgleichen und speichern\.$/, {en: '$1 filled in. Please check with your tax adviser and save.', fr: '$1 appliqué. Vérifiez avec le cabinet fiscal puis enregistrez.', es: '$1 aplicado. Compruébelo con la asesoría y guarde.', pt: '$1 aplicado. Confirme com o contabilista e guarde.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.34 / neutral v1.69: Lager, Inventur, Lieferanten, Bestellungen und Eingangsrechnungen am zykol ERP (erpLa)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Teilweise geliefert', 'Partly delivered', 'Livrée en partie', 'Entregado en parte', 'Entregue em parte'],
    ['Fund', 'Found', 'Retrouvé', 'Hallazgo', 'Encontrado'],
    ['PLZ', 'Postcode', 'Code postal', 'C. P.', 'Código postal'],
    ['Unsere Kundennummer', 'Our customer number', 'Notre numéro de client', 'Nuestro número de cliente', 'O nosso número de cliente'],
    ['Einkaufsrabatt %', 'Purchase discount %', 'Remise d’achat %', 'Descuento de compra %', 'Desconto de compra %'],
    ['Mindestbestellwert €', 'Minimum order value €', 'Minimum de commande €', 'Pedido mínimo €', 'Encomenda mínima €'],
    ['Bestände je Lagerort und Ausführung aus dem ERP.', 'Stock per location and variant from the ERP.', 'Stocks par emplacement et variante depuis l’ERP.', 'Existencias por ubicación y variante del ERP.', 'Stock por local e variante do ERP.'],
    ['Artikel, Nummer, EAN oder Lagerort', 'Item, number, EAN or location', 'Article, numéro, EAN ou emplacement', 'Artículo, número, EAN o ubicación', 'Artigo, número, EAN ou local'],
    ['Artikel, Nummer oder Lagerort', 'Item, number or location', 'Article, numéro ou emplacement', 'Artículo, número o ubicación', 'Artigo, número ou local'],
    ['Nummer oder Lagerort', 'Number or location', 'Numéro ou emplacement', 'Número o ubicación', 'Número ou local'],
    ['Name, Ort oder Sortiment', 'Name, town or range', 'Nom, ville ou gamme', 'Nombre, ciudad o surtido', 'Nome, localidade ou gama'],
    ['Bewegungen', 'Movements', 'Mouvements', 'Movimientos', 'Movimentos'],
    ['Reservierungen', 'Reservations', 'Réservations', 'Reservas', 'Reservas'],
    ['Reservieren', 'Reserve', 'Réserver', 'Reservar', 'Reservar'],
    ['Lagerort anlegen', 'Add location', 'Créer un emplacement', 'Crear ubicación', 'Criar local'],
    ['Noch keine Bewegung.', 'No movements yet.', 'Aucun mouvement.', 'Aún no hay movimientos.', 'Ainda sem movimentos.'],
    ['Aufheben', 'Release', 'Lever', 'Liberar', 'Libertar'],
    ['Reservierung aufheben?', 'Release reservation?', 'Lever la réservation ?', '¿Liberar la reserva?', 'Libertar a reserva?'],
    ['Die Ware ist danach wieder frei verkäuflich.', 'The goods can then be sold again.', 'La marchandise peut ensuite être vendue.', 'La mercancía podrá venderse de nuevo.', 'A mercadoria pode voltar a ser vendida.'],
    ['Reservierung aufgehoben.', 'Reservation released.', 'Réservation levée.', 'Reserva liberada.', 'Reserva libertada.'],
    ['Nichts reserviert.', 'Nothing reserved.', 'Rien n’est réservé.', 'Nada reservado.', 'Nada reservado.'],
    ['Vorhanden', 'In stock', 'En stock', 'Disponible', 'Em stock'],
    ['Nicht vorrätig', 'Out of stock', 'Épuisé', 'Sin existencias', 'Sem stock'],
    ['Stück im Bestand', 'Pieces in stock', 'Pièces en stock', 'Unidades en stock', 'Unidades em stock'],
    ['Kein Artikel passt zur Suche.', 'No item matches the search.', 'Aucun article ne correspond.', 'Ningún artículo coincide.', 'Nenhum artigo corresponde.'],
    ['Zum Beispiel „Halle 2“ oder „Regal 4“.', 'For example “Hall 2” or “Shelf 4”.', 'Par exemple « Hall 2 » ou « Rayon 4 ».', 'Por ejemplo, «Nave 2» o «Estante 4».', 'Por exemplo, «Pavilhão 2» ou «Prateleira 4».'],
    ['Name', 'Name', 'Nom', 'Nombre', 'Nome'],
    ['Bitte einen Namen eintragen.', 'Please enter a name.', 'Veuillez saisir un nom.', 'Introduzca un nombre.', 'Introduza um nome.'],
    ['Diesen Lagerort gibt es schon.', 'This location already exists.', 'Cet emplacement existe déjà.', 'Esta ubicación ya existe.', 'Este local já existe.'],
    ['Ausführung', 'Variant', 'Variante', 'Variante', 'Variante'],
    ['— bitte wählen —', '— please choose —', '— veuillez choisir —', '— elija —', '— escolha —'],
    ['Reserviert bis', 'Reserved until', 'Réservé jusqu’au', 'Reservado hasta', 'Reservado até'],
    ['Buchung', 'Posting', 'Écriture', 'Movimiento', 'Lançamento'],
    ['Bemerkung', 'Remark', 'Remarque', 'Observación', 'Observação'],
    ['Ware umlagern', 'Transfer goods', 'Transférer la marchandise', 'Trasladar mercancía', 'Transferir mercadoria'],
    ['Ware reservieren', 'Reserve goods', 'Réserver la marchandise', 'Reservar mercancía', 'Reservar mercadoria'],
    ['Zuerst den Artikel suchen.', 'Search for the item first.', 'Cherchez d’abord l’article.', 'Busque primero el artículo.', 'Procure primeiro o artigo.'],
    ['Anderer Artikel', 'Other item', 'Autre article', 'Otro artículo', 'Outro artigo'],
    ['Bitte die Ausführung wählen.', 'Please choose the variant.', 'Veuillez choisir la variante.', 'Elija la variante.', 'Escolha a variante.'],
    ['Bitte eine Menge über 0 eintragen.', 'Please enter a quantity above 0.', 'Veuillez saisir une quantité supérieure à 0.', 'Introduzca una cantidad superior a 0.', 'Introduza uma quantidade superior a 0.'],
    ['Bitte eine Menge ab 0 eintragen.', 'Please enter a quantity of 0 or more.', 'Veuillez saisir une quantité de 0 ou plus.', 'Introduzca una cantidad de 0 o más.', 'Introduza uma quantidade de 0 ou mais.'],
    ['Bitte mindestens eine Menge eintragen.', 'Please enter at least one quantity.', 'Veuillez saisir au moins une quantité.', 'Introduzca al menos una cantidad.', 'Introduza pelo menos uma quantidade.'],
    ['Bitte den Kunden wählen.', 'Please choose the customer.', 'Veuillez choisir le client.', 'Elija el cliente.', 'Escolha o cliente.'],
    ['Bitte die Seriennummer wählen.', 'Please choose the serial number.', 'Veuillez choisir le numéro de série.', 'Elija el número de serie.', 'Escolha o número de série.'],
    ['Bitte zwei verschiedene Lagerorte wählen.', 'Please choose two different locations.', 'Veuillez choisir deux emplacements différents.', 'Elija dos ubicaciones distintas.', 'Escolha dois locais diferentes.'],
    ['Ware mit Seriennummern lässt sich hier nicht buchen. Zugänge laufen über den Wareneingang.', 'Goods with serial numbers cannot be posted here. Additions go through goods receipt.', 'Les articles avec numéro de série ne se saisissent pas ici. Les entrées passent par la réception.', 'La mercancía con número de serie no se registra aquí. Las entradas van por la recepción.', 'Mercadoria com número de série não se lança aqui. As entradas passam pela receção.'],
    ['Läuft', 'Running', 'En cours', 'En curso', 'Em curso'],
    ['Abgebrochen', 'Aborted', 'Abandonné', 'Interrumpido', 'Interrompido'],
    ['Zählen darf weitergehen, während verkauft wird. Gebucht wird erst beim Abschluss.', 'Counting can continue while you sell. Posting happens only on completion.', 'Le comptage peut continuer pendant la vente. L’écriture se fait à la clôture.', 'Se puede contar mientras se vende. Se registra solo al cerrar.', 'A contagem pode continuar durante a venda. Só se lança no fecho.'],
    ['Zählen', 'Count', 'Compter', 'Contar', 'Contar'],
    ['Noch keine Inventur.', 'No stocktake yet.', 'Aucun inventaire.', 'Aún no hay inventario.', 'Ainda sem inventário.'],
    ['Zurück zur Übersicht', 'Back to overview', 'Retour à la liste', 'Volver al resumen', 'Voltar à lista'],
    ['Inventur wird geladen …', 'Loading stocktake …', 'Chargement de l’inventaire …', 'Cargando inventario …', 'A carregar o inventário …'],
    ['Noch zu zählen', 'Still to count', 'À compter', 'Por contar', 'Por contar'],
    ['Mit Differenz', 'With difference', 'Avec écart', 'Con diferencia', 'Com diferença'],
    ['Gezählt', 'Counted', 'Compté', 'Contado', 'Contado'],
    ['Wert der Differenzen', 'Value of differences', 'Valeur des écarts', 'Valor de las diferencias', 'Valor das diferenças'],
    ['Scannen oder Nummer eingeben', 'Scan or enter number', 'Scanner ou saisir le numéro', 'Escanear o introducir número', 'Ler ou introduzir número'],
    ['EAN oder Artikelnummer, dann Enter', 'EAN or item number, then Enter', 'EAN ou numéro d’article, puis Entrée', 'EAN o número de artículo y Enter', 'EAN ou número de artigo e Enter'],
    ['Lagerort beim Scannen', 'Location when scanning', 'Emplacement lors du scan', 'Ubicación al escanear', 'Local ao ler'],
    ['automatisch', 'automatic', 'automatique', 'automático', 'automático'],
    ['Protokoll drucken', 'Print report', 'Imprimer le rapport', 'Imprimir informe', 'Imprimir relatório'],
    ['Nichts wird gebucht, die Zählungen sind verloren.', 'Nothing is posted, the counts are lost.', 'Rien n’est enregistré, les comptages sont perdus.', 'No se registra nada y los recuentos se pierden.', 'Nada é lançado, as contagens perdem-se.'],
    ['Inventur abgebrochen.', 'Stocktake aborted.', 'Inventaire abandonné.', 'Inventario interrumpido.', 'Inventário interrompido.'],
    ['Abschließen', 'Complete', 'Clôturer', 'Cerrar', 'Fechar'],
    ['Stimmt', 'Correct', 'Exact', 'Correcto', 'Certo'],
    ['Begründung', 'Reason', 'Motif', 'Motivo', 'Motivo'],
    ['Begründung (nötig)', 'Reason (required)', 'Motif (obligatoire)', 'Motivo (obligatorio)', 'Motivo (obrigatório)'],
    ['Keine Position passt.', 'No line matches.', 'Aucune ligne ne correspond.', 'Ninguna línea coincide.', 'Nenhuma linha corresponde.'],
    ['Der Bestand von jetzt wird als Soll festgehalten.', 'The current stock is recorded as target.', 'Le stock actuel est retenu comme théorique.', 'El stock actual se fija como teórico.', 'O stock atual fica como teórico.'],
    ['Starten', 'Start', 'Démarrer', 'Iniciar', 'Iniciar'],
    ['Inventur gestartet.', 'Stocktake started.', 'Inventaire démarré.', 'Inventario iniciado.', 'Inventário iniciado.'],
    ['Anschrift, Ansprechpartner und Konditionen aus dem ERP.', 'Address, contact and terms from the ERP.', 'Adresse, contact et conditions depuis l’ERP.', 'Dirección, contacto y condiciones del ERP.', 'Morada, contacto e condições do ERP.'],
    ['Neuer Lieferant', 'New supplier', 'Nouveau fournisseur', 'Nuevo proveedor', 'Novo fornecedor'],
    ['Bestellen', 'Order', 'Commander', 'Pedir', 'Encomendar'],
    ['Noch kein Lieferant.', 'No supplier yet.', 'Aucun fournisseur.', 'Aún no hay proveedores.', 'Ainda sem fornecedores.'],
    ['Das Zahlungsziel bestimmt, wann Eingangsrechnungen fällig sind.', 'The payment term sets when supplier invoices are due.', 'Le délai de paiement fixe l’échéance des factures fournisseurs.', 'El plazo de pago fija el vencimiento de las facturas recibidas.', 'O prazo de pagamento define o vencimento das faturas recebidas.'],
    ['Bitte die Firma eintragen.', 'Please enter the company.', 'Veuillez saisir la société.', 'Introduzca la empresa.', 'Introduza a empresa.'],
    ['Bestellen, Ware einbuchen und Rechnungen der Lieferanten erfassen.', 'Order, receive goods and record supplier invoices.', 'Commander, réceptionner et saisir les factures fournisseurs.', 'Pedir, recibir mercancía y registrar facturas de proveedores.', 'Encomendar, receber mercadoria e registar faturas de fornecedores.'],
    ['Alle offenen', 'All open', 'Toutes ouvertes', 'Todas pendientes', 'Todas em aberto'],
    ['Offene Rechnungen der Lieferanten. Erfasst wird eine Rechnung bei der Bestellung.', 'Open supplier invoices. An invoice is recorded on its order.', 'Factures fournisseurs ouvertes. Une facture se saisit depuis la commande.', 'Facturas pendientes de proveedores. Se registran desde el pedido.', 'Faturas de fornecedores em aberto. Registam-se na encomenda.'],
    ['Keine offenen Eingangsrechnungen.', 'No open supplier invoices.', 'Aucune facture fournisseur ouverte.', 'No hay facturas recibidas pendientes.', 'Sem faturas recebidas em aberto.'],
    ['Keine Bestellung in dieser Ansicht.', 'No order in this view.', 'Aucune commande dans cette vue.', 'Ningún pedido en esta vista.', 'Nenhuma encomenda nesta vista.'],
    ['Preise sind Einkaufspreise netto.', 'Prices are net purchase prices.', 'Les prix sont des prix d’achat HT.', 'Los precios son de compra netos.', 'Os preços são de compra sem IVA.'],
    ['Gewünschter Liefertermin', 'Requested delivery date', 'Date de livraison souhaitée', 'Fecha de entrega deseada', 'Data de entrega pretendida'],
    ['Bemerkung für den Lieferanten', 'Remark for the supplier', 'Remarque pour le fournisseur', 'Observación para el proveedor', 'Observação para o fornecedor'],
    ['Bitte den Lieferanten wählen.', 'Please choose the supplier.', 'Veuillez choisir le fournisseur.', 'Elija el proveedor.', 'Escolha o fornecedor.'],
    ['Die Ware wird wieder aus dem Bestand genommen.', 'The goods are taken out of stock again.', 'La marchandise est retirée du stock.', 'La mercancía sale de nuevo del stock.', 'A mercadoria sai novamente do stock.'],
    ['Abgeschlossen, der Rest kommt nicht mehr.', 'Closed, the rest will not arrive.', 'Clôturée, le reste n’arrivera pas.', 'Cerrado, el resto ya no llega.', 'Fechada, o resto já não chega.'],
    ['Ware einbuchen', 'Receive goods', 'Réceptionner', 'Registrar entrada', 'Dar entrada'],
    ['Rechnung erfassen', 'Record invoice', 'Saisir la facture', 'Registrar factura', 'Registar fatura'],
    ['Per E-Mail', 'By e-mail', 'Par e-mail', 'Por correo', 'Por e-mail'],
    ['Bestätigung eintragen', 'Enter confirmation', 'Saisir la confirmation', 'Anotar confirmación', 'Registar confirmação'],
    ['Rest kommt nicht mehr', 'Rest will not arrive', 'Le reste n’arrivera pas', 'El resto ya no llega', 'O resto já não chega'],
    ['Der offene Rest wird nicht mehr erwartet.', 'The open rest is no longer expected.', 'Le reste n’est plus attendu.', 'Ya no se espera el resto.', 'O resto já não é esperado.'],
    ['Der Lieferant erfährt davon nichts automatisch.', 'The supplier is not informed automatically.', 'Le fournisseur n’est pas informé automatiquement.', 'El proveedor no recibe aviso automático.', 'O fornecedor não é avisado automaticamente.'],
    ['Einkauf · E-Mail', 'Purchasing · E-mail', 'Achats · E-mail', 'Compras · Correo', 'Compras · E-mail'],
    ['Auftragsbestätigung', 'Order confirmation', 'Confirmation de commande', 'Confirmación de pedido', 'Confirmação de encomenda'],
    ['Auftragsnummer des Lieferanten', 'Supplier’s order number', 'Numéro de commande du fournisseur', 'Número de pedido del proveedor', 'Número de encomenda do fornecedor'],
    ['Bestätigung gespeichert.', 'Confirmation saved.', 'Confirmation enregistrée.', 'Confirmación guardada.', 'Confirmação guardada.'],
    ['Lieferschein', 'Delivery note', 'Bon de livraison', 'Albarán', 'Guia de remessa'],
    ['Angekommen', 'Arrived', 'Arrivé', 'Llegado', 'Chegou'],
    ['Seriennummern, mit Komma getrennt', 'Serial numbers, separated by commas', 'Numéros de série, séparés par des virgules', 'Números de serie, separados por comas', 'Números de série, separados por vírgulas'],
    ['Was nicht dabei war, auf 0 setzen. Der Rest bleibt offen.', 'Set missing items to 0. The rest stays open.', 'Mettez à 0 ce qui manquait. Le reste demeure ouvert.', 'Ponga a 0 lo que no llegó. El resto queda pendiente.', 'Ponha a 0 o que não veio. O resto fica em aberto.'],
    ['Einbuchen', 'Post receipt', 'Enregistrer l’entrée', 'Registrar entrada', 'Dar entrada'],
    ['Mehr angekommen als bestellt?', 'More arrived than ordered?', 'Plus d’articles arrivés que commandés ?', '¿Ha llegado más de lo pedido?', 'Chegou mais do que o encomendado?'],
    ['Die Datei ist größer als 10 MB.', 'The file is larger than 10 MB.', 'Le fichier dépasse 10 Mo.', 'El archivo supera los 10 MB.', 'O ficheiro excede 10 MB.'],
    ['Die Datei ließ sich nicht lesen.', 'The file could not be read.', 'Le fichier est illisible.', 'No se pudo leer el archivo.', 'Não foi possível ler o ficheiro.'],
    ['Eingangsrechnung korrigieren', 'Correct supplier invoice', 'Corriger la facture fournisseur', 'Corregir factura recibida', 'Corrigir fatura recebida'],
    ['E-Rechnung (XML oder ZUGFeRD-PDF), PDF oder Foto. Ohne Datei von Hand eintragen.', 'E-invoice (XML or ZUGFeRD PDF), PDF or photo. Without a file, enter by hand.', 'Facture électronique (XML ou PDF ZUGFeRD), PDF ou photo. Sans fichier, saisir à la main.', 'Factura electrónica (XML o PDF ZUGFeRD), PDF o foto. Sin archivo, introducir a mano.', 'Fatura eletrónica (XML ou PDF ZUGFeRD), PDF ou foto. Sem ficheiro, introduzir à mão.'],
    ['Rechnungsnummer', 'Invoice number', 'Numéro de facture', 'Número de factura', 'Número da fatura'],
    ['Rechnungsdatum', 'Invoice date', 'Date de facture', 'Fecha de factura', 'Data da fatura'],
    ['Fällig am (leer = Zahlungsziel)', 'Due on (empty = payment term)', 'Échéance (vide = délai de paiement)', 'Vence el (vacío = plazo de pago)', 'Vence em (vazio = prazo de pagamento)'],
    ['Betrag brutto laut Rechnung €', 'Gross amount on invoice €', 'Montant TTC de la facture €', 'Importe bruto según factura €', 'Montante com IVA da fatura €'],
    ['Weitere Position', 'Additional line', 'Ligne supplémentaire', 'Línea adicional', 'Linha adicional'],
    ['USt %', 'VAT %', 'TVA %', 'IVA %', 'IVA %'],
    ['Alle Werte kommen aus der Datei und werden nicht verändert.', 'All values come from the file and are not changed.', 'Toutes les valeurs viennent du fichier et restent inchangées.', 'Todos los valores proceden del archivo y no se modifican.', 'Todos os valores vêm do ficheiro e não são alterados.'],
    ['Position dazu', 'Add line', 'Ajouter une ligne', 'Añadir línea', 'Adicionar linha'],
    ['Fracht', 'Freight', 'Transport', 'Portes', 'Portes'],
    ['Erfassen', 'Record', 'Saisir', 'Registrar', 'Registar'],
    ['Bitte die Rechnungsnummer eintragen.', 'Please enter the invoice number.', 'Veuillez saisir le numéro de facture.', 'Introduzca el número de factura.', 'Introduza o número da fatura.'],
    ['Bitte das Rechnungsdatum eintragen.', 'Please enter the invoice date.', 'Veuillez saisir la date de facture.', 'Introduzca la fecha de factura.', 'Introduza a data da fatura.'],
    ['Bitte den Betrag laut Rechnung eintragen.', 'Please enter the amount on the invoice.', 'Veuillez saisir le montant de la facture.', 'Introduzca el importe de la factura.', 'Introduza o montante da fatura.'],
    ['Bitte mindestens eine Position eintragen.', 'Please enter at least one line.', 'Veuillez saisir au moins une ligne.', 'Introduzca al menos una línea.', 'Introduza pelo menos uma linha.'],
    ['Zahlung €', 'Payment €', 'Paiement €', 'Pago €', 'Pagamento €'],
    ['Bezahlt am', 'Paid on', 'Payé le', 'Pagado el', 'Pago em'],
    ['Der Betrag ist danach wieder offen.', 'The amount is then open again.', 'Le montant sera de nouveau dû.', 'El importe volverá a quedar pendiente.', 'O montante fica novamente em aberto.'],
    ['Zahlung zurückgenommen.', 'Payment reversed.', 'Paiement annulé.', 'Pago anulado.', 'Pagamento revertido.'],
    ['Original ansehen', 'View original', 'Voir l’original', 'Ver original', 'Ver original'],
    ['Sie zählt danach nicht mehr, bleibt aber sichtbar.', 'It no longer counts but stays visible.', 'Elle ne compte plus mais reste visible.', 'Ya no cuenta, pero sigue visible.', 'Deixa de contar, mas continua visível.'],
    ['Suchen', 'Search', 'Rechercher', 'Buscar', 'Procurar'],
    ['Artikel suchen: Name, Nummer oder EAN', 'Search item: name, number or EAN', 'Chercher un article : nom, numéro ou EAN', 'Buscar artículo: nombre, número o EAN', 'Procurar artigo: nome, número ou EAN'],
    ['Wareneingang 19 %', 'Purchases 19%', 'Achats 19 %', 'Compras 19 %', 'Compras 19 %'],
    ['Wareneingang 7 %', 'Purchases 7%', 'Achats 7 %', 'Compras 7 %', 'Compras 7 %'],
    ['Wareneingang ohne Steuer', 'Tax-free purchases', 'Achats sans taxe', 'Compras sin IVA', 'Compras sem IVA'],
    ['Verkäufe, Rechnungen, Eingangsrechnungen, Stornos und Zahlungen als Datei. Das Steuerbüro liest sie in DATEV ein. Den ersten Export bitte dort prüfen lassen.', 'Sales, invoices, supplier invoices, cancellations and payments as a file. Your tax adviser imports it into DATEV. Please have the first export checked there.', 'Ventes, factures, factures fournisseurs, annulations et paiements dans un fichier. Le cabinet fiscal l’importe dans DATEV. Faites-y vérifier le premier export.', 'Ventas, facturas, facturas recibidas, anulaciones y pagos en un archivo. La asesoría lo importa en DATEV. Haga revisar allí la primera exportación.', 'Vendas, faturas, faturas recebidas, anulações e pagamentos num ficheiro. O contabilista importa-o no DATEV. Peça que verifiquem a primeira exportação.']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^(Alle|Vorhanden|Nicht vorrätig|Noch zu zählen|Mit Differenz|Alle offenen|Fällig|Überfällig|Offen|Geliefert) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}],
    [/^(\d+) Einträge?$/, {en: '$1 entries', fr: '$1 entrées', es: '$1 entradas', pt: '$1 registos'}],
    [/^Die ersten (\d+) von (\d+) Einträgen, bitte die Suche nutzen$/, {en: 'The first $1 of $2 entries, please use the search', fr: 'Les $1 premières de $2 entrées, utilisez la recherche', es: 'Las primeras $1 de $2 entradas, use la búsqueda', pt: 'Os primeiros $1 de $2 registos, use a pesquisa'}],
    [/^(\d+) von (\d+)$/, {en: '$1 of $2', fr: '$1 sur $2', es: '$1 de $2', pt: '$1 de $2'}],
    [/^Rest von (.+)$/, {en: 'Balance of $1', fr: 'Solde de $1', es: 'Resto de $1', pt: 'Resto de $1'}],
    [/^Lagerort (.+) angelegt\.$/, {en: 'Location $1 added.', fr: 'Emplacement $1 créé.', es: 'Ubicación $1 creada.', pt: 'Local $1 criado.'}],
    [/^Am Lagerort sind laut ERP (\S+) Stück\.$/, {en: 'According to the ERP there are $1 pcs at this location.', fr: 'Selon l’ERP, $1 pièces à cet emplacement.', es: 'Según el ERP hay $1 uds. en esta ubicación.', pt: 'Segundo o ERP há $1 un. neste local.'}],
    [/^Am Lagerort sind nur (\S+) Stück\.$/, {en: 'Only $1 pcs at this location.', fr: 'Seulement $1 pièces à cet emplacement.', es: 'Solo hay $1 uds. en esta ubicación.', pt: 'Só há $1 un. neste local.'}],
    [/^(.+) ist reserviert\.$/, {en: '$1 is reserved.', fr: '$1 est réservé.', es: '$1 está reservado.', pt: '$1 está reservado.'}],
    [/^(.+) liegt jetzt in (.+)\.$/, {en: '$1 is now in $2.', fr: '$1 se trouve maintenant à $2.', es: '$1 está ahora en $2.', pt: '$1 está agora em $2.'}],
    [/^Zugang gebucht: (.+)\.$/, {en: 'Addition posted: $1.', fr: 'Entrée enregistrée : $1.', es: 'Entrada registrada: $1.', pt: 'Entrada lançada: $1.'}],
    [/^Abgang gebucht: (.+)\.$/, {en: 'Removal posted: $1.', fr: 'Sortie enregistrée : $1.', es: 'Salida registrada: $1.', pt: 'Saída lançada: $1.'}],
    [/^(.+): (\S+) gezählt$/, {en: '$1: $2 counted', fr: '$1 : $2 compté', es: '$1: $2 contado', pt: '$1: $2 contado'}],
    [/^Inventur (\S+) abgeschlossen\.$/, {en: 'Stocktake $1 completed.', fr: 'Inventaire $1 clôturé.', es: 'Inventario $1 cerrado.', pt: 'Inventário $1 fechado.'}],
    [/^Inventur (\S+) abschließen\?$/, {en: 'Complete stocktake $1?', fr: 'Clôturer l’inventaire $1 ?', es: '¿Cerrar el inventario $1?', pt: 'Fechar o inventário $1?'}],
    [/^Inventur (\S+) abbrechen\?$/, {en: 'Abort stocktake $1?', fr: 'Abandonner l’inventaire $1 ?', es: '¿Interrumpir el inventario $1?', pt: 'Interromper o inventário $1?'}],
    [/^(\d+) Differenzen werden gebucht\. Danach ist die Inventur fest\.$/, {en: '$1 differences will be posted. The stocktake is then final.', fr: '$1 écarts seront enregistrés. L’inventaire est ensuite définitif.', es: 'Se registrarán $1 diferencias. Después el inventario es definitivo.', pt: 'Serão lançadas $1 diferenças. Depois o inventário é definitivo.'}],
    [/^(\d+) nicht gezählte Positionen gelten als richtig\. (\d+) Differenzen werden gebucht\. Danach ist die Inventur fest\.$/, {en: '$1 uncounted lines are taken as correct. $2 differences will be posted. The stocktake is then final.', fr: '$1 lignes non comptées sont considérées exactes. $2 écarts seront enregistrés. L’inventaire est ensuite définitif.', es: '$1 líneas sin contar se dan por correctas. Se registrarán $2 diferencias. Después el inventario es definitivo.', pt: '$1 linhas não contadas são dadas como certas. Serão lançadas $2 diferenças. Depois o inventário é definitivo.'}],
    [/^Bei (\d+) Differenzen ab 100 € fehlt die Begründung\.$/, {en: '$1 differences of €100 or more need a reason.', fr: 'Il manque le motif pour $1 écarts d’au moins 100 €.', es: 'Falta el motivo en $1 diferencias de 100 € o más.', pt: 'Falta o motivo em $1 diferenças de 100 € ou mais.'}],
    [/^Bestellung (\S+) angelegt\.$/, {en: 'Order $1 created.', fr: 'Commande $1 créée.', es: 'Pedido $1 creado.', pt: 'Encomenda $1 criada.'}],
    [/^Bestellung (\S+) storniert\.$/, {en: 'Order $1 cancelled.', fr: 'Commande $1 annulée.', es: 'Pedido $1 anulado.', pt: 'Encomenda $1 anulada.'}],
    [/^Bestellung (\S+) abgeschlossen\.$/, {en: 'Order $1 closed.', fr: 'Commande $1 clôturée.', es: 'Pedido $1 cerrado.', pt: 'Encomenda $1 fechada.'}],
    [/^Bestellung (\S+) stornieren\?$/, {en: 'Cancel order $1?', fr: 'Annuler la commande $1 ?', es: '¿Anular el pedido $1?', pt: 'Anular a encomenda $1?'}],
    [/^Bestellung (\S+) abschließen\?$/, {en: 'Close order $1?', fr: 'Clôturer la commande $1 ?', es: '¿Cerrar el pedido $1?', pt: 'Fechar a encomenda $1?'}],
    [/^Bestellung (\S+) an (\S+) gesendet\.$/, {en: 'Order $1 sent to $2.', fr: 'Commande $1 envoyée à $2.', es: 'Pedido $1 enviado a $2.', pt: 'Encomenda $1 enviada para $2.'}],
    [/^Bestellt am (\S+)$/, {en: 'Ordered on $1', fr: 'Commandé le $1', es: 'Pedido el $1', pt: 'Encomendado em $1'}],
    [/^Bestellt am (\S+) · Liefertermin (\S+)$/, {en: 'Ordered on $1 · delivery $2', fr: 'Commandé le $1 · livraison $2', es: 'Pedido el $1 · entrega $2', pt: 'Encomendado em $1 · entrega $2'}],
    [/^Wareneingang (\S+)$/, {en: 'Goods receipt $1', fr: 'Réception $1', es: 'Entrada $1', pt: 'Entrada $1'}],
    [/^Wareneingang (\S+) gebucht\.$/, {en: 'Goods receipt $1 posted.', fr: 'Réception $1 enregistrée.', es: 'Entrada $1 registrada.', pt: 'Entrada $1 lançada.'}],
    [/^Wareneingang (\S+) storniert\.$/, {en: 'Goods receipt $1 cancelled.', fr: 'Réception $1 annulée.', es: 'Entrada $1 anulada.', pt: 'Entrada $1 anulada.'}],
    [/^Wareneingang (\S+) stornieren\?$/, {en: 'Cancel goods receipt $1?', fr: 'Annuler la réception $1 ?', es: '¿Anular la entrada $1?', pt: 'Anular a entrada $1?'}],
    [/^(\S+) offen$/, {en: '$1 open', fr: '$1 en attente', es: '$1 pendientes', pt: '$1 em aberto'}],
    [/^(\S+) bestellt · (\S+) geliefert$/, {en: '$1 ordered · $2 delivered', fr: '$1 commandés · $2 livrés', es: '$1 pedidos · $2 entregados', pt: '$1 encomendados · $2 entregues'}],
    [/^(\S+) bestellt · (\S+) geliefert · (\S+) offen$/, {en: '$1 ordered · $2 delivered · $3 open', fr: '$1 commandés · $2 livrés · $3 en attente', es: '$1 pedidos · $2 entregados · $3 pendientes', pt: '$1 encomendados · $2 entregues · $3 em aberto'}],
    [/^(\S+) bestellt · (\S+) geliefert · (\S+ €) netto$/, {en: '$1 ordered · $2 delivered · $3 net', fr: '$1 commandés · $2 livrés · $3 HT', es: '$1 pedidos · $2 entregados · $3 neto', pt: '$1 encomendados · $2 entregues · $3 sem IVA'}],
    [/^(\S+) bestellt · (\S+) geliefert · (\S+) offen · (.+) netto$/, {en: '$1 ordered · $2 delivered · $3 open · $4 net', fr: '$1 commandés · $2 livrés · $3 en attente · $4 HT', es: '$1 pedidos · $2 entregados · $3 pendientes · $4 neto', pt: '$1 encomendados · $2 entregues · $3 em aberto · $4 sem IVA'}],
    [/^Summe (.+) netto$/, {en: 'Total $1 net', fr: 'Total $1 HT', es: 'Total $1 neto', pt: 'Total $1 sem IVA'}],
    [/^Positionen ergeben (.+) netto, (.+) brutto\.$/, {en: 'Lines add up to $1 net, $2 gross.', fr: 'Les lignes font $1 HT, $2 TTC.', es: 'Las líneas suman $1 netos, $2 brutos.', pt: 'As linhas somam $1 sem IVA, $2 com IVA.'}],
    [/^(.+) netto · (.+) brutto · bezahlt$/, {en: '$1 net · $2 gross · paid', fr: '$1 HT · $2 TTC · payée', es: '$1 neto · $2 bruto · pagada', pt: '$1 sem IVA · $2 com IVA · paga'}],
    [/^(.+) netto · (.+) brutto · storniert$/, {en: '$1 net · $2 gross · cancelled', fr: '$1 HT · $2 TTC · annulée', es: '$1 neto · $2 bruto · anulada', pt: '$1 sem IVA · $2 com IVA · anulada'}],
    [/^(.+) netto · (.+) brutto · (.+) offen$/, {en: '$1 net · $2 gross · $3 open', fr: '$1 HT · $2 TTC · $3 dû', es: '$1 neto · $2 bruto · $3 pendiente', pt: '$1 sem IVA · $2 com IVA · $3 em aberto'}],
    [/^(\S+) × (.+) netto · (\S+) % USt$/, {en: '$1 × $2 net · $3 % VAT', fr: '$1 × $2 HT · TVA $3 %', es: '$1 × $2 neto · IVA $3 %', pt: '$1 × $2 sem IVA · IVA $3 %'}],
    [/^Eingangsrechnung (\S+)$/, {en: 'Supplier invoice $1', fr: 'Facture fournisseur $1', es: 'Factura recibida $1', pt: 'Fatura recebida $1'}],
    [/^Eingangsrechnung (.+) über (.+) erfasst\.$/, {en: 'Supplier invoice $1 for $2 recorded.', fr: 'Facture fournisseur $1 de $2 saisie.', es: 'Factura recibida $1 por $2 registrada.', pt: 'Fatura recebida $1 de $2 registada.'}],
    [/^Eingangsrechnung (.+) über (.+) gespeichert\.$/, {en: 'Supplier invoice $1 for $2 saved.', fr: 'Facture fournisseur $1 de $2 enregistrée.', es: 'Factura recibida $1 por $2 guardada.', pt: 'Fatura recebida $1 de $2 guardada.'}],
    [/^Eingangsrechnung (.+) stornieren\?$/, {en: 'Cancel supplier invoice $1?', fr: 'Annuler la facture fournisseur $1 ?', es: '¿Anular la factura recibida $1?', pt: 'Anular a fatura recebida $1?'}],
    [/^Eingangsrechnung (.+) storniert\.$/, {en: 'Supplier invoice $1 cancelled.', fr: 'Facture fournisseur $1 annulée.', es: 'Factura recibida $1 anulada.', pt: 'Fatura recebida $1 anulada.'}],
    [/^E-Rechnung erkannt: (.+) vom (.+) von (.+) über (.+)\.$/, {en: 'E-invoice recognised: $1 dated $2 from $3 for $4.', fr: 'Facture électronique reconnue : $1 du $2 de $3, $4.', es: 'Factura electrónica reconocida: $1 del $2 de $3 por $4.', pt: 'Fatura eletrónica reconhecida: $1 de $2 de $3, $4.'}],
    [/^Zahlung zu (.+) gebucht\.$/, {en: 'Payment for $1 posted.', fr: 'Paiement pour $1 enregistré.', es: 'Pago de $1 registrado.', pt: 'Pagamento de $1 registado.'}],
    [/^Zahlung (-?[\d.]+,\d\d €)$/, {en: 'Payment $1', fr: 'Paiement $1', es: 'Pago $1', pt: 'Pagamento $1'}],
    [/^Rücknahme (-?[\d.]+,\d\d €)$/, {en: 'Reversal $1', fr: 'Annulation $1', es: 'Reversión $1', pt: 'Reversão $1'}],
    [/^Bestellung (\S+) · Rechnung vom (\S+) · fällig (\S+)$/, {en: 'Order $1 · invoice of $2 · due $3', fr: 'Commande $1 · facture du $2 · échéance $3', es: 'Pedido $1 · factura del $2 · vence $3', pt: 'Encomenda $1 · fatura de $2 · vence $3'}],
    [/^(.+): (\S+) offen, (\S+) eingetragen\. Trotzdem einbuchen\?$/, {en: '$1: $2 open, $3 entered. Post anyway?', fr: '$1 : $2 en attente, $3 saisis. Enregistrer quand même ?', es: '$1: $2 pendientes, $3 introducidos. ¿Registrar igualmente?', pt: '$1: $2 em aberto, $3 introduzidos. Lançar mesmo assim?'}],
    [/^(.+): (\S+) Seriennummern nötig, eingetragen sind (\d+)\.$/, {en: '$1: $2 serial numbers needed, $3 entered.', fr: '$1 : $2 numéros de série requis, $3 saisis.', es: '$1: se necesitan $2 números de serie, hay $3.', pt: '$1: são precisos $2 números de série, há $3.'}],
    [/^(.+): bitte Menge und Einkaufspreis eintragen\.$/, {en: '$1: please enter quantity and purchase price.', fr: '$1 : saisissez la quantité et le prix d’achat.', es: '$1: introduzca cantidad y precio de compra.', pt: '$1: introduza quantidade e preço de compra.'}],
    [/^(.+): bitte Menge, Preis und Steuer eintragen\.$/, {en: '$1: please enter quantity, price and tax.', fr: '$1 : saisissez quantité, prix et taxe.', es: '$1: introduzca cantidad, precio e impuesto.', pt: '$1: introduza quantidade, preço e imposto.'}],
    [/^Die Liste ist gerade nicht aktuell: (.+)$/, {en: 'The list is currently not up to date: §1', fr: 'La liste n’est pas à jour : §1', es: 'La lista no está actualizada: §1', pt: 'A lista não está atualizada: §1'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.37 / neutral v1.71: Artikel anlegen und ändern, Bestand per CSV importieren am zykol ERP
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Ja', 'Yes', 'Oui', 'Sí', 'Sim'],
    ['Nein', 'No', 'Non', 'No', 'Não'],
    ['EAN', 'EAN', 'EAN', 'EAN', 'EAN'],
    ['Nummer', 'Number', 'Numéro', 'Número', 'Número'],
    ['Warengruppe', 'Product group', 'Groupe d’articles', 'Grupo de artículos', 'Grupo de artigos'],
    ['Umsatzsteuer', 'VAT', 'TVA', 'IVA', 'IVA'],
    ['Ausführung (optional)', 'Variant (optional)', 'Variante (facultatif)', 'Variante (opcional)', 'Variante (opcional)'],
    ['Marke (optional)', 'Brand (optional)', 'Marque (facultatif)', 'Marca (opcional)', 'Marca (opcional)'],
    ['Marke / Hersteller', 'Brand / manufacturer', 'Marque / fabricant', 'Marca / fabricante', 'Marca / fabricante'],
    ['Artikelnummer (leer = automatisch)', 'Item number (empty = automatic)', 'Numéro d’article (vide = automatique)', 'Número de artículo (vacío = automático)', 'Número de artigo (vazio = automático)'],
    ['EAN / GTIN', 'EAN / GTIN', 'EAN / GTIN', 'EAN / GTIN', 'EAN / GTIN'],
    ['Neue Warengruppe …', 'New product group …', 'Nouveau groupe …', 'Nuevo grupo …', 'Novo grupo …'],
    ['Name der Warengruppe', 'Name of the product group', 'Nom du groupe d’articles', 'Nombre del grupo', 'Nome do grupo'],
    ['Verkaufspreis brutto €', 'Sales price incl. VAT €', 'Prix de vente TTC €', 'Precio de venta con IVA €', 'Preço de venda com IVA €'],
    ['Einkaufspreis netto €', 'Purchase price net €', 'Prix d’achat HT €', 'Precio de compra neto €', 'Preço de compra sem IVA €'],
    ['— keiner —', '— none —', '— aucun —', '— ninguno —', '— nenhum —'],
    ['Standard-Lagerort', 'Default location', 'Emplacement par défaut', 'Ubicación estándar', 'Local padrão'],
    ['Seriennummer je Stück', 'Serial number per piece', 'Numéro de série par pièce', 'Número de serie por unidad', 'Número de série por unidade'],
    ['Preis erst beim Verkauf eintragen', 'Enter price at the time of sale', 'Saisir le prix à la vente', 'Introducir el precio al vender', 'Introduzir o preço na venda'],
    ['Im Verkauf', 'On sale', 'En vente', 'A la venta', 'À venda'],
    ['Nein, ausgeblendet', 'No, hidden', 'Non, masqué', 'No, oculto', 'Não, oculto'],
    ['Anfangsbestand (Stück)', 'Opening stock (pieces)', 'Stock initial (pièces)', 'Existencias iniciales (unidades)', 'Stock inicial (unidades)'],
    ['z. B. Farbe', 'e.g. colour', 'p. ex. couleur', 'p. ej. color', 'p. ex. cor'],
    ['z. B. Größe', 'e.g. size', 'p. ex. taille', 'p. ej. talla', 'p. ex. tamanho'],
    ['z. B. Länge', 'e.g. length', 'p. ex. longueur', 'p. ej. longitud', 'p. ex. comprimento'],
    ['Rot; Blau', 'Red; blue', 'Rouge ; bleu', 'Rojo; azul', 'Vermelho; azul'],
    ['Ausführung suchen', 'Search variant', 'Chercher une variante', 'Buscar variante', 'Procurar variante'],
    ['Gilt nach dem Speichern an allen Kassen.', 'Applies at all tills once saved.', 'Valable sur toutes les caisses après l’enregistrement.', 'Válido en todas las cajas al guardar.', 'Válido em todas as caixas depois de guardar.'],
    ['wird nicht angeboten', 'not offered', 'non proposée', 'no se ofrece', 'não é oferecida'],
    ['Eigener Preis €', 'Own price €', 'Prix propre €', 'Precio propio €', 'Preço próprio €'],
    ['Ausblenden', 'Hide', 'Masquer', 'Ocultar', 'Ocultar'],
    ['Anbieten', 'Offer', 'Proposer', 'Ofrecer', 'Oferecer'],
    ['Ausgeblendet', 'Hidden', 'Masqué', 'Oculto', 'Oculto'],
    ['Kein Artikel ausgeblendet.', 'No hidden items.', 'Aucun article masqué.', 'Ningún artículo oculto.', 'Nenhum artigo oculto.'],
    ['ohne Ausführung', 'without variant', 'sans variante', 'sin variante', 'sem variante'],
    ['Höchstens 500 Ausführungen je Artikel.', 'At most 500 variants per item.', '500 variantes par article au maximum.', 'Máximo 500 variantes por artículo.', 'No máximo 500 variantes por artigo.'],
    ['Der vorhandene Bestand steht danach unter „ohne Ausführung“. Bitte im Lager auf die Ausführungen umbuchen.', 'Existing stock will then be listed as “without variant”. Please rebook it to the variants in the stock area.', 'Le stock existant figurera ensuite sous « sans variante ». Répartissez-le sur les variantes dans le stock.', 'Las existencias quedarán después en «sin variante». Páselas a las variantes en el almacén.', 'O stock existente fica depois em «sem variante». Passe-o para as variantes no armazém.'],
    ['Von diesem Artikel ist noch Bestand da.', 'This item still has stock.', 'Il reste du stock de cet article.', 'Aún hay existencias de este artículo.', 'Ainda há stock deste artigo.'],
    ['Wird gespeichert …', 'Saving …', 'Enregistrement …', 'Guardando …', 'A guardar …'],
    ['Bitte die Bezeichnung eintragen.', 'Please enter the description.', 'Saisissez la désignation.', 'Introduzca la denominación.', 'Introduza a designação.'],
    ['Bitte den Verkaufspreis eintragen.', 'Please enter the sales price.', 'Saisissez le prix de vente.', 'Introduzca el precio de venta.', 'Introduza o preço de venda.'],
    ['Der Einkaufspreis ist keine Zahl.', 'The purchase price is not a number.', 'Le prix d’achat n’est pas un nombre.', 'El precio de compra no es un número.', 'O preço de compra não é um número.'],
    ['Bitte den Namen der Warengruppe eintragen.', 'Please enter the name of the product group.', 'Saisissez le nom du groupe d’articles.', 'Introduzca el nombre del grupo.', 'Introduza o nome do grupo.'],
    ['Jedes Merkmal braucht einen Namen und mindestens einen Wert.', 'Each attribute needs a name and at least one value.', 'Chaque caractéristique doit avoir un nom et au moins une valeur.', 'Cada característica necesita un nombre y al menos un valor.', 'Cada característica precisa de um nome e de pelo menos um valor.'],
    ['Ein Wert steht doppelt.', 'A value is listed twice.', 'Une valeur figure deux fois.', 'Hay un valor repetido.', 'Há um valor repetido.'],
    ['Seriennummern lassen sich nur umstellen, solange kein Bestand da ist.', 'Serial numbers can only be switched while there is no stock.', 'Les numéros de série ne se changent que sans stock.', 'Los números de serie solo se cambian sin existencias.', 'Os números de série só se alteram sem stock.'],
    ['Ware mit Ausführungen kann hier keine Seriennummern bekommen.', 'Items with variants cannot be given serial numbers here.', 'Un article à variantes ne peut pas recevoir ici de numéros de série.', 'Los artículos con variantes no admiten aquí números de serie.', 'Artigos com variantes não podem ter aqui números de série.'],
    ['Bitte mindestens eine Ausführung anbieten.', 'Please offer at least one variant.', 'Proposez au moins une variante.', 'Ofrezca al menos una variante.', 'Ofereça pelo menos uma variante.'],
    ['Der Anfangsbestand ist keine Zahl.', 'The opening stock is not a number.', 'Le stock initial n’est pas un nombre.', 'Las existencias iniciales no son un número.', 'O stock inicial não é um número.'],
    ['Anfangsbestand', 'Opening stock', 'Stock initial', 'Existencias iniciales', 'Stock inicial'],
    ['Bestand importieren', 'Import stock', 'Importer le stock', 'Importar existencias', 'Importar stock'],
    ['Gebucht wird erst nach der Vorschau, jede Änderung steht danach in den Bewegungen.', 'Nothing is posted before the preview; every change is then listed under movements.', 'Rien n’est enregistré avant l’aperçu ; chaque changement figure ensuite dans les mouvements.', 'No se registra nada antes de la vista previa; cada cambio consta después en los movimientos.', 'Nada é lançado antes da pré-visualização; cada alteração fica depois nos movimentos.'],
    ['CSV-Datei, zum Beispiel aus Excel', 'CSV file, for example from Excel', 'Fichier CSV, par exemple d’Excel', 'Archivo CSV, por ejemplo de Excel', 'Ficheiro CSV, por exemplo do Excel'],
    ['Die Datei enthält keine Datenzeilen.', 'The file contains no data rows.', 'Le fichier ne contient aucune ligne de données.', 'El archivo no contiene filas de datos.', 'O ficheiro não contém linhas de dados.'],
    ['Höchstens 5000 Zeilen je Datei.', 'At most 5000 rows per file.', '5000 lignes par fichier au maximum.', 'Máximo 5000 filas por archivo.', 'No máximo 5000 linhas por ficheiro.'],
    ['Die Datei ließ sich nicht lesen.', 'The file could not be read.', 'Le fichier n’a pas pu être lu.', 'No se pudo leer el archivo.', 'Não foi possível ler o ficheiro.'],
    ['Bitte die Spalten für Artikelnummer oder EAN und für die Menge wählen.', 'Please choose the columns for item number or EAN and for the quantity.', 'Choisissez les colonnes du numéro d’article ou de l’EAN et de la quantité.', 'Elija las columnas de número de artículo o EAN y de cantidad.', 'Escolha as colunas do número de artigo ou EAN e da quantidade.'],
    ['In keiner Zeile steht eine Menge.', 'No row contains a quantity.', 'Aucune ligne ne contient de quantité.', 'Ninguna fila contiene una cantidad.', 'Nenhuma linha contém uma quantidade.'],
    ['Nein, als Fehler melden', 'No, report as error', 'Non, signaler comme erreur', 'No, indicar como error', 'Não, indicar como erro'],
    ['Menge in der Datei', 'Quantity in the file', 'Quantité dans le fichier', 'Cantidad en el archivo', 'Quantidade no ficheiro'],
    ['ist der neue Bestand', 'is the new stock', 'est le nouveau stock', 'es la nueva existencia', 'é o novo stock'],
    ['kommt zum Bestand dazu', 'is added to the stock', 's’ajoute au stock', 'se suma a las existencias', 'soma-se ao stock'],
    ['Unbekannte Artikel anlegen', 'Create unknown items', 'Créer les articles inconnus', 'Crear artículos desconocidos', 'Criar artigos desconhecidos'],
    ['Unbekannte Lagerorte anlegen', 'Create unknown locations', 'Créer les emplacements inconnus', 'Crear ubicaciones desconocidas', 'Criar locais desconhecidos'],
    ['Nötig sind Artikelnummer oder EAN und die Menge. Ohne Lagerort zählt der Standard-Lagerort des Artikels.', 'Item number or EAN and the quantity are required. Without a location, the item’s default location applies.', 'Il faut le numéro d’article ou l’EAN et la quantité. Sans emplacement, celui par défaut de l’article s’applique.', 'Se necesitan número de artículo o EAN y la cantidad. Sin ubicación se usa la estándar del artículo.', 'São precisos o número de artigo ou EAN e a quantidade. Sem local, vale o local padrão do artigo.'],
    ['Datei wird geprüft …', 'Checking file …', 'Vérification du fichier …', 'Comprobando el archivo …', 'A verificar o ficheiro …'],
    ['Angezeigt sind die ersten 60 Zeilen.', 'Showing the first 60 rows.', 'Les 60 premières lignes sont affichées.', 'Se muestran las primeras 60 filas.', 'São mostradas as primeiras 60 linhas.'],
    ['Aktuellen Bestand als Datei', 'Current stock as file', 'Stock actuel en fichier', 'Existencias actuales en archivo', 'Stock atual em ficheiro'],
    ['Wird gebucht …', 'Posting …', 'Enregistrement …', 'Registrando …', 'A lançar …'],
    ['Übernehmen', 'Apply', 'Appliquer', 'Aplicar', 'Aplicar'],
    ['Artikelnummer und EAN fehlen', 'Item number and EAN are missing', 'Numéro d’article et EAN manquants', 'Faltan número de artículo y EAN', 'Faltam número de artigo e EAN'],
    ['Artikel unbekannt', 'Unknown item', 'Article inconnu', 'Artículo desconocido', 'Artigo desconhecido'],
    ['Artikel unbekannt, zum Anlegen fehlt das Recht', 'Unknown item, no permission to create it', 'Article inconnu, droit de création manquant', 'Artículo desconocido, sin permiso para crearlo', 'Artigo desconhecido, sem permissão para o criar'],
    ['Artikel unbekannt, zum Anlegen fehlt der Name', 'Unknown item, name needed to create it', 'Article inconnu, nom requis pour le créer', 'Artículo desconocido, falta el nombre para crearlo', 'Artigo desconhecido, falta o nome para o criar'],
    ['Artikel unbekannt, zum Anlegen fehlt der Verkaufspreis', 'Unknown item, sales price needed to create it', 'Article inconnu, prix de vente requis pour le créer', 'Artículo desconocido, falta el precio de venta para crearlo', 'Artigo desconhecido, falta o preço de venda para o criar'],
    ['Einkaufspreis ungültig', 'Invalid purchase price', 'Prix d’achat non valable', 'Precio de compra no válido', 'Preço de compra inválido'],
    ['Dieser Artikel führt keinen Bestand', 'This item has no stock tracking', 'Cet article n’a pas de stock', 'Este artículo no lleva existencias', 'Este artigo não tem stock'],
    ['Ware mit Seriennummern läuft über den Wareneingang', 'Items with serial numbers go through goods receipt', 'Les articles à numéro de série passent par la réception', 'Los artículos con número de serie van por la entrada de mercancía', 'Artigos com número de série passam pela receção'],
    ['Ausführung fehlt', 'Variant missing', 'Variante manquante', 'Falta la variante', 'Falta a variante'],
    ['Menge ungültig', 'Invalid quantity', 'Quantité non valable', 'Cantidad no válida', 'Quantidade inválida']
  ].forEach(function (z) { if (I.dict[z[0]]) return; I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^Merkmal (\d)$/, {en: 'Attribute $1', fr: 'Caractéristique $1', es: 'Característica $1', pt: 'Característica $1'}],
    [/^Werte zu Merkmal (\d), mit Semikolon$/, {en: 'Values for attribute $1, with semicolons', fr: 'Valeurs de la caractéristique $1, séparées par ;', es: 'Valores de la característica $1, con punto y coma', pt: 'Valores da característica $1, com ponto e vírgula'}],
    [/^Artikelnummer (.+) · Bestand (\S+)$/, {en: 'Item number $1 · stock $2', fr: 'Numéro d’article $1 · stock $2', es: 'Número de artículo $1 · existencias $2', pt: 'Número de artigo $1 · stock $2'}],
    [/^Ausgeblendet \((\d+)\)$/, {en: 'Hidden ($1)', fr: 'Masqués ($1)', es: 'Ocultos ($1)', pt: 'Ocultos ($1)'}],
    [/^Die ersten (\d+) von (\d+) Ausführungen, bitte die Suche nutzen$/, {en: 'The first $1 of $2 variants, please use the search', fr: 'Les $1 premières variantes sur $2, utilisez la recherche', es: 'Las primeras $1 de $2 variantes, use la búsqueda', pt: 'As primeiras $1 de $2 variantes, use a pesquisa'}],
    [/^(.+): der Preis ist keine Zahl\.$/, {en: '$1: the price is not a number.', fr: '$1 : le prix n’est pas un nombre.', es: '$1: el precio no es un número.', pt: '$1: o preço não é um número.'}],
    [/^(.+) gespeichert \((.+)\)\.$/, {en: '$1 saved ($2).', fr: '$1 enregistré ($2).', es: '$1 guardado ($2).', pt: '$1 guardado ($2).'}],
    [/^Der Artikel ist gespeichert, der Anfangsbestand nicht: (.+)$/, {en: 'The item is saved, the opening stock is not: §1', fr: 'L’article est enregistré, pas le stock initial : §1', es: 'El artículo está guardado, las existencias iniciales no: §1', pt: 'O artigo está guardado, o stock inicial não: §1'}],
    [/^Spalte: (.+)$/, {en: 'Column: §1', fr: 'Colonne : §1', es: 'Columna: §1', pt: 'Coluna: §1'}],
    [/^Spalte (\d+)$/, {en: 'Column $1', fr: 'Colonne $1', es: 'Columna $1', pt: 'Coluna $1'}],
    [/^(.+) · Zeilen: (\d+)$/, {en: '$1 · rows: $2', fr: '$1 · lignes : $2', es: '$1 · filas: $2', pt: '$1 · linhas: $2'}],
    [/^Buchungen: (\d+) · neue Artikel: (\d+) · neue Lagerorte: (\d+)$/, {en: 'Postings: $1 · new items: $2 · new locations: $3', fr: 'Écritures : $1 · nouveaux articles : $2 · nouveaux emplacements : $3', es: 'Registros: $1 · artículos nuevos: $2 · ubicaciones nuevas: $3', pt: 'Lançamentos: $1 · artigos novos: $2 · locais novos: $3'}],
    [/^Zeilen mit Fehler, werden übersprungen: (\d+)$/, {en: 'Rows with errors, will be skipped: $1', fr: 'Lignes avec erreur, ignorées : $1', es: 'Filas con errores, se omiten: $1', pt: 'Linhas com erro, ignoradas: $1'}],
    [/^(.+) übernommen, Buchungen: (\d+)\.$/, {en: '$1 applied, postings: $2.', fr: '$1 appliqué, écritures : $2.', es: '$1 aplicado, registros: $2.', pt: '$1 aplicado, lançamentos: $2.'}],
    [/^Zeile (\d+) · (.+)$/, {en: 'Row $1 · $2', fr: 'Ligne $1 · $2', es: 'Fila $1 · $2', pt: 'Linha $1 · $2'}],
    [/^(.+) · mit gleicher Zeile zusammengefasst$/, {en: '$1 · merged with identical row', fr: '$1 · regroupée avec une ligne identique', es: '$1 · unida a una fila igual', pt: '$1 · junta a uma linha igual'}],
    [/^Ausführung „(.+)“ gibt es nicht$/, {en: 'Variant “$1” does not exist', fr: 'La variante « $1 » n’existe pas', es: 'La variante «$1» no existe', pt: 'A variante «$1» não existe'}],
    [/^Lagerort „(.+)“ gibt es nicht$/, {en: 'Location “$1” does not exist', fr: 'L’emplacement « $1 » n’existe pas', es: 'La ubicación «$1» no existe', pt: 'O local «$1» não existe'}],
    [/^„(.+)“ hat noch Bestand und kann nicht entfernt werden$/, {en: '“$1” still has stock and cannot be removed', fr: '« $1 » a encore du stock et ne peut pas être supprimé', es: '«$1» aún tiene existencias y no se puede quitar', pt: '«$1» ainda tem stock e não pode ser removido'}],
    [/^„(.+)“ ist noch reserviert und kann nicht entfernt werden$/, {en: '“$1” is still reserved and cannot be removed', fr: '« $1 » est encore réservé et ne peut pas être supprimé', es: '«$1» aún está reservado y no se puede quitar', pt: '«$1» ainda está reservado e não pode ser removido'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.40 / neutral v1.73: Rechnung an der Kasse nur mit Empfänger
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Zuerst oben den Kunden wählen', 'Choose the customer above first', 'Choisissez d’abord le client ci-dessus', 'Elija primero el cliente arriba', 'Escolha primeiro o cliente acima'],
    ['noch nicht erstellt', 'not created yet', 'pas encore créée', 'aún no creada', 'ainda não criada']
  ].forEach(function (z) { if (I.dict[z[0]]) return; I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^Der Verkauf ist gebucht, die Rechnung nicht ausgegeben: (.+)\. Danach unter „Transaktionen“ am Bon nachholen\.$/, {en: 'The sale is booked, the invoice was not issued: §1. Afterwards create it from the receipt under “Transactions”.', fr: 'La vente est enregistrée, la facture n’a pas été émise : §1. Ensuite, créez-la depuis le ticket sous « Transactions ».', es: 'La venta está registrada, la factura no se emitió: §1. Después créela desde el ticket en «Transacciones».', pt: 'A venda está registada, a fatura não foi emitida: §1. Depois crie-a a partir do talão em «Transações».'}],
    [/^Rechnung (\S+) abgeschlossen\. Auf der Rechnung fehlen Angaben zur Firma: bitte unter Einstellungen › Firma eintragen\.$/, {en: 'Invoice $1 completed. Company details are missing on the invoice: please enter them under Settings › Company.', fr: 'Facture $1 terminée. Il manque les données de l’entreprise sur la facture : saisissez-les sous Paramètres › Entreprise.', es: 'Factura $1 finalizada. Faltan los datos de la empresa en la factura: introdúzcalos en Ajustes › Empresa.', pt: 'Fatura $1 concluída. Faltam os dados da empresa na fatura: introduza-os em Definições › Empresa.'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.41 / neutral v1.74: alle weiteren Bereiche am ERP
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ["Mit Brevo verbinden, Einwilligungen ansehen", "Connect Brevo, view consents", "Connecter Brevo, voir les consentements", "Conectar Brevo, ver consentimientos", "Ligar o Brevo, ver consentimentos"],
    ["Newsletter mit Brevo abgeglichen", "Newsletter synced with Brevo", "Newsletter synchronisée avec Brevo", "Boletín sincronizado con Brevo", "Newsletter sincronizada com o Brevo"],
    ["Verbindung zu Brevo", "Connection to Brevo", "Connexion à Brevo", "Conexión con Brevo", "Ligação ao Brevo"],
    ["Abgleich mit Brevo läuft …", "Syncing with Brevo …", "Synchronisation avec Brevo …", "Sincronizando con Brevo …", "A sincronizar com o Brevo …"],
    ["Bei Brevo gibt es noch keine Liste. Bitte dort unter „Kontakte › Listen“ eine anlegen.", "There is no list at Brevo yet. Please create one there under “Contacts › Lists”.", "Il n’y a pas encore de liste chez Brevo. Créez-en une sous « Contacts › Listes ».", "Aún no hay ninguna lista en Brevo. Cree una allí en «Contactos › Listas».", "Ainda não há nenhuma lista no Brevo. Crie uma em «Contactos › Listas»."],
    ["Brevo-Liste wählen", "Choose Brevo list", "Choisir la liste Brevo", "Elegir lista de Brevo", "Escolher lista do Brevo"],
    ["Auf diese Liste kommen alle Kunden mit Einwilligung.", "All customers who have consented go on this list.", "Tous les clients ayant donné leur accord vont sur cette liste.", "En esta lista entran todos los clientes con consentimiento.", "Todos os clientes com consentimento entram nesta lista."],
    ["Speichern und abgleichen", "Save and sync", "Enregistrer et synchroniser", "Guardar y sincronizar", "Guardar e sincronizar"],
    ["Beim Speichern gehen E-Mail-Adresse und Name dieser Kunden an Brevo. Danach läuft der Abgleich alle zehn Minuten von selbst.", "Saving sends these customers’ email address and name to Brevo. After that, syncing runs automatically every ten minutes.", "L’enregistrement envoie à Brevo l’adresse e-mail et le nom de ces clients. Ensuite, la synchronisation se fait toute seule toutes les dix minutes.", "Al guardar se envían a Brevo el correo y el nombre de estos clientes. Después se sincroniza solo cada diez minutos.", "Ao guardar, o e-mail e o nome destes clientes são enviados ao Brevo. Depois, a sincronização é automática a cada dez minutos."],
    ["Liste bei Brevo", "List at Brevo", "Liste chez Brevo", "Lista en Brevo", "Lista no Brevo"],
    ["Mit Brevo verbinden", "Connect to Brevo", "Connecter à Brevo", "Conectar con Brevo", "Ligar ao Brevo"],
    ["Der Schlüssel bleibt im ERP und wird nicht wieder angezeigt.", "The key stays in the ERP and is not shown again.", "La clé reste dans l’ERP et n’est plus affichée.", "La clave queda en el ERP y no se vuelve a mostrar.", "A chave fica no ERP e não volta a ser mostrada."],
    ["Den API-Schlüssel gibt es bei Brevo im Kontomenü unter „SMTP & API“. Er beginnt mit xkeysib-.", "You find the API key at Brevo in the account menu under “SMTP & API”. It starts with xkeysib-.", "La clé API se trouve chez Brevo dans le menu du compte sous « SMTP & API ». Elle commence par xkeysib-.", "La clave API está en Brevo, en el menú de la cuenta, en «SMTP & API». Empieza por xkeysib-.", "A chave API está no Brevo, no menu da conta, em «SMTP & API». Começa por xkeysib-."],
    ["API-Schlüssel", "API key", "Clé API", "Clave API", "Chave API"],
    ["Bitte den API-Schlüssel eintragen.", "Please enter the API key.", "Veuillez saisir la clé API.", "Introduzca la clave API.", "Introduza a chave API."],
    ["Verbindung zu Brevo trennen?", "Disconnect from Brevo?", "Couper la connexion à Brevo ?", "¿Desconectar de Brevo?", "Desligar do Brevo?"],
    ["Der Schlüssel wird gelöscht. Die Kontakte bei Brevo bleiben dort stehen, Abmeldungen kommen dann nicht mehr hier an.", "The key is deleted. Contacts stay at Brevo, but unsubscribes no longer arrive here.", "La clé est supprimée. Les contacts restent chez Brevo, mais les désinscriptions n’arrivent plus ici.", "La clave se elimina. Los contactos siguen en Brevo, pero las bajas ya no llegan aquí.", "A chave é eliminada. Os contactos ficam no Brevo, mas os cancelamentos deixam de chegar aqui."],
    ["Verbindung zu Brevo getrennt.", "Disconnected from Brevo.", "Connexion à Brevo coupée.", "Desconectado de Brevo.", "Desligado do Brevo."],
    ["Einwilligungen gehen automatisch auf eine Liste bei Brevo, Abmeldungen kommen zurück an den Kunden. Den Newsletter schreiben und verschicken Sie bei Brevo.", "Consents go to a list at Brevo automatically, unsubscribes come back to the customer. You write and send the newsletter at Brevo.", "Les accords vont automatiquement sur une liste chez Brevo, les désinscriptions reviennent à la fiche client. Vous rédigez et envoyez la newsletter chez Brevo.", "Los consentimientos pasan solos a una lista en Brevo y las bajas vuelven al cliente. El boletín se escribe y se envía en Brevo.", "Os consentimentos vão automaticamente para uma lista no Brevo e os cancelamentos voltam ao cliente. A newsletter é escrita e enviada no Brevo."],
    ["Der Abgleich läuft alle zehn Minuten von selbst. Den Newsletter schreiben und verschicken Sie bei Brevo.", "Syncing runs automatically every ten minutes. You write and send the newsletter at Brevo.", "La synchronisation se fait toute seule toutes les dix minutes. Vous rédigez et envoyez la newsletter chez Brevo.", "Se sincroniza solo cada diez minutos. El boletín se escribe y se envía en Brevo.", "A sincronização é automática a cada dez minutos. A newsletter é escrita e enviada no Brevo."],
    ["Noch keine Liste gewählt", "No list chosen yet", "Aucune liste choisie", "Aún sin lista", "Ainda sem lista"],
    ["Andere Liste", "Other list", "Autre liste", "Otra lista", "Outra lista"],
    ["Liste wählen", "Choose list", "Choisir la liste", "Elegir lista", "Escolher lista"],
    ["Liste fehlt", "List missing", "Liste manquante", "Falta la lista", "Falta a lista"],
    ["Letzter Abgleich", "Last sync", "Dernière synchronisation", "Última sincronización", "Última sincronização"],
    ["Jetzt abgleichen", "Sync now", "Synchroniser maintenant", "Sincronizar ahora", "Sincronizar agora"],
    ["Schlüssel ändern", "Change key", "Modifier la clé", "Cambiar clave", "Alterar chave"],
    ["Trennen", "Disconnect", "Déconnecter", "Desconectar", "Desligar"],
    ["In Ordnung", "OK", "OK", "Correcto", "Em ordem"],
    ["Wer eingewilligt hat, steht mit Datum und Weg am Kunden. Die Datei ist für andere Newsletter-Dienste gedacht. Wer sich dort abmeldet, muss am Kunden von Hand abgemeldet werden.", "Consents are stored with date and method on the customer. The file is meant for other newsletter services. Anyone who unsubscribes there must be unsubscribed by hand on the customer.", "Les accords figurent avec date et moyen sur la fiche client. Le fichier est destiné à d’autres services de newsletter. Les désinscriptions faites là-bas doivent être saisies à la main sur la fiche client.", "Los consentimientos figuran en el cliente con fecha y vía. El archivo es para otros servicios de boletines. Las bajas hechas allí deben anotarse a mano en el cliente.", "Os consentimentos ficam no cliente com data e via. O ficheiro destina-se a outros serviços de newsletter. Quem cancelar lá tem de ser retirado à mão no cliente."],
    ['DHL-Zugang prüfen', 'Check DHL access', 'Vérifier l’accès DHL', 'Comprobar acceso DHL', 'Verificar acesso DHL'],
    ["Zugang zur DHL-Sandbox", "DHL sandbox access", "Accès au bac à sable DHL", "Acceso al sandbox de DHL", "Acesso à sandbox da DHL"],
    ["Nur Testsendungen. Die Angaben bleiben im ERP und werden nicht wieder angezeigt.", "Test shipments only. The details stay in the ERP and are not shown again.", "Envois de test uniquement. Les données restent dans l’ERP et ne sont plus affichées.", "Solo envíos de prueba. Los datos quedan en el ERP y no se vuelven a mostrar.", "Apenas envios de teste. Os dados ficam no ERP e não voltam a ser mostrados."],
    ["Den API-Key gibt es auf developer.dhl.com für die App mit „Parcel DE Shipping“. Benutzer und Passwort nur ausfüllen, wenn DHL eigene Testdaten genannt hat.", "The API key is on developer.dhl.com for the app with “Parcel DE Shipping”. Only enter user and password if DHL gave you your own test data.", "La clé API se trouve sur developer.dhl.com pour l’application avec « Parcel DE Shipping ». Ne renseignez l’utilisateur et le mot de passe que si DHL vous a fourni vos propres données de test.", "La clave API está en developer.dhl.com, en la app con «Parcel DE Shipping». Rellene usuario y contraseña solo si DHL le ha dado datos de prueba propios.", "A chave API está em developer.dhl.com, na app com «Parcel DE Shipping». Preencha utilizador e palavra-passe só se a DHL lhe tiver dado dados de teste próprios."],
    ["Ein API-Key ist gespeichert. Zum Trennen das Feld leeren.", "An API key is saved. Clear the field to disconnect.", "Une clé API est enregistrée. Videz le champ pour déconnecter.", "Hay una clave API guardada. Vacíe el campo para desconectar.", "Há uma chave API guardada. Limpe o campo para desligar."],
    ["Speichern und prüfen", "Save and check", "Enregistrer et vérifier", "Guardar y comprobar", "Guardar e verificar"],
    ["API-Key", "API key", "Clé API", "Clave API", "Chave API"],
    ["Sandbox-Benutzer (freiwillig)", "Sandbox user (optional)", "Utilisateur sandbox (facultatif)", "Usuario sandbox (opcional)", "Utilizador sandbox (opcional)"],
    ["Sandbox-Passwort (freiwillig)", "Sandbox password (optional)", "Mot de passe sandbox (facultatif)", "Contraseña sandbox (opcional)", "Palavra-passe sandbox (opcional)"],
    ["Absender auf dem Etikett", "Sender on the label", "Expéditeur sur l’étiquette", "Remitente en la etiqueta", "Remetente na etiqueta"],
    ["Testadresse von DHL in Bonn", "DHL test address in Bonn", "Adresse de test DHL à Bonn", "Dirección de prueba de DHL en Bonn", "Morada de teste da DHL em Bona"],
    ["Eigene Anschrift aus „Firma“", "Own address from “Company”", "Adresse propre depuis « Entreprise »", "Dirección propia de «Empresa»", "Morada própria de «Empresa»"],
    ["DHL-Zugang entfernt.", "DHL access removed.", "Accès DHL supprimé.", "Acceso a DHL eliminado.", "Acesso DHL removido."],
    ["DHL-Zugang eintragen", "Enter DHL access", "Saisir l’accès DHL", "Introducir acceso DHL", "Introduzir acesso DHL"],
    ["DHL-Zugang ändern", "Change DHL access", "Modifier l’accès DHL", "Cambiar acceso DHL", "Alterar acesso DHL"],
    ["DHL-Sandbox verbunden", "DHL sandbox connected", "Bac à sable DHL connecté", "Sandbox de DHL conectado", "Sandbox da DHL ligada"],
    ["DHL-Sandbox (Test)", "DHL sandbox (test)", "Bac à sable DHL (test)", "Sandbox de DHL (prueba)", "Sandbox da DHL (teste)"],
    ["Das ERP spricht mit der DHL Developer API (nur Sandbox). API-Key und Sandbox-Zugang liegen im ERP, nicht in der Kasse.", "The ERP talks to the DHL Developer API (sandbox only). API key and sandbox access are kept in the ERP, not in the register.", "L’ERP communique avec l’API DHL Developer (sandbox uniquement). La clé API et l’accès restent dans l’ERP, pas dans la caisse.", "El ERP se comunica con la API DHL Developer (solo sandbox). La clave y el acceso están en el ERP, no en la caja.", "O ERP comunica com a API DHL Developer (apenas sandbox). A chave e o acesso ficam no ERP, não na caixa."],
    ["Es entstehen nur Testetiketten, keine echten Sendungen.", "Only test labels are created, no real shipments.", "Seules des étiquettes de test sont créées, aucun envoi réel.", "Solo se crean etiquetas de prueba, no envíos reales.", "Só são criadas etiquetas de teste, sem envios reais."],
    ['Kundengerät', 'Customer item', 'Matériel du client', 'Equipo del cliente', 'Equipamento do cliente'],
    ['Urlaubsantrag', 'Leave request', 'Demande de congé', 'Solicitud de vacaciones', 'Pedido de férias'],
    ['Urlaubskonto', 'Leave account', 'Compte de congés', 'Cuenta de vacaciones', 'Conta de férias'],
    ['Krankmeldung', 'Sick note', 'Arrêt maladie', 'Baja por enfermedad', 'Baixa por doença'],
    ['Schichtplan', 'Shift plan', 'Planning', 'Plan de turnos', 'Plano de turnos'],
    ['Schichtart', 'Shift type', 'Type de poste', 'Tipo de turno', 'Tipo de turno'],
    ['Arbeitszeit', 'Working time', 'Temps de travail', 'Tiempo de trabajo', 'Tempo de trabalho'],
    ['Anlagegut', 'Fixed asset', 'Immobilisation', 'Activo fijo', 'Ativo fixo'],
    ['Aufgabe', 'Task', 'Tâche', 'Tarea', 'Tarefa'],
    ['Einstellung', 'Setting', 'Paramètre', 'Ajuste', 'Definição'],
    ['Keine Verbindung zum ERP: Ihre Änderungen werden gesendet, sobald sie wieder steht. Bitte die Kasse bis dahin nicht schließen.', 'No connection to the ERP: your changes will be sent as soon as it is back. Please do not close the register until then.', 'Pas de connexion à l’ERP : vos modifications seront envoyées dès son retour. Ne fermez pas la caisse d’ici là.', 'Sin conexión con el ERP: sus cambios se enviarán en cuanto vuelva. No cierre la caja hasta entonces.', 'Sem ligação ao ERP: as suas alterações serão enviadas assim que voltar. Não feche a caixa até lá.'],
    ['Das Angebot ist noch nicht gespeichert', 'The quote has not been saved yet', 'Le devis n’est pas encore enregistré', 'La oferta aún no está guardada', 'O orçamento ainda não está guardado'],
    ['Angebote · E-Mail', 'Quotes · e-mail', 'Devis · e-mail', 'Ofertas · correo', 'Orçamentos · e-mail'],
    ['Für Lieferantenbestellungen fehlt das Recht „Lieferanten verwalten“.', 'Purchase orders require the “Manage suppliers” permission.', 'Les commandes fournisseurs nécessitent le droit « Gérer les fournisseurs ».', 'Los pedidos a proveedores requieren el permiso «Gestionar proveedores».', 'As encomendas a fornecedores exigem a permissão «Gerir fornecedores».'],
    ['Für Änderungen am Kundenstamm fehlt das Recht „Kunden verwalten“.', 'Changing customer data requires the “Manage customers” permission.', 'La modification des clients nécessite le droit « Gérer les clients ».', 'Modificar clientes requiere el permiso «Gestionar clientes».', 'Alterar clientes exige a permissão «Gerir clientes».'],
    ['Verkauf & Übergabe', 'Sale & handover', 'Vente et remise', 'Venta y entrega', 'Venda e entrega'],
    ['Ausführung wählen', 'Choose variant', 'Choisir la variante', 'Elegir variante', 'Escolher variante'],
    ['Verbauen', 'Fit part', 'Monter', 'Montar', 'Montar'],
    ['Der Auftrag ist noch nicht im ERP gespeichert', 'The job has not been saved in the ERP yet', 'L’ordre n’est pas encore enregistré dans l’ERP', 'La orden aún no está guardada en el ERP', 'A ordem ainda não está guardada no ERP'],
    ['Für die Rechnung bitte im Schritt „Eingang“ einen angelegten Kunden wählen.', 'For the invoice, please choose an existing customer in the “Intake” step.', 'Pour la facture, choisissez un client existant à l’étape « Réception ».', 'Para la factura, elija un cliente existente en el paso «Entrada».', 'Para a fatura, escolha um cliente existente no passo «Entrada».'],
    ['In diesem Auftrag steht noch nichts, was berechnet werden kann.', 'There is nothing to charge in this job yet.', 'Cet ordre ne contient encore rien à facturer.', 'Esta orden aún no contiene nada que cobrar.', 'Esta ordem ainda não tem nada para faturar.'],
    ['Für die Rechnung fehlen Kunde oder Anschrift im Kundenstamm.', 'The invoice needs a customer with an address.', 'La facture nécessite un client avec une adresse.', 'La factura necesita un cliente con dirección.', 'A fatura precisa de um cliente com morada.'],
    ['Rechnung zum Bon', 'Invoice for receipt', 'Facture du ticket', 'Factura del ticket', 'Fatura do talão'],
    ['Sendungsnummer eintragen', 'Enter tracking number', 'Saisir le numéro de suivi', 'Introducir número de envío', 'Introduzir número de envio'],
    ['Sendungsnummer', 'Tracking number', 'Numéro de suivi', 'Número de envío', 'Número de envio'],
    ['Bitte die Sendungsnummer eintragen (8 bis 40 Zeichen).', 'Please enter the tracking number (8 to 40 characters).', 'Saisissez le numéro de suivi (8 à 40 caractères).', 'Introduzca el número de envío (8 a 40 caracteres).', 'Introduza o número de envio (8 a 40 caracteres).'],
    ['Sendungsnummer eingetragen', 'Tracking number entered', 'Numéro de suivi saisi', 'Número de envío introducido', 'Número de envio introduzido'],
    ['beschädigt, nicht im Bestand', 'damaged, not in stock', 'endommagé, hors stock', 'dañado, fuera de existencias', 'danificado, fora do stock'],
    ['Ware zurück ins Lager', 'Return goods to stock', 'Remettre en stock', 'Devolver al almacén', 'Devolver ao armazém'],
    ['Zu diesem Versandauftrag gibt es keinen Kassenbeleg. Nur Ware, die beim Verkauf aus dem Bestand genommen wurde, darf wieder dazukommen.', 'This shipment has no receipt. Only goods that were taken out of stock when sold may be added back.', 'Cette expédition n’a pas de ticket. Seuls les articles sortis du stock lors de la vente peuvent y revenir.', 'Este envío no tiene ticket. Solo la mercancía descontada al vender puede volver a las existencias.', 'Este envio não tem talão. Só a mercadoria retirada do stock na venda pode voltar.'],
    ['Wurde die Ware aus dem Bestand gebucht?', 'Were the goods taken out of stock?', 'Les articles sont-ils sortis du stock ?', '¿Se descontó la mercancía de las existencias?', 'A mercadoria foi retirada do stock?'],
    ['Ja, wieder in den Bestand buchen', 'Yes, add back to stock', 'Oui, remettre en stock', 'Sí, volver a sumar', 'Sim, voltar a somar'],
    ['Nein, der Bestand stimmt schon', 'No, stock is already correct', 'Non, le stock est déjà juste', 'No, las existencias ya son correctas', 'Não, o stock já está correto'],
    ['Bitte auswählen.', 'Please choose.', 'Veuillez choisir.', 'Elija una opción.', 'Escolha uma opção.'],
    ['Bestand unverändert', 'Stock unchanged', 'Stock inchangé', 'Existencias sin cambios', 'Stock inalterado'],
    ['Sendungsstatus festhalten', 'Record shipment status', 'Noter le statut de l’envoi', 'Anotar estado del envío', 'Registar estado do envio'],
    ['Status festhalten', 'Record status', 'Noter le statut', 'Anotar estado', 'Registar estado'],
    ['Sendungsnummer entfernen', 'Remove tracking number', 'Supprimer le numéro de suivi', 'Quitar número de envío', 'Remover número de envio'],
    ['Sendungsnummer entfernt', 'Tracking number removed', 'Numéro de suivi supprimé', 'Número de envío quitado', 'Número de envio removido'],
    ['Sendungsnummer entfernt. Bitte die Sendung auch im Portal des Dienstleisters stornieren.', 'Tracking number removed. Please also cancel the shipment in the carrier’s portal.', 'Numéro de suivi supprimé. Annulez aussi l’envoi dans le portail du transporteur.', 'Número de envío quitado. Anule también el envío en el portal del transportista.', 'Número de envio removido. Anule também o envio no portal do transportador.'],
    ['Gepackt, Sendungsnummer eintragen', 'Packed, enter tracking number', 'Emballé, saisir le numéro de suivi', 'Empaquetado, introducir número', 'Embalado, introduzir número'],
    ['Retourenschein', 'Return slip', 'Bon de retour', 'Hoja de devolución', 'Guia de devolução'],
    ['Versendeten Auftrag wählen. Der Retourenschein liegt dem Paket des Kunden bei.', 'Choose a shipped order. The return slip goes into the customer’s parcel.', 'Choisissez une commande expédiée. Le bon de retour accompagne le colis du client.', 'Elija un pedido enviado. La hoja de devolución acompaña el paquete del cliente.', 'Escolha uma encomenda enviada. A guia de devolução acompanha o pacote do cliente.'],
    ['Stempeln geht nur für sich selbst.', 'You can only clock in or out for yourself.', 'Vous ne pouvez pointer que pour vous-même.', 'Solo puede fichar por usted mismo.', 'Só pode registar o seu próprio ponto.'],
    ['Die Werte gelten für alle Kassen und liegen im ERP.', 'These values apply to all registers and are stored in the ERP.', 'Ces valeurs valent pour toutes les caisses et sont dans l’ERP.', 'Estos valores valen para todas las cajas y están en el ERP.', 'Estes valores valem para todas as caixas e estão no ERP.'],
    ['Werte, die das ERP nicht kennt. Sie gelten für alle Kassen.', 'Values the ERP does not know. They apply to all registers.', 'Valeurs inconnues de l’ERP. Elles valent pour toutes les caisses.', 'Valores que el ERP no conoce. Valen para todas las cajas.', 'Valores que o ERP não conhece. Valem para todas as caixas.'],
    ['Ohne Hersteller', 'No manufacturer', 'Sans fabricant', 'Sin fabricante', 'Sem fabricante'],
    ['Freie Positionen', 'Free items', 'Lignes libres', 'Posiciones libres', 'Linhas livres'],
    ['Umsatz je Stunde', 'Revenue per hour', 'Chiffre d’affaires par heure', 'Ventas por hora', 'Vendas por hora'],
    ['Ohne Kundendaten', 'No customer data', 'Sans données client', 'Sin datos de cliente', 'Sem dados de cliente'],
    ['Umsatz je Warengruppe', 'Revenue by product group', 'Chiffre d’affaires par groupe', 'Ventas por grupo', 'Vendas por grupo'],
    ['Bruttoumsatz ohne stornierte Belege, Retouren sind abgezogen.', 'Gross revenue without voided receipts, returns deducted.', 'Chiffre d’affaires brut sans tickets annulés, retours déduits.', 'Ventas brutas sin tickets anulados, devoluciones descontadas.', 'Vendas brutas sem talões anulados, devoluções descontadas.'],
    ['Bons je Abschnitt', 'Receipts per period', 'Tickets par période', 'Tickets por periodo', 'Talões por período'],
    ['Ein Bon entspricht einem abgeschlossenen Vorgang.', 'One receipt equals one completed transaction.', 'Un ticket correspond à une opération terminée.', 'Un ticket equivale a una operación cerrada.', 'Um talão equivale a uma operação concluída.'],
    ['Umsatz nach Zahlart', 'Revenue by payment method', 'Chiffre d’affaires par paiement', 'Ventas por forma de pago', 'Vendas por forma de pagamento'],
    ['Rechnungen stehen mit dem vollen Betrag, auch wenn sie noch offen sind.', 'Invoices count in full even if still open.', 'Les factures comptent en totalité même si elles sont ouvertes.', 'Las facturas cuentan completas aunque estén pendientes.', 'As faturas contam por inteiro mesmo em aberto.'],
    ['Storni und Retouren', 'Voids and returns', 'Annulations et retours', 'Anulaciones y devoluciones', 'Anulações e devoluções'],
    ['Jeder Storno hat einen eigenen Beleg mit TSE-Signatur.', 'Every void has its own receipt with a TSE signature.', 'Chaque annulation a son ticket avec signature TSE.', 'Cada anulación tiene su ticket con firma TSE.', 'Cada anulação tem o seu talão com assinatura TSE.'],
    ['Stornos', 'Voids', 'Annulations', 'Anulaciones', 'Anulações'],
    ['Wert gesamt', 'Total value', 'Valeur totale', 'Valor total', 'Valor total'],
    ['Rechnungen ohne Kasse', 'Invoices without register', 'Factures hors caisse', 'Facturas sin caja', 'Faturas sem caixa'],
    ['alle Kassen', 'all registers', 'toutes les caisses', 'todas las cajas', 'todas as caixas'],
    ['Noch keine Feeds eingebunden.', 'No feeds added yet.', 'Aucun flux ajouté.', 'Aún no hay fuentes.', 'Ainda sem feeds.'],
    ['Noch keine Meldungen', 'No messages yet', 'Aucune actualité', 'Aún no hay noticias', 'Ainda sem notícias'],
    ['Alle Beträge brutto. Stornierte Belege zählen nicht, Retouren sind abgezogen.', 'All amounts gross. Voided receipts do not count, returns are deducted.', 'Montants bruts. Les tickets annulés ne comptent pas, les retours sont déduits.', 'Importes brutos. Los tickets anulados no cuentan, las devoluciones se descuentan.', 'Valores brutos. Os talões anulados não contam, as devoluções são descontadas.'],
    ['Umsatzdetails · Rechnungen ohne Kasse', 'Revenue details · invoices without register', 'Détails · factures hors caisse', 'Detalles · facturas sin caja', 'Detalhes · faturas sem caixa'],
    ['Benutzer angelegt', 'User created', 'Utilisateur créé', 'Usuario creado', 'Utilizador criado'],
    ['Benutzer geändert', 'User changed', 'Utilisateur modifié', 'Usuario modificado', 'Utilizador alterado'],
    ['Rolle angelegt', 'Role created', 'Rôle créé', 'Rol creado', 'Função criada'],
    ['Rechte einer Rolle geändert', 'Role permissions changed', 'Droits d’un rôle modifiés', 'Permisos de un rol modificados', 'Permissões de uma função alteradas'],
    ['Rolle gelöscht', 'Role deleted', 'Rôle supprimé', 'Rol eliminado', 'Função eliminada'],
    ['Gerät verbunden', 'Device connected', 'Appareil connecté', 'Dispositivo conectado', 'Dispositivo ligado'],
    ['Module geändert', 'Modules changed', 'Modules modifiés', 'Módulos modificados', 'Módulos alterados'],
    ['Anmeldung gesperrt (falsche PINs)', 'Sign-in locked (wrong PINs)', 'Connexion bloquée (PIN erronés)', 'Acceso bloqueado (PIN erróneos)', 'Acesso bloqueado (PIN errados)'],
    ['Angebot per E-Mail gesendet', 'Quote sent by e-mail', 'Devis envoyé par e-mail', 'Oferta enviada por correo', 'Orçamento enviado por e-mail'],
    ['Beleg per E-Mail gesendet', 'Document sent by e-mail', 'Document envoyé par e-mail', 'Documento enviado por correo', 'Documento enviado por e-mail'],
    ['Preis weicht vom Artikel ab', 'Price differs from item', 'Prix différent de l’article', 'El precio difiere del artículo', 'Preço difere do artigo'],
    ['Datei für Dokumente hochgeladen', 'Document file uploaded', 'Fichier pour documents ajouté', 'Archivo para documentos subido', 'Ficheiro para documentos carregado'],
    ['Datei für Dokumente entfernt', 'Document file removed', 'Fichier pour documents supprimé', 'Archivo para documentos quitado', 'Ficheiro para documentos removido'],
    ['Test-E-Mail gesendet', 'Test e-mail sent', 'E-mail de test envoyé', 'Correo de prueba enviado', 'E-mail de teste enviado'],
    ['DSFinV-K exportiert', 'DSFinV-K exported', 'DSFinV-K exporté', 'DSFinV-K exportado', 'DSFinV-K exportado'],
    ['Anfangsbestand gezählt', 'Opening cash counted', 'Fonds de caisse compté', 'Fondo inicial contado', 'Fundo inicial contado'],
    ['Mahnung nicht gesendet', 'Reminder not sent', 'Relance non envoyée', 'Reclamación no enviada', 'Aviso não enviado'],
    ['TSE-Ausfall', 'TSE outage', 'Panne TSE', 'Fallo de TSE', 'Falha da TSE'],
    ['Einstellungen geändert', 'Settings changed', 'Paramètres modifiés', 'Ajustes modificados', 'Definições alteradas'],
    ['TSE', 'TSE', 'TSE', 'TSE', 'TSE'],
    ['Logo, Schriften, Farbe und Fristen', 'Logo, fonts, colour and periods', 'Logo, polices, couleur et délais', 'Logotipo, fuentes, color y plazos', 'Logótipo, tipos de letra, cor e prazos'],
    ["Firma und Anschrift", "Company and address", "Entreprise et adresse", "Empresa y dirección", "Empresa e morada"],
    ["Steuern und Register", "Tax and register", "Impôts et registre", "Impuestos y registro", "Impostos e registo"],
    ["Speichern und weiter", "Save and continue", "Enregistrer et continuer", "Guardar y continuar", "Guardar e continuar"],
    ["Speichern und fertig", "Save and finish", "Enregistrer et terminer", "Guardar y terminar", "Guardar e terminar"],
    ["Wird gespeichert …", "Saving …", "Enregistrement …", "Guardando …", "A guardar …"],
    ["Bitte Firma, Straße, PLZ und Ort eintragen.", "Please enter company, street, postcode and city.", "Veuillez saisir entreprise, rue, code postal et ville.", "Introduzca empresa, calle, código postal y ciudad.", "Introduza empresa, rua, código postal e localidade."],
    ["Bitte USt-IdNr. oder Steuernummer eintragen. Ohne sie bucht das ERP keine Rechnung.", "Please enter VAT ID or tax number. Without it the ERP posts no invoices.", "Veuillez saisir le n° de TVA ou le numéro fiscal. Sans lui, l’ERP n’enregistre aucune facture.", "Introduzca el NIF-IVA o el número fiscal. Sin él, el ERP no registra facturas.", "Introduza o NIF-IVA ou o número fiscal. Sem ele, o ERP não regista faturas."],
    ["Die IBAN stimmt nicht. Bitte noch einmal prüfen.", "The IBAN is not correct. Please check it.", "L’IBAN n’est pas correct. Veuillez vérifier.", "El IBAN no es correcto. Compruébelo.", "O IBAN não está correto. Verifique."],
    ["Das Zahlungsziel bitte als ganze Zahl eintragen.", "Please enter the payment term as a whole number.", "Veuillez saisir le délai de paiement en nombre entier.", "Introduzca el plazo de pago como número entero.", "Introduza o prazo de pagamento como número inteiro."],
    ["Bitte ganze Zahlen eintragen.", "Please enter whole numbers.", "Veuillez saisir des nombres entiers.", "Introduzca números enteros.", "Introduza números inteiros."],
    ["Zum Beispiel „9–18 Uhr“, „9–13, 14–18 Uhr“ oder „geschlossen“.", "For example “9–18 Uhr”, “9–13, 14–18 Uhr” or “geschlossen”.", "Par exemple « 9–18 Uhr », « 9–13, 14–18 Uhr » ou « geschlossen ».", "Por ejemplo «9–18 Uhr», «9–13, 14–18 Uhr» o «geschlossen».", "Por exemplo «9–18 Uhr», «9–13, 14–18 Uhr» ou «geschlossen»."],
    ["Einrichtung gespeichert. Logo und Farbe stehen unter Einstellungen › Dokumente.", "Setup saved. Logo and colour are under Settings › Documents.", "Configuration enregistrée. Logo et couleur se trouvent sous Réglages › Documents.", "Configuración guardada. Logotipo y color están en Ajustes › Documentos.", "Configuração guardada. Logótipo e cor estão em Definições › Documentos."],
    ['Angebote und Rückgabe', 'Quotes and returns', 'Devis et retours', 'Presupuestos y devoluciones', 'Orçamentos e devoluções'],
    ['So lange gilt ein neues Angebot, und so lange nehmen Sie Ware zurück. Schon erstellte Angebote bleiben, wie sie sind.', 'How long a new quote is valid and how long you take goods back. Existing quotes stay as they are.', 'Durée de validité d’un nouveau devis et délai de reprise des articles. Les devis existants ne changent pas.', 'Cuánto vale un presupuesto nuevo y hasta cuándo se aceptan devoluciones. Los presupuestos existentes no cambian.', 'Validade de um novo orçamento e prazo de devolução. Os orçamentos existentes não mudam.'],
    ['Je Wochentag, dazu Sondertage', 'Per weekday, plus special days', 'Par jour, avec jours spéciaux', 'Por día, con días especiales', 'Por dia, com dias especiais'],
    ['Newsletter', 'Newsletter', 'Newsletter', 'Boletín', 'Newsletter'],
    ['Einwilligungen ansehen und als Datei ausgeben', 'View consents and export them as a file', 'Voir les consentements et les exporter', 'Ver consentimientos y exportarlos', 'Ver consentimentos e exportá-los'],
    ['Kassen & Geräte', 'Registers & devices', 'Caisses et appareils', 'Cajas y dispositivos', 'Caixas e dispositivos'],
    ['Kassen und Geräte', 'Registers and devices', 'Caisses et appareils', 'Cajas y dispositivos', 'Caixas e dispositivos'],
    ['Neue Kasse verbinden, verlorene Geräte sperren', 'Connect a new register, lock lost devices', 'Connecter une caisse, bloquer un appareil perdu', 'Conectar una caja, bloquear dispositivos perdidos', 'Ligar uma caixa, bloquear dispositivos perdidos'],
    ['Welche Zahlungsarten die Kasse anbietet', 'Which payment methods the register offers', 'Moyens de paiement proposés par la caisse', 'Formas de pago que ofrece la caja', 'Formas de pagamento que a caixa oferece'],
    ['Dienstleister, Versandarten und Preise', 'Carriers, shipping methods and prices', 'Transporteurs, modes d’envoi et prix', 'Transportistas, tipos de envío y precios', 'Transportadores, tipos de envio e preços'],
    ['Noch nicht angemeldet', 'Not signed in yet', 'Jamais connecté', 'Aún sin acceder', 'Ainda sem acesso'],
    ['keine', 'none', 'aucun', 'ninguno', 'nenhum'],
    ['Mindestens eine Kasse bleibt zugewiesen. Zum Aussperren bitte den Schalter „Aktiv“ nutzen.', 'At least one register stays assigned. To lock someone out, use the “Active” switch.', 'Au moins une caisse reste attribuée. Pour bloquer, utilisez l’interrupteur « Actif ».', 'Queda al menos una caja asignada. Para bloquear, use el interruptor «Activo».', 'Fica pelo menos uma caixa atribuída. Para bloquear, use o interruptor «Ativo».'],
    ['Die PIN hat 4 bis 8 Ziffern.', 'The PIN has 4 to 8 digits.', 'Le PIN comporte 4 à 8 chiffres.', 'El PIN tiene de 4 a 8 cifras.', 'O PIN tem 4 a 8 algarismos.'],
    ['4 bis 8 Ziffern', '4 to 8 digits', '4 à 8 chiffres', 'de 4 a 8 cifras', '4 a 8 algarismos'],
    ['PINs stimmen nicht überein.', 'PINs do not match.', 'Les PIN ne correspondent pas.', 'Los PIN no coinciden.', 'Os PIN não coincidem.'],
    ['Benutzer sperren?', 'Lock user?', 'Bloquer l’utilisateur ?', '¿Bloquear usuario?', 'Bloquear utilizador?'],
    ['Bitte einen Namen eintragen.', 'Please enter a name.', 'Saisissez un nom.', 'Introduzca un nombre.', 'Introduza um nome.'],
    ['Bitte eine Rolle wählen.', 'Please choose a role.', 'Choisissez un rôle.', 'Elija un rol.', 'Escolha uma função.'],
    ['Rolle entfernen?', 'Remove role?', 'Supprimer le rôle ?', '¿Quitar rol?', 'Remover função?'],
    ['Bitte einen Rollennamen eintragen.', 'Please enter a role name.', 'Saisissez un nom de rôle.', 'Introduzca un nombre de rol.', 'Introduza um nome de função.'],
    ['Diese Rolle gibt es bereits.', 'This role already exists.', 'Ce rôle existe déjà.', 'Este rol ya existe.', 'Esta função já existe.'],
    ['Der Code gilt 24 Stunden und nur einmal.', 'The code is valid for 24 hours and only once.', 'Le code est valable 24 heures et une seule fois.', 'El código vale 24 horas y una sola vez.', 'O código vale 24 horas e uma só vez.'],
    ['Am neuen Gerät die Kasse öffnen, an die Adresse „?koppeln“ anhängen und eingeben:', 'On the new device, open the register, add “?koppeln” to the address and enter:', 'Sur le nouvel appareil, ouvrez la caisse, ajoutez « ?koppeln » à l’adresse et saisissez :', 'En el nuevo dispositivo abra la caja, añada «?koppeln» a la dirección e introduzca:', 'No novo dispositivo abra a caixa, junte «?koppeln» ao endereço e introduza:'],
    ['Kasse oder Gerät verbinden', 'Connect register or device', 'Connecter une caisse ou un appareil', 'Conectar caja o dispositivo', 'Ligar caixa ou dispositivo'],
    ['Dieses Gerät', 'This device', 'Cet appareil', 'Este dispositivo', 'Este dispositivo'],
    ['Gerät sperren?', 'Lock device?', 'Bloquer l’appareil ?', '¿Bloquear dispositivo?', 'Bloquear dispositivo?'],
    ['Gerät gesperrt.', 'Device locked.', 'Appareil bloqué.', 'Dispositivo bloqueado.', 'Dispositivo bloqueado.'],
    ['Eine neue Kasse entsteht mit einem neuen Kürzel, zum Beispiel K3.', 'A new register is created with a new short name, for example K3.', 'Une nouvelle caisse naît avec un nouveau code, par exemple K3.', 'Una caja nueva se crea con un código nuevo, por ejemplo K3.', 'Uma caixa nova nasce com um código novo, por exemplo K3.'],
    ['Code erzeugen', 'Create code', 'Créer le code', 'Crear código', 'Criar código'],
    ['Kürzel der Kasse', 'Register short name', 'Code de la caisse', 'Código de la caja', 'Código da caixa'],
    ['Bitte ein Kürzel aus Buchstaben und Ziffern eintragen.', 'Please enter a short name of letters and digits.', 'Saisissez un code de lettres et de chiffres.', 'Introduzca un código de letras y cifras.', 'Introduza um código de letras e algarismos.'],
    ['Keine Geräte verbunden.', 'No devices connected.', 'Aucun appareil connecté.', 'Ningún dispositivo conectado.', 'Nenhum dispositivo ligado.'],
    ['Wird geladen …', 'Loading …', 'Chargement …', 'Cargando …', 'A carregar …'],
    ['Wo Ware liegen kann. Umlagern und Buchen geht unter Lager.', 'Where goods can be stored. Moving and booking is under Stock.', 'Où la marchandise peut être rangée. Transferts et écritures sous Stock.', 'Dónde puede estar la mercancía. Traslados y movimientos en Almacén.', 'Onde a mercadoria pode estar. Transferências e lançamentos em Armazém.'],
    ['Lagerort anlegen', 'Add location', 'Créer un emplacement', 'Crear ubicación', 'Criar local'],
    ['Lagerort entfernen?', 'Remove location?', 'Supprimer l’emplacement ?', '¿Quitar ubicación?', 'Remover local?'],
    ['Lagerort entfernt.', 'Location removed.', 'Emplacement supprimé.', 'Ubicación quitada.', 'Local removido.'],
    ['Noch kein Lagerort angelegt.', 'No location yet.', 'Aucun emplacement.', 'Aún no hay ubicaciones.', 'Ainda sem locais.'],
    ['Diesen Lagerort gibt es schon.', 'This location already exists.', 'Cet emplacement existe déjà.', 'Esta ubicación ya existe.', 'Este local já existe.'],
    ['Zeigt, was für Ihren Betrieb freigeschaltet ist. Ein- und Ausschalten geht nur auf der root-Seite mit dem root-Passwort.', 'Shows what is enabled for your business. Switching on and off is only possible on the root page with the root password.', 'Montre ce qui est activé pour votre entreprise. L’activation se fait uniquement sur la page root avec le mot de passe root.', 'Muestra lo activado para su empresa. Activar y desactivar solo es posible en la página root con su contraseña.', 'Mostra o que está ativo na sua empresa. Ligar e desligar só na página root com a palavra-passe root.'],
    ['root-Seite öffnen', 'Open root page', 'Ouvrir la page root', 'Abrir página root', 'Abrir página root'],
    ['An', 'On', 'Activé', 'Activado', 'Ligado'],
    ['Aus', 'Off', 'Désactivé', 'Desactivado', 'Desligado'],
    ['Protokoll', 'Log', 'Journal', 'Registro', 'Registo'],
    ['Noch keine Einträge.', 'No entries yet.', 'Aucune entrée.', 'Aún no hay entradas.', 'Ainda sem entradas.'],
    ['Die letzten 200 Einträge aus dem ERP: Anmeldungen, Einstellungen, Benutzer und Buchungen. Einträge lassen sich nicht ändern.', 'The last 200 entries from the ERP: sign-ins, settings, users and bookings. Entries cannot be changed.', 'Les 200 dernières entrées de l’ERP : connexions, paramètres, utilisateurs et écritures. Elles ne sont pas modifiables.', 'Las últimas 200 entradas del ERP: accesos, ajustes, usuarios y movimientos. No se pueden modificar.', 'As últimas 200 entradas do ERP: acessos, definições, utilizadores e lançamentos. Não podem ser alteradas.'],
    ['Noch hat niemand mit E-Mail-Adresse eingewilligt.', 'Nobody with an e-mail address has consented yet.', 'Personne avec une adresse e-mail n’a encore consenti.', 'Aún nadie con correo ha dado su consentimiento.', 'Ainda ninguém com e-mail consentiu.'],
    ['Freigeschaltete Bereiche und root-Seite', 'Enabled areas and root page', 'Domaines activés et page root', 'Áreas activadas y página root', 'Áreas ativas e página root'],
    ['Wer hat wann was geändert', 'Who changed what and when', 'Qui a modifié quoi et quand', 'Quién cambió qué y cuándo', 'Quem alterou o quê e quando']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  [
    [/^Nicht gespeichert: Für „(.+)“ fehlt das Recht\.$/, {en: 'Not saved: no permission for “$1”.', fr: 'Non enregistré : droit manquant pour « $1 ».', es: 'No guardado: falta el permiso para «$1».', pt: 'Não guardado: falta a permissão para «$1».'}],
    [/^Änderung nicht gespeichert: (.+)$/, {en: 'Change not saved: $1', fr: 'Modification non enregistrée : $1', es: 'Cambio no guardado: $1', pt: 'Alteração não guardada: $1'}],
    [/^(.+) wurde gerade an anderer Stelle geändert\. Angezeigt wird jetzt dieser Stand, bitte die Änderung noch einmal prüfen\.$/, {en: '$1 was just changed elsewhere. That version is now shown, please check your change again.', fr: '$1 vient d’être modifié ailleurs. Cette version est affichée, vérifiez votre modification.', es: '$1 se acaba de cambiar en otro lugar. Se muestra esa versión, revise su cambio.', pt: '$1 acabou de ser alterado noutro local. Essa versão é mostrada, verifique a sua alteração.'}],
    [/^Die Nummer (\S+) war schon vergeben\. (.+) heißt jetzt (\S+)\.$/, {en: 'Number $1 was already taken. $2 is now $3.', fr: 'Le numéro $1 était déjà pris. $2 s’appelle maintenant $3.', es: 'El número $1 ya estaba ocupado. $2 se llama ahora $3.', pt: 'O número $1 já estava ocupado. $2 chama-se agora $3.'}],
    [/^Die Rechnung (\S+) steht nicht mehr im Journal dieser Kasse\. Sie liegt im ERP\.$/, {en: 'Invoice $1 is no longer in this register’s journal. It is in the ERP.', fr: 'La facture $1 n’est plus dans le journal de cette caisse. Elle est dans l’ERP.', es: 'La factura $1 ya no está en el diario de esta caja. Está en el ERP.', pt: 'A fatura $1 já não está no diário desta caixa. Está no ERP.'}],
    [/^Der Beleg (\S+) steht nicht im Journal dieser Kasse\. Er liegt im ERP\.$/, {en: 'Document $1 is not in this register’s journal. It is in the ERP.', fr: 'Le document $1 n’est pas dans le journal de cette caisse. Il est dans l’ERP.', es: 'El documento $1 no está en el diario de esta caja. Está en el ERP.', pt: 'O documento $1 não está no diário desta caixa. Está no ERP.'}],
    [/^Das ERP hat die Abrechnung nicht angenommen: (.+)$/, {en: 'The ERP did not accept the billing: $1', fr: 'L’ERP a refusé la facturation : $1', es: 'El ERP no aceptó el cobro: $1', pt: 'O ERP não aceitou a faturação: $1'}],
    [/^Werkstattauftrag (\S+) abgerechnet: (Bon|Rechnung) (\S+) über (.+)\.$/, {en: 'Workshop job $1 billed: $3, $4.', fr: 'Ordre d’atelier $1 facturé : $3, $4.', es: 'Orden de taller $1 cobrada: $3, $4.', pt: 'Ordem de oficina $1 faturada: $3, $4.'}],
    [/^Das Etikett bitte im Portal von (.+) erstellen und drucken\. Danach hier die Sendungsnummer eintragen oder scannen\.$/, {en: 'Please create and print the label in the $1 portal. Then enter or scan the tracking number here.', fr: 'Créez et imprimez l’étiquette dans le portail $1. Saisissez ou scannez ensuite le numéro de suivi ici.', es: 'Cree e imprima la etiqueta en el portal de $1. Después introduzca o escanee aquí el número de envío.', pt: 'Crie e imprima a etiqueta no portal $1. Depois introduza ou leia aqui o número de envio.'}],
    [/^Sendung (\S+) gespeichert\.$/, {en: 'Shipment $1 saved.', fr: 'Envoi $1 enregistré.', es: 'Envío $1 guardado.', pt: 'Envio $1 guardado.'}],
    [/^Das Etikett zur Sendung (\S+) liegt im Portal von (.+)\. Dort lässt es sich noch einmal drucken\.$/, {en: 'The label for shipment $1 is in the $2 portal, where it can be printed again.', fr: 'L’étiquette de l’envoi $1 est dans le portail $2, où elle peut être réimprimée.', es: 'La etiqueta del envío $1 está en el portal de $2; allí se puede volver a imprimir.', pt: 'A etiqueta do envio $1 está no portal $2, onde pode ser impressa de novo.'}],
    [/^Den aktuellen Stand zeigt die Sendungsverfolgung von (.+)\.$/, {en: 'The $1 tracking page shows the current status.', fr: 'Le suivi $1 indique le statut actuel.', es: 'El seguimiento de $1 muestra el estado actual.', pt: 'O seguimento $1 mostra o estado atual.'}],
    [/^Etiketten entstehen im Portal von (.+)\. Die Sendungsnummer wird im Versandauftrag eingetragen\.$/, {en: 'Labels are created in the $1 portal. The tracking number is entered in the shipping order.', fr: 'Les étiquettes se créent dans le portail $1. Le numéro de suivi se saisit dans l’ordre d’expédition.', es: 'Las etiquetas se crean en el portal de $1. El número se introduce en la orden de envío.', pt: 'As etiquetas criam-se no portal $1. O número introduz-se na ordem de envio.'}],
    [/^(RT-\d+): zurück auf Bestand gebucht\.$/, {en: '$1: added back to stock.', fr: '$1 : remis en stock.', es: '$1: devuelto a existencias.', pt: '$1: devolvido ao stock.'}],
    [/^(RT-\d+): geprüft\. Der Bestand bleibt unverändert\.$/, {en: '$1: checked. Stock stays unchanged.', fr: '$1 : vérifié. Le stock reste inchangé.', es: '$1: revisado. Las existencias no cambian.', pt: '$1: verificado. O stock mantém-se.'}],
    [/^(RT-\d+): als beschädigt vermerkt, die Ware kommt nicht in den Bestand\.$/, {en: '$1: marked as damaged, goods do not go into stock.', fr: '$1 : noté endommagé, pas de remise en stock.', es: '$1: marcado como dañado, no entra en existencias.', pt: '$1: marcado como danificado, não entra no stock.'}],
    [/^(RT-\d+): geprüft\. Bitte jetzt an der Kasse als Retoure zu Beleg (\S+) buchen, dabei kommen Ware und Geld zusammen zurück\.$/, {en: '$1: checked. Now book it at the register as a return for $2, which returns goods and money together.', fr: '$1 : vérifié. Enregistrez maintenant le retour du ticket $2 à la caisse : article et argent reviennent ensemble.', es: '$1: revisado. Registre ahora en caja la devolución del ticket $2: mercancía y dinero vuelven juntos.', pt: '$1: verificado. Registe agora na caixa a devolução do talão $2: mercadoria e dinheiro voltam juntos.'}],
    [/^kein Vergleich mit (.+)$/, {en: 'no comparison', fr: 'pas de comparaison', es: 'sin comparación', pt: 'sem comparação'}],
    [/^(.+) zurückgegeben$/, {en: '$1 returned', fr: '$1 remboursés', es: '$1 devueltos', pt: '$1 devolvidos'}],
    [/^(\d+) Vorgänge aus dem ERP$/, {en: '$1 transactions from the ERP', fr: '$1 opérations de l’ERP', es: '$1 operaciones del ERP', pt: '$1 operações do ERP'}],
    [/^(.+) hat jetzt die Rolle „(.+)“\.$/, {en: '$1 now has the role “$2”.', fr: '$1 a maintenant le rôle « $2 ».', es: '$1 tiene ahora el rol «$2».', pt: '$1 tem agora a função «$2».'}],
    [/^Neue PIN für (.+) gespeichert\.$/, {en: 'New PIN for $1 saved.', fr: 'Nouveau PIN de $1 enregistré.', es: 'Nuevo PIN de $1 guardado.', pt: 'Novo PIN de $1 guardado.'}],
    [/^(.+) ist gesperrt\.$/, {en: '$1 is locked.', fr: '$1 est bloqué.', es: '$1 está bloqueado.', pt: '$1 está bloqueado.'}],
    [/^(.+) ist wieder freigeschaltet\.$/, {en: '$1 is unlocked again.', fr: '$1 est débloqué.', es: '$1 está desbloqueado.', pt: '$1 está desbloqueado.'}],
    [/^(.+) kann sich dann nicht mehr anmelden\. Der Name bleibt für alte Belege gespeichert\.$/, {en: '$1 will no longer be able to sign in. The name is kept for old receipts.', fr: '$1 ne pourra plus se connecter. Le nom reste pour les anciens tickets.', es: '$1 ya no podrá acceder. El nombre se conserva para tickets antiguos.', pt: '$1 deixará de poder entrar. O nome fica guardado para talões antigos.'}],
    [/^(.+) ist angelegt und kann sich mit der PIN anmelden\.$/, {en: '$1 has been created and can sign in with the PIN.', fr: '$1 est créé et peut se connecter avec le PIN.', es: '$1 está creado y puede acceder con el PIN.', pt: '$1 foi criado e pode entrar com o PIN.'}],
    [/^Die Rolle „(.+)“ haben noch: (.+)\. Bitte zuerst eine andere Rolle geben\.$/, {en: 'The role “$1” is still used by: $2. Please give them another role first.', fr: 'Le rôle « $1 » est encore attribué à : $2. Donnez-leur d’abord un autre rôle.', es: 'El rol «$1» lo tienen aún: $2. Asígneles primero otro rol.', pt: 'A função «$1» ainda é de: $2. Atribua primeiro outra função.'}],
    [/^Die Rolle „(.+)“ wird gelöscht\.$/, {en: 'The role “$1” will be deleted.', fr: 'Le rôle « $1 » sera supprimé.', es: 'Se eliminará el rol «$1».', pt: 'A função «$1» será eliminada.'}],
    [/^Rolle „(.+)“ gelöscht\.$/, {en: 'Role “$1” deleted.', fr: 'Rôle « $1 » supprimé.', es: 'Rol «$1» eliminado.', pt: 'Função «$1» eliminada.'}],
    [/^Rolle „(.+)“ angelegt\. Bitte jetzt die Rechte antippen\.$/, {en: 'Role “$1” created. Now tap its permissions.', fr: 'Rôle « $1 » créé. Touchez maintenant ses droits.', es: 'Rol «$1» creado. Pulse ahora los permisos.', pt: 'Função «$1» criada. Toque agora nas permissões.'}],
    [/^Kasse (\S+) verbinden$/, {en: 'Connect register $1', fr: 'Connecter la caisse $1', es: 'Conectar caja $1', pt: 'Ligar caixa $1'}],
    [/^Server-Adresse: (.+)$/, {en: 'Server address: $1', fr: 'Adresse du serveur : $1', es: 'Dirección del servidor: $1', pt: 'Endereço do servidor: $1'}],
    [/^Firma \(Mandanten-ID\): (.+)$/, {en: 'Company (tenant ID): $1', fr: 'Société (ID client) : $1', es: 'Empresa (ID de cliente): $1', pt: 'Empresa (ID de cliente): $1'}],
    [/^Jedes Gerät ist im ERP fest mit einer Kasse verbunden\. Diese Kasse ist (\S+)\. Ein verlorenes Gerät bitte sofort sperren\.$/, {en: 'Every device is tied to one register in the ERP. This register is $1. Please lock a lost device at once.', fr: 'Chaque appareil est lié à une caisse dans l’ERP. Cette caisse est $1. Bloquez tout de suite un appareil perdu.', es: 'Cada dispositivo está unido a una caja en el ERP. Esta caja es $1. Bloquee enseguida un dispositivo perdido.', pt: 'Cada dispositivo está ligado a uma caixa no ERP. Esta caixa é $1. Bloqueie logo um dispositivo perdido.'}],
    [/^Zuletzt gesehen: noch nie$/, {en: 'Last seen: never', fr: 'Vu : jamais', es: 'Visto: nunca', pt: 'Visto: nunca'}],
    [/^Zuletzt gesehen: (.+)$/, {en: 'Last seen: $1', fr: 'Vu le : $1', es: 'Visto: $1', pt: 'Visto: $1'}],
    [/^(.+) an Kasse (\S+) verliert sofort den Zugang\. Noch nicht übertragene Verkäufe auf diesem Gerät bleiben dort liegen\.$/, {en: '$1 at register $2 loses access at once. Sales not yet transferred stay on that device.', fr: '$1 de la caisse $2 perd l’accès immédiatement. Les ventes non transmises restent sur l’appareil.', es: '$1 de la caja $2 pierde el acceso enseguida. Las ventas no transferidas quedan en el dispositivo.', pt: '$1 da caixa $2 perde logo o acesso. As vendas por transferir ficam no dispositivo.'}],
    [/^„(.+)“ steht dann nicht mehr zur Auswahl\.$/, {en: '“$1” will no longer be available.', fr: '« $1 » ne sera plus proposé.', es: '«$1» dejará de estar disponible.', pt: '«$1» deixará de estar disponível.'}],
    [/^Lagerort „(.+)“ angelegt\.$/, {en: 'Location “$1” added.', fr: 'Emplacement « $1 » créé.', es: 'Ubicación «$1» creada.', pt: 'Local «$1» criado.'}],
    [/^([\d.,]+) Stück$/, {en: '$1 pcs', fr: '$1 pièces', es: '$1 unidades', pt: '$1 unidades'}],
    [/^Kunden mit Einwilligung: (\d+)$/, {en: 'Customers with consent: $1', fr: 'Clients ayant donné leur accord : $1', es: 'Clientes con consentimiento: $1', pt: 'Clientes com consentimento: $1'}],
    [/^Schritt (\d) von (\d): Firma und Anschrift$/, {en: 'Step $1 of $2: Company and address', fr: 'Étape $1 sur $2 : Entreprise et adresse', es: 'Paso $1 de $2: Empresa y dirección', pt: 'Passo $1 de $2: Empresa e morada'}],
    [/^Schritt (\d) von (\d): Steuern und Register$/, {en: 'Step $1 of $2: Tax and register', fr: 'Étape $1 sur $2 : Impôts et registre', es: 'Paso $1 de $2: Impuestos y registro', pt: 'Passo $1 de $2: Impostos e registo'}],
    [/^Schritt (\d) von (\d): Bankverbindung$/, {en: 'Step $1 of $2: Bank details', fr: 'Étape $1 sur $2 : Coordonnées bancaires', es: 'Paso $1 de $2: Datos bancarios', pt: 'Passo $1 de $2: Dados bancários'}],
    [/^Schritt (\d) von (\d): Öffnungszeiten$/, {en: 'Step $1 of $2: Opening hours', fr: 'Étape $1 sur $2 : Horaires', es: 'Paso $1 de $2: Horario', pt: 'Passo $1 de $2: Horário'}],
    [/^Schritt (\d) von (\d): Angebote und Rückgabe$/, {en: 'Step $1 of $2: Quotes and returns', fr: 'Étape $1 sur $2 : Devis et retours', es: 'Paso $1 de $2: Presupuestos y devoluciones', pt: 'Passo $1 de $2: Orçamentos e devoluções'}],
    [/^Kontakte als CSV \((\d+)\)$/, {en: 'Contacts as CSV ($1)', fr: 'Contacts en CSV ($1)', es: 'Contactos en CSV ($1)', pt: 'Contactos em CSV ($1)'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.44: Vario-Teilung als eigener Schaft
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Schaft', 'Shaft', 'Manche', 'Caña', 'Haste'],
    ['weich', 'soft', 'souple', 'blanda', 'macia'],
    ['mittel', 'medium', 'moyen', 'media', 'média'],
    ['hart', 'hard', 'rigide', 'dura', 'dura'],
    ['Vario-Teilung', 'Vario joint', 'Raccord Vario', 'Unión Vario', 'União Vario'],
    ['Neue Option, z. B. Drehwinkel', 'New option, e.g. feather angle', 'Nouvelle option, p. ex. angle de croisement', 'Nueva opción, p. ej. ángulo de giro', 'Nova opção, p. ex. ângulo de rotação']
  ].forEach(function (r) { if (!I.dict[r[0]]) I.dict[r[0]] = {en: r[1], fr: r[2], es: r[3], pt: r[4]}; });
})();

// Kanu v13.45 / neutral v1.77: Statusanzeige zeigt den echten Zustand
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Demo-Betrieb', 'Demo mode', 'Mode démo', 'Modo demo', 'Modo demo'],
    ['Offline (simuliert)', 'Offline (simulated)', 'Hors ligne (simulé)', 'Sin conexión (simulado)', 'Offline (simulado)'],
    ['Demo-Betrieb: Verkäufe bleiben nur in diesem Browser.', 'Demo mode: sales stay in this browser only.', 'Mode démo : les ventes restent uniquement dans ce navigateur.', 'Modo demo: las ventas solo quedan en este navegador.', 'Modo demo: as vendas ficam apenas neste navegador.'],
    ['Kein Internet', 'No internet', 'Pas d’Internet', 'Sin Internet', 'Sem Internet'],
    ['Dieses Gerät hat keine Internetverbindung.', 'This device has no internet connection.', 'Cet appareil n’a pas de connexion Internet.', 'Este dispositivo no tiene conexión a Internet.', 'Este dispositivo não tem ligação à Internet.'],
    ['TSE simuliert', 'TSE simulated', 'TSE simulée', 'TSE simulada', 'TSE simulada'],
    ['TSE ausgefallen', 'TSE failed', 'TSE en panne', 'TSE averiada', 'TSE avariada'],
    ['Die TSE ist nur simuliert. Belege sind nicht gültig signiert.', 'The TSE is only simulated. Receipts are not validly signed.', 'La TSE est seulement simulée. Les tickets ne sont pas signés valablement.', 'La TSE es solo simulada. Los tiques no tienen firma válida.', 'A TSE é apenas simulada. Os recibos não têm assinatura válida.'],
    ['Ohne ERP', 'No ERP', 'Sans ERP', 'Sin ERP', 'Sem ERP'],
    ['Diese Kasse ist nicht mit dem ERP verbunden.', 'This register is not connected to the ERP.', 'Cette caisse n’est pas connectée à l’ERP.', 'Esta caja no está conectada al ERP.', 'Esta caixa não está ligada ao ERP.'],
    ['Offline', 'Offline', 'Hors ligne', 'Sin conexión', 'Offline'],
    ['Online', 'Online', 'En ligne', 'En línea', 'Online'],
    ['Verbinde …', 'Connecting …', 'Connexion …', 'Conectando …', 'A ligar …'],
    ['ERP-Fehler', 'ERP error', 'Erreur ERP', 'Error del ERP', 'Erro do ERP'],
    ['Nicht abgeglichen', 'Not synced', 'Non synchronisé', 'Sin sincronizar', 'Não sincronizado'],
    ['ERP verbunden', 'ERP connected', 'ERP connecté', 'ERP conectado', 'ERP ligado'],
    ['Keine Verbindung zum ERP', 'No connection to the ERP', 'Pas de liaison avec l’ERP', 'Sin conexión con el ERP', 'Sem ligação ao ERP']
  ].forEach(function (z) { I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
})();

// Kanu v13.46 / neutral v1.78: Module bestellen (verbundene Kasse)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Zeigt, was für Ihren Betrieb freigeschaltet ist. Ein Admin kann weitere Module bestellen. Freischalten kann nur root im ERP.', 'Shows what is enabled for your business. An admin can order more modules. Only root can enable them in the ERP.', 'Montre ce qui est activé pour votre entreprise. Un admin peut commander d’autres modules. Seul root peut les activer dans l’ERP.', 'Muestra lo que está activado para su empresa. Un admin puede pedir más módulos. Solo root puede activarlos en el ERP.', 'Mostra o que está ativo para a sua empresa. Um admin pode encomendar mais módulos. Só o root os pode ativar no ERP.'],
    ['Freigeschaltete Bereiche ansehen, weitere bestellen', 'See enabled areas, order more', 'Voir les domaines activés, en commander d’autres', 'Ver las áreas activadas, pedir más', 'Ver as áreas ativas, encomendar mais'],
    ['Bestellung an root', 'Order to root', 'Commande à root', 'Pedido a root', 'Encomenda ao root'],
    ['Nutzbar ist das Modul erst, wenn root es im ERP freigeschaltet hat.', 'The module can only be used once root has enabled it in the ERP.', 'Le module n’est utilisable qu’une fois activé par root dans l’ERP.', 'El módulo solo se puede usar cuando root lo haya activado en el ERP.', 'O módulo só pode ser usado depois de o root o ativar no ERP.'],
    ['Bestellen', 'Order', 'Commander', 'Pedir', 'Encomendar'],
    ['Erneut bestellen', 'Order again', 'Commander à nouveau', 'Pedir de nuevo', 'Encomendar de novo'],
    ['Zurücknehmen', 'Withdraw', 'Retirer', 'Retirar', 'Retirar'],
    ['Abgelehnt', 'Declined', 'Refusé', 'Rechazado', 'Recusado'],
    ['In Vorbereitung', 'In preparation', 'En préparation', 'En preparación', 'Em preparação'],
    ['Bestellung zurücknehmen?', 'Withdraw order?', 'Retirer la commande ?', '¿Retirar el pedido?', 'Retirar a encomenda?'],
    ['Modul bestellt', 'Module ordered', 'Module commandé', 'Módulo pedido', 'Módulo encomendado'],
    ['Modulbestellung zurückgenommen', 'Module order withdrawn', 'Commande de module retirée', 'Pedido de módulo retirado', 'Encomenda de módulo retirada'],
    ['Modulbestellung abgelehnt', 'Module order declined', 'Commande de module refusée', 'Pedido de módulo rechazado', 'Encomenda de módulo recusada'],
    ['Bestellung zurückgenommen.', 'Order withdrawn.', 'Commande retirée.', 'Pedido retirado.', 'Encomenda retirada.']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  if (!I.muster) return;
  [
    [/^Bestellt am (.+)$/, {en: 'Ordered on $1', fr: 'Commandé le $1', es: 'Pedido el $1', pt: 'Encomendado em $1'}],
    [/^(.+) ist bestellt\. root muss noch freischalten\.$/, {en: '§1 has been ordered. root still has to enable it.', fr: '§1 est commandé. root doit encore l’activer.', es: '§1 está pedido. root todavía debe activarlo.', pt: '§1 está encomendado. O root ainda tem de o ativar.'}],
    [/^(.+) wird dann nicht freigeschaltet\.$/, {en: '§1 will then not be enabled.', fr: '§1 ne sera alors pas activé.', es: '§1 no se activará.', pt: '§1 não será ativado.'}],
    [/^Wird mitbestellt, weil es gebraucht wird: (.+)$/, {en: 'Also ordered because it is required: §1', fr: 'Commandé aussi, car nécessaire : §1', es: 'Se pide también porque es necesario: §1', pt: 'Também encomendado por ser necessário: §1'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
  I.muster.push([/^(.+) bestellen$/, {en: 'Order §1', fr: 'Commander §1', es: 'Pedir §1', pt: 'Encomendar §1'}]); // allgemein, darum nach allen anderen
})();

// Kanu v13.47 / neutral v1.79: Zertifikat je Gerät, Freigabe durch den Admin (verbundene Kasse)
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Neue Geräte freigeben, verlorene sperren', 'Approve new devices, lock lost ones', 'Autoriser les nouveaux appareils, bloquer les appareils perdus', 'Autorizar dispositivos nuevos, bloquear los perdidos', 'Autorizar novos dispositivos, bloquear os perdidos'],
    ['Danach wartet das Gerät hier auf die Freigabe durch einen Admin.', 'The device then waits here for approval by an admin.', 'L’appareil attend ensuite ici l’autorisation d’un admin.', 'Después el dispositivo espera aquí la autorización de un admin.', 'Depois o dispositivo aguarda aqui a autorização de um admin.'],
    ['Gerät freigeben?', 'Approve device?', 'Autoriser l’appareil ?', '¿Autorizar dispositivo?', 'Autorizar dispositivo?'],
    ['Freigeben', 'Approve', 'Autoriser', 'Autorizar', 'Autorizar'],
    ['Ablehnen', 'Decline', 'Refuser', 'Rechazar', 'Recusar'],
    ['Wartet', 'Waiting', 'En attente', 'En espera', 'Em espera'],
    ['Dieses Gerät kann kein Zertifikat speichern, weil die Kasse dort nicht über https läuft.', 'This device cannot store a certificate because the register does not run over https there.', 'Cet appareil ne peut pas enregistrer de certificat, car la caisse n’y fonctionne pas en https.', 'Este dispositivo no puede guardar un certificado porque la caja no funciona allí con https.', 'Este dispositivo não pode guardar um certificado porque a caixa não funciona aí com https.'],
    ['Nur freigeben, wenn am neuen Gerät derselbe Prüfcode steht.', 'Only approve if the new device shows the same check code.', 'N’autoriser que si le nouvel appareil affiche le même code de contrôle.', 'Autorizar solo si el dispositivo nuevo muestra el mismo código de control.', 'Autorizar apenas se o novo dispositivo mostrar o mesmo código de controlo.'],
    ['Gerät freigegeben.', 'Device approved.', 'Appareil autorisé.', 'Dispositivo autorizado.', 'Dispositivo autorizado.'],
    ['Gerät ablehnen?', 'Decline device?', 'Refuser l’appareil ?', '¿Rechazar dispositivo?', 'Recusar dispositivo?'],
    ['Das Gerät bekommt keinen Zugang. Für einen neuen Versuch braucht es einen neuen Code.', 'The device gets no access. A new attempt needs a new code.', 'L’appareil n’obtient pas d’accès. Un nouvel essai nécessite un nouveau code.', 'El dispositivo no obtiene acceso. Para un nuevo intento hace falta un código nuevo.', 'O dispositivo não obtém acesso. Para nova tentativa é preciso um novo código.'],
    ['Gerät abgelehnt.', 'Device declined.', 'Appareil refusé.', 'Dispositivo rechazado.', 'Dispositivo recusado.'],
    ['Warten auf Freigabe', 'Waiting for approval', 'En attente d’autorisation', 'Pendientes de autorización', 'A aguardar autorização'],
    ['Diese Geräte haben noch keinen Zugang. Bitte vor dem Freigeben den Prüfcode am Gerät vergleichen.', 'These devices have no access yet. Please compare the check code on the device before approving.', 'Ces appareils n’ont pas encore accès. Veuillez comparer le code de contrôle sur l’appareil avant d’autoriser.', 'Estos dispositivos aún no tienen acceso. Compare el código de control en el dispositivo antes de autorizar.', 'Estes dispositivos ainda não têm acesso. Compare o código de controlo no dispositivo antes de autorizar.'],
    ['Diese Geräte haben noch keinen Zugang. Freigeben kann nur ein Admin.', 'These devices have no access yet. Only an admin can approve them.', 'Ces appareils n’ont pas encore accès. Seul un admin peut les autoriser.', 'Estos dispositivos aún no tienen acceso. Solo un admin puede autorizarlos.', 'Estes dispositivos ainda não têm acesso. Só um admin os pode autorizar.'],
    ['Jedes Gerät bekommt ein eigenes Kürzel, zum Beispiel K3.', 'Each device gets its own short code, for example K3.', 'Chaque appareil reçoit son propre sigle, par exemple K3.', 'Cada dispositivo recibe su propia sigla, por ejemplo K3.', 'Cada dispositivo recebe a sua própria sigla, por exemplo K3.'],
    ['Zugang nur mit Zertifikat', 'Access only with a certificate', 'Accès uniquement avec certificat', 'Acceso solo con certificado', 'Acesso só com certificado'],
    ['Eingeschaltet kommen nur freigegebene Geräte mit Zertifikat ans ERP. Alles andere ist gesperrt, auch die Anmeldung mit Passwort von einem fremden Rechner.', 'When on, only approved devices with a certificate reach the ERP. Everything else is blocked, including password sign-in from another computer.', 'Si activé, seuls les appareils autorisés avec certificat accèdent à l’ERP. Tout le reste est bloqué, y compris la connexion par mot de passe depuis un autre ordinateur.', 'Activado, solo los dispositivos autorizados con certificado acceden al ERP. Todo lo demás queda bloqueado, también el inicio de sesión con contraseña desde otro ordenador.', 'Ativado, só os dispositivos autorizados com certificado acedem ao ERP. Tudo o resto fica bloqueado, incluindo o início de sessão com palavra-passe noutro computador.'],
    ['Nur Geräte mit Zertifikat', 'Only devices with a certificate', 'Uniquement les appareils avec certificat', 'Solo dispositivos con certificado', 'Só dispositivos com certificado'],
    ['Einschalten', 'Turn on', 'Activer', 'Activar', 'Ativar'],
    ['Ausschalten', 'Turn off', 'Désactiver', 'Desactivar', 'Desativar'],
    ['Zugang ohne Zertifikat erlauben?', 'Allow access without a certificate?', 'Autoriser l’accès sans certificat ?', '¿Permitir acceso sin certificado?', 'Permitir acesso sem certificado?'],
    ['Dann reicht für die Anmeldung mit Passwort wieder jeder Rechner.', 'Password sign-in then works from any computer again.', 'La connexion par mot de passe est alors de nouveau possible depuis n’importe quel ordinateur.', 'Entonces se podrá volver a iniciar sesión con contraseña desde cualquier ordenador.', 'Então será novamente possível iniciar sessão com palavra-passe em qualquer computador.'],
    ['Zugang ohne Zertifikat ist wieder möglich.', 'Access without a certificate is possible again.', 'L’accès sans certificat est de nouveau possible.', 'El acceso sin certificado vuelve a ser posible.', 'O acesso sem certificado é novamente possível.'],
    ['Nur Geräte mit Zertifikat zulassen?', 'Allow only devices with a certificate?', 'N’autoriser que les appareils avec certificat ?', '¿Permitir solo dispositivos con certificado?', 'Permitir só dispositivos com certificado?'],
    ['Gilt sofort für den ganzen Betrieb', 'Takes effect at once for the whole business', 'S’applique immédiatement à toute l’entreprise', 'Se aplica enseguida a toda la empresa', 'Aplica-se de imediato a toda a empresa'],
    ['Alle verbundenen Geräte haben ein Zertifikat.', 'All connected devices have a certificate.', 'Tous les appareils connectés ont un certificat.', 'Todos los dispositivos conectados tienen un certificado.', 'Todos os dispositivos ligados têm um certificado.'],
    ['Ab jetzt kommen nur noch Geräte mit Zertifikat ans ERP.', 'From now on only devices with a certificate reach the ERP.', 'Désormais, seuls les appareils avec certificat accèdent à l’ERP.', 'A partir de ahora solo los dispositivos con certificado acceden al ERP.', 'A partir de agora só os dispositivos com certificado acedem ao ERP.'],
    ['Neues Gerät wartet auf Freigabe', 'New device waiting for approval', 'Nouvel appareil en attente d’autorisation', 'Dispositivo nuevo pendiente de autorización', 'Novo dispositivo a aguardar autorização'],
    ['Gerät freigegeben', 'Device approved', 'Appareil autorisé', 'Dispositivo autorizado', 'Dispositivo autorizado'],
    ['Gerät abgelehnt', 'Device declined', 'Appareil refusé', 'Dispositivo rechazado', 'Dispositivo recusado'],
    ['Gerät gesperrt', 'Device locked', 'Appareil bloqué', 'Dispositivo bloqueado', 'Dispositivo bloqueado'],
    ['Zertifikat ausgestellt', 'Certificate issued', 'Certificat délivré', 'Certificado emitido', 'Certificado emitido'],
    ['Zertifikat erneuert', 'Certificate renewed', 'Certificat renouvelé', 'Certificado renovado', 'Certificado renovado'],
    ['Zugang nur mit Zertifikat umgestellt', 'Certificate-only access changed', 'Accès avec certificat uniquement modifié', 'Acceso solo con certificado modificado', 'Acesso só com certificado alterado']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  if (!I.muster) return;
  // Zeile unter dem Gerätenamen: die mit „ · “ verbundenen Angaben einzeln übersetzen
  var SEIT = {en: 'Last seen: ', fr: 'Vu le : ', es: 'Visto: ', pt: 'Visto: '}, NIE = {en: 'Last seen: never', fr: 'Vu : jamais', es: 'Visto: nunca', pt: 'Visto: nunca'};
  var BIS = {en: 'Certificate valid until ', fr: 'Certificat valable jusqu’au ', es: 'Certificado válido hasta ', pt: 'Certificado válido até '}, OHNE = {en: 'No certificate', fr: 'Sans certificat', es: 'Sin certificado', pt: 'Sem certificado'};
  var CODE = {en: 'Check code: ', fr: 'Code de contrôle : ', es: 'Código de control: ', pt: 'Código de controlo: '}, AM = {en: 'Requested: ', fr: 'Demandé : ', es: 'Solicitado: ', pt: 'Pedido: '};
  var je = function (vorn, a, m, b, n) { var o = {}; ['en', 'fr', 'es', 'pt'].forEach(function (s) { o[s] = (vorn ? '$1 · ' : '') + a[s] + (m ? '$' + (vorn ? 2 : 1) : '') + ' · ' + b[s] + (n ? '$' + ((vorn ? 1 : 0) + (m ? 1 : 0) + 1) : ''); }); return o; };
  var regeln = [];
  [true, false].forEach(function (v) {
    var p = v ? '^(.+) · ' : '^';
    regeln.push([new RegExp(p + 'Zertifikat gültig bis (\\S+) · Zuletzt gesehen: noch nie$'), je(v, BIS, true, NIE, false)], [new RegExp(p + 'Zertifikat gültig bis (\\S+) · Zuletzt gesehen: (.+)$'), je(v, BIS, true, SEIT, true)],
      [new RegExp(p + 'Ohne Zertifikat · Zuletzt gesehen: noch nie$'), je(v, OHNE, false, NIE, false)], [new RegExp(p + 'Ohne Zertifikat · Zuletzt gesehen: (.+)$'), je(v, OHNE, false, SEIT, true)],
      [new RegExp(p + 'Prüfcode: (\\S+) · Angefragt: (.+)$'), je(v, CODE, true, AM, true)], [new RegExp(p + 'Ohne Zertifikat · Angefragt: (.+)$'), je(v, OHNE, false, AM, true)]);
  });
  regeln.concat([
    [/^Prüfcode: (\S+)$/, {en: 'Check code: $1', fr: 'Code de contrôle : $1', es: 'Código de control: $1', pt: 'Código de controlo: $1'}],
    [/^(.+) an Kasse (\S+)$/, {en: '$1 at register $2', fr: '$1 à la caisse $2', es: '$1 en la caja $2', pt: '$1 na caixa $2'}],
    [/^Das bisherige Gerät an Kasse (\S+) verliert dann den Zugang: (.+)$/, {en: 'The previous device at register $1 then loses access: $2', fr: 'L’appareil actuel de la caisse $1 perd alors l’accès : $2', es: 'El dispositivo anterior de la caja $1 pierde entonces el acceso: $2', pt: 'O dispositivo anterior da caixa $1 perde então o acesso: $2'}],
    [/^Diese Geräte haben noch kein Zertifikat und verlieren den Zugang: (.+)$/, {en: 'These devices have no certificate yet and lose access: $1', fr: 'Ces appareils n’ont pas encore de certificat et perdent l’accès : $1', es: 'Estos dispositivos aún no tienen certificado y pierden el acceso: $1', pt: 'Estes dispositivos ainda não têm certificado e perdem o acesso: $1'}],
    [/^Jedes Gerät hat ein eigenes Zertifikat und ist im ERP fest mit einer Kasse verbunden\. Diese Kasse ist (\S+)\. Ein verlorenes Gerät bitte sofort sperren\.$/, {en: 'Each device has its own certificate and is tied to one register in the ERP. This register is $1. Please lock a lost device at once.', fr: 'Chaque appareil a son propre certificat et est lié à une caisse dans l’ERP. Cette caisse est $1. Veuillez bloquer immédiatement un appareil perdu.', es: 'Cada dispositivo tiene su propio certificado y está vinculado a una caja en el ERP. Esta caja es $1. Bloquee enseguida un dispositivo perdido.', pt: 'Cada dispositivo tem o seu próprio certificado e está ligado a uma caixa no ERP. Esta caixa é $1. Bloqueie de imediato um dispositivo perdido.'}]
  ]).reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.48 / neutral v1.80: Karten- und PayPal-Zahlung an der verbundenen Kasse von Hand bestätigen
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Betrag am Kartenterminal eingeben, der Kunde zahlt dort', 'Enter the amount on the card terminal; the customer pays there', 'Saisir le montant sur le terminal, le client y paie', 'Introduzca el importe en el terminal; el cliente paga allí', 'Introduza o montante no terminal; o cliente paga aí'],
    ['Gutschrift am Kartenterminal auslösen', 'Trigger the refund on the card terminal', 'Déclencher le remboursement sur le terminal', 'Realice el abono en el terminal', 'Efetue o reembolso no terminal'],
    ['Terminal zeigt „Zahlung genehmigt“', 'Terminal shows “Payment approved”', 'Le terminal affiche « Paiement autorisé »', 'El terminal muestra «Pago autorizado»', 'O terminal mostra «Pagamento aprovado»'],
    ['Terminal zeigt „Gutschrift erfolgt“', 'Terminal shows “Refund completed”', 'Le terminal affiche « Remboursement effectué »', 'El terminal muestra «Abono realizado»', 'O terminal mostra «Reembolso efetuado»'],
    ['Zahlung am Terminal genehmigt', 'Payment approved on terminal', 'Paiement autorisé sur le terminal', 'Pago autorizado en el terminal', 'Pagamento aprovado no terminal'],
    ['Gutschrift am Terminal erfolgt', 'Refund completed on terminal', 'Remboursement effectué sur le terminal', 'Abono realizado en el terminal', 'Reembolso efetuado no terminal'],
    ['Von Hand bestätigt – jetzt abschließen.', 'Confirmed by hand – complete now.', 'Confirmé manuellement – finalisez maintenant.', 'Confirmado a mano: finalice ahora.', 'Confirmado manualmente – conclua agora.'],
    ['PayPal-Zahlung prüfen', 'Check PayPal payment', 'Vérifier le paiement PayPal', 'Comprobar pago con PayPal', 'Verificar pagamento PayPal'],
    ['Die Kasse ist nicht mit PayPal verbunden. Bitte den Eingang im PayPal-Händlerkonto prüfen und erst dann bestätigen.', 'The register is not connected to PayPal. Please check the payment in the PayPal merchant account and only then confirm.', 'La caisse n’est pas reliée à PayPal. Vérifiez la réception dans le compte marchand PayPal avant de confirmer.', 'La caja no está conectada con PayPal. Compruebe el ingreso en la cuenta de comercio de PayPal y confirme solo después.', 'A caixa não está ligada ao PayPal. Verifique a receção na conta comercial PayPal e só depois confirme.'],
    ['Zahlung ist eingegangen', 'Payment has been received', 'Le paiement est reçu', 'El pago ha llegado', 'O pagamento foi recebido'],
    ['Für eine Rechnung fehlen Angaben zur Firma. Bitte Anschrift und Steuernummer oder USt-IdNr. unter Einstellungen › Firma eintragen oder eine andere Zahlungsart wählen.', 'Company details for an invoice are missing. Please enter the address and tax number or VAT ID under Settings › Company, or choose another payment method.', 'Des informations sur l’entreprise manquent pour la facture. Saisissez l’adresse et le numéro fiscal ou le n° de TVA sous Paramètres › Entreprise, ou choisissez un autre mode de paiement.', 'Faltan datos de la empresa para la factura. Introduzca la dirección y el número fiscal o NIF-IVA en Ajustes › Empresa, o elija otra forma de pago.', 'Faltam dados da empresa para a fatura. Introduza a morada e o número fiscal ou NIF-IVA em Definições › Empresa, ou escolha outro meio de pagamento.'],
    // Lücken an der verbundenen Kasse
    ['Mahnung fällig', 'Reminder due', 'Relance à envoyer', 'Reclamación pendiente', 'Cobrança pendente'],
    ['· fällig', '· due', '· échéance', '· vence', '· vence'],
    ['Ohne Zertifikat', 'No certificate', 'Sans certificat', 'Sin certificado', 'Sem certificado'],
    ['erstes Gerät', 'first device', 'premier appareil', 'primer dispositivo', 'primeiro dispositivo'],
    ['Kunde zahlt (€ brutto)', 'Customer pays (€ gross)', 'Le client paie (€ TTC)', 'El cliente paga (€ bruto)', 'O cliente paga (€ bruto)'],
    ['PNG oder JPEG, höchstens 300 KB', 'PNG or JPEG, 300 KB at most', 'PNG ou JPEG, 300 Ko maximum', 'PNG o JPEG, máximo 300 KB', 'PNG ou JPEG, no máximo 300 KB'],
    ['Newsticker im Dashboard und Einstellung der n8n-Quelle.', 'News ticker on the dashboard and setting of the n8n source.', 'Fil d’actualités sur le tableau de bord et réglage de la source n8n.', 'Noticias en el panel y ajuste de la fuente n8n.', 'Notícias no painel e definição da fonte n8n.'],
    ['Eingangsrechnungen in der OP-Liste sehen', 'See supplier invoices in the open items list', 'Voir les factures fournisseurs dans les postes ouverts', 'Ver facturas de proveedores en la lista de partidas abiertas', 'Ver faturas de fornecedores na lista de valores em aberto'],
    ['Je Wochentag, z. B. „9–18 Uhr“, mit Mittagspause „9–13, 14–18 Uhr“ oder „geschlossen“. Für Bestellbelege, Abholscheine und den Dokumentfuß.', 'Per weekday, e.g. “9–18 Uhr”, with a lunch break “9–13, 14–18 Uhr” or “geschlossen” (closed). Used on order slips, pick-up slips and the document footer.', 'Par jour, p. ex. « 9–18 Uhr », avec pause « 9–13, 14–18 Uhr » ou « geschlossen » (fermé). Pour les bons de commande, bons de retrait et le pied des documents.', 'Por día, p. ej. «9–18 Uhr», con pausa «9–13, 14–18 Uhr» o «geschlossen» (cerrado). Para comprobantes de pedido, de recogida y el pie de los documentos.', 'Por dia, p. ex. «9–18 Uhr», com pausa «9–13, 14–18 Uhr» ou «geschlossen» (fechado). Para talões de encomenda, de levantamento e o rodapé dos documentos.'],
    ['Sondertage – eine Zeile je Tag, z. B. „24.12. 9–12 Uhr“ (ohne Jahr: jedes Jahr) oder „31.12.2026 geschlossen“', 'Special days – one line per day, e.g. “24.12. 9–12 Uhr” (no year: every year) or “31.12.2026 geschlossen”', 'Jours spéciaux – une ligne par jour, p. ex. « 24.12. 9–12 Uhr » (sans année : chaque année) ou « 31.12.2026 geschlossen »', 'Días especiales: una línea por día, p. ej. «24.12. 9–12 Uhr» (sin año: cada año) o «31.12.2026 geschlossen»', 'Dias especiais – uma linha por dia, p. ex. «24.12. 9–12 Uhr» (sem ano: todos os anos) ou «31.12.2026 geschlossen»']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  if (!I.muster) return;
  // Zeilen mit „ · “ übersetzt die Kasse Stück für Stück, darum je Stück ein Muster
  [
    [/^Zertifikat gültig bis (\S+)$/, {en: 'Certificate valid until $1', fr: 'Certificat valable jusqu’au $1', es: 'Certificado válido hasta $1', pt: 'Certificado válido até $1'}],
    [/^Angefragt: (.+)$/, {en: 'Requested: $1', fr: 'Demandé : $1', es: 'Solicitado: $1', pt: 'Pedido: $1'}],
    [/^Kunde zahlt (.+ €)$/, {en: 'Customer pays $1', fr: 'Le client paie $1', es: 'El cliente paga $1', pt: 'O cliente paga $1'}],
    [/^uns kostet (.+ €) brutto$/, {en: 'costs us $1 gross', fr: 'nous coûte $1 TTC', es: 'nos cuesta $1 bruto', pt: 'custa-nos $1 bruto'}],
    [/^Aufschlag (.+ €)$/, {en: 'markup $1', fr: 'marge $1', es: 'recargo $1', pt: 'margem $1'}],
    [/^Zuschuss (.+ €)$/, {en: 'subsidy $1', fr: 'subvention $1', es: 'subvención $1', pt: 'comparticipação $1'}]
  ].reverse().forEach(function (m) { I.muster.unshift(m); });
})();

// Kanu v13.50 / neutral v1.82: Apple-Look, neue Menüsortierung, gruppierte Einstellungen
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Mehr', 'More', 'Plus', 'Más', 'Mais'],
    ['Betrieb', 'Business', 'Entreprise', 'Empresa', 'Empresa'],
    ['Team & Zugang', 'Team & access', 'Équipe & accès', 'Equipo y acceso', 'Equipa e acesso'],
    ['Kasse & Belege', 'Checkout & receipts', 'Caisse & documents', 'Caja y documentos', 'Caixa e documentos'],
    ['Geräte', 'Devices', 'Appareils', 'Dispositivos', 'Dispositivos'],
    ['Versand & Service', 'Shipping & service', 'Expédition & service', 'Envíos y servicio', 'Envios e assistência'],
    ['Verbindungen', 'Connections', 'Connexions', 'Conexiones', 'Ligações'],
    ['Darstellung & Hilfe', 'Appearance & help', 'Affichage & aide', 'Apariencia y ayuda', 'Apresentação e ajuda'],
    ['Weitere', 'Other', 'Autres', 'Otros', 'Outros'],
    ['Lagerorte, Regale und Meldebestände', 'Storage locations, shelves and reorder levels', 'Emplacements, étagères et seuils de réapprovisionnement', 'Ubicaciones, estanterías y existencias mínimas', 'Locais, prateleiras e stocks mínimos'],
    ['Arbeitspreise, Schritte und Vorlagen', 'Labour prices, steps and templates', 'Tarifs de main-d’œuvre, étapes et modèles', 'Precios de trabajo, pasos y plantillas', 'Preços de mão de obra, passos e modelos'],
    ['XRechnung und ZUGFeRD', 'XRechnung and ZUGFeRD', 'XRechnung et ZUGFeRD', 'XRechnung y ZUGFeRD', 'XRechnung e ZUGFeRD'],
    ['Alles, was für diesen Betrieb und dieses Gerät gilt.', 'Everything that applies to this business and this device.', 'Tout ce qui concerne cette entreprise et cet appareil.', 'Todo lo que se aplica a esta empresa y a este dispositivo.', 'Tudo o que se aplica a esta empresa e a este dispositivo.'],
    ['Warenkorb öffnen', 'Open cart', 'Ouvrir le panier', 'Abrir cesta', 'Abrir cesto']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
})();

// Kanu v13.51 / neutral v1.83
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  if (I.dict['Geräte']) I.dict['Geräte'].pt = 'Equipamentos';
  if (!I.dict['Einrichtungsassistent']) I.dict['Einrichtungsassistent'] = {en: 'Setup assistant', fr: 'Assistant de configuration', es: 'Asistente de configuración', pt: 'Assistente de configuração'};
})();

// Kanu v13.52 / neutral v1.84 – gesperrtes Gerät
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Dieses Gerät wurde gesperrt', 'This device has been locked', 'Cet appareil a été bloqué', 'Este dispositivo ha sido bloqueado', 'Este dispositivo foi bloqueado'],
    ['Dieses Gerät wurde gesperrt. Bitte an einen Admin wenden.', 'This device has been locked. Please contact an admin.', 'Cet appareil a été bloqué. Veuillez contacter un admin.', 'Este dispositivo ha sido bloqueado. Contacte con un admin.', 'Este dispositivo foi bloqueado. Contacte um admin.']
  ].forEach(function (z) { I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
})();

// Kanu v13.53 / neutral v1.85: Wetter als Modul, Wetterdienst selbst anbinden
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict) return;
  [
    ['Wetter', 'Weather', 'Météo', 'Tiempo', 'Meteorologia'],
    ['Wetter im Kalender und im Dashboard, kostenlos. Den Wetterdienst bindet der Betrieb selbst an (Einstellungen › Lagerorte & Standorte).', 'Weather in the calendar and on the dashboard, free of charge. The business connects the weather service itself (Settings › Storage locations & sites).', 'Météo dans le calendrier et le tableau de bord, gratuit. L’entreprise connecte elle-même le service météo (Paramètres › Emplacements & sites).', 'Tiempo en el calendario y en el panel, gratuito. La empresa conecta ella misma el servicio meteorológico (Ajustes › Ubicaciones y sedes).', 'Meteorologia no calendário e no painel, gratuita. A própria empresa liga o serviço meteorológico (Definições › Localizações e locais).'],
    ['Wetterdienst', 'Weather service', 'Service météo', 'Servicio meteorológico', 'Serviço meteorológico'],
    ['Kein Dienst', 'No service', 'Aucun service', 'Sin servicio', 'Sem serviço'],
    ['Open-Meteo kostenlos', 'Open-Meteo free', 'Open-Meteo gratuit', 'Open-Meteo gratuito', 'Open-Meteo gratuito'],
    ['Open-Meteo mit Vertrag', 'Open-Meteo with contract', 'Open-Meteo avec contrat', 'Open-Meteo con contrato', 'Open-Meteo com contrato'],
    ['Ohne Wetterdienst ruft die Kasse kein Wetter ab.', 'Without a weather service the till does not fetch any weather.', 'Sans service météo, la caisse ne récupère aucune météo.', 'Sin servicio meteorológico, la caja no consulta el tiempo.', 'Sem serviço meteorológico, a caixa não obtém a meteorologia.'],
    ['Ohne Schlüssel. Laut Open-Meteo nur für nicht gewerbliche Nutzung, zum Beispiel zum Ausprobieren.', 'No key needed. According to Open-Meteo for non-commercial use only, for example to try it out.', 'Sans clé. Selon Open-Meteo, uniquement pour un usage non commercial, par exemple pour essayer.', 'Sin clave. Según Open-Meteo, solo para uso no comercial, por ejemplo para probarlo.', 'Sem chave. Segundo a Open-Meteo, apenas para uso não comercial, por exemplo para experimentar.'],
    ['Vertrag bei open-meteo.com abschließen und den API-Schlüssel hier eintragen. Er bleibt an dieser Kasse gespeichert, jede Kasse braucht ihn einmal.', 'Sign up at open-meteo.com and enter the API key here. It stays stored on this till; every till needs it once.', 'Souscrivez un contrat sur open-meteo.com et saisissez la clé API ici. Elle reste enregistrée sur cette caisse ; chaque caisse en a besoin une fois.', 'Contrate el servicio en open-meteo.com e introduzca aquí la clave API. Se guarda en esta caja; cada caja la necesita una vez.', 'Subscreva em open-meteo.com e introduza aqui a chave API. Fica guardada nesta caixa; cada caixa precisa dela uma vez.'],
    ['API-Schlüssel', 'API key', 'Clé API', 'Clave API', 'Chave API'],
    ['API-Schlüssel fehlt an dieser Kasse.', 'API key missing on this till.', 'Clé API manquante sur cette caisse.', 'Falta la clave API en esta caja.', 'Falta a chave API nesta caixa.'],
    ['Kein Wetterdienst angebunden.', 'No weather service connected.', 'Aucun service météo connecté.', 'Ningún servicio meteorológico conectado.', 'Nenhum serviço meteorológico ligado.'],
    ['Bitte zuerst den Wetterdienst anbinden.', 'Please connect the weather service first.', 'Veuillez d’abord connecter le service météo.', 'Conecte primero el servicio meteorológico.', 'Ligue primeiro o serviço meteorológico.'],
    ['Wetter gerade nicht abrufbar (API-Schlüssel prüfen)', 'Weather currently unavailable (check API key)', 'Météo indisponible (vérifier la clé API)', 'Tiempo no disponible (comprobar la clave API)', 'Meteorologia indisponível (verificar a chave API)'],
    ['Immer an (Kern = ERP und Rechnungen): Kunden, Artikel, Angebote, Kundenbestellungen, Rechnungen (auch ohne Kasse), Journal, Dashboard und Kalender.', 'Always on (core = ERP and invoices): customers, products, quotes, customer orders, invoices (even without a till), journal, dashboard and calendar.', 'Toujours actifs (noyau = ERP et factures) : clients, articles, devis, commandes clients, factures (même sans caisse), journal, tableau de bord et calendrier.', 'Siempre activos (núcleo = ERP y facturas): clientes, artículos, presupuestos, pedidos, facturas (incluso sin caja), diario, panel y calendario.', 'Sempre ativos (núcleo = ERP e faturas): clientes, artigos, orçamentos, encomendas, faturas (mesmo sem caixa), diário, painel e calendário.']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
})();

// Kanu v13.56: Ausführungen in Kachel, Artikelliste und Bestand: „Paddellänge 207,5–217,5 cm“, „Schaft (4)“
(function () {
  var I = window.ZYKOL_I18N; if (!I || !I.dict || !I.muster) return;
  [
    ['Größe', 'Size', 'Taille', 'Talla', 'Tamanho'],
    ['Schuhgröße', 'Shoe size', 'Pointure', 'Número de calzado', 'Número do calçado'],
    ['Rumpfgröße', 'Hull size', 'Taille de coque', 'Tamaño de casco', 'Tamanho do casco'],
    ['Blattfläche', 'Blade area', 'Surface de pale', 'Superficie de hoja', 'Área da pá'],
    ['Paddellänge', 'Paddle length', 'Longueur de pagaie', 'Longitud de pala', 'Comprimento da pagaia'],
    ['Westengröße', 'Vest size', 'Taille de gilet', 'Talla de chaleco', 'Tamanho do colete']
  ].forEach(function (z) { if (!I.dict[z[0]]) I.dict[z[0]] = {en: z[1], fr: z[2], es: z[3], pt: z[4]}; });
  I.muster.push([/^(\D+) (\d+(?:,\d+)?–\d+(?:,\d+)? (?:cm²|cm|mm|m))$/, {en: '§1 $2', fr: '§1 $2', es: '§1 $2', pt: '§1 $2'}]);
  I.muster.push([/^(Farbe|Größe|Schuhgröße|Rumpfgröße|Westengröße|Blattfläche|Paddellänge|Schaft) \((\d+)\)$/, {en: '§1 ($2)', fr: '§1 ($2)', es: '§1 ($2)', pt: '§1 ($2)'}]);
})();
