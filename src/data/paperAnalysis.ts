export type Lang = 'ar' | 'fr';

export interface BiText {
  ar: string;
  fr: string;
}

export interface CoefValue {
  estimate: number | null;
  se: number | null;
  signOnly?: '+' | '-';
  significant: boolean;
}

export interface SpeciesRecord {
  code: string;
  commonName: string;
  frenchName: string;
  arabicName: string;
  scientificName: string;
  migratory: 'Sedentary' | 'Migrant';
  habitat: string;
  areasPresent: number;
  transectsPresent: number;
  detections?: number;
  tsfTrend: 'Irruptive' | 'Inverse-irruptive' | 'Decline' | 'Incline' | 'Bell-shaped' | 'Inverted-bell' | 'Non-sig';
  wdTrend: 'Incline' | 'Bell-shaped' | 'Decline' | 'Non-sig';
  gamm: {
    preFireForest: CoefValue;
    fireSeverity: CoefValue;
    fireHeterogeneity: CoefValue;
    tsfEdf: number | null;
    wdEdf: number | null;
  };
  spatial: {
    distUnburnt: CoefValue;
    burntAreaSize: CoefValue;
    unburntDensity: CoefValue;
  };
  management: {
    salvageLogging: CoefValue;
    woodDebris: CoefValue;
  };
}

export interface DiversityMetricRow {
  id: string;
  label: BiText;
  gamm: {
    preFireForest: CoefValue;
    fireSeverity: CoefValue;
    fireHeterogeneity: CoefValue;
    tsfEdf: number | null;
    wdEdf: number | null;
  };
  spatial: {
    distUnburnt: CoefValue;
    burntAreaSize: CoefValue;
    unburntDensity: CoefValue;
  };
  management: {
    salvageLogging: CoefValue;
    woodDebris: CoefValue;
  };
}

export const sig = (estimate: number, se: number): CoefValue => ({
  estimate,
  se,
  significant: true,
});

export const nonSig = (signOnly: '+' | '-'): CoefValue => ({
  estimate: null,
  se: null,
  signOnly,
  significant: false,
});

export const PRESENTER_META = {
  institution: {
    ar: 'المدرسة الوطنية العليا للغابات — حفظ الموارد الغابية',
    fr: 'École Nationale Supérieure des Forêts · Conservation des ressources forestières',
  },
  presenters: ['Chenah Abderrahim', 'Guettaf Oussama'],
  supervisor: 'Dr. Guegued M.',
  coverImage: '/assets/aistudio/image_5243ff4f.png',
  speciesPlateImage: '/assets/aistudio/Gemini_Generated_Image_qpu552qpu552qpu5_16c80f43.jpeg',
};

export function getBirdImagePath(code: string): string {
  return `/assets/birds/${code}.jpg`;
}

export const PAPER_META = {
  titleEn: 'Examining the temporal effects of wildfires on forest birds: Should I stay or should I go?',
  titleFr: 'Effets temporels des incendies de forêt sur les oiseaux forestiers : rester ou partir ?',
  titleAr: 'دراسة التأثيرات الزمنية لحرائق الغابات على طيور الغابات: هل أبقى أم أرحل؟',
  journal: 'Forest Ecology and Management',
  volume: '549 (2023) 121439',
  doi: '10.1016/j.foreco.2023.121439',
  publishedDate: '2023-10-04',
  license: 'CC BY 4.0 · Elsevier B.V.',
  authors: [
    { name: 'Roger Puig-Gironès', affiliation: 'Univ. de Girona & IRBIO-UB', role: 'Lead & Corresponding' },
    { name: 'Lluís Brotons', affiliation: 'CREAF · CSIC · CTFC · ICO', role: 'Supervision & Resources' },
    { name: 'Pere Pons', affiliation: 'Univ. de Girona', role: 'Supervision & Resources' },
    { name: 'Marc Franch', affiliation: 'Univ. de Girona & CICGE-Porto', role: 'Analysis & Software' },
  ],
  scaleStats: [
    { id: 'fires', value: '68', unit: { ar: 'منطقة محترقة', fr: 'Zones brûlées' }, detail: { ar: '51 – 6 647 هكتار (2000–2011)', fr: '51 – 6 647 ha (2000–2011)' } },
    { id: 'transects', value: '685', unit: { ar: 'مقطع مسح', fr: 'Transects' }, detail: { ar: '500×200 م (≥10 هكتار/مقطع)', fr: '500×200 m (≥10 ha chacun)' } },
    { id: 'censuses', value: '3,048', unit: { ar: 'تعداد ميداني', fr: 'Relevés de terrain' }, detail: { ar: '1–11 سنة بعد الحريق', fr: '1–11 ans post-incendie' } },
    { id: 'detections', value: '7,471', unit: { ar: 'رصد ميداني', fr: 'Détections' }, detail: { ar: '27 نوعاً (20 بالتحليل الفردي)', fr: '27 espèces (20 modélisées)' } },
  ],
};

