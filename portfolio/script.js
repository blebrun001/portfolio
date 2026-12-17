const SUPPORTED_LANGUAGES = ["en", "ca", "es", "fr"];

const COMMON_TRANSLATIONS = {
  en: {
    nav: ["Infographics", "3D", "Branding", "Photography", "Print", "Contact"],
    skip: "Skip to content",
    navigation: "Main navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    backHome: "Back to homepage",
    backTop: "Back to top",
    language: "Choose language",
    contact: "Contact",
    footer: "Made with love by Brice Lebrun — Tarragona, Spain — This is a personal, non-commercial portfolio website. All content is the property of Brice Lebrun. All rights reserved. No cookies are used. Information sent through the contact form is used only to reply.",
    lightbox: "Enlarged image",
    closeImage: "Close enlarged image",
    enlargeImage: "enlarge image",
  },
  ca: {
    nav: ["Infografia", "3D", "Branding", "Fotografia", "Impressió", "Contacte"],
    skip: "Ves al contingut",
    navigation: "Navegació principal",
    openMenu: "Obre el menú de navegació",
    closeMenu: "Tanca el menú de navegació",
    backHome: "Torna a la pàgina d’inici",
    backTop: "Torna a l’inici",
    language: "Tria l’idioma",
    contact: "Contacte",
    footer: "Fet amb amor per Brice Lebrun — Tarragona, Espanya — Aquest és un web de portafolis personal i no comercial. Tot el contingut és propietat de Brice Lebrun. Tots els drets reservats. No s’utilitzen galetes. La informació enviada mitjançant el formulari de contacte només s’utilitza per respondre.",
    lightbox: "Imatge ampliada",
    closeImage: "Tanca la imatge ampliada",
    enlargeImage: "amplia la imatge",
  },
  es: {
    nav: ["Infografía", "3D", "Branding", "Fotografía", "Impresión", "Contacto"],
    skip: "Ir al contenido",
    navigation: "Navegación principal",
    openMenu: "Abrir el menú de navegación",
    closeMenu: "Cerrar el menú de navegación",
    backHome: "Volver a la página de inicio",
    backTop: "Volver al inicio",
    language: "Elegir idioma",
    contact: "Contacto",
    footer: "Hecho con amor por Brice Lebrun — Tarragona, España — Este es un sitio web de portafolio personal y no comercial. Todo el contenido es propiedad de Brice Lebrun. Todos los derechos reservados. No se utilizan cookies. La información enviada mediante el formulario de contacto solo se utiliza para responder.",
    lightbox: "Imagen ampliada",
    closeImage: "Cerrar la imagen ampliada",
    enlargeImage: "ampliar imagen",
  },
  fr: {
    nav: ["Infographie", "3D", "Branding", "Photographie", "Impression", "Contact"],
    skip: "Aller au contenu",
    navigation: "Navigation principale",
    openMenu: "Ouvrir le menu de navigation",
    closeMenu: "Fermer le menu de navigation",
    backHome: "Retour à l’accueil",
    backTop: "Retour en haut",
    language: "Choisir la langue",
    contact: "Contact",
    footer: "Créé avec amour par Brice Lebrun — Tarragone, Espagne — Ce site est un portfolio personnel et non commercial. Tout son contenu est la propriété de Brice Lebrun. Tous droits réservés. Aucun cookie n’est utilisé. Les informations envoyées via le formulaire de contact servent uniquement à vous répondre.",
    lightbox: "Image agrandie",
    closeImage: "Fermer l’image agrandie",
    enlargeImage: "agrandir l’image",
  },
};

