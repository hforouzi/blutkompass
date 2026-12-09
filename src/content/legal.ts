import type {Locale,Page} from '../i18n';
type Section=[string,string];
const content:Record<Locale,Record<'privacy'|'impressum',Section[]>>={
de:{
privacy:[
['Verantwortliche Stelle und Kontakt','[RECHTLICH VERANTWORTLICHE FIRMA, VOLLSTÄNDIGE ANSCHRIFT, E-MAIL, GGF. DATENSCHUTZBEAUFTRAGTE/R ERGÄNZEN]. Die Markenbezeichnung Warnke Vitalstoffe identifiziert allein noch nicht die verantwortliche juristische Person.'],
['Geltungsbereich: Website und mobile App','Diese Information betrifft die Website blutkompass.com und die App BlutKompass. Diese statische Informationswebsite verarbeitet keine hochgeladenen Laborberichte und verwendet nach aktuellem Stand keine eingebetteten Tracker oder YouTube-Videos. Beim Aufruf können IP-Adresse, Zeitpunkt, User-Agent und URL in Server- und Sicherheitsprotokollen verarbeitet werden. Hostinganbieter, Rechtsgrundlage und Löschfristen: [SERVERKONFIGURATION PRÜFEN].'],
['Welche Gesundheitsdaten verarbeitet die App?','Bei freiwilliger Auswahl eines Fotos, Bildes oder PDF-Laborberichts können die Datei, erkannte Laborwerte, Referenzbereiche, Dokumenttext und im Dokument enthaltene personenbezogene Angaben (z. B. Name, Geburtsdatum) zur Extraktion und KI-gestützten Erläuterung übertragen werden. Gesundheitliche Informationen sind besondere Kategorien personenbezogener Daten gemäß Art. 9 DSGVO. Vor dem Upload sollten nicht benötigte identifizierende Angaben entfernt werden.'],
['Zwecke und Rechtsgrundlagen','Die Übertragung dient der Texterkennung, Aufbereitung von Laborwerten sowie der Erstellung verständlicher Erläuterungen und gegebenenfalls allgemeiner Supplementierungshinweise. Nach dem iOS-Prüfbericht verlangt die App vor der externen AI-Verarbeitung eine ausdrückliche Entscheidung (Zustimmen / Ablehnen). Bei Ablehnung soll die manuelle Eingabe ohne KI möglich bleiben; eine Einwilligung gilt nur für die Sitzung und kann widerrufen werden. Die konkreten Rechtsgrundlagen nach Art. 6 und 9 DSGVO und deren Umsetzung für alle API-Pfade sind noch rechtlich und technisch zu bestätigen.'],
['Empfänger und KI-Dienstleister','Im aktuellen Bericht zur iOS-Korrektur werden Lovable, OpenAI (Modellbezeichnung GPT-6 Astra) und Microsoft Azure AI Foundry als beteiligte Dienste im Einwilligungsdialog genannt. Ob, in welcher Rolle und in welchen Regionen diese Anbieter oder Unterauftragnehmer tatsächlich Daten erhalten, ist durch produktive Konfiguration, Datenverarbeitungsverträge und Infrastrukturprotokolle zu verifizieren. Es können Übermittlungen in die USA stattfinden. Es werden nur die für die angeforderte Funktion notwendigen Daten übermittelt, soweit dies technisch verifiziert ist; die tatsächliche Datenminimierung ist noch zu prüfen.'],
['Speicherung und Löschfristen – kein Versprechen von Nullspeicherung','Die App ist nach dem technischen Prüfbericht nicht dafür ausgelegt, neue Laborberichte dauerhaft lokal zu speichern. Dennoch können Dienstleister und Server Daten und Protokolle speichern. Der Prüfbericht nennt für Lovable eine mögliche Aufbewahrung von Anfragen bis zu 180 Tagen abhängig von einer noch ungeprüften Logging-Einstellung und für OpenAI bis zu 30 Tage. Dies sind nicht abschließend bestätigte, dienst- und vertragsabhängige Grenzen; tatsächliche Fristen für Azure, Server-Logs, Backups, Fehlerberichte und Löschverfahren sind [ZU PRÜFEN]. Aus älteren App-Versionen könnten außerdem Berichtsdaten in vorhandenen Datenbanktabellen bestehen. Deshalb wäre die Aussage „keine Speicherung“ nicht zutreffend.'],
['Einwilligung, Ablehnung und Widerruf','Vor dem Senden personenbezogener Gesundheitsinformationen an Dritte muss die App Empfänger, Datenkategorien, Zwecke und wesentliche Speicher-/Transferinformationen verständlich zeigen und eine ausdrückliche Entscheidung verlangen. Eine Ablehnung darf nicht zu einer Übermittlung führen. Nach dem iOS-Prüfbericht kann die Einwilligung während der Sitzung widerrufen werden; die technische Wirksamkeit auf allen Wegen muss vor der Veröffentlichung geprüft werden. Der Widerruf kann bereits erfolgte rechtmäßige Verarbeitung nicht rückwirkend ungeschehen machen.'],
['YouTube und Videoinhalte','Die mobile App kann YouTube-Inhalte enthalten. Beim Abruf können Verbindungs- und Nutzungsdaten an Google/YouTube übertragen werden. Einwilligungssteuerung, konkrete Empfänger, Cookies und Drittlandübermittlungen sind [ZU PRÜFEN]. Diese Informationswebsite bindet keine YouTube-Player ein.'],
['Support und Betroffenenrechte','Wenn du den Support kontaktierst, können Kontaktdaten und der Inhalt deiner Nachricht verarbeitet werden. Bitte übermittle keine Gesundheitsdaten unverschlüsselt per E-Mail. Nach Maßgabe der DSGVO können Betroffene Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Widerruf einer Einwilligung verlangen und sich bei der zuständigen Datenschutzaufsicht beschweren. Kontaktkanal, zuständige Behörde und Speicherfristen: [VERIFIZIEREN UND ERGÄNZEN].'],
['Stand und Prüfstatus','Stand: Dezember 2026. Diese Fassung ist ein technischer Überarbeitungsentwurf nach den Beanstandungen der App Review zu Build 4, nicht die abschließend rechtlich freigegebene Datenschutzerklärung. Veröffentlichung als verbindliche Datenschutzerklärung erst nach Bestätigung von Verantwortlichem, AV-Verträgen, Speicherfristen, Empfängern, tatsächlichen AI-Routen und Datenschutzprüfung.']
],
impressum:[
['Angaben gemäß § 5 DDG','[VOLLSTÄNDIGE FIRMIERUNG] · [STRASSE, HAUSNUMMER] · [POSTLEITZAHL, ORT, LAND]'],
['Vertretung und Kontakt','Vertretungsberechtigte Person: [ERGÄNZEN]. E-Mail: [RECHTSKONTAKT]. Telefon: [TELEFON].'],
['Registerangaben','Registergericht und Registernummer: [FALLS ERFORDERLICH]. USt-ID: [FALLS VORHANDEN].'],
['Verantwortlichkeit','Markenname und rechtlich verantwortliche Betreiberorganisation sind nicht automatisch identisch. Die Angaben müssen vor öffentlicher Freigabe überprüft werden.']
]},
en:{
privacy:[
['Controller and contact','[VERIFY LEGAL CONTROLLER, REGISTERED ADDRESS, EMAIL AND DATA PROTECTION CONTACT]. The Warnke Vitalstoffe brand does not by itself establish the legal controller.'],
['Website and app scope','This notice concerns blutkompass.com and the BlutKompass mobile app. The static website does not support lab-report uploads. Standard server logs may contain IP addresses, request times and URLs. [VERIFY HOSTING, LOG RETENTION AND LEGAL BASIS].'],
['Personal and health data','When users choose a photo, image or PDF lab report, files, extracted laboratory values and any names or other identifiers contained in the document may be transmitted for extraction and AI-assisted explanations. These can be sensitive health data. Remove unnecessary identifying details before upload.'],
['Purpose and choice','The intended processing covers report extraction, lab explanations and possible general supplement information. The iOS remediation report states that AI consent requires a clear Accept or Decline choice before transmission, with manual entry possible after declining and withdrawal for the session. [VERIFY LEGAL BASIS AND FULL API ENFORCEMENT].'],
['Recipients and AI services','The iOS remediation report names Lovable, OpenAI (GPT-6 Astra) and Microsoft Azure AI Foundry in the consent screen. Their exact production roles, actual recipients, processing regions and subprocessors remain to be verified against system configuration and contracts. Transfers to the US may occur.'],
['Storage and retention','No promise of zero data storage is made. The technical report indicates possible Lovable request retention up to 180 days depending on unverified logging settings and OpenAI retention up to 30 days, subject to configuration and contracts. Actual Azure, server log, backup, diagnostic and deletion periods remain [UNVERIFIED]. Older database records might persist from previous versions.'],
['Consent and withdrawal','The iOS remediation design requires clear details about recipients and data categories, explicit choice before third-party AI transmission and a way to withdraw session consent. Rejecting should prevent AI uploads. These controls need end-to-end verification across all requests.'],
['YouTube','The app may show YouTube videos, potentially transmitting technical and usage data to Google/YouTube. Exact consent and transfer handling requires [VERIFICATION]. This informational website does not embed YouTube players.'],
['Rights and support','Applicable GDPR rights can include access, correction, erasure, restriction, portability, objection, withdrawal of consent and complaints to a supervisory authority. [VERIFY PRIVACY CONTACT, AUTHORITY AND RETENTION PERIODS]. Do not send sensitive health records by unsecured email.'],
['Draft status','December 2026. This is a technical draft following App Review findings, not a legally approved final privacy policy. Do not rely on it for App Store resubmission before the outstanding facts are verified.']
],
impressum:[
['Legal operator','[LEGAL COMPANY NAME, COMPLETE POSTAL ADDRESS]'],
['Contact','Authorized representative: [CONFIRM]. Email: [CONFIRM]. Telephone: [CONFIRM].'],
['Registry','Registration authority/number and VAT details: [IF APPLICABLE].'],
['Responsibility','The product brand and legal operator are not necessarily the same organization.']
]},
es:{
privacy:[
['Responsable y contacto','[VERIFICAR EMPRESA RESPONSABLE, DIRECCIÓN, EMAIL Y CONTACTO DE PROTECCIÓN DE DATOS]. La marca Warnke Vitalstoffe no identifica por sí sola a la entidad jurídica responsable.'],
['Sitio web y aplicación','Esta información se refiere al sitio blutkompass.com y a la aplicación. La web estática no admite informes médicos. Los registros del servidor pueden incluir IP y URL. [VERIFICAR PROVEEDOR, BASE JURÍDICA Y CONSERVACIÓN].'],
['Datos de salud','Al seleccionar una foto, imagen o PDF de un informe, pueden transmitirse el archivo, valores extraídos y datos identificativos incluidos en él para extraer y explicar la información mediante IA. Se recomienda eliminar identificadores innecesarios.'],
['Finalidad y elección','La finalidad es extraer datos, explicar resultados y presentar posibles informaciones generales sobre suplementos. El informe de correcciones iOS describe aceptar o rechazar antes de enviar datos a IA, entrada manual en caso de rechazo y revocación por sesión. [VERIFICAR BASE JURÍDICA Y TODAS LAS RUTAS].'],
['Proveedores y destinatarios','El informe iOS nombra Lovable, OpenAI (GPT-6 Astra) y Microsoft Azure AI Foundry en el consentimiento. Sus funciones reales, regiones de tratamiento y subencargados siguen pendientes de verificación. Puede haber transferencias a EE. UU.'],
['Almacenamiento','No se afirma que no exista almacenamiento. El informe indica posible retención de solicitudes en Lovable de hasta 180 días según la configuración de registros aún no verificada, y en OpenAI hasta 30 días según condiciones y configuración. Los plazos reales de Azure, servidores, copias de seguridad y borrado son [PENDIENTES]. Pueden existir datos históricos.'],
['Consentimiento y revocación','La aplicación iOS debe informar sobre datos y destinatarios y solicitar permiso explícito antes de compartir datos con servicios de IA. Rechazar debe impedir la transmisión. La implementación requiere verificación integral.'],
['YouTube','Los vídeos de YouTube en la app pueden transmitir datos a Google/YouTube. Consentimiento y transferencias: [POR VERIFICAR]. Esta web no incorpora vídeos.'],
['Derechos','Según el RGPD pueden ejercerse derechos de acceso, rectificación, supresión, limitación, portabilidad, oposición y revocación, así como presentar reclamaciones. [VERIFICAR CONTACTO, AUTORIDAD Y PLAZOS].'],
['Estado del texto','Diciembre de 2026. Borrador técnico tras la revisión de Apple; no es una política de privacidad definitiva aprobada.']
],
impressum:[
['Operador legal','[EMPRESA, DIRECCIÓN POSTAL COMPLETA]'],
['Contacto','Representante: [CONFIRMAR]. Correo y teléfono: [CONFIRMAR].'],
['Registro','Registro mercantil y número fiscal: [SI CORRESPONDE].'],
['Responsabilidad','La marca comercial no determina necesariamente la entidad jurídica responsable.']
]}
};
export const legalSections=(locale:Locale,page:Page):Section[]=>page==='privacy'||page==='impressum'?content[locale][page]:[];