export const TOP_DETECTION_SPECIES = [
  { code: 'TURMER', scientific: 'Turdus merula', ar: 'الشحرور الشائع', fr: 'Merle noir', detections: 1177, areas: 66, migratory: 'Sedentary' as const },
  { code: 'LUSMEG', scientific: 'Luscinia megarhynchos', ar: 'العندليب الشائع', fr: 'Rossignol philomèle', detections: 1031, areas: 58, migratory: 'Migrant' as const },
  { code: 'PARMAJ', scientific: 'Parus major', ar: 'القرقف الكبير', fr: 'Mésange charbonnière', detections: 852, areas: 65, migratory: 'Sedentary' as const },
  { code: 'COLPAL', scientific: 'Columba palumbus', ar: 'حمامة الغابات الشائعة', fr: 'Pigeon ramier', detections: 604, areas: 61, migratory: 'Sedentary' as const },
  { code: 'TROTRO', scientific: 'Troglodytes troglodytes', ar: 'النمنمة الأوراسية', fr: 'Troglodyte mignon', detections: 508, areas: 45, migratory: 'Sedentary' as const },
  { code: 'FRICOE', scientific: 'Fringilla coelebs', ar: 'الحسون الظالم', fr: 'Pinson des arbres', detections: 401, areas: 40, migratory: 'Migrant' as const },
];

