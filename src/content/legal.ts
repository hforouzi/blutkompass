import type {Locale,Page} from '../i18n';
type Section=[string,string];
const content:Record<Locale,Record<'privacy'|'impressum',Section[]>>={
de:{
privacy:[
['Verantwortliche Stelle','[VERANTWORTLICHE FIRMA, VOLLSTÄNDIGE ANSCHRIFT UND DATENSCHUTZKONTAKT ERGÄNZEN]'],
['Diese Informationswebsite','Diese statische Website bietet Informationen über die App, ohne Nutzerkonto oder Upload-Funktion. Der Webserver verarbeitet technisch notwendige Verbindungsdaten wie IP-Adresse und angefragte Dateien. Server-Logs, Rechtsgrundlage und Löschfristen: [PRÜFEN UND ERGÄNZEN].'],
['Gesundheitsdaten in der App','Die App kann Bilder und PDF-Laborberichte für KI-gestützte Erklärungen verarbeiten. Solche Dokumente können Gesundheitsdaten nach Artikel 9 DSGVO enthalten. Rechtsgrundlagen, Empfänger, Speicherorte und Löschfristen: [TECHNISCH UND RECHTLICH PRÜFEN].'],
['KI-Dienstleister und internationale Übermittlung','Modellanbieter, Auftragsverarbeitung, Unterauftragsverarbeiter, mögliche Drittlandübermittlungen und Modelltraining: [PRÜFEN].'],
['YouTube','Die App kann YouTube-Inhalte anzeigen. Bei der Nutzung können technische Informationen und Interaktionen an Google/YouTube übertragen werden. Empfänger, Einwilligungen und Rechtsgrundlagen: [PRÜFEN]. Auf dieser Informationswebsite werden keine YouTube-Videos eingebettet.'],
['Support und Betroffenenrechte','Bei einer Kontaktaufnahme werden Absenderadresse und Nachricht verarbeitet. Ansprechpartner, Fristen und Rechtsgrundlagen: [ERGÄNZEN]. Nach Maßgabe der DSGVO können Betroffene Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch verlangen sowie Einwilligungen widerrufen und sich bei einer Datenschutzaufsicht beschweren.']
],
impressum:[
['Angaben gemäß § 5 DDG','[VOLLSTÄNDIGE FIRMIERUNG] · [STRASSE, HAUSNUMMER] · [POSTLEITZAHL, ORT, LAND]'],
['Vertretung und Kontakt','Vertretungsberechtigte Person: [ERGÄNZEN]. E-Mail: [RECHTSKONTAKT]. Telefon: [TELEFON].'],
['Registerangaben','Registergericht und Registernummer: [FALLS ERFORDERLICH]. USt-ID: [FALLS VORHANDEN].'],
['Verantwortlichkeit','Markenname und rechtlich verantwortliche Betreiberorganisation sind nicht automatisch identisch. Die Angaben müssen vor öffentlicher Freigabe überprüft werden.']
]},
en:{
privacy:[
['Controller','[CONFIRM LEGAL OPERATOR, POSTAL ADDRESS AND DATA PRIVACY CONTACT]'],
['This information website','The static website does not support lab-report uploads or user accounts. The web server may process connection data, including IP addresses. Hosting, logs and retention: [VERIFY].'],
['Health data in the app','The app may process photos and PDF laboratory reports with AI assistance. Such data may be sensitive health information. Legal basis, processors, locations and retention: [VERIFY].'],
['AI providers','Model providers, processors, international transfers and training terms: [VERIFY].'],
['YouTube','The app may display YouTube videos, resulting in technical and interaction data transfers. Recipients, consent and legal basis: [VERIFY]. This website does not embed YouTube players.'],
['Contact and rights','Support requests may contain sender details and messages. Contact and retention: [CONFIRM]. Applicable GDPR rights can include access, correction, erasure, restriction, portability, objection and complaints to supervisory authorities.']
],
impressum:[
['Legal operator','[LEGAL COMPANY NAME, COMPLETE POSTAL ADDRESS]'],
['Contact','Authorized representative: [CONFIRM]. Email: [CONFIRM]. Telephone: [CONFIRM].'],
['Registry','Registration authority/number and VAT details: [IF APPLICABLE].'],
['Responsibility','The product brand and legal operator are not necessarily the same organization.']
]},
es:{
privacy:[
['Responsable','[CONFIRMAR EMPRESA, DIRECCIÓN COMPLETA Y CONTACTO DE PRIVACIDAD]'],
['Este sitio informativo','El sitio estático no permite subir informes ni crear cuentas. El servidor puede procesar datos técnicos como la dirección IP. Registros y plazos: [VERIFICAR].'],
['Datos de salud en la aplicación','La aplicación puede procesar fotos e informes PDF con ayuda de IA. Bases jurídicas, proveedores, ubicaciones y conservación: [VERIFICAR].'],
['Proveedores de IA','Proveedores, encargados y posibles transferencias internacionales: [VERIFICAR].'],
['YouTube','La aplicación puede mostrar vídeos de YouTube que transmiten datos técnicos. Consentimiento y bases jurídicas: [VERIFICAR]. El sitio informativo no incorpora reproductores.'],
['Contacto y derechos','Las solicitudes de ayuda pueden incluir datos de contacto. Plazos y responsables: [CONFIRMAR]. Según el RGPD pueden ejercerse derechos de acceso, rectificación, supresión y otros.']
],
impressum:[
['Operador legal','[EMPRESA, DIRECCIÓN POSTAL COMPLETA]'],
['Contacto','Representante: [CONFIRMAR]. Correo y teléfono: [CONFIRMAR].'],
['Registro','Registro mercantil y número fiscal: [SI CORRESPONDE].'],
['Responsabilidad','La marca comercial no determina necesariamente la entidad jurídica responsable.']
]}
};
export const legalSections=(locale:Locale,page:Page):Section[]=>page==='privacy'||page==='impressum'?content[locale][page]:[];
