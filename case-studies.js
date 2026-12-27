/* Editorial case studies. Future ideas are distinct from confirmed project claims. */
window.KOMODO_CASES = {
samak:[
['Sans traçabilité continue, une rupture de la chaîne du froid peut passer inaperçue du pêcheur au consommateur.','Without continuous tracking, a cold-chain break can go unnoticed from catch to consumer.','بدون تتبع متواصل قد لا يُلاحظ انقطاع سلسلة التبريد من الصيد إلى المستهلك.'],
['DS18B20 → ESP32 → relevés microSD → interface web et application Flutter. Les alertes rendent les écarts visibles, même lorsque la connexion est intermittente.','DS18B20 → ESP32 → microSD readings → web interface and Flutter app. Alerts make deviations visible even with intermittent connectivity.','DS18B20 ← ESP32 ← تسجيل microSD ← واجهة ويب وتطبيق Flutter. تنبيهات عند تغير الحرارة.'],
['Électronique et prototypage au sein de l’équipe IDBOWAMAN : montage, capteur de température, acquisition et stockage.','Electronics and prototyping in IDBOWAMAN: assembly, temperature sensor, acquisition and storage.','الإلكترونيات والنمذجة الأولية ضمن فريق IDBOWAMAN: التركيب ومستشعر الحرارة وجمع البيانات وتخزينها.'],
['Prototype présenté au TechNovate Blue Tech, 18–19 décembre 2026 : deuxième prix.','Prototype presented at TechNovate Blue Tech, 18–19 December 2026: second prize.','عرض النموذج في TechNovate Blue Tech يومي 18 و19 ديسمبر 2026: المركز الثاني.'],
['À approfondir : étalonnage des capteurs, seuils adaptés aux produits, autonomie et tests en conditions réelles.','Next: sensor calibration, product-specific thresholds, battery life and real-world tests.','لاحقاً: معايرة المستشعرات وعتبات حسب المنتج والاستقلالية والتجارب الميدانية.']],
agri:[
['Les fuites d’irrigation peuvent être difficiles à localiser rapidement sur une parcelle étendue.','Irrigation leaks can be hard to locate quickly across a large field.','يصعب تحديد تسربات الري بسرعة في المساحات الزراعية الكبيرة.'],
['Importer les images agricoles, les analyser avec un module de vision, signaler les zones suspectes et conserver les analyses pour le suivi.','Import agricultural images, analyse them using a vision module, flag suspicious areas and retain results for follow-up.','استيراد الصور الزراعية وتحليلها بوحدة رؤية وتحديد المناطق المشتبه بها وحفظ التحليلات للمتابعة.'],
['Participation à HAZMA TECH, développement Android et intégration de la chaîne d’analyse, avec historique SQLite et API Python dans le projet de fusion.','HAZMA TECH participation, Android development and analysis pipeline integration, with SQLite history and Python API in the fusion project.','المشاركة ضمن HAZMA TECH وتطوير أندرويد ودمج سلسلة التحليل وسجل SQLite وواجهة Python.'],
['Présenté à la Journée d’Échange et d’Innovation de la CMC, le 19 novembre 2026. Les résultats constituent des indices à vérifier, pas une preuve automatique de fuite.','Presented at the CMC Exchange and Innovation Day, 19 November 2026. Results are indicators to verify, not automatic proof of a leak.','عرض في يوم التبادل والابتكار في 19 نوفمبر 2026. النتائج مؤشرات تحتاج إلى تحقق وليست دليلاً قطعياً.'],
['À approfondir : validation sur images terrain annotées, réduction des faux positifs et cartographie des zones à inspecter.','Next: validate using labelled field images, reduce false positives and map inspection zones.','لاحقاً: التحقق بالصور الميدانية المصنفة وتقليل الإنذارات الخاطئة ورسم خريطة مناطق الفحص.']],
nasa:[
['L’astronomie peut paraître abstraite aux enfants lorsqu’elle est uniquement expliquée par des textes.','Astronomy can feel abstract to children when explained only through text.','قد يبدو علم الفلك مجرداً للأطفال عند شرحه بالنصوص فقط.'],
['Un site éducatif sous forme de jeu mêlant découverte de l’espace et interaction ludique.','An educational game website combining space exploration and playful interaction.','موقع تعليمي على شكل لعبة تجمع بين اكتشاف الفضاء والتفاعل الممتع.'],
['Contribution collective au sein de l’équipe AIT NASA.','Team contribution within AIT NASA.','مساهمة جماعية ضمن فريق AIT NASA.'],
['Participation au NASA Space Apps Challenge à Agadir les 14–15 novembre 2026 et certificat Galactic Problem Solver.','Participation in NASA Space Apps Challenge in Agadir, 14–15 November 2026, and Galactic Problem Solver certificate.','المشاركة في تحدي NASA Space Apps بأكادير يومي 14 و15 نوفمبر 2026 وشهادة Galactic Problem Solver.'],
['À explorer : niveaux progressifs, quiz et évaluation de la compréhension par de jeunes utilisateurs.','Explore: progressive levels, quizzes and comprehension testing with young users.','أفكار للتطوير: مستويات تدريجية واختبارات وتقييم الفهم لدى المستخدمين الصغار.']],
bingo:[
['Créer un jeu de devinettes où plusieurs joueurs peuvent interagir sur le réseau.','Create a guessing game where multiple players can interact over a network.','إنشاء لعبة تخمين يتفاعل فيها عدة لاعبين عبر الشبكة.'],
['Architecture client-serveur, découverte réseau, classement, tournois et statistiques.','Client-server architecture, network discovery, rankings, tournaments and statistics.','بنية العميل والخادم واكتشاف الشبكة والترتيب والبطولات والإحصائيات.'],
['Projet réalisé avec Anass El Yazidi ; mise en pratique de Kotlin et de la communication réseau.','Built with Anass El Yazidi, practising Kotlin and network communication.','مشروع مع أنس اليزيدي لتطبيق Kotlin والاتصال الشبكي.'],
['Jeu de bureau avec bot d’entraînement et export de statistiques PDF/CSV décrit dans le catalogue.','Desktop game with a practice bot and PDF/CSV statistics export described in the catalogue.','لعبة مكتبية مع روبوت للتدريب وتصدير إحصائيات PDF/CSV.'],
['À explorer : reconnexion, gestion des parties simultanées et tests de latence.','Explore: reconnection, simultaneous games and latency testing.','لاحقاً: إعادة الاتصال وإدارة المباريات المتزامنة واختبار التأخير.']],
inclusif:[
['Un formulaire mal étiqueté ou difficile à parcourir peut exclure des personnes utilisant un lecteur d’écran.','Poorly labelled forms can exclude screen-reader users.','قد تستبعد النماذج غير المعنونة مستخدمي قارئ الشاشة.'],
['Comparer les interfaces avant/après et améliorer leur accessibilité avec Kotlin et XML, TalkBack et les outils Android.','Compare before/after interfaces and improve accessibility using Kotlin, XML, TalkBack and Android tools.','مقارنة الواجهات قبل وبعد وتحسين إمكانية الوصول عبر Kotlin وXML وTalkBack وأدوات أندرويد.'],
['Travail sur les interfaces et les bonnes pratiques d’accessibilité.','Work on interfaces and accessibility practices.','العمل على الواجهات وممارسات إمكانية الوصول.'],
['Tests avec TalkBack, Accessibility Scanner et Android Lint ; aucune certification de conformité n’est revendiquée.','Testing with TalkBack, Accessibility Scanner and Android Lint; no compliance certification is claimed.','اختبارات TalkBack وAccessibility Scanner وAndroid Lint دون ادعاء شهادة مطابقة.'],
['À explorer : navigation au clavier, contrastes et tests avec des utilisateurs.','Explore: keyboard navigation, contrast and user testing.','لاحقاً: التنقل بلوحة المفاتيح والتباين واختبارات المستخدمين.']],
stock:[
['Centraliser les informations d’un petit magasin plutôt que gérer le stock sur plusieurs listes.','Centralise small-shop records instead of managing stock across separate lists.','تجميع معلومات المتجر الصغير بدلاً من إدارة المخزون في قوائم متفرقة.'],
['Application web de gestion des produits et du catalogue, avec base MySQL et interface Bootstrap.','Web app for product and catalogue management with MySQL and Bootstrap.','تطبيق ويب لإدارة المنتجات والكتالوج بقاعدة MySQL وواجهة Bootstrap.'],
['Mise en pratique du développement web et des données relationnelles.','Practice in web development and relational data.','تطبيق تطوير الويب وقواعد البيانات العلائقية.'],
['Projet de gestion de stock répertorié dans le portfolio.','Inventory-management project listed in the portfolio.','مشروع إدارة المخزون المدرج في الملف.'],
['À explorer : alertes de stock faible, historique des mouvements et contrôles d’accès.','Explore: low-stock alerts, movement history and access controls.','لاحقاً: تنبيهات انخفاض المخزون وسجل الحركات والتحكم في الوصول.']],
aqua:[
['Un système d’irrigation nécessite un suivi de ses paramètres pour détecter des anomalies.','Irrigation systems need parameter monitoring to detect anomalies.','تحتاج أنظمة الري إلى مراقبة معاييرها لاكتشاف الحالات غير الطبيعية.'],
['Prototype collectif de supervision de l’irrigation, associant capteurs, pression et IoT.','Team irrigation monitoring prototype combining sensors, pressure and IoT.','نموذج جماعي لمراقبة الري يجمع المستشعرات والضغط وإنترنت الأشياء.'],
['Contribution à un projet collectif de conception connectée.','Contribution to a connected-design team project.','المساهمة في مشروع جماعي للتصميم المتصل.'],
['Concept de prototype décrit dans le catalogue ; performances terrain non documentées.','Prototype concept described in the catalogue; field performance not documented.','مفهوم نموذج أولي موصوف في الملف دون بيانات أداء ميداني.'],
['À explorer : étalonnage, autonomie et tableau de bord de supervision.','Explore: calibration, battery life and monitoring dashboard.','لاحقاً: المعايرة والاستقلالية ولوحة المراقبة.']],
meca:[
['Faciliter la rencontre entre automobilistes et mécaniciens.','Make it easier for drivers and mechanics to connect.','تسهيل التواصل بين أصحاب السيارات والميكانيكيين.'],
['Concevoir des parcours et des maquettes interactives pour rechercher un service et comprendre les options.','Design flows and interactive mockups for finding services and understanding options.','تصميم مسارات ونماذج تفاعلية للبحث عن الخدمة وفهم الخيارات.'],
['Conception UI/UX et réflexion sur l’expérience utilisateur.','UI/UX design and user experience exploration.','تصميم الواجهات ودراسة تجربة المستخدم.'],
['Projet de conception et maquettes, pas une plateforme commerciale déployée revendiquée.','Design and mockup project, not a claimed deployed commercial platform.','مشروع تصميم ونماذج دون ادعاء منصة تجارية منشورة.'],
['À explorer : recherche géographique, prise de rendez-vous et tests des parcours.','Explore: geographic search, appointments and user-flow testing.','لاحقاً: البحث الجغرافي والمواعيد واختبار المسارات.']],
tennis:[
['Transformer les notions de programmation Android en expérience de jeu.','Turn Android programming concepts into a game experience.','تحويل مفاهيم برمجة أندرويد إلى تجربة لعب.'],
['Jeu de tennis Android en Kotlin.','Android tennis game in Kotlin.','لعبة تنس أندرويد بلغة Kotlin.'],
['Développement mobile et logique de jeu.','Mobile development and game logic.','تطوير الهاتف ومنطق اللعبة.'],
['Projet Android avec dépôt GitHub associé dans le catalogue.','Android project with an associated GitHub repository in the catalogue.','مشروع أندرويد مع مستودع GitHub مدرج في الملف.'],
['À explorer : niveaux de difficulté, meilleurs scores et retour haptique.','Explore: difficulty levels, high scores and haptic feedback.','لاحقاً: مستويات صعوبة وأفضل النتائج واهتزازات.']],
nba:[
['Explorer les interfaces interactives avec un thème basketball.','Explore interactive interfaces with a basketball theme.','استكشاف الواجهات التفاعلية بموضوع كرة السلة.'],
['Application Android de jeu de basketball, développée en Kotlin.','Android basketball game developed in Kotlin.','تطبيق لعبة كرة سلة لأندرويد بلغة Kotlin.'],
['Développement mobile et pratique des interactions.','Mobile development and interaction practice.','تطوير الهاتف والتدرب على التفاعلات.'],
['Projet mobile répertorié dans le catalogue.','Mobile project listed in the catalogue.','مشروع هاتف مدرج في الملف.'],
['À explorer : progression, statistiques de partie et accessibilité des commandes.','Explore: progression, game statistics and accessible controls.','لاحقاً: التقدم وإحصائيات اللعب وإمكانية الوصول للتحكم.']],
calc:[
['Mettre en pratique une interface claire pour les opérations de calcul usuelles.','Practise a clear interface for everyday calculations.','تطبيق واجهة واضحة للعمليات الحسابية اليومية.'],
['Application de calcul Android, conçue avec les outils de développement mobile.','Android calculator built using mobile development tools.','تطبيق آلة حاسبة لأندرويد بأدوات تطوير الهاتف.'],
['Pratique de Kotlin, logique de calcul et gestion des entrées.','Practice of Kotlin, calculation logic and input handling.','التدرب على Kotlin ومنطق الحساب وإدارة المدخلات.'],
['Application d’apprentissage répertoriée dans le catalogue.','Learning application listed in the catalogue.','تطبيق تعليمي مدرج في الملف.'],
['À explorer : validation des entrées, historique et tests des cas limites.','Explore: input validation, history and edge-case testing.','لاحقاً: التحقق من المدخلات والسجل واختبار الحالات الحدية.']],
carnet:[
['Organiser les contacts et rendre les informations faciles à retrouver.','Organise contacts and make information easy to find.','تنظيم جهات الاتصال وتسهيل الوصول إلى المعلومات.'],
['Application de gestion de contacts mettant en pratique la programmation orientée objet.','Contact-management app practising object-oriented programming.','تطبيق لإدارة جهات الاتصال يطبق البرمجة كائنية التوجه.'],
['Modélisation des données et logique applicative.','Data modelling and application logic.','نمذجة البيانات والمنطق التطبيقي.'],
['Projet pédagogique répertorié dans le catalogue.','Educational project listed in the catalogue.','مشروع تعليمي مدرج في الملف.'],
['À explorer : recherche, validation, export et suppression confirmée.','Explore: search, validation, export and confirmed deletion.','لاحقاً: البحث والتحقق والتصدير وتأكيد الحذف.']]
};