export const SPECIES_DATA: SpeciesRecord[] = [
  {
    code: 'AEGCAU',
    commonName: 'Long-tailed tit',
    frenchName: 'Mésange à longue queue',
    arabicName: 'القرقف طويل الذيل',
    scientificName: 'Aegithalos caudatus',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 31,
    transectsPresent: 62,
    tsfTrend: 'Inverse-irruptive',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: nonSig('+'), tsfEdf: 3.58, wdEdf: null },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.68, 0.10) },
    management: { salvageLogging: sig(-0.48, 0.18), woodDebris: nonSig('-') },
  },
  {
    code: 'CERBRA',
    commonName: 'Short-toed treecreeper',
    frenchName: 'Grimpereau des jardins',
    arabicName: 'داب الشجر قصير الأصابع',
    scientificName: 'Certhia brachydactyla',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 42,
    transectsPresent: 169,
    tsfTrend: 'Irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: sig(0.93, 0.19), fireSeverity: sig(-3.36, 0.91), fireHeterogeneity: sig(2.47, 0.72), tsfEdf: 2.54, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-1.05, 0.47), unburntDensity: sig(0.55, 0.07) },
    management: { salvageLogging: sig(-0.39, 0.07), woodDebris: sig(0.26, 0.10) },
  },
  {
    code: 'COLPAL',
    commonName: 'Common wood pigeon',
    frenchName: 'Pigeon ramier',
    arabicName: 'حمامة الغابات الشائعة',
    scientificName: 'Columba palumbus',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 61,
    transectsPresent: 344,
    detections: 604,
    tsfTrend: 'Decline',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: nonSig('+'), fireSeverity: sig(-2.36, 0.56), fireHeterogeneity: sig(1.41, 0.43), tsfEdf: 1.06, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-0.79, 0.20), burntAreaSize: sig(-0.62, 0.29), unburntDensity: sig(0.27, 0.05) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('-') },
  },
  {
    code: 'CUCCAN',
    commonName: 'Common cuckoo',
    frenchName: 'Coucou gris',
    arabicName: 'الوقواق الشائع',
    scientificName: 'Cuculus canorus',
    migratory: 'Migrant',
    habitat: 'Generalist forest',
    areasPresent: 44,
    transectsPresent: 176,
    tsfTrend: 'Irruptive',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('+'), fireHeterogeneity: sig(1.17, 0.60), tsfEdf: 5.67, wdEdf: null },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: nonSig('+') },
    management: { salvageLogging: nonSig('+'), woodDebris: sig(-0.24, 0.11) },
  },
  {
    code: 'DENMAJ',
    commonName: 'Great spotted woodpecker',
    frenchName: 'Pic épeiche',
    arabicName: 'نقار الخشب المرقط الكبير',
    scientificName: 'Dendrocopos major',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 38,
    transectsPresent: 141,
    tsfTrend: 'Irruptive',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: nonSig('+'), tsfEdf: 1.74, wdEdf: 2.07 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.26, 0.08) },
    management: { salvageLogging: sig(-0.24, 0.07), woodDebris: nonSig('+') },
  },
  {
    code: 'ERIRUB',
    commonName: 'European robin',
    frenchName: 'Rouge-gorge familier',
    arabicName: 'أبو الحناء الأوروبي',
    scientificName: 'Erithacus rubecula',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 37,
    transectsPresent: 140,
    tsfTrend: 'Inverse-irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: nonSig('+'), fireSeverity: sig(-2.53, 1.06), fireHeterogeneity: sig(3.15, 0.84), tsfEdf: 4.57, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.63, 0.09) },
    management: { salvageLogging: sig(-0.33, 0.08), woodDebris: nonSig('+') },
  },
  {
    code: 'FRICOE',
    commonName: 'Common chaffinch',
    frenchName: 'Pinson des arbres',
    arabicName: 'الحسون الظالم',
    scientificName: 'Fringilla coelebs',
    migratory: 'Migrant',
    habitat: 'Generalist forest',
    areasPresent: 40,
    transectsPresent: 224,
    detections: 401,
    tsfTrend: 'Irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: sig(0.99, 0.17), fireSeverity: nonSig('-'), fireHeterogeneity: sig(1.28, 0.65), tsfEdf: 4.45, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('+'), unburntDensity: sig(0.25, 0.07) },
    management: { salvageLogging: sig(-0.50, 0.07), woodDebris: sig(0.25, 0.09) },
  },
  {
    code: 'GARGLA',
    commonName: 'Eurasian jay',
    frenchName: 'Geai des chênes',
    arabicName: 'القيق الأوراسي',
    scientificName: 'Garrulus glandarius',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 52,
    transectsPresent: 205,
    tsfTrend: 'Irruptive',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: sig(0.36, 0.15), fireSeverity: nonSig('-'), fireHeterogeneity: nonSig('+'), tsfEdf: 2.21, wdEdf: 2.31 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-0.86, 0.31), unburntDensity: sig(0.12, 0.06) },
    management: { salvageLogging: nonSig('+'), woodDebris: sig(0.24, 0.07) },
  },
  {
    code: 'LUSMEG',
    commonName: 'Common nightingale',
    frenchName: 'Rossignol philomèle',
    arabicName: 'العندليب الشائع',
    scientificName: 'Luscinia megarhynchos',
    migratory: 'Migrant',
    habitat: 'Humid forests',
    areasPresent: 58,
    transectsPresent: 434,
    detections: 1031,
    tsfTrend: 'Inverted-bell',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: nonSig('+'), fireSeverity: sig(-1.78, 0.73), fireHeterogeneity: sig(1.45, 0.51), tsfEdf: 6.57, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-0.48, 0.21), burntAreaSize: nonSig('+'), unburntDensity: sig(0.24, 0.05) },
    management: { salvageLogging: sig(0.12, 0.04), woodDebris: sig(-0.24, 0.07) },
  },
  {
    code: 'ORIORI',
    commonName: 'Eurasian golden oriole',
    frenchName: "Loriot d'Europe",
    arabicName: 'الصفير الذهبي الأوراسي',
    scientificName: 'Oriolus oriolus',
    migratory: 'Migrant',
    habitat: 'Humid forests',
    areasPresent: 52,
    transectsPresent: 208,
    tsfTrend: 'Incline',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: sig(0.41, 0.18), fireSeverity: sig(-1.70, 0.74), fireHeterogeneity: nonSig('+'), tsfEdf: 1.00, wdEdf: null },
    spatial: { distUnburnt: sig(-0.61, 0.27), burntAreaSize: nonSig('-'), unburntDensity: sig(0.14, 0.07) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('+') },
  },
  {
    code: 'PARATE',
    commonName: 'Coal tit',
    frenchName: 'Mésange noire',
    arabicName: 'القرقف الفحمي',
    scientificName: 'Periparus ater',
    migratory: 'Sedentary',
    habitat: 'Coniferous forests',
    areasPresent: 12,
    transectsPresent: 17,
    tsfTrend: 'Non-sig',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('+'), fireHeterogeneity: nonSig('-'), tsfEdf: null, wdEdf: null },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: nonSig('+') },
    management: { salvageLogging: sig(-0.06, 0.002), woodDebris: sig(-1.99, 0.003) },
  },
  {
    code: 'PARCAE',
    commonName: 'Eurasian blue tit',
    frenchName: 'Mésange bleue',
    arabicName: 'القرقف الأزرق',
    scientificName: 'Cyanistes caeruleus',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 39,
    transectsPresent: 167,
    tsfTrend: 'Irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: sig(0.58, 0.17), fireSeverity: nonSig('-'), fireHeterogeneity: sig(1.85, 0.66), tsfEdf: 1.85, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('+'), unburntDensity: sig(0.30, 0.08) },
    management: { salvageLogging: sig(-0.29, 0.07), woodDebris: sig(0.18, 0.09) },
  },
  {
    code: 'PARCRI',
    commonName: 'European crested tit',
    frenchName: 'Mésange huppée',
    arabicName: 'القرقف المتوج الأوروبي',
    scientificName: 'Lophophanes cristatus',
    migratory: 'Sedentary',
    habitat: 'Coniferous forests',
    areasPresent: 52,
    transectsPresent: 204,
    tsfTrend: 'Irruptive',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: sig(0.42, 0.18), fireSeverity: nonSig('-'), fireHeterogeneity: sig(2.69, 0.63), tsfEdf: 3.04, wdEdf: null },
    spatial: { distUnburnt: sig(-0.58, 0.29), burntAreaSize: sig(-1.11, 0.38), unburntDensity: sig(0.45, 0.07) },
    management: { salvageLogging: sig(-0.32, 0.07), woodDebris: nonSig('+') },
  },
  {
    code: 'PARMAJ',
    commonName: 'Great tit',
    frenchName: 'Mésange charbonnière',
    arabicName: 'القرقف الكبير',
    scientificName: 'Parus major',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 65,
    transectsPresent: 438,
    detections: 852,
    tsfTrend: 'Inverse-irruptive',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: sig(0.47, 0.11), fireSeverity: nonSig('-'), fireHeterogeneity: sig(0.87, 0.38), tsfEdf: 5.91, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.28, 0.05) },
    management: { salvageLogging: sig(-0.16, 0.04), woodDebris: nonSig('+') },
  },
  {
    code: 'PHYBON',
    commonName: "Western Bonelli's warbler",
    frenchName: 'Pouillot de Bonelli',
    arabicName: 'نقشارة بونيلي الغربية',
    scientificName: 'Phylloscopus bonelli',
    migratory: 'Migrant',
    habitat: 'Generalist forest',
    areasPresent: 49,
    transectsPresent: 167,
    tsfTrend: 'Decline',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: sig(0.62, 0.22), fireSeverity: sig(-4.54, 0.97), fireHeterogeneity: sig(3.84, 0.83), tsfEdf: 2.25, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-1.14, 0.34), burntAreaSize: nonSig('-'), unburntDensity: sig(0.62, 0.08) },
    management: { salvageLogging: sig(-0.23, 0.08), woodDebris: nonSig('-') },
  },
  {
    code: 'PICVIR',
    commonName: 'Iberian green woodpecker',
    frenchName: 'Pic vert ibérique',
    arabicName: 'نقار الخشب الأخضر الإيبيري',
    scientificName: 'Picus viridis',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 47,
    transectsPresent: 108,
    tsfTrend: 'Non-sig',
    wdTrend: 'Non-sig',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: nonSig('+'), tsfEdf: 2.02, wdEdf: null },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-1.06, 0.33), unburntDensity: nonSig('+') },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('-') },
  },
  {
    code: 'REGIGN',
    commonName: 'Common firecrest',
    frenchName: 'Roitelet à triple bandeau',
    arabicName: 'صعو متوج النار',
    scientificName: 'Regulus ignicapilla',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 18,
    transectsPresent: 46,
    tsfTrend: 'Bell-shaped',
    wdTrend: 'Incline',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('+'), fireHeterogeneity: nonSig('+'), tsfEdf: 1.00, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-1.23, 0.67), burntAreaSize: nonSig('-'), unburntDensity: sig(0.50, 0.15) },
    management: { salvageLogging: sig(0.10, 0.002), woodDebris: sig(0.01, 0.001) },
  },
  {
    code: 'SYLATR',
    commonName: 'Eurasian blackcap',
    frenchName: 'Fauvette à tête noire',
    arabicName: 'أبو قلنسوة',
    scientificName: 'Sylvia atricapilla',
    migratory: 'Sedentary',
    habitat: 'Humid forests',
    areasPresent: 39,
    transectsPresent: 153,
    tsfTrend: 'Inverse-irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: sig(0.39, 0.21), fireSeverity: sig(-1.97, 0.98), fireHeterogeneity: sig(2.22, 0.70), tsfEdf: 4.01, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-0.98, 0.32), burntAreaSize: nonSig('+'), unburntDensity: sig(0.41, 0.08) },
    management: { salvageLogging: nonSig('+'), woodDebris: sig(0.22, 0.09) },
  },
  {
    code: 'TROTRO',
    commonName: 'Eurasian wren',
    frenchName: 'Troglodyte mignon',
    arabicName: 'النمنمة الأوراسية',
    scientificName: 'Troglodytes troglodytes',
    migratory: 'Sedentary',
    habitat: 'Forests',
    areasPresent: 45,
    transectsPresent: 236,
    detections: 508,
    tsfTrend: 'Inverse-irruptive',
    wdTrend: 'Incline',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('+'), fireHeterogeneity: sig(2.47, 0.82), tsfEdf: 4.17, wdEdf: 2.41 },
    spatial: { distUnburnt: nonSig('+'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.50, 0.08) },
    management: { salvageLogging: nonSig('+'), woodDebris: nonSig('+') },
  },
  {
    code: 'TURMER',
    commonName: 'Common blackbird',
    frenchName: 'Merle noir',
    arabicName: 'الشحرور الشائع',
    scientificName: 'Turdus merula',
    migratory: 'Sedentary',
    habitat: 'Generalist forest',
    areasPresent: 66,
    transectsPresent: 541,
    detections: 1177,
    tsfTrend: 'Inverted-bell',
    wdTrend: 'Bell-shaped',
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: sig(0.93, 0.37), tsfEdf: 3.86, wdEdf: 1.24 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: nonSig('-'), unburntDensity: sig(0.27, 0.04) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('+') },
  },
];