const PAGE_TRANSLATIONS = {
  index: {
    en: {
      title: "Graphic design for Science",
      heading: "Hi! I am Brice Lebrun",
      copy: "I help researchers in archaeology to visualize, illustrate and communicate about their work. I have a strong background in Archaeology, with a PhD in Physics applied to Archaeology, and an even stronger interest in graphic design. I am currently seeking entry-level opportunities in graphic design. If you have any question or want to see more of my work, don't hesitate to <a href=\"contact.html\">contact me</a>.",
    },
    ca: {
      title: "Disseny gràfic per a la ciència",
      heading: "Hola! Soc Brice Lebrun",
      copy: "Ajudo investigadors en arqueologia a visualitzar, il·lustrar i comunicar la seva feina. Tinc una sòlida formació en arqueologia, amb un doctorat en física aplicada a l’arqueologia, i un interès encara més gran pel disseny gràfic. Actualment busco oportunitats inicials en l’àmbit del disseny gràfic. Si tens cap pregunta o vols veure més treballs meus, no dubtis a <a href=\"contact.html\">contactar-me</a>.",
    },
    es: {
      title: "Diseño gráfico para la ciencia",
      heading: "¡Hola! Soy Brice Lebrun",
      copy: "Ayudo a investigadores en arqueología a visualizar, ilustrar y comunicar su trabajo. Cuento con una sólida formación en arqueología, con un doctorado en Física aplicada a la Arqueología, y un interés aún mayor por el diseño gráfico. Actualmente busco oportunidades iniciales en el ámbito del diseño gráfico. Si tienes alguna pregunta o quieres ver más trabajos míos, no dudes en <a href=\"contact.html\">contactarme</a>.",
    },
    fr: {
      title: "Design graphique pour la science",
      heading: "Bonjour ! Je suis Brice Lebrun",
      copy: "J’aide les chercheurs en archéologie à visualiser, illustrer et communiquer leurs travaux. J’ai une solide formation en archéologie, avec un doctorat en physique appliquée à l’archéologie, et un intérêt encore plus marqué pour le design graphique. Je recherche actuellement une première opportunité dans ce domaine. Pour toute question ou pour découvrir davantage mon travail, n’hésitez pas à <a href=\"contact.html\">me contacter</a>.",
    },
  },
  contact: {
    en: { title: "Contact — Brice Lebrun", description: "Contact Brice Lebrun about scientific graphic design, data visualization, 3D and illustration projects.", heading: "Tell me about your project.", intro: "Need help turning scientific ideas or data into clear, engaging visuals? Send me a few details and I’ll get back to you by email.", labels: ["Name", "Email", "Subject <span>(optional)</span>", "Message", "Leave this field empty"], privacy: "Your details are sent securely through Formspree and used only to reply to your message. They are not used for marketing.", send: "Send message", sending: "Sending…", success: "Thank you — your message has been sent.", error: "Your message could not be sent. Please try again in a moment." },
    ca: { title: "Contacte — Brice Lebrun", description: "Contacta amb Brice Lebrun per a projectes de disseny gràfic científic, visualització de dades, 3D i il·lustració.", heading: "Parla’m del teu projecte.", intro: "Necessites ajuda per convertir idees o dades científiques en visuals clars i atractius? Envia’m alguns detalls i et respondré per correu electrònic.", labels: ["Nom", "Correu electrònic", "Assumpte <span>(opcional)</span>", "Missatge", "Deixa aquest camp buit"], privacy: "Les teves dades s’envien de manera segura mitjançant Formspree i només s’utilitzen per respondre al missatge. No s’utilitzen amb finalitats comercials.", send: "Envia el missatge", sending: "Enviant…", success: "Gràcies — el teu missatge s’ha enviat.", error: "No s’ha pogut enviar el missatge. Torna-ho a provar d’aquí a un moment." },
    es: { title: "Contacto — Brice Lebrun", description: "Contacta con Brice Lebrun para proyectos de diseño gráfico científico, visualización de datos, 3D e ilustración.", heading: "Háblame de tu proyecto.", intro: "¿Necesitas ayuda para convertir ideas o datos científicos en imágenes claras y atractivas? Envíame algunos detalles y te responderé por correo electrónico.", labels: ["Nombre", "Correo electrónico", "Asunto <span>(opcional)</span>", "Mensaje", "Deja este campo vacío"], privacy: "Tus datos se envían de forma segura mediante Formspree y solo se utilizan para responder a tu mensaje. No se utilizan con fines comerciales.", send: "Enviar mensaje", sending: "Enviando…", success: "Gracias — tu mensaje ha sido enviado.", error: "No se ha podido enviar el mensaje. Inténtalo de nuevo en unos instantes." },
    fr: { title: "Contact — Brice Lebrun", description: "Contactez Brice Lebrun pour vos projets de design graphique scientifique, visualisation de données, 3D et illustration.", heading: "Parlez-moi de votre projet.", intro: "Besoin d’aide pour transformer des idées ou des données scientifiques en images claires et attrayantes ? Envoyez-moi quelques informations et je vous répondrai par e-mail.", labels: ["Nom", "E-mail", "Objet <span>(facultatif)</span>", "Message", "Laissez ce champ vide"], privacy: "Vos coordonnées sont envoyées de manière sécurisée via Formspree et servent uniquement à répondre à votre message. Elles ne sont pas utilisées à des fins commerciales.", send: "Envoyer le message", sending: "Envoi…", success: "Merci — votre message a bien été envoyé.", error: "Votre message n’a pas pu être envoyé. Veuillez réessayer dans un instant." },
  },
  photography: {
    en: { title: "Photography", heading: "Photographic Documentation", captions: ["Cosmogenic nuclide sampling for active tectonic study in Kirghiztan.", "Excavation in the south of France at Les Auzières site.", "Drone acquisition in Krighiztan with the help of local kids.", "Studio portrait for the Universitat Rovira i Virgili photo contest, skull of hippopotamus.", "Studio portrait for the Universitat Rovira i Virgili photo contest, skull of hippopotamus.", "Studio portrait for the Universitat Rovira i Virgili photo contest, skull of Pan troglodytes (winner).", "Archaeological excavation campaign in Senegal, collecting a sample for geomorphological analysis."] },
    ca: { title: "Fotografia", heading: "Documentació fotogràfica", captions: ["Mostreig de núclids cosmogènics per a un estudi de tectònica activa al Kirguizistan.", "Excavació al jaciment de Les Auzières, al sud de França.", "Adquisició amb dron al Kirguizistan amb l’ajuda d’infants locals.", "Retrat d’estudi per al concurs fotogràfic de la Universitat Rovira i Virgili, crani d’hipopòtam.", "Retrat d’estudi per al concurs fotogràfic de la Universitat Rovira i Virgili, crani d’hipopòtam.", "Retrat d’estudi per al concurs fotogràfic de la Universitat Rovira i Virgili, crani de Pan troglodytes (winner).", "Campanya d’excavació arqueològica al Senegal, presa d’una mostra per a l’anàlisi geomorfològica."] },
    es: { title: "Fotografía", heading: "Documentación fotográfica", captions: ["Muestreo de núclidos cosmogénicos para un estudio de tectónica activa en Kirguistán.", "Excavación en el yacimiento de Les Auzières, en el sur de Francia.", "Adquisición con dron en Kirguistán con la ayuda de niños locales.", "Retrato de estudio para el concurso fotográfico de la Universitat Rovira i Virgili, cráneo de hipopótamo.", "Retrato de estudio para el concurso fotográfico de la Universitat Rovira i Virgili, cráneo de hipopótamo.", "Retrato de estudio para el concurso fotográfico de la Universitat Rovira i Virgili, cráneo de Pan troglodytes (winner).", "Campaña de excavación arqueológica en Senegal, toma de una muestra para el análisis geomorfológico."] },
    fr: { title: "Photographie", heading: "Documentation photographique", captions: ["Échantillonnage de nucléides cosmogéniques pour une étude de tectonique active au Kirghizistan.", "Fouille sur le site des Auzières, dans le sud de la France.", "Acquisition par drone au Kirghizistan avec l’aide d’enfants du village.", "Portrait en studio pour le concours photographique de l’Universitat Rovira i Virgili, crâne d’hippopotame.", "Portrait en studio pour le concours photographique de l’Universitat Rovira i Virgili, crâne d’hippopotame.", "Portrait en studio pour le concours photographique de l’Universitat Rovira i Virgili, crâne de Pan troglodytes (winner).", "Campagne de fouille archéologique au Sénégal, prélèvement d'échantillon pour la géomorphologie."] },
  },
  infographics: {
    en: { title: "Infographics", heading: "Infographics and Data Visualization", captions: ["Infographic of the Atapuerca excavation area.", "Infographic of the Atapuerca excavation area (detail).", "Infographic of Tarragona quarries and Roman archaeological sites.", "Infographic of Tarragona quarries and Roman archaeological sites (detail).", "Infographic of selected prehistoric sites of Catalonia.", "Infographic of selected prehistoric sites of Catalonia (detail).", "Infographic project presenting the Tarragona petrochemical complex (Catalonia, Spain).", "3D infographic explaining the geomorphology of a valley in Greece.", "3D infographic explaining the geomorphology of a valley in Greece (detail).", "This infographic illustrates the demographic trend during the Middle to Upper Paleolithic transition, from Díaz-Rodríguez et al., 2023.", "This infographic illustrates the demographic trend during the Middle to Upper Paleolithic transition, from Díaz-Rodríguez et al., 2023.", "Map of the Protected Designations of Origin (DOP) for wines in Catalonia."] },
    ca: { title: "Infografies", heading: "Infografies i visualització de dades", captions: ["Infografia de la zona d’excavació d’Atapuerca.", "Infografia de la zona d’excavació d’Atapuerca (detall).", "Infografia de les pedreres de Tarragona i els jaciments arqueològics romans.", "Infografia de les pedreres de Tarragona i els jaciments arqueològics romans (detall).", "Infografia d’una selecció de jaciments prehistòrics de Catalunya.", "Infografia d’una selecció de jaciments prehistòrics de Catalunya (detall).", "Projecte d’infografia que presenta el complex petroquímic de Tarragona (Catalunya, Espanya).", "Infografia 3D que explica la geomorfologia d’una vall de Grècia.", "Infografia 3D que explica la geomorfologia d’una vall de Grècia (detall).", "Mapa de les denominacions d’origen protegides (DOP) dels vins de Catalunya."] },
    es: { title: "Infografías", heading: "Infografías y visualización de datos", captions: ["Infografía de la zona de excavación de Atapuerca.", "Infografía de la zona de excavación de Atapuerca (detalle).", "Infografía de las canteras de Tarragona y los yacimientos arqueológicos romanos.", "Infografía de las canteras de Tarragona y los yacimientos arqueológicos romanos (detalle).", "Infografía de una selección de yacimientos prehistóricos de Cataluña.", "Infografía de una selección de yacimientos prehistóricos de Cataluña (detalle).", "Proyecto de infografía que presenta el complejo petroquímico de Tarragona (Cataluña, España).", "Infografía 3D que explica la geomorfología de un valle de Grecia.", "Infografía 3D que explica la geomorfología de un valle de Grecia (detalle).", "Mapa de las denominaciones de origen protegidas (DOP) de los vinos de Cataluña."] },
    fr: { title: "Infographies", heading: "Infographies et visualisation de données", captions: ["Infographie de la zone de fouille d’Atapuerca.", "Infographie de la zone de fouille d’Atapuerca (détail).", "Infographie des carrières de Tarragone et des sites archéologiques romains.", "Infographie des carrières de Tarragone et des sites archéologiques romains (détail).", "Infographie d’une sélection de sites préhistoriques de Catalogne.", "Infographie d’une sélection de sites préhistoriques de Catalogne (détail).", "Projet d'infographie présentant le complexe pétrochimique de Tarragone (Catalogne, Espagne).", "Infographie 3D expliquant la géomorphologie d’une vallée de Grèce.", "Infographie 3D expliquant la géomorphologie d’une vallée de Grèce (détail).", "Carte des dénominations d’origine protégées (DOP) des vins de Catalogne."] },
  },
  "photorealistic-3d-rendering": {
    en: { title: "Photorealistic 3D Rendering", heading: "Photorealistic 3D Rendering", captions: ["Illustrative 3D render of a Bison bonasus vertebra from the IPHES-CERCA collections.", "Orthographic 3D render of a Bison bonasus vertebra from the IPHES-CERCA collections.", "Illustration showing the hypothetical position of a Homo antecessor skull fragment from IPHES-CERCA within the skull.", "Lithic material (courtesy of Dr. Javier Sánchez Martínez) displayed in a photorealistic scene. The 3D model was generated through photogrammetric processing.", "Detail of lithic material (courtesy of Dr. Javier Sánchez Martínez) displayed in a photorealistic scene. The 3D model was generated through photogrammetric processing.", "Panthera leo cranium realistic 3D render from IPHES-CERCA collections."] },
    ca: { title: "Renderització 3D fotorealista", heading: "Renderització 3D fotorealista", captions: ["Renderització 3D il·lustrativa d’una vèrtebra de Bison bonasus de les col·leccions de l’IPHES-CERCA.", "Vista ortogràfica 3D d’una vèrtebra de Bison bonasus de les col·leccions de l’IPHES-CERCA.", "Il·lustració de la posició hipotètica dins del crani d’un fragment cranial d’Homo antecessor procedent de l’IPHES-CERCA.", "Material lític (cortesia del Dr. Javier Sánchez Martínez) presentat en una escena fotorealista. El model 3D s’ha generat mitjançant processament fotogramètric.", "Detall de material lític (cortesia del Dr. Javier Sánchez Martínez) presentat en una escena fotorealista. El model 3D s’ha generat mitjançant processament fotogramètric.", "Renderització 3D realista d’un crani de Panthera leo de les col·leccions de l’IPHES-CERCA."] },
    es: { title: "Renderizado 3D fotorrealista", heading: "Renderizado 3D fotorrealista", captions: ["Renderizado 3D ilustrativo de una vértebra de Bison bonasus de las colecciones del IPHES-CERCA.", "Vista ortográfica 3D de una vértebra de Bison bonasus de las colecciones del IPHES-CERCA.", "Ilustración de la posición hipotética dentro del cráneo de un fragmento craneal de Homo antecessor procedente del IPHES-CERCA.", "Material lítico (cortesía del Dr. Javier Sánchez Martínez) presentado en una escena fotorrealista. El modelo 3D se generó mediante procesamiento fotogramétrico.", "Detalle de material lítico (cortesía del Dr. Javier Sánchez Martínez) presentado en una escena fotorrealista. El modelo 3D se generó mediante procesamiento fotogramétrico.", "Renderizado 3D realista de un cráneo de Panthera leo de las colecciones del IPHES-CERCA."] },
    fr: { title: "Rendu 3D photoréaliste", heading: "Rendu 3D photoréaliste", captions: ["Rendu 3D illustratif d’une vertèbre de Bison bonasus issue des collections de l’IPHES-CERCA.", "Vue orthographique 3D d’une vertèbre de Bison bonasus issue des collections de l’IPHES-CERCA.", "Illustration de la position hypothétique, au sein du crâne, d’un fragment crânien d’Homo antecessor provenant de l’IPHES-CERCA.", "Matériel lithique (avec l’aimable autorisation du Dr Javier Sánchez Martínez) présenté dans une scène photoréaliste. Le modèle 3D a été généré par traitement photogrammétrique.", "Détail du matériel lithique (avec l’aimable autorisation du Dr Javier Sánchez Martínez) présenté dans une scène photoréaliste. Le modèle 3D a été généré par traitement photogrammétrique.", "Rendu 3D réaliste d’un crâne de Panthera leo issu des collections de l’IPHES-CERCA."] },
  },
  "print-illustration": {
    en: { title: "Print Illustration", heading: "Print Illustration", captions: ["Book cover design for a doctoral thesis on Roman marble mosaics, created for a researcher at ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Book cover design for a doctoral thesis on Visigothic architecture, created for a researcher at ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Book cover design for a doctoral thesis on Visigothic architecture, created for a researcher at ICAC-CERCA (Institut Català d’Arqueologia Clàssica), detail.", "Cover of an ICAC-CERCA doctoral thesis about dolia and storage systems in the northeast of Hispania Citerior.", "Educational support concept explaining the stages involved in creating Roman mosaics.", "Infographic illustrating the stages of making Roman mosaics.", "Infographic illustrating the stages of making Roman mosaics (detail)."] },
    ca: { title: "Il·lustració impresa", heading: "Il·lustració impresa", captions: ["Disseny de coberta per a una tesi doctoral sobre mosaics romans de marbre, creat per a una investigadora de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Disseny de coberta per a una tesi doctoral sobre arquitectura visigòtica, creat per a una investigadora de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Disseny de coberta per a una tesi doctoral sobre arquitectura visigòtica, creat per a una investigadora de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica), detall.", "Coberta d’una tesi doctoral de l’ICAC-CERCA sobre els dolia i els sistemes d’emmagatzematge al nord-est de la Hispània Citerior.", "Concepte de suport pedagògic que explica les etapes de realització de mosaics romans.", "Infografia que il·lustra les etapes de fabricació de mosaics romans.", "Infografia que il·lustra les etapes de fabricació de mosaics romans (detall)."] },
    es: { title: "Ilustración impresa", heading: "Ilustración impresa", captions: ["Diseño de cubierta para una tesis doctoral sobre mosaicos romanos de mármol, creado para una investigadora del ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Diseño de cubierta para una tesis doctoral sobre arquitectura visigoda, creado para una investigadora del ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Diseño de cubierta para una tesis doctoral sobre arquitectura visigoda, creado para una investigadora del ICAC-CERCA (Institut Català d’Arqueologia Clàssica), detalle.", "Cubierta de una tesis doctoral del ICAC-CERCA sobre los dolia y los sistemas de almacenamiento en el nordeste de la Hispania Citerior.", "Concepto de soporte pedagógico que explica las etapas de realización de mosaicos romanos.", "Infografía que ilustra las etapas de fabricación de mosaicos romanos.", "Infografía que ilustra las etapas de fabricación de mosaicos romanos (detalle)."] },
    fr: { title: "Illustration imprimée", heading: "Illustration imprimée", captions: ["Conception de couverture pour une thèse de doctorat sur les mosaïques romaines en marbre, réalisée pour une chercheuse de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Conception de couverture pour une thèse de doctorat sur l’architecture wisigothique, réalisée pour une chercheuse de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica).", "Conception de couverture pour une thèse de doctorat sur l’architecture wisigothique, réalisée pour une chercheuse de l’ICAC-CERCA (Institut Català d’Arqueologia Clàssica), détail.", "Couverture de Thèse Doctorale de l'ICAC-CERCA a propos des dolia et systèmes de stockages dans le nord est de l' Hispania Citerior.", "Concept de support pédagogique expliquant les étapes de réalisations de mosaiques romains", "Infographie illustrant les étapes de fabrication de mosaiques romaines", "Infographie illustrant les étapes de fabrication de mosaiques romaines (détails)."] },
  },
  "visual-identity": {
    en: { title: "Visual Identity", heading: "Logo and Visual Identity", captions: ["Logo for the HomiNesque research project.", "Logo for the Aquitaine Research Group on Protohistoric Archaeology.", "Event poster mockup for the Aquitaine Research Group on Protohistoric Archaeology.", "Visual identity of Tessel, a collection of R packages for research and teaching in archaeology.", "Merchandise for Tesselle, a collection of R packages for archaeology.", "Sticker mockup for the HomiNesque research project.", "Patches for the prehistoric excavation campaign at Les Auzières in southern France.", "Active tectonics software logo.", "Active tectonics software logo mockup.", "Visual identity project for scientific software and projects — view 1.", "Visual identity project for scientific software and projects — view 2.", "Visual identity project for scientific software and projects — view 3."] },
    ca: { title: "Identitat visual", heading: "Logotip i identitat visual", captions: ["Logotip del projecte de recerca HomiNesque.", "Logotip del Grup de Recerca d’Aquitània sobre Arqueologia Protohistòrica.", "Simulació d’un cartell d’esdeveniment del Grup de Recerca d’Aquitània sobre Arqueologia Protohistòrica.", "Identitat visual de Tessel, una col·lecció de paquets R per a la recerca i la docència en arqueologia.", "Productes derivats per a Tesselle, una col·lecció de paquets R per a l’arqueologia.", "Simulació d’un adhesiu del projecte de recerca HomiNesque.", "Pegats per a la campanya d’excavació prehistòrica del jaciment de Les Auzières, al sud de França.", "Logotip d’un programari de tectònica activa.", "Simulació del logotip d’un programari de tectònica activa.", "Projecte d’identitat visual per a programari i projectes científics — vista 1.", "Projecte d’identitat visual per a programari i projectes científics — vista 2.", "Projecte d’identitat visual per a programari i projectes científics — vista 3."] },
    es: { title: "Identidad visual", heading: "Logotipo e identidad visual", captions: ["Logotipo del proyecto de investigación HomiNesque.", "Logotipo del Grupo de Investigación de Aquitania sobre Arqueología Protohistórica.", "Simulación de un cartel de evento del Grupo de Investigación de Aquitania sobre Arqueología Protohistórica.", "Identidad visual de Tessel, una colección de paquetes R para la investigación y la docencia en arqueología.", "Productos derivados para Tesselle, una colección de paquetes R para la arqueología.", "Simulación de un adhesivo del proyecto de investigación HomiNesque.", "Parches para la campaña de excavación prehistórica del yacimiento de Les Auzières, en el sur de Francia.", "Logotipo de un programa de tectónica activa.", "Simulación del logotipo de un programa de tectónica activa.", "Proyecto de identidad visual para software y proyectos científicos — vista 1.", "Proyecto de identidad visual para software y proyectos científicos — vista 2.", "Proyecto de identidad visual para software y proyectos científicos — vista 3."] },
    fr: { title: "Identité visuelle", heading: "Logo et identité visuelle", captions: ["Logo du projet de recherche HomiNesque.", "Logo du Groupe de recherche aquitain en archéologie protohistorique.", "Maquette d’affiche événementielle pour le Groupe de recherche aquitain en archéologie protohistorique.", "Identité visuelle de Tessel, une collection de packages R pour la recherche et l’enseignement en archéologie.", "Produits dérivés pour Tesselle, une collection de packages R pour l'archéologie.", "Maquette d’autocollant pour le projet de recherche HomiNesque.", "Écussons pour la campagne de fouille préhistorique du site des Auzières dans le sud de la France.", "Logo d’un logiciel de tectonique active.", "Maquette du logo d’un logiciel de tectonique active.", "Projet d’identité visuelle pour des logiciels et projets scientifiques — vue 1.", "Projet d’identité visuelle pour des logiciels et projets scientifiques — vue 2.", "Projet d’identité visuelle pour des logiciels et projets scientifiques — vue 3."] },
  },
};

