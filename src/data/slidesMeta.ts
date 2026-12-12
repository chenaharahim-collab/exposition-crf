import { BiText } from './paperAnalysis';

export interface SlideDefinition {
  id: string;
  number: string;
  sectionId: 'intro' | 'methods' | 'results' | 'critique' | 'implications';
  sectionLabel: BiText;
  title: BiText;
  subtitle: BiText;
  speakerNotes: BiText;
}

export const NAV_CHAPTERS: Array<{
  id: SlideDefinition['sectionId'];
  label: BiText;
  targetSlideIndex: number;
}> = [
  { id: 'intro', label: { ar: 'الورقة والإشكالية', fr: 'Article & Cadre' }, targetSlideIndex: 0 },
  { id: 'methods', label: { ar: 'المنهجية والنمذجة', fr: 'Méthodologie' }, targetSlideIndex: 3 },
  { id: 'results', label: { ar: 'النتائج الكمية', fr: 'Résultats' }, targetSlideIndex: 5 },
  { id: 'critique', label: { ar: 'التقييم النقدي', fr: 'Analyse critique' }, targetSlideIndex: 10 },
  { id: 'implications', label: { ar: 'التوصيات والشكر', fr: 'Gestion & Merci' }, targetSlideIndex: 12 },
];

export const SLIDES_META: SlideDefinition[] = [
  {
    id: 'page-de-garde',
    number: '01',
    sectionId: 'intro',
    sectionLabel: { ar: 'واجهة الموضوع', fr: 'Page de garde' },
    title: {
      ar: 'تحليل مقال علمي: التأثيرات الزمنية لحرائق الغابات على طيور الغابات',
      fr: 'Analyse d’un article scientifique : effets temporels des feux de forêt sur les oiseaux forestiers',
    },
    subtitle: {
      ar: 'المدرسة الوطنية العليا للغابات — حفظ الموارد الغابية · إعداد: شناح عبد الرحيم وقطاف أسامة · إشراف: د. ققد م.',
      fr: 'École Nationale Supérieure des Forêts · Conservation des ressources forestières · Présenté par Chenah Abderrahim & Guettaf Oussama · Dir. Dr. Guegued M.',
    },
    speakerNotes: {
      ar: 'شريحة الغلاف الرسمية للموضوع: من إعداد الطالبين شناح عبد الرحيم وقطاف أسامة تحت إشراف الدكتور ققد م. بالمدرسة الوطنية العليا للغابات (تخصص حفظ الموارد الغابية)، لتحليل دراسة Puig-Gironès et al. (2023) المنشورة في مجلة Forest Ecology and Management (المجلد 549).',
      fr: 'Page de garde officielle de la présentation réalisée par Chenah Abderrahim et Guettaf Oussama sous la direction du Dr. Guegued M. (ENSF — Conservation des ressources forestières), portant sur l’analyse critique de l’article de Puig-Gironès et al. (2023) paru dans Forest Ecology and Management, Vol. 549.',
    },
  },
  {
    id: 'cover',
    number: '02',
    sectionId: 'intro',
    sectionLabel: { ar: 'الهوية الببليوغرافية', fr: 'Identité bibliographique' },
    title: {
      ar: 'التأثيرات الزمنية لحرائق الغابات على طيور الغابات: هل أبقى أم أرحل؟',
      fr: 'Effets temporels des incendies de forêt sur les oiseaux forestiers : rester ou partir ?',
    },
    subtitle: {
      ar: 'قراءة تحليلية ونقدية معمّقة لدراسة منشورة في Forest Ecology and Management (2023)',
      fr: 'Analyse académique et critique de l’étude de Puig-Gironès et al. (2023)',
    },
    speakerNotes: {
      ar: 'نفتتح التحليل بتحديد السياق الببليوغرافي: نُشرت الدراسة في أكتوبر 2023 في مجلة Forest Ecology and Management (المجلد 549)، وهي ثمرة تعاون بين جامعات ومراكز أبحاث إيكولوجية رائدة في كتالونيا والبرتغال (UdG, UB, CREAF, CSIC). العنوان يستعير سؤالاً سلوكياً إيكولوجياً جوهرياً: هل تبقى الطيور المتخصصة في المواقع المحترقة بفعل الوفاء المكاني (Site Fidelity) أم تهاجر بحثاً عن موائل غير متضررة؟ حجم العينة ضخم استثنائياً: 68 حريقاً، 685 مقطع مسح، 3,048 تعداداً ميدانياً على مدى 11 عاماً.',
      fr: 'Cadre bibliographique de l’article publié en octobre 2023 dans Forest Ecology and Management (Vol. 549), issu d’une collaboration entre l’UdG, l’UB, le CREAF, le CSIC et l’Université de Porto. La question centrale oppose la fidélité au site (site fidelity) à l’abandon post-incendie sur un jeu de données exceptionnel de 11 ans : 68 zones brûlées, 685 transects et 3 048 relevés ornithologiques.',
    },
  },
  {
    id: 'framework',
    number: '03',
    sectionId: 'intro',
    sectionLabel: { ar: 'الإطار النظري والفرضيات', fr: 'Cadre théorique' },
    title: {
      ar: 'الإشكالية العلمية: تحوّل أنظمة الحرائق والفرضيات الخمس',
      fr: 'Régimes de feux altérés et cinq hypothèses explicites',
    },
    subtitle: {
      ar: 'كيف يعيد الحريق وتواتره وتغير المناخ تشكيل موائل الطيور الغابية المتوسطية؟',
      fr: 'Démêler le rôle de la pyrodiversité, de la fidélité au site, de l’aridité et des coupes après feu',
    },
    speakerNotes: {
      ar: 'في النظم المتوسطية، أدى تضافر إخماد الحرائق، والتغير المناخي، وهجر الأراضي الزراعية (مما عزز التشجير التلقائي وتراكم الوقود الحيوي) إلى حرائق أكثر شدة وأقصر دورة زمنية. يختبر الباحثون خمس فرضيات واضحة: (1) وفاء الموقع يرفع الوجود الأولي بعد الحريق ثم يتناقص؛ (2) المناطق الرطبة تدعم تعافياً أسرع من الجافة؛ (3) انخفاض شدة الحريق وارتفاع تباينه (Pyrodiversity) يعززان التنوع؛ (4) البقع غير المحترقة تعمل كملاجئ وركائز إيكولوجية؛ (5) القطع الإنقاذي يخفض التنوع البيولوجي.',
      fr: 'En région méditerranéenne, la déprise agricole, la suppression des feux et le réchauffement climatique favorisent l’accumulation de combustible et des incendies plus intenses et fréquents. L’étude teste cinq prédictions falsifiables dans un cadre statistique unifié : fidélité au site (H1), gradient hydrique (H2), sévérité et hétérogénéité du feu (H3), îlots non brûlés (H4) et exploitation après incendie (H5).',
    },
  },
  {
    id: 'sampling',
    number: '04',
    sectionId: 'methods',
    sectionLabel: { ar: 'التصميم الميداني والمكاني', fr: 'Échantillonnage & SIG' },
    title: {
      ar: 'منطقة الدراسة وبروتوكول المسح الميداني والاستشعار عن بُعد',
      fr: 'Aire d’étude, protocole de transects et télédétection',
    },
    subtitle: {
      ar: 'دمج المسوحات الأورنيثولوجية في كتالونيا (32,100 كم²) مع مؤشرات Landsat dNBR وخرائط CORINE',
      fr: 'Couplage de 685 transects en Catalogne (32 100 km²) avec les indices Landsat dNBR et CORINE',
    },
    speakerNotes: {
      ar: 'نركز هنا على الدقة المكانية والمنهجية في التصميم: تغطي الدراسة كتالونيا حيث احترق نحو 25% من المناطق البرية منذ 1975. كل مقطع بمساحة 500×200 متر (10 هكتارات) يبعد 150 م على الأقل عن غيره و50 م عن حافة الحريق. تم حساب شدة الحريق وتباينه باستخدام مؤشر dNBR من صور Landsat ضمن نطاق عازل 100 متر، كما عُرّفت البقع غير المحترقة ببكسلات dNBR < -251 ومساحة تتجاوز 625 م²، وقيس أدنى مسافة إليها كل 10 أمتار.',
      fr: 'Soulignez la rigueur multi-échelle : en Catalogne (~25 % de milieux naturels brûlés depuis 1975), chaque transect de 500×200 m (10 ha) est relevé en trois périodes de 5 min selon trois bandes de distance (0–25, 25–50, 50–100 m). Un tampon SIG de 100 m permet d’extraire la sévérité (moyenne dNBR) et l’hétérogénéité (écart-type dNBR), tandis que les refuges non brûlés (>625 m², dNBR < -251) sont mesurés tous les 10 m.',
    },
  },
  {
    id: 'modeling',
    number: '05',
    sectionId: 'methods',
    sectionLabel: { ar: 'العمارة الإحصائية', fr: 'Architecture statistique' },
    title: {
      ar: 'النمذجة المختلطة المعمّمة: GAMMs و GLMMs وتوحيد التنوع بيتا',
      fr: 'Modélisation mixte (GAMMs, GLMMs) et standardisation de la diversité β',
    },
    subtitle: {
      ar: 'فصل المنحنيات غير الخطية (TSF, WD) عن التأثيرات الخطية والمكانية وإزالة التداخل الخطي',
      fr: 'Combinaison de splines lissées, d’effets aléatoires emboîtés et du ratio normalisé de Whittaker',
    },
    speakerNotes: {
      ar: 'أحد أبرز نقاط القوة في الورقة هو البناء الإحصائي المتدرج: استخدام GAMMs (عبر حزمة gamm4) لتمثيل الزمن بعد الحريق والعجز المائي كمنحنيات ملساء (Smoothed Splines)، بينما أُدخلت نسبة الغابة قبل الحريق وشدة الحريق وتباينه كمتغيرات خطية لتجنب الإفراط في التوفيق (Overfitting). كما ابتكر الباحثون تطبيعاً ذكياً لمؤشر ويتاكر للتنوع بيتا: (β/γ)×10 لضبطه على مقياس موحد من 0 إلى 10 عبر المواقع والسنوات المختلفة، مع فحص التداخل الخطي عبر GVIF ≤ 2.5.',
      fr: 'Mettez en avant la sophistication analytique : les GAMMs (package gamm4) utilisent des splines pour le temps après incendie et le déficit hydrique, mais des termes linéaires pour le couvert pré-feu, la sévérité et l’hétérogénéité afin d’éviter le surajustement. La diversité β de Whittaker est standardisée sur une échelle [0–10] par (β/γ)×10, avec transects emboîtés dans les feux en effet aléatoire et GVIF ≤ 2,5.',
    },
  },
  {
    id: 'community',
    number: '06',
    sectionId: 'results',
    sectionLabel: { ar: 'بنية المجتمع الطيري', fr: 'Communauté aviaire' },
    title: {
      ar: 'تشكيلة مجتمع طيور الغابات واستكشاف قاعدة بيانات الـ 20 نوعاً',
      fr: 'Structure du peuplement forestier et explorateur des 20 espèces',
    },
    subtitle: {
      ar: '6 أنواع فقط تستحوذ على 61% من إجمالي 7,471 رصداً عبر 68 منطقة محترقة',
      fr: 'Six espèces concentrent 61 % des 7 471 détections ; inspection interactive des tables 2 à 4',
    },
    speakerNotes: {
      ar: 'من بين 27 نوعاً غابياً رُصدت، بلغ متوسط الغنى 13.5 نوعاً لكل حريق و6.2 نوعاً لكل مقطع. استأثرت 6 أنواع شائعة (الشحرور، العندليب، القرقف الكبير، حمامة الغابات، النمنمة، الحسون الظالم) بـ 61% من إجمالي الأرصاد. استُبعدت 7 أنواع نادرة (وجدت في أقل من 12 منطقة) من النمذجة الفردية لكنها أُبقيت في نماذج التنوع الكلي. يمكن للمتلقي هنا النقر على أي نوع لاستعراض معاملات النماذج الثلاثة بدقة.',
      fr: 'Sur les 27 espèces forestières recensées (moyenne : 13,5/incendie et 6,2/transect), 6 espèces dominantes totalisent 61 % des 7 471 contacts. Sept espèces rares (<12 zones) ont été exclues des modèles individuels mais conservées pour les indices de diversité. Utilisez l’explorateur interactif pour consulter les coefficients exacts de chaque espèce.',
    },
  },
  {
    id: 'temporal',
    number: '07',
    sectionId: 'results',
    sectionLabel: { ar: 'الديناميكية الزمنية', fr: 'Dynamique temporelle' },
    title: {
      ar: 'المسار الزمني (1–11 سنة): فخ وفاء الموقع وتعافي الهجرة',
      fr: 'Trajectoires post-incendie (1–11 ans) : fidélité au site et recolonisation',
    },
    subtitle: {
      ar: 'منحنى الجرس المقلوب: تراجع حاد في السنوات 1–6 يليه انتعاش نسبي بعد السنة السابعة',
      fr: 'Courbe en cloche inversée : creux de la 1re à la 6e année suivi d’une reprise à 7–9+ ans',
    },
    speakerNotes: {
      ar: 'هذه هي النتيجة المحورية التي تجيب عن عنوان الورقة: في السنة الأولى بعد الحريق تبدو نسب الوجود مرتفعة نسبياً لأن البالغين ذوي الوفاء العالي للموقع يبقون رغم تدهور الموئل. لكن بين السنة 1 و6 ينهار الوجود والتنوع α وβ بسبب استنزاف الموارد وتشتت الفراخ اليافعة بعيداً عن مواقع التفريخ. بعد السنة 7–9 (وهي مدة تفوق عمر معظم الجواثم الصغيرة) يبدأ التعافي عبر وفود أفراد جدد، خاصة لدى المهاجرات العابرة للصحراء مثل الوقواق والعندليب والصفير الذهبي.',
      fr: 'Résultat clé répondant au titre : la fidélité des adultes maintient une occurrence initiale trompeuse la 1re année. L’épuisement des ressources et la dispersion natale provoquent ensuite un déclin marqué jusqu’à l’année 6. La reprise observée vers 7–9+ ans (au-delà de la longévité de la plupart des passereaux) traduit l’arrivée de nouveaux individus, avec un rebond plus rapide chez 3 des 4 migrateurs transsahariens.',
    },
  },
  {
    id: 'aridity',
    number: '08',
    sectionId: 'results',
    sectionLabel: { ar: 'التدرج المناخي والجفاف', fr: 'Gradient climatique' },
    title: {
      ar: 'مفارقة العجز المائي: عتبة الـ 300 مم وتباين التنوع ألفا وبيتا',
      fr: 'Déficit hydrique et paradoxe de l’aridité : le seuil des 300 mm',
    },
    subtitle: {
      ar: 'انخفاض حاد للوفرة والتنوع ألفا في المواقع الجافة مقابل ارتفاع التنوع بيتا',
      fr: 'Chute de la richesse α en milieu aride face à la hausse relative de la diversité β',
    },
    speakerNotes: {
      ar: 'توضح هذه الشريحة أثراً مناخياً حاسماً في ظل الاحترار العالمي: يرتبط 14 نوعاً بعلاقة دالة مع العجز المائي (PET − ETr)، وتتراجع معظم الأنواع بوضوح عندما يتجاوز العجز 300 مم (منحنيات صاعدة أو جرسية). اللافت هنا هو المفارقة الإحصائية-الإيكولوجية: التنوع ألفا ينخفض في المناطق الجافة، بينما يرتفع التنوع بيتا؛ والسبب أن التنوع الإقليمي (γ) في المواقع القاحلة يكون منخفضاً أصلاً، مما يجعل أي اختلاف موضعي يرفع نسبة الاستبدال.',
      fr: 'Quatorze espèces répondent significativement au déficit hydrique de Thornthwaite (8 tendances inclinées, 7 en cloche), chutant fortement au-delà de 300 mm. Soulignez le paradoxe : la diversité α décroît avec l’aridité tandis que la diversité β augmente, car une faible richesse régionale γ amplifie mathématiquement le taux de renouvellement entre transects.',
    },
  },
  {
    id: 'pyrodiversity',
    number: '09',
    sectionId: 'results',
    sectionLabel: { ar: 'التنوع الناري والموروثات', fr: 'Pyrodiversité & Refuges' },
    title: {
      ar: 'إعادة توزيع الموارد: تفوق التنوع الناري والبقع غير المحترقة',
      fr: 'Pyrodiversité et îlots non brûlés : l’hypothèse de redistribution des ressources',
    },
    subtitle: {
      ar: '17 من 20 نوعاً وجميع مؤشرات التنوع الستة تستفيد طردياً من كثافة الجزر غير المحترقة',
      fr: '17 espèces sur 20 et les 6 indices de diversité favorisés par la densité des refuges non brûlés',
    },
    speakerNotes: {
      ar: 'تؤكد النتائج أن التباين المكاني داخل المحيط المحترق أهم من الحريق بحد ذاته (دعماً لفرضية إعادة توزيع الموارد لـ Fahrig et al., 2011). بينما أضرت شدة الحريق بـ 7 أنواع وبالتنوع ألفا (-0.85 ± 0.22)، فإن تباين الشدة (Fire Heterogeneity) رفع الوجود لدى 13 نوعاً وجميع مقاييس التنوع ما عدا بيتا المهاجرات. أما كثافة البقع غير المحترقة (>625 م²) فكانت العامل الأقوى إطلاقاً: إيجابية لدى 17 نوعاً وجميع مؤشرات التنوع الستة!',
      fr: 'Ces résultats valident l’hypothèse de redistribution des ressources (Fahrig et al., 2011) : l’hétérogénéité spatiale du feu (+0,86 α ; 13 espèces) et surtout la densité de patchs non brûlés (17/20 espèces et les 6 métriques de diversité) priment sur l’incendie en soi. À l’inverse, la sévérité moyenne (−0,85 α), la taille du feu et la distance aux refuges freinent la persistance aviaire.',
    },
  },
  {
    id: 'management',
    number: '10',
    sectionId: 'results',
    sectionLabel: { ar: 'التدخلات بعد الحريق', fr: 'Gestion post-incendie' },
    title: {
      ar: 'القطع الإنقاذي مقابل أكوام الحطب: أثر متعارض على الطيور',
      fr: 'Coupes de sauvetage vs tas de rémanents : effets contrastés',
    },
    subtitle: {
      ar: 'تضرر 10 أنواع من القطع الإنقاذي التقليدي مقابل دور تعويضي جزئي لأكوام بقايا الأخشاب للمقيمة',
      fr: 'Impact négatif de l’exploitation sur 10 espèces vs effet compensatoire partiel des tas de bois',
    },
    speakerNotes: {
      ar: 'في الجدول الرابع، يؤثر القطع الإنقاذي التقليدي سلباً على 10 من أصل 20 نوعاً (وخاصة نقار الخشب وداب الشجر والقرقف والطيور المقيمة؛ التنوع ألفا -0.07 ± 0.01، المقيمة -0.11 ± 0.01)، بينما استفاد نوعان فقط (العندليب +0.12 والصعو +0.10). في المقابل، ترك أكوام بقايا الأخشاب زاد غنى الطيور المقيمة (+0.06 ± 0.02) كملجأ ومصدر غذاء، لكنه خفض غنى المهاجرات (-0.07 ± 0.03) — مما يبرز تعقيد الاستجابات المعتمدة على السمات الوظيفية.',
      fr: 'Les coupes de sauvetage suppriment les arbres morts sur pied (chandelles) et cavités, pénalisant 10/20 espèces dans la Table 4, la diversité α (−0,07 ± 0,01) et les résidentes (−0,11 ± 0,01) ; seuls le Rossignol (+0,12) et le Roitelet (+0,10) en bénéficient. Le maintien de tas de bois atténue partiellement cette perte pour les résidentes (+0,06 ± 0,02) mais pénalise les migratrices (−0,07 ± 0,03).',
    },
  },
  {
    id: 'hypotheses',
    number: '11',
    sectionId: 'critique',
    sectionLabel: { ar: 'اختبار الفرضيات', fr: 'Bilan des hypothèses' },
    title: {
      ar: 'مصفوفة التحقق الإمبريقي من الفرضيات البحثية الخمس',
      fr: 'Matrice de validation empirique des cinq prédictions',
    },
    subtitle: {
      ar: 'مقارنة دقيقة بين التنبؤات النظرية في المقدمة والنتائج الإحصائية الفعلية',
      fr: 'Confrontation des hypothèses initiales aux preuves statistiques et nuances écologiques',
    },
    speakerNotes: {
      ar: 'تتيح هذه الشريحة تقييماً محكماً لاتساق الورقة الداخلي: تحققت الفرضيات الخمس بدرجات متفاوتة مع فوارق إيكولوجية دقيقة. الفرضية الأولى تطلبت تفسيراً ثنائي الطور (تراجع 1–6 سنوات ثم تعافٍ). الفرضية الثانية استثنت التنوع بيتا الذي ارتفع في الجفاف. الفرضيتان الثالثة والرابعة حظيتا بأقوى دعم إمبريقي. الفرضية الخامسة تحققت للتنوع ألفا والمقيمة لكنها لم تكن دالة إحصائياً للتنوع بيتا.',
      fr: 'Synthèse rigoureuse de la cohérence interne : les cinq prédictions sont globalement validées mais avec des nuances majeures. H1 révèle une dynamique biphasique (creux 1–6 ans puis reprise), H2 montre une inversion pour la diversité β en milieu sec, H3 et H4 reçoivent un appui unanime, et H5 reste non significative sur la diversité β.',
    },
  },
  {
    id: 'critique',
    number: '12',
    sectionId: 'critique',
    sectionLabel: { ar: 'النقد الأكاديمي المحكّم', fr: 'Relecture critique' },
    title: {
      ar: 'التقييم المنهجي والنقدي: نقاط القوة، القيود، وهفوات التحرير',
      fr: 'Forces méthodologiques, limites d’inférence et audit éditorial',
    },
    subtitle: {
      ar: 'قراءة فاحصة بعين المحكّم العلمي تكشف القيود الإحصائية وتناقضات طفيفة في الجداول',
      fr: 'Évaluation de pair à pair des biais de détectabilité, scores ordinaux et écarts mineurs de publication',
    },
    speakerNotes: {
      ar: 'هنا يتجلى التحليل الأكاديمي الاحترافي: بعد إبراز نقاط القوة الكبرى (حجم العينة والنمذجة المختلطة وتطبيع بيتا)، نرصد أربعة قيود وهفوات: (1) غياب بيانات ما قبل الحريق يجعل الفصل بين وفاء الموقع والهجرة استدلالياً؛ (2) استخدام تكرار الظهور (0–1) لا يعالج بالكامل تفاوت القابلية للاكتشاف (Detection Probability) بين الموائل المفتوحة والكثيفة؛ (3) الاعتماد على تقديرات رتبية (0–4) للقطع وبقايا الأخشاب بدل القياس الحجمي أو LiDAR؛ (4) تناقضات تحريرية دقيقة: عنوان الجدول 4 يذكر خطأً "open-habitat" بدل "forest"، والجدول 1 يذكر 1–9 سنوات، ونص ص7 يذكر 18 نوعاً لـ TSF و9 أنواع سلبية للقطع بينما الجداول 2 و4 تُظهر 19 و10 على التوالي.',
      fr: 'Une relecture critique rigoureuse salue l’ampleur des 3 048 relevés et la robustesse GAMM/GLMM, tout en relevant quatre limites : (1) l’absence de données pré-incendie ou de baguage rend la distinction entre fidélité au site et immigration inférentielle ; (2) la fréquence d’occurrence (0–1) ne modélise pas explicitement la détectabilité variable selon la fermeture du couvert ; (3) les scores ordinaux (0–4) manquent de métriques LiDAR ou volumétriques (m³/ha) ; (4) trois coquilles éditoriales : légende de la Table 4 indiquant « open-habitat », texte p. 7 citant 18 espèces pour TSF et 9 négatives aux coupes contre 19 et 10 dans les Tables 2 et 4.',
    },
  },
  {
    id: 'implications',
    number: '13',
    sectionId: 'implications',
    sectionLabel: { ar: 'التوصيات والآفاق', fr: 'Gestion & Perspectives' },
    title: {
      ar: 'التوصيات الإدارية لحفظ الغابات وخارطة البحث المستقبلي',
      fr: 'Recommandations sylvicoles et perspectives de recherche',
    },
    subtitle: {
      ar: 'من إدارة الحرائق القمعية إلى هندسة الفسيفساء البيئية والتعافي الطبيعي الموجه',
      fr: 'Vers une sylviculture post-incendie fondée sur les mosaïques paysagères et le suivi BACI',
    },
    speakerNotes: {
      ar: 'نختتم التوصيات العملية بأربعة محاور موثقة بالبيانات لمديري الغابات: (1) حماية البقع غير المحترقة (>625 م²) كركائز بيولوجية في قلب الحرائق؛ (2) تقليص القطع الإنقاذي التقليدي ومنع الآليات الثقيلة داخل الجزر الحية ومجاري الأودية؛ (3) تجميع بقايا الأخشاب في أكوام عند الضرورة مع مراقبة أثرها المتباين على المهاجرات؛ (4) أولوية التدخل في الأحزمة الجافة (>300 مم عجز مائي). وأفقياً: نقترح دراسات BACI بالتوسيم (Ringing) ودمج LiDAR ثلاثي الأبعاد.',
      fr: 'Présentez les quatre préconisations opérationnelles : préserver les îlots non brûlés (>625 m²), limiter les coupes de sauvetage et interdire les engins lourds dans les refuges et ripisylves, regrouper les rémanents en tas ciblés, et prioriser les zones arides (>300 mm). En perspectives : protocoles BACI avec baguage et cartographie LiDAR 3D.',
    },
  },
  {
    id: 'acknowledgements',
    number: '14',
    sectionId: 'implications',
    sectionLabel: { ar: 'شكر وتقدير', fr: 'Remerciements' },
    title: {
      ar: 'شكراً لحسن إصغائكم وتفاعلكم',
      fr: 'Merci pour votre attention',
    },
    subtitle: {
      ar: 'المدرسة الوطنية العليا للغابات — حفظ الموارد الغابية · تقديم: شناح عبد الرحيم وقطاف أسامة · إشراف: د. ققد م.',
      fr: 'École Nationale Supérieure des Forêts · Conservation des ressources forestières · Chenah Abderrahim & Guettaf Oussama',
    },
    speakerNotes: {
      ar: 'شريحة الختام والشكر: نجدد الشكر للدكتور ققد م. على الإشراف والتوجيه، ولأعضاء هيئة التدريس والزملاء في المدرسة الوطنية العليا للغابات على تفاعلهم ومناقشاتهم العلمية.',
      fr: 'Diapositive de clôture : nous remercions chaleureusement le Dr. Guegued M. pour son encadrement, ainsi que le jury et nos collègues de l’École Nationale Supérieure des Forêts pour leur attention et leurs échanges.',
    },
  },
];