export const DIVERSITY_METRICS: DiversityMetricRow[] = [
  {
    id: 'alpha',
    label: { ar: 'التنوع ألفا (α-diversity)', fr: 'Diversité alpha (Richesse)' },
    gamm: { preFireForest: sig(0.20, 0.05), fireSeverity: sig(-0.85, 0.22), fireHeterogeneity: sig(0.86, 0.16), tsfEdf: 6.07, wdEdf: 2.22 },
    spatial: { distUnburnt: sig(-0.29, 0.07), burntAreaSize: nonSig('-'), unburntDensity: sig(0.15, 0.01) },
    management: { salvageLogging: sig(-0.07, 0.01), woodDebris: nonSig('+') },
  },
  {
    id: 'beta',
    label: { ar: 'التنوع بيتا (β-diversity)', fr: 'Diversité bêta (Renouvellement)' },
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: sig(0.67, 0.23), tsfEdf: 1.59, wdEdf: 5.60 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-1.92, 0.28), unburntDensity: sig(0.18, 0.03) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('-') },
  },
  {
    id: 'resident_alpha',
    label: { ar: 'غنى الأنواع المقيمة (Resident α)', fr: 'Richesse des résidentes (α)' },
    gamm: { preFireForest: sig(0.23, 0.051), fireSeverity: sig(-0.78, 0.23), fireHeterogeneity: sig(0.89, 0.17), tsfEdf: 4.84, wdEdf: 2.28 },
    spatial: { distUnburnt: sig(-0.25, 0.08), burntAreaSize: sig(-0.35, 0.17), unburntDensity: sig(0.17, 0.01) },
    management: { salvageLogging: sig(-0.11, 0.01), woodDebris: sig(0.06, 0.02) },
  },
  {
    id: 'resident_beta',
    label: { ar: 'التنوع بيتا للمقيمة (Resident β)', fr: 'Diversité β des résidentes' },
    gamm: { preFireForest: nonSig('+'), fireSeverity: nonSig('-'), fireHeterogeneity: sig(0.49, 0.17), tsfEdf: 5.92, wdEdf: null },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-1.28, 0.24), unburntDensity: sig(0.12, 0.02) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('+') },
  },
  {
    id: 'migrant_alpha',
    label: { ar: 'غنى الأنواع المهاجرة (Migrant α)', fr: 'Richesse des migratrices (α)' },
    gamm: { preFireForest: sig(0.13, 0.06), fireSeverity: sig(-1.19, 0.26), fireHeterogeneity: sig(0.70, 0.19), tsfEdf: 5.82, wdEdf: 1.00 },
    spatial: { distUnburnt: sig(-0.31, 0.09), burntAreaSize: nonSig('-'), unburntDensity: sig(0.17, 0.02) },
    management: { salvageLogging: nonSig('+'), woodDebris: sig(-0.07, 0.03) },
  },
  {
    id: 'migrant_beta',
    label: { ar: 'التنوع بيتا للمهاجرة (Migrant β)', fr: 'Diversité β des migratrices' },
    gamm: { preFireForest: nonSig('-'), fireSeverity: nonSig('-'), fireHeterogeneity: nonSig('+'), tsfEdf: 1.00, wdEdf: 1.00 },
    spatial: { distUnburnt: nonSig('-'), burntAreaSize: sig(-0.16, 0.06), unburntDensity: sig(0.01, 0.006) },
    management: { salvageLogging: nonSig('-'), woodDebris: nonSig('-') },
  },
];