function getPageKey() {
  const file = window.location.pathname.split("/").pop() || "index.html";
  return file.replace(/\.html$/, "");
}

function getInitialLanguage() {
  let saved;
  try { saved = localStorage.getItem("portfolio-language"); } catch {}
  if (SUPPORTED_LANGUAGES.includes(saved)) return saved;

  const browserLanguage = navigator.language.toLowerCase();
  const baseLanguage = browserLanguage.split("-")[0];
  return SUPPORTED_LANGUAGES.includes(baseLanguage) ? baseLanguage : "en";
}

let currentLanguage = getInitialLanguage();

function translatePage(language) {
  const common = COMMON_TRANSLATIONS[language];
  const page = PAGE_TRANSLATIONS[getPageKey()]?.[language];
  document.documentElement.lang = language;

  const skipLink = document.querySelector(".skip-link");
  if (skipLink) skipLink.textContent = common.skip;

  const nav = document.querySelector(".site-header nav");
  nav?.setAttribute("aria-label", common.navigation);
  document.querySelectorAll(".nav-list a").forEach((link, index) => {
    if (common.nav[index]) link.textContent = common.nav[index];
  });

  const brand = document.querySelector(".brand");
  if (brand) brand.setAttribute("aria-label", getPageKey() === "index" ? common.backTop : common.backHome);

  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-label", isOpen ? common.closeMenu : common.openMenu);
  }

  const picker = document.querySelector(".language-picker");
  picker?.querySelector(".language-picker-select")?.setAttribute("aria-label", common.language);

  document.querySelector(".contact-shortcut")?.setAttribute("aria-label", common.contact);

  const footer = document.querySelector(".site-footer p");
  if (footer) footer.textContent = common.footer;

  const lightbox = document.querySelector(".image-lightbox");
  lightbox?.setAttribute("aria-label", common.lightbox);
  lightbox?.querySelector(".image-lightbox-close")?.setAttribute("aria-label", common.closeImage);
  document.querySelectorAll("main figure img.lightbox-trigger").forEach((image) => {
    image.setAttribute("aria-label", `${image.alt || "Image"} — ${common.enlargeImage}`);
  });

  if (!page) return;
  document.title = page.title;

  const heading = document.querySelector("h1");
  if (heading && page.heading) heading.textContent = page.heading;

  if (getPageKey() === "index") {
    const copy = document.querySelector(".hero-copy p");
    if (copy) copy.innerHTML = page.copy;
  } else if (getPageKey() === "contact") {
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = page.description;
    const intro = document.querySelector(".contact-intro p");
    if (intro) intro.textContent = page.intro;
    document.querySelectorAll(".contact-form label").forEach((label, index) => {
      if (page.labels[index]) label.innerHTML = page.labels[index];
    });
    const privacy = document.querySelector(".form-privacy");
    if (privacy) privacy.textContent = page.privacy;
    const submit = document.querySelector(".form-submit");
    if (submit && !submit.disabled) submit.textContent = page.send;
  } else {
    document.querySelector(".category-work-content p").textContent =
      window.portfolioCategoryDescriptions[language][getPageKey()];
    {
      document.querySelectorAll(".image-caption").forEach((caption) => {
        const id = caption.closest("figure")?.querySelector("img")?.dataset.imageId;
        const item = window.portfolioBloomImages?.find(image => image.id === id);
        const translated = window.portfolioCaptions?.[language]?.[id];
        if (translated || item?.caption) caption.textContent = translated || item.caption;
      });
    }
  }
}

