export const locales=['de','en','es'] as const;
export type Locale=typeof locales[number];
export const pages=['','features','download','support','privacy','impressum'] as const;
export type Page=typeof pages[number];
export const href=(locale:Locale,page:Page='')=>`${locale==='de'?'/':`/${locale}/`}${page?page+'/':''}`;
const de={
 nav:['Funktionen','Ablauf','Datenschutz','Support','FAQ'],
 pageNames:['Startseite','Funktionen','Download','Support','Datenschutz','Impressum'],
 descriptions:['BlutKompass erklärt Laborwerte verständlich. Entdecke die App von Warnke Vitalstoffe.','BlutKompass: Laborberichte, KI-gestützte Erläuterungen und medizinische Hinweise.','BlutKompass für iOS und Android: offizielle Store-Links nach öffentlicher Freigabe.','Hilfe und Fragen zu BlutKompass.','Datenschutzhinweise für Website und BlutKompass App. Entwurf zur Prüfung.','Rechtliche Anbieterangaben zu BlutKompass. Entwurf.'],
 skip:'Zum Inhalt springen',menu:'Menü',close:'Menü schließen',language:'Sprache',download:'App entdecken',
 eyebrow:'BlutKompass · Warnke Vitalstoffe',hero:['Deine Blutwerte.','Einfach erklärt.'],
 intro:'Laborberichte verstehen statt rätseln: BlutKompass unterstützt dich mit verständlichen, KI-gestützten Erklärungen zu deinen Werten.',
 explore:'Funktionen entdecken',reassurance:'Information statt Diagnose. Deine Gesundheit verdient Klarheit.',
 artwork:'Originale Warnki-Markenillustration · kein App-Screenshot',
 ribbon:['Laborwerte verstehen','Einfach und mobil','Wissen für das Arztgespräch'],
 featureKicker:'Einfach. Verständlich. Mobil.',featureTitle:'Alles Wichtige zu deinem Laborbericht.',
 featureIntro:'BlutKompass unterstützt dich bei der Einordnung medizinischer Begriffe – ohne ärztliche Beratung zu ersetzen.',
 features:[
 ['Bericht','Laborbericht hinzufügen','Fotografiere einen Bericht oder wähle ein Bild beziehungsweise PDF aus.'],
 ['KI-Erklärung','Kompliziertes verständlich machen','Erhalte verständliche Erklärungen zu erkannten Laborparametern. KI kann sich irren.'],
 ['Laborwerte','Werte übersichtlich aufbereiten','Sieh Laborparameter strukturiert und bereite Fragen für medizinisches Fachpersonal vor.'],
 ['Verständnis','Mehr Sicherheit im Gespräch','Lerne allgemeine Begriffe kennen, ohne individuelle Diagnosen zu erhalten.'],
 ['Warnki','Freundlich begleitet','Warnki begleitet dich durch die App und hilft dir beim Einstieg.'],
 ['Verantwortung','Gesundheit bewusst angehen','Bei Auffälligkeiten, Symptomen oder Fragen wende dich an qualifiziertes Fachpersonal.']
 ],
 howKicker:'So funktioniert es',howTitle:'Drei Schritte. Mehr Überblick.',
 steps:[['Bericht auswählen','Foto aufnehmen oder ein Bild bzw. PDF auswählen.'],['Werte erklären lassen','Erkannte Werte werden mit KI-Unterstützung verständlich beschrieben.'],['Gut vorbereitet sein','Nutze die Erklärungen als Ausgangspunkt für Fragen an medizinisches Fachpersonal.']],
 privacyKicker:'Deine Daten verdienen Aufmerksamkeit',privacyTitle:'Klare Informationen zum Datenschutz.',
 privacyText:'Laborberichte können sensible Gesundheitsdaten enthalten. Wir erläutern die Datenverarbeitung und die offenen Prüfungen transparent.',
 privacyItems:['Keine Analyse direkt auf dieser Informationswebsite','Keine Werbe- oder Analyse-Skripte auf dieser Website','Gesundheitsdaten in der App benötigen besondere Schutzmaßnahmen'],privacyLink:'Datenschutz lesen',
 faqTitle:'Gut zu wissen.',faqIntro:'Antworten auf häufige Fragen.',allHelp:'Alle Hilfethemen',
 ctaTitle:'BlutKompass für unterwegs.',ctaText:'Offizielle Store-Links werden nach bestätigter öffentlicher Veröffentlichung bereitgestellt.',
 unavailable:'Noch nicht öffentlich verfügbar',stores:['App Store','Google Play'],
 footerText:'Laborwerte verständlicher erklärt. Ein Angebot unter der Marke Warnke Vitalstoffe.',
 footerProduct:'Entdecken',footerLegal:'Informationen',rights:'Alle Rechte vorbehalten.',
 supportTitle:'Wie können wir dir helfen?',supportIntro:'Antworten zu Berichten, Ergebnissen und Datenschutz.',
 contactMissing:'Die Support-Kontaktadresse wird nach Bestätigung ergänzt.',
 draft:'Entwurf – rechtliche Freigabe ausstehend',draftText:'Diese Angaben sind nicht abschließend geprüft. Die öffentliche Veröffentlichung ist bis zur Freigabe gesperrt.',
 medical:'BlutKompass ersetzt keine ärztliche Diagnose, Behandlung oder medizinische Beratung. KI-Inhalte können Fehler enthalten.',
 notFound:'Diese Seite wurde nicht gefunden.',backHome:'Zur Startseite',
 faq:[['Kann die App Krankheiten diagnostizieren?','Nein. Sie dient ausschließlich der Information und Gesundheitsbildung.'],['Welche Dateien werden unterstützt?','Fotografierte Laborberichte sowie Bilder und PDF-Dateien.'],['Sind KI-Erklärungen immer richtig?','Nein. Sie können unvollständig oder fehlerhaft sein. Besprich Auffälligkeiten mit medizinischem Fachpersonal.'],['Kann ich die App schon herunterladen?','Offizielle Store-Links werden nach bestätigter Veröffentlichung ergänzt.']],
};
export type Translations=typeof de;
const en:Translations={
 nav:['Features','How it works','Privacy','Support','FAQ'],
 pageNames:['Home','Features','Download','Support','Privacy','Legal notice'],
 descriptions:['BlutKompass helps make lab results easier to understand. Learn about the Warnke Vitalstoffe app.','BlutKompass features and AI explanations.','Download information for BlutKompass on iOS and Android.','BlutKompass help and frequently asked questions.','Privacy information for BlutKompass website and mobile application. Draft.','Legal notice for BlutKompass. Draft.'],
 skip:'Skip to content',menu:'Menu',close:'Close menu',language:'Language',download:'Discover the app',
 eyebrow:'BlutKompass · Warnke Vitalstoffe',hero:['Your blood results.','Clearly explained.'],intro:'Understand your laboratory report with clear AI-assisted explanations of your values.',explore:'Explore features',reassurance:'Information, not diagnosis. Your health deserves clarity.',
 artwork:'Original Warnki brand illustration · not an app screenshot',ribbon:['Understand lab values','Simple and mobile','Prepare questions'],
 featureKicker:'Simple. Clear. Mobile.',featureTitle:'Helpful context for your laboratory report.',featureIntro:'Explore medical terms more easily. This is not a substitute for clinical advice.',
 features:[['Report','Add a laboratory report','Take a photo or select an image or PDF.'],['AI explanations','Understand complex terms','Get accessible explanations. AI can make mistakes.'],['Lab values','A clearer overview','Review recognized values and prepare questions.'],['Knowledge','Prepare to talk to a professional','Learn terminology without receiving a diagnosis.'],['Warnki','A friendly guide','Warnki helps you navigate the app.'],['Responsibility','Health comes first','Consult a qualified professional about symptoms or concerns.']],
 howKicker:'How it works',howTitle:'Three steps. More clarity.',steps:[['Choose a report','Take a photo or choose an image or PDF.'],['Read explanations','Recognized values receive AI-assisted explanations.'],['Prepare your questions','Discuss questions with medical professionals.']],
 privacyKicker:'Your data matters',privacyTitle:'Transparency about privacy.',privacyText:'Lab reports may contain sensitive health data. We explain data practices and outstanding review items.',
 privacyItems:['No laboratory analysis on this information website','No advertising or analytics scripts on this website','Health data in the app require extra protections'],privacyLink:'Read privacy information',
 faqTitle:'Good to know.',faqIntro:'Common questions, answered.',allHelp:'All help topics',
 ctaTitle:'BlutKompass on the go.',ctaText:'Official store links will follow a confirmed public release.',unavailable:'Not publicly available yet',stores:['App Store','Google Play'],
 footerText:'Clearer lab result explanations. Under the Warnke Vitalstoffe brand.',footerProduct:'Explore',footerLegal:'Information',rights:'All rights reserved.',
 supportTitle:'How can we help?',supportIntro:'Help with reports, results and privacy.',contactMissing:'Support contact details are pending confirmation.',
 draft:'Draft – legal approval pending',draftText:'This content is not legally final. Public deployment remains blocked.',
 medical:'BlutKompass is not a substitute for professional medical diagnosis, treatment or advice. AI explanations can be inaccurate.',
 notFound:'Page not found.',backHome:'Back to home',
 faq:[['Can BlutKompass diagnose illness?','No. It is for information and health education only.'],['Which files are supported?','Photos, images and PDF laboratory reports.'],['Are AI explanations always correct?','No. They may be incomplete or incorrect. Consult healthcare professionals.'],['Can I download it?','Official store links will be posted after public release.']]
};
const es:Translations={
 nav:['Funciones','Cómo funciona','Privacidad','Ayuda','Preguntas'],
 pageNames:['Inicio','Funciones','Descarga','Ayuda','Privacidad','Aviso legal'],
 descriptions:['BlutKompass ayuda a comprender los análisis de sangre.','Funciones y explicaciones con IA de BlutKompass.','Disponibilidad de BlutKompass para iOS y Android.','Ayuda sobre BlutKompass.','Información sobre privacidad de BlutKompass. Borrador.','Aviso legal de BlutKompass. Borrador.'],
 skip:'Ir al contenido',menu:'Menú',close:'Cerrar menú',language:'Idioma',download:'Conoce la aplicación',
 eyebrow:'BlutKompass · Warnke Vitalstoffe',hero:['Tus análisis.','Explicados con claridad.'],intro:'Comprende mejor tu informe de laboratorio con explicaciones accesibles asistidas por IA.',explore:'Ver funciones',reassurance:'Información, no diagnóstico. Tu salud merece claridad.',
 artwork:'Ilustración original de Warnki · no es una captura',ribbon:['Comprende los valores','Sencillo y móvil','Prepara preguntas'],
 featureKicker:'Sencillo. Claro. Móvil.',featureTitle:'Información útil sobre tu informe.',featureIntro:'Comprende términos médicos sin sustituir el consejo profesional.',
 features:[['Informe','Añade tu informe','Fotografía o selecciona una imagen o PDF.'],['IA','Explicaciones comprensibles','Explicaciones asistidas por IA que pueden contener errores.'],['Valores','Una vista ordenada','Consulta los valores reconocidos.'],['Conocimiento','Prepárate para hablar con profesionales','Entiende términos sin diagnósticos.'],['Warnki','Un guía amable','Warnki te acompaña por la app.'],['Responsabilidad','Cuida tu salud','Consulta a profesionales por síntomas o dudas.']],
 howKicker:'Cómo funciona',howTitle:'Tres pasos para comprender.',steps:[['Elige un informe','Toma una foto o selecciona un archivo.'],['Lee las explicaciones','Explicaciones asistidas por IA.'],['Prepara preguntas','Consulta a profesionales sanitarios.']],
 privacyKicker:'Tus datos importan',privacyTitle:'Información clara sobre privacidad.',privacyText:'Los informes pueden contener datos sensibles. Explicamos el tratamiento y los asuntos pendientes.',
 privacyItems:['Este sitio informativo no analiza informes','Este sitio no incluye scripts de publicidad ni analítica','Los datos sanitarios requieren protección adicional'],privacyLink:'Ver privacidad',
 faqTitle:'Preguntas frecuentes.',faqIntro:'Respuestas para empezar.',allHelp:'Toda la ayuda',
 ctaTitle:'BlutKompass en tu móvil.',ctaText:'Los enlaces oficiales aparecerán tras el lanzamiento público confirmado.',unavailable:'Todavía no disponible públicamente',stores:['App Store','Google Play'],
 footerText:'Explicaciones claras sobre análisis. Marca Warnke Vitalstoffe.',footerProduct:'Explorar',footerLegal:'Información',rights:'Todos los derechos reservados.',
 supportTitle:'¿Cómo podemos ayudarte?',supportIntro:'Respuestas sobre informes, resultados y privacidad.',contactMissing:'Datos de contacto pendientes de confirmación.',
 draft:'Borrador – pendiente de revisión legal',draftText:'Esta información no es definitiva. Se impide la publicación pública.',
 medical:'BlutKompass no sustituye el diagnóstico, tratamiento ni consejo médico. La IA puede equivocarse.',
 notFound:'Página no encontrada.',backHome:'Volver al inicio',
 faq:[['¿Diagnostica enfermedades?','No. Solo ofrece información y educación sanitaria.'],['¿Qué archivos acepta?','Fotos, imágenes y PDF de informes.'],['¿Las explicaciones son siempre correctas?','No. Pueden contener errores. Consulta a profesionales.'],['¿Puedo descargarla?','Los enlaces aparecerán tras el lanzamiento público.']]
};
export const copy:Record<Locale,Translations>={de,en,es};