export interface SummaryCounts {
  totalSpeciesAnalyzed: number;
  tsfSignificant: number;
  wdSignificant: number;
  fireSeverityNegative: number;
  fireHeterogeneityPositive: number;
  unburntDensityPositive: number;
  salvageLoggingSignificant: number;
  salvageLoggingNegative: number;
  salvageLoggingPositive: number;
  woodDebrisPositive: number;
  woodDebrisNegative: number;
}

export function computeSummaryCounts(species: SpeciesRecord[]): SummaryCounts {
  return {
    totalSpeciesAnalyzed: species.length,
    tsfSignificant: species.filter((s) => s.gamm.tsfEdf !== null).length,
    wdSignificant: species.filter((s) => s.gamm.wdEdf !== null).length,
    fireSeverityNegative: species.filter((s) => s.gamm.fireSeverity.significant && (s.gamm.fireSeverity.estimate ?? 0) < 0).length,
    fireHeterogeneityPositive: species.filter((s) => s.gamm.fireHeterogeneity.significant && (s.gamm.fireHeterogeneity.estimate ?? 0) > 0).length,
    unburntDensityPositive: species.filter((s) => s.spatial.unburntDensity.significant && (s.spatial.unburntDensity.estimate ?? 0) > 0).length,
    salvageLoggingSignificant: species.filter((s) => s.management.salvageLogging.significant).length,
    salvageLoggingNegative: species.filter((s) => s.management.salvageLogging.significant && (s.management.salvageLogging.estimate ?? 0) < 0).length,
    salvageLoggingPositive: species.filter((s) => s.management.salvageLogging.significant && (s.management.salvageLogging.estimate ?? 0) > 0).length,
    woodDebrisPositive: species.filter((s) => s.management.woodDebris.significant && (s.management.woodDebris.estimate ?? 0) > 0).length,
    woodDebrisNegative: species.filter((s) => s.management.woodDebris.significant && (s.management.woodDebris.estimate ?? 0) < 0).length,
  };
}

export function filterSpecies(
  species: SpeciesRecord[],
  filter: 'all' | 'Sedentary' | 'Migrant'
): SpeciesRecord[] {
  if (filter === 'all') return species;
  return species.filter((s) => s.migratory === filter);
}

export function formatCoef(coef: CoefValue): string {
  if (!coef.significant || coef.estimate === null || coef.se === null) {
    return `(${coef.signOnly ?? 'ns'})`;
  }
  const sign = coef.estimate > 0 ? '+' : '';
  return `${sign}${coef.estimate.toFixed(2)} ± ${coef.se.toFixed(2)}`;
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  return Math.max(0, Math.min(totalSlides - 1, index));
}