function setupLanguageSelector() {
  const header = document.querySelector(".site-header .nav-wrap");
  const actions = header?.querySelector(".header-actions");
  const toggle = header?.querySelector(".menu-toggle");
  if (!header || !actions || !toggle) return;

  const picker = document.createElement("div");
  picker.className = "language-picker";
  picker.innerHTML = `
    <svg class="language-picker-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.5 18.5 12 21M12 3C9.5 5.5 8.2 8.5 8.2 12S9.5 18.5 12 21"></path>
    </svg>
    <select class="language-picker-select">
      <option value="en">EN</option>
      <option value="ca">CA</option>
      <option value="es">ES</option>
      <option value="fr">FR</option>
    </select>
  `;
  actions.prepend(picker);

  const select = picker.querySelector(".language-picker-select");
  select.value = currentLanguage;
  select.addEventListener("change", () => {
    currentLanguage = select.value;
    try { localStorage.setItem("portfolio-language", currentLanguage); } catch {}
    translatePage(currentLanguage);
  });

  translatePage(currentLanguage);
}

function setupMobileNavigation() {
  const header = document.querySelector(".site-header");
  const headerContent = header?.querySelector(".nav-wrap");
  const brand = headerContent?.querySelector(".brand");
  const nav = header?.querySelector("nav");
  const toggle = header?.querySelector(".menu-toggle");
  const actions = headerContent?.querySelector(".header-actions");

  if (!header || !headerContent || !brand || !nav || !toggle || !actions) return;

  const mobileQuery = window.matchMedia("(max-width: 1100px)");
  document.documentElement.classList.add("nav-enhanced");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    const common = COMMON_TRANSLATIONS[currentLanguage];
    toggle.setAttribute("aria-label", open ? common.closeMenu : common.openMenu);
    nav.hidden = mobileQuery.matches && !open;
  };

  const syncNavigation = () => setOpen(false);
  const syncHeaderOrder = () => {
    if (mobileQuery.matches) {
      headerContent.append(actions, brand, toggle, nav);
    } else {
      headerContent.append(brand, nav, actions, toggle);
    }
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a") && mobileQuery.matches) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  mobileQuery.addEventListener("change", () => {
    syncHeaderOrder();
    syncNavigation();
  });
  syncHeaderOrder();
  syncNavigation();
}

function observeReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  if (!("IntersectionObserver" in window)) return;
  // Keep content visible even if enhancement fails midway.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal:not(.is-visible)").forEach((node) => observer.observe(node));
}

function setupContactForm() {
  const form = document.querySelector("[data-contact-form]");
  const status = form?.querySelector("[data-form-status]");
  const submit = form?.querySelector("button[type='submit']");

  if (!form || !status || !submit) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    submit.disabled = true;
    const page = PAGE_TRANSLATIONS.contact[currentLanguage];
    submit.textContent = page.sending;
    status.removeAttribute("data-state");
    status.textContent = "";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(30000),
      });

      if (!response.ok) throw new Error("Form submission failed");

      form.reset();
      status.dataset.state = "success";
      status.textContent = page.success;
    } catch {
      status.dataset.state = "error";
      status.textContent = page.error;
    } finally {
      submit.disabled = false;
      submit.textContent = page.send;
    }
  });
}

function setupImageLightbox() {
  const images = Array.from(document.querySelectorAll("main figure img"));

  if (!images.length) return;

  const lightbox = document.createElement("div");
  lightbox.className = "image-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", COMMON_TRANSLATIONS[currentLanguage].lightbox);
  lightbox.hidden = true;
  lightbox.innerHTML = `
    <button class="image-lightbox-close" type="button" aria-label="${COMMON_TRANSLATIONS[currentLanguage].closeImage}">
      <span aria-hidden="true">&times;</span>
    </button>
    <button class="image-lightbox-arrow image-lightbox-previous" type="button" aria-label="Previous image">
      <span aria-hidden="true">&#8249;</span>
    </button>
    <figure class="image-lightbox-content">
      <img alt="" />
      <figcaption></figcaption>
    </figure>
    <button class="image-lightbox-arrow image-lightbox-next" type="button" aria-label="Next image">
      <span aria-hidden="true">&#8250;</span>
    </button>
  `;
  document.body.append(lightbox);

  const enlargedImage = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const closeButton = lightbox.querySelector(".image-lightbox-close");
  const previousButton = lightbox.querySelector(".image-lightbox-previous");
  const nextButton = lightbox.querySelector(".image-lightbox-next");
  let trigger = null;
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    const image = images[currentIndex];
    const figureCaption = image.closest("figure")?.querySelector(".image-caption");
    const captionText = figureCaption?.textContent.trim() || image.alt;

    trigger = image;
    enlargedImage.src = image.currentSrc || image.src;
    enlargedImage.alt = image.alt;
    caption.textContent = captionText;
    caption.hidden = !captionText;
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;

    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightbox.hidden = true;
    enlargedImage.removeAttribute("src");
    trigger?.focus();
    trigger = null;
  };

  const openLightbox = (image) => {
    showImage(images.indexOf(image));
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    closeButton.focus();
  };

  images.forEach((image) => {
    image.classList.add("lightbox-trigger");
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `${image.alt || "Image"} — ${COMMON_TRANSLATIONS[currentLanguage].enlargeImage}`);

    image.addEventListener("click", () => openLightbox(image));
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(image);
      }
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  previousButton.addEventListener("click", () => showImage(currentIndex - 1));
  nextButton.addEventListener("click", () => showImage(currentIndex + 1));
  previousButton.hidden = images.length < 2;
  nextButton.hidden = images.length < 2;
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
    if (event.key === "ArrowLeft" && !lightbox.hidden) showImage(currentIndex - 1);
    if (event.key === "ArrowRight" && !lightbox.hidden) showImage(currentIndex + 1);
  });
}

function setupJustifiedGalleries() {
  const mobileQuery = window.matchMedia("(max-width: 640px)");
  const galleries = Array.from(document.querySelectorAll(".category-gallery")).filter((gallery) => gallery.children.length > 1);

  const layoutGallery = (gallery) => {
    const figures = Array.from(gallery.children);

    if (mobileQuery.matches) {
      gallery.classList.remove("is-justified");
      figures.forEach((figure) => figure.style.removeProperty("--justified-width"));
      return;
    }

    const gap = Number.parseFloat(getComputedStyle(gallery).gap) || 0;
    const availableWidth = gallery.clientWidth;
    const targetRowHeight = Math.min(420, Math.max(260, availableWidth * 0.3));
    const items = figures.map((figure) => {
      const image = figure.querySelector("img");
      return { figure, ratio: image.naturalWidth / image.naturalHeight };
    });

    if (!availableWidth || items.some((item) => !Number.isFinite(item.ratio))) return;

    gallery.classList.add("is-justified");

    let row = [];
    let rowRatio = 0;

    const setRow = (rowItems, isLastRow) => {
      const rowGap = gap * (rowItems.length - 1);
      const rowHeight = isLastRow && rowItems.length === 1
        ? (availableWidth - rowGap) / rowItems[0].ratio
        : (availableWidth - rowGap) / rowItems.reduce((sum, item) => sum + item.ratio, 0);

      rowItems.forEach((item) => {
        item.figure.style.setProperty("--justified-width", `${Math.max(1, item.ratio * rowHeight)}px`);
      });
    };

    items.forEach((item, index) => {
      row.push(item);
      rowRatio += item.ratio;
      const rowHeight = (availableWidth - gap * (row.length - 1)) / rowRatio;
      const isLastItem = index === items.length - 1;

      if (row.length === 3 || rowHeight <= targetRowHeight || isLastItem) {
        setRow(row, isLastItem);
        row = [];
        rowRatio = 0;
      }
    });
  };

  const layoutAll = () => galleries.forEach(layoutGallery);
  const waitForImages = (gallery) => {
    const images = Array.from(gallery.querySelectorAll("img"));
    images.forEach((image) => {
      if (!image.complete || !image.naturalWidth) image.addEventListener("load", () => layoutGallery(gallery), { once: true });
    });
  };

  galleries.forEach(waitForImages);
  window.addEventListener("resize", (() => {
    let frame;
    return () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layoutAll);
    };
  })());
  mobileQuery.addEventListener("change", layoutAll);
  layoutAll();
}

setupLanguageSelector();
setupMobileNavigation();
observeReveal();
setupContactForm();
setupImageLightbox();
setupJustifiedGalleries();
