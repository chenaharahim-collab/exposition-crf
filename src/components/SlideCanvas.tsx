import React from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpen, ExternalLink, RotateCcw, Users } from 'lucide-react';
import { Lang, PAPER_META, PRESENTER_META } from '../data/paperAnalysis';
import { SLIDES_META } from '../data/slidesMeta';
import {
  ManagementDivergingChart,
  PyrodiversityEffectChart,
  SamplingDesignDiagram,
  SpeciesExplorerPanel,
  TemporalTrajectoryChart,
  WaterDeficitChart,
} from './ScientificCharts';

interface SlideCanvasProps {
  slideIndex: number;
  lang: Lang;
  onJumpToSlide: (idx: number) => void;
}

export const SlideCanvas: React.FC<SlideCanvasProps> = ({ slideIndex, lang, onJumpToSlide }) => {
  const slide = SLIDES_META[slideIndex];
  const isAr = lang === 'ar';

  const renderSlideHeader = () => (
    <div className="border-b border-stone-300/80 pb-3 mb-4 flex flex-wrap items-end justify-between gap-3">
      <div className="space-y-1 max-w-4xl">
        <div className="text-xs font-medium text-[#1B4332] tracking-wide flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="font-mono-num font-semibold" dir="ltr">{slide.number} / {SLIDES_META.length}</span>
          <span aria-hidden="true">·</span>
          <span>{slide.sectionLabel[lang]}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="text-stone-500 font-mono-num">Forest Ecology &amp; Management 549 (2023)</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] leading-tight text-balance">
          {slide.title[lang]}
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">{slide.subtitle[lang]}</p>
      </div>
    </div>
  );

  /* ------------------------------------------------------------------------ */
  /* Slide 01: Page de garde (Attached Cover Slide)                           */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 0) {
    return (
      <div className="flex flex-col justify-between h-full gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 border-b border-stone-300/80 pb-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-num font-semibold text-[#1B4332]" dir="ltr">01 / {SLIDES_META.length}</span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#1C1917]">{PRESENTER_META.institution[lang]}</span>
          </div>
          <a
            href="/assets/aistudio/crf_1e2a48f3.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{isAr ? 'فتح المقال الأصلي (PDF)' : 'Ouvrir l’article original (PDF)'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="flex-1 flex items-center justify-center bg-[#EFECE4]/85 border border-stone-300/80 rounded-xl p-2 sm:p-3 overflow-hidden">
          <img
            src={PRESENTER_META.coverImage}
            alt={
              isAr
                ? 'واجهة الموضوع — تحليل مقال علمي: التأثيرات الزمنية لحرائق الغابات على طيور الغابات'
                : 'Page de garde — Analyse d’un article scientifique : Examen des effets temporels des feux de forêt sur les oiseaux forestiers'
            }
            className="w-full max-h-[470px] object-contain rounded-lg shadow-xs bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-300/80 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-stone-700">
            <span>
              <strong className="text-[#1C1917]">{isAr ? 'إعداد وتقديم:' : 'Présenté par :'}</strong>{' '}
              <span dir="ltr">{PRESENTER_META.presenters.join(' · ')}</span>
            </span>
            <span>
              <strong className="text-[#1C1917]">{isAr ? 'تحت إشراف:' : 'Sous la direction de :'}</strong>{' '}
              <span dir="ltr">{PRESENTER_META.supervisor}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSlide(1)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4332] text-[#F9F7F2] hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{isAr ? 'الدخول إلى التحليل العلمي' : 'Commencer l’analyse'}</span>
            {isAr ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 02: Academic Cover & Bibliographic Identity                        */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 1) {
    return (
      <div className="flex flex-col justify-between h-full gap-5">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 border-b border-stone-300/80 pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1B4332]">Forest Ecology and Management</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">Vol. 549 (2023) 121439</span>
              <span aria-hidden="true">·</span>
              <span>Elsevier B.V. (CC BY 4.0)</span>
            </div>
            <a
              href="/assets/aistudio/crf_1e2a48f3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
            >
              <span>{isAr ? 'فتح المقال الأصلي (PDF)' : 'Ouvrir l’article original (PDF)'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-1">
            <div className="lg:col-span-8 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="text-xs font-medium text-[#9A3412]">
                  {isAr ? 'تحليل منهجي وإمبريقي لورقة بحثية محكّمة' : 'Analyse méthodologique et empirique d’un article scientifique'}
                </div>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.55rem] font-bold text-[#1C1917] leading-[1.35] pt-1 text-balance">
                  {isAr ? PAPER_META.titleAr : PAPER_META.titleFr}
                </h1>
                <p className="text-sm sm:text-base text-stone-600 italic font-display" dir="ltr">
                  {PAPER_META.titleEn}
                </p>
              </div>

              <div className="bg-[#EFECE4]/90 border border-stone-300/80 rounded-xl p-4 space-y-2">
                <div className="text-xs font-semibold text-[#1B4332]">
                  {isAr ? 'السؤال المركزي للدراسة' : 'Problématique centrale de l’étude'}
                </div>
                <p className="text-sm text-[#1C1917] leading-relaxed">
                  {isAr
                    ? 'ما العوامل الزمنية والمكانية والمناخية والإدارية التي تحكم قرار طيور الغابات بالبقاء في المناطق المحترقة أو مغادرتها خلال 1–11 سنة بعد الحريق في حوض المتوسط؟'
                    : 'Quels déterminants temporels, spatiaux, climatiques et sylvicoles gouvernent la persistance ou le départ des oiseaux forestiers entre 1 et 11 ans après un incendie méditerranéen ?'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#EFECE4]/65 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-stone-500 mb-2.5 border-b border-stone-300/70 pb-1.5">
                  {isAr ? 'فريق البحث والانتماءات المؤسسية' : 'Auteurs et affiliations institutionnelles'}
                </div>
                <dl className="space-y-2.5 text-xs">
                  {PAPER_META.authors.map((a) => (
                    <div key={a.name} className="border-b border-stone-200/80 pb-2 last:border-b-0 last:pb-0">
                      <dt className="font-semibold text-[#1C1917]">{a.name}</dt>
                      <dd className="text-stone-600 flex items-center justify-between gap-2 mt-0.5">
                        <span>{a.affiliation}</span>
                        <span className="font-mono-num text-[11px] text-stone-500">{a.role}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="text-[11px] font-mono-num text-stone-500 pt-2 border-t border-stone-300/70" dir="ltr">
                DOI: {PAPER_META.doi}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-stone-300/80">
          {PAPER_META.scaleStats.map((stat) => (
            <div key={stat.id} className="bg-[#EFECE4]/80 border border-stone-300/70 rounded-xl px-4 py-3">
              <div className="text-2xl sm:text-3xl font-mono-num font-bold text-[#1B4332]">{stat.value}</div>
              <div className="text-xs font-semibold text-[#1C1917] mt-0.5">{stat.unit[lang]}</div>
              <div className="text-[11px] text-stone-600 mt-0.5">{stat.detail[lang]}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 03: Theoretical Framework & 5 Hypotheses                           */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 2) {
    const hypotheses = [
      {
        id: 'H1',
        title: { ar: 'وفاء الموقع (Site Fidelity)', fr: 'Fidélité au site (Ténacité)' },
        desc: {
          ar: 'ارتفاع نسبي في وجود طيور الغابات خلال السنوات الأولى بعد الحريق مقارنة بالسنوات اللاحقة بفعل التمسك المكاني بالتفريخ.',
          fr: 'Fréquence d’occurrence plus élevée durant les premières années post-incendie que les suivantes sous l’effet de la fidélité au territoire.',
        },
      },
      {
        id: 'H2',
        title: { ar: 'الرطوبة مقابل الجفاف', fr: 'Gradient de disponibilité hydrique' },
        desc: {
          ar: 'وجود أكبر للطيور في المقاطع الرطبة مقارنة بالجافة، لأن الرطوبة تسرّع التعاقب النباتي واستعادة بنية الغابة.',
          fr: 'Occurrence supérieure dans les zones humides par rapport aux zones sèches, l’humidité accélérant la succession végétale.',
        },
      },
      {
        id: 'H3',
        title: { ar: 'شدة الحريق والتنوع الناري', fr: 'Faible sévérité et pyrodiversité' },
        desc: {
          ar: 'معدلات وجود وتنوع أعلى في المناطق ذات شدة حريق منخفضة وتباين مكاني مرتفع (فسيفساء موائل).',
          fr: 'Richesse et occurrence accrues là où la sévérité du feu est modérée et l’hétérogénéité spatiale élevée.',
        },
      },
      {
        id: 'H4',
        title: { ar: 'البقع غير المحترقة', fr: 'Îlots non brûlés (Refuges)' },
        desc: {
          ar: 'وجود البقع غير المحترقة وكثافتها وقربها يعززان استمرار وتنوع الأنواع الغابية المتخصصة.',
          fr: 'La présence, la densité et la proximité des patchs non brûlés soutiennent la persistance et la diversité des oiseaux forestiers.',
        },
      },
      {
        id: 'H5',
        title: { ar: 'القطع الإنقاذي (Salvage Logging)', fr: 'Coupes de sauvetage post-incendie' },
        desc: {
          ar: 'إزالة الأشجار المحترقة والميتة تخفض وجود طيور الغابات وتنوعها ألفا وبيتا عبر محو الموروثات البيولوجية.',
          fr: 'L’exploitation des bois brûlés réduit l’occurrence et la diversité en supprimant les legs biologiques (chandelles, cavités).',
        },
      },
    ];

    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-4 bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-[#9A3412]">
                {isAr ? 'مفارقة النظم المتوسطية المعاصرة' : 'Paradoxe des régimes de feux méditerranéens'}
              </div>
              <p className="text-sm text-[#1C1917] leading-relaxed">
                {isAr
                  ? 'أدى هجر الأراضي الزراعية وإخماد الحرائق إلى التشجير التلقائي وتراكم الوقود، مما عزز الأنواع الغابية مؤقتاً، لكنه هيّأ لحدوث حرائق متطرفة أشد قسوة وأقصر دورة زمنية بتأثير التغير المناخي.'
                  : 'La déprise agricole et la suppression systématique des feux favorisent le reboisement spontané mais accumulent le combustible, entraînant sous le changement climatique des mégafeux plus intenses et rapprochés.'}
              </p>
            </div>
            <div className="border-t border-stone-300/80 pt-3 space-y-2 text-xs text-stone-700">
              <div className="font-semibold text-[#1C1917]">
                {isAr ? 'الفجوة البحثية التي تعالجها الورقة:' : 'Verrou scientifique abordé :'}
              </div>
              <p className="leading-relaxed">
                {isAr
                  ? 'توحيد أثر السلوك (الوفاء المكاني) مع البنية المكانية (dNBR، البقع الحية) والمناخ (العجز المائي) والإدارة البشرية (القطع الإنقاذي) في إطار إحصائي واحد على مدى 11 عاماً.'
                  : 'Intégrer les contraintes comportementales (fidélité), la pyrodiversité spatiale (dNBR, îlots), l’aridité et la sylviculture post-feu dans un cadre analytique unifié sur 11 ans.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
            {hypotheses.map((h, i) => (
              <div
                key={h.id}
                className={`bg-[#F9F7F2] border border-stone-300/80 rounded-xl p-3.5 flex flex-col gap-1.5 ${
                  i === 4 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-num font-bold text-[#1B4332]">{h.id}</span>
                  <span className="text-stone-500">
                    {isAr ? `الفرضية ${i + 1}` : `Prédiction ${i + 1}`}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#1C1917]">{h.title[lang]}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{h.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 04: Study Region & Sampling Design                                 */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 3) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#EFECE4]/70 border border-stone-300/80 rounded-xl p-4 space-y-3">
              <h3 className="text-sm font-bold text-[#1C1917]">
                {isAr ? 'مؤشرات البيئة والاستشعار عن بُعد (مقياسان)' : 'Variables environnementales & SIG (deux échelles)'}
              </h3>
              <dl className="space-y-2.5 text-xs">
                <div className="border-b border-stone-300/60 pb-2">
                  <dt className="font-semibold text-[#1B4332]">
                    {isAr ? '1. شدة الحريق وتباينه (Landsat dNBR)' : '1. Sévérité & hétérogénéité (Landsat dNBR)'}
                  </dt>
                  <dd className="text-stone-700 mt-0.5">
                    {isAr
                      ? 'متوسط dNBR لشدة الحريق، والانحراف المعياري SD لقياس التباين المكاني ضمن نطاق عازل 100 م (قبل الحريق بـ 24.85 يوماً وبعده بـ 20.53 يوماً).'
                      : 'Moyenne du dNBR (sévérité) et écart-type SD (hétérogénéité) dans un tampon de 100 m autour du transect.'}
                  </dd>
                </div>
                <div className="border-b border-stone-300/60 pb-2">
                  <dt className="font-semibold text-[#1B4332]">
                    {isAr ? '2. البقع غير المحترقة (> 625 م²)' : '2. Îlots non brûlés (> 625 m²)'}
                  </dt>
                  <dd className="text-stone-700 mt-0.5">
                    {isAr
                      ? 'بكسلات 25×25 م بقيمة dNBR < -251؛ حُسب متوسط أدنى مسافة إليها أو إلى حافة الحريق كل 10 أمتار على طول المقطع.'
                      : 'Pixels 25×25 m à dNBR < -251 ; distance minimale calculée tous les 10 m le long de chaque transect.'}
                  </dd>
                </div>
                <div className="border-b border-stone-300/60 pb-2">
                  <dt className="font-semibold text-[#1B4332]">
                    {isAr ? '3. العجز المائي (Thornthwaite WD)' : '3. Déficit hydrique (Thornthwaite WD)'}
                  </dt>
                  <dd className="text-stone-700 mt-0.5 font-mono-num" dir="ltr">
                    {isAr
                      ? 'WD = PET − ETr (180 m) : −137.9 à 538.3 mm (négatifs 2% mis à 0)'
                      : 'WD = PET − ETr (résolution 180 m) : −137,9 à 538,3 mm (valeurs <0 ramenées à 0)'}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#1B4332]">
                    {isAr ? '4. المتغيرات الحقلية الرتبية (0–4)' : '4. Scores ordinaux de terrain (0–4)'}
                  </dt>
                  <dd className="text-stone-700 mt-0.5">
                    {isAr
                      ? 'جمع درجات البداية والنهاية (0–2 + 0–2) لكل من: كثافة البقع الحية، القطع الإنقاذي، وأكوام الحطب.'
                      : 'Somme des deux extrémités (0–2 chacune) : densité des îlots non brûlés, coupes de sauvetage et tas de bois.'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SamplingDesignDiagram lang={lang} />
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 05: Statistical Architecture (GAMM, GLMM, Standardized Beta)       */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 4) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1 items-stretch">
          <div className="bg-[#EFECE4]/70 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-num text-[#1B4332] font-semibold">
                <span>ÉTAPE 01 · GAMMs</span>
                <span>R: gamm4</span>
              </div>
              <h3 className="text-base font-bold text-[#1C1917]">
                {isAr ? 'النماذج المضافة المختلطة المعمّمة' : 'Modèles additifs généralisés mixtes'}
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                {isAr
                  ? 'دمج ذكي بين المنحنيات غير الخطية (Smoothed Splines) والمتغيرات الخطية لمنع الإفراط في التوفيق (Overfitting):'
                  : 'Approche hybride combinant splines non linéaires et prédicteurs linéaires pour limiter le surajustement :'}
              </p>
              <ul className="space-y-1.5 text-xs text-[#1C1917]">
                <li className="bg-[#F9F7F2] p-2 rounded border border-stone-200/80">
                  <strong className="text-[#1B4332]">{isAr ? 'منحنيات ملساء (s):' : 'Splines lissées (s) :'}</strong>{' '}
                  <span className="font-mono-num" dir="ltr">Time Since Fire, Water Deficit</span>
                </li>
                <li className="bg-[#F9F7F2] p-2 rounded border border-stone-200/80">
                  <strong className="text-[#9A3412]">{isAr ? 'متغيرات خطية:' : 'Termes linéaires :'}</strong>{' '}
                  <span className="font-mono-num" dir="ltr">arcsin(Pre-fire %), log10(Severity), log10(Heterogeneity)</span>
                </li>
              </ul>
            </div>
            <div className="border-t border-stone-300/70 pt-2.5 text-[11px] font-mono-num text-stone-600">
              {isAr ? 'توزيعات الخطأ: Binomial (أنواع) · Poisson (α) · Gaussian (β)' : 'Lois d’erreur : Binomiale (esp.) · Poisson (α) · Gaussienne (β)'}
            </div>
          </div>

          <div className="bg-[#EFECE4]/70 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-num text-[#0F766E] font-semibold">
                <span>ÉTAPE 02 · GLMMs</span>
                <span>R: lme4 · car</span>
              </div>
              <h3 className="text-base font-bold text-[#1C1917]">
                {isAr ? 'النماذج الخطية المختلطة والتشخيص' : 'Modèles linéaires généralisés mixtes'}
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                {isAr
                  ? 'نُفّذت مجموعتان مستقلتان من نماذج GLMM لتقدير أثر البنية المكانية ومعالجات ما بعد الحريق:'
                  : 'Deux séries distinctes de GLMM évaluent la configuration spatiale et la gestion post-incendie :'}
              </p>
              <ul className="space-y-1.5 text-xs text-[#1C1917]">
                <li className="bg-[#F9F7F2] p-2 rounded border border-stone-200/80">
                  <strong>{isAr ? 'الكتلة المكانية (Table 3):' : 'Bloc spatial (Table 3) :'}</strong>{' '}
                  {isAr ? 'مساحة الحريق، المسافة للبقع الحية، انحرافها، وكثافة البقع.' : 'Surface brûlée, distance aux îlots, écart-type et densité des îlots.'}
                </li>
                <li className="bg-[#F9F7F2] p-2 rounded border border-stone-200/80">
                  <strong>{isAr ? 'الإدارة (Table 4):' : 'Sylviculture (Table 4) :'}</strong>{' '}
                  {isAr ? 'القطع الإنقاذي ووجود أكوام الحطب.' : 'Coupes de sauvetage et tas de rémanents ligneux.'}
                </li>
              </ul>
            </div>
            <div className="border-t border-stone-300/70 pt-2.5 text-[11px] font-mono-num text-stone-600">
              {isAr ? 'العامل العشوائي: (1 | BurntArea / Transect) · GVIF ≤ 2.5' : 'Effet aléatoire : Transect emboîté dans Feu · GVIF ≤ 2,5'}
            </div>
          </div>

          <div className="bg-[#EFECE4]/70 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono-num text-[#9A3412] font-semibold">
                <span>INDICES DE DIVERSITÉ</span>
                <span>Whittaker (1972)</span>
              </div>
              <h3 className="text-base font-bold text-[#1C1917]">
                {isAr ? 'توحيد مقياس التنوع بيتا (0–10)' : 'Standardisation de la diversité β (0–10)'}
              </h3>
              <p className="text-xs text-stone-700 leading-relaxed">
                {isAr
                  ? 'لمقارنة الاستبدال التركيبي بين مواقع وسنوات ذات تنوع إقليمي (γ) متباين، اعتمد الباحثون تحويلاً وتطبيعاً رياضياً من خطوتين:'
                  : 'Pour comparer le renouvellement spécifique entre sites à richesse régionale (γ) variable, une normalisation en 2 étapes est appliquée :'}
              </p>
              <div className="bg-[#F9F7F2] p-3 rounded border border-stone-200/80 font-mono-num text-xs text-center space-y-1.5" dir="ltr">
                <div className="text-[#1C1917]">β = 1 / (γ / α) − 1</div>
                <div className="border-t border-stone-200 pt-1.5 text-[#1B4332] font-semibold">
                  β_std = (β / γ) × 10 ∈ [0, 10]
                </div>
              </div>
            </div>
            <div className="border-t border-stone-300/70 pt-2.5 text-[11px] text-stone-600">
              {isAr
                ? 'كما صُنّفت أشكال المنحنيات وفق تصنيف Watson et al. (2012b) وتفادي التفاوت في القابلية للاكتشاف باستخدام تكرار الظهور (0–1).'
                : 'Courbes classées selon Watson et al. (2012b) ; fréquence d’occurrence (0–1) utilisée pour limiter les biais de détectabilité.'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 06: Community Composition & 20-Species Explorer                    */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 5) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="flex-1 min-h-0">
          <SpeciesExplorerPanel lang={lang} />
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 07: Temporal Dynamics & Site Fidelity                              */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 6) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2 text-center border-b border-stone-300/70 pb-3">
                <div>
                  <div className="text-xl font-mono-num font-bold text-[#1B4332]" dir="ltr">18–19/20</div>
                  <div className="text-[11px] text-stone-600">{isAr ? 'أنواع مرتبطة بالزمن' : 'Significatives (TSF)'}</div>
                </div>
                <div>
                  <div className="text-xl font-mono-num font-bold text-[#9A3412]">7</div>
                  <div className="text-[11px] text-stone-600">{isAr ? 'استجابة انفجارية' : 'Irruptives'}</div>
                </div>
                <div>
                  <div className="text-xl font-mono-num font-bold text-[#0F766E]">5</div>
                  <div className="text-[11px] text-stone-600">{isAr ? 'عكسية الانفجار' : 'Irruptives inv.'}</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs text-[#1C1917] leading-relaxed">
                <div>
                  <strong className="text-[#9A3412]">{isAr ? '1. خدعة السنة الأولى (وفاء الموقع):' : '1. Le piège de l’année 1 (Fidélité au site) :'}</strong>{' '}
                  {isAr
                    ? 'تمسك الطيور البالغة بمواقع تفريخها يرفع وجودها مؤقتاً عقب الحريق، مما قد يضلل مديري المحميات عند التقييم المبكر.'
                    : 'La ténacité territoriale des adultes maintient une présence élevée dès la 1re année, masquant la dégradation réelle de l’habitat.'}
                </div>
                <div>
                  <strong className="text-[#1C1917]">{isAr ? '2. فجوة السنوات 1–6:' : '2. Le creux des années 1 à 6 :'}</strong>{' '}
                  {isAr
                    ? 'ينخفض الوجود والتنوع α وβ نتيجة نضوب الغذاء والمأوى وتشتت الأفراد اليافعة بعيداً عن المواقع المتضررة.'
                    : 'L’épuisement des ressources et la dispersion natale des juvéniles entraînent une baisse nette de l’occurrence et des diversités α et β.'}
                </div>
                <div>
                  <strong className="text-[#1B4332]">{isAr ? '3. انتعاش السنة 7–9+ وهجرة الصحراء:' : '3. Reprise à 7–9+ ans et migrateurs :'}</strong>{' '}
                  {isAr
                    ? 'تفوق 9 سنوات عمر الجواثم الصغيرة، ما يثبت أن التعافي ناتج عن استيطان أفراد جدد وأبناء الناجين، خاصة لدى 3 من 4 مهاجرات عابرة للصحراء.'
                    : 'Dépassant la longévité des petits passereaux, la reprise à 9 ans prouve l’afflux de nouveaux colonisateurs et un rebond rapide chez 3/4 migrateurs transsahariens.'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <TemporalTrajectoryChart lang={lang} />
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 08: Water Deficit & The Aridity Paradox                            */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 7) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-7">
            <WaterDeficitChart lang={lang} />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 space-y-3 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center border-b border-stone-300/70 pb-3">
                  <div>
                    <div className="text-xl font-mono-num font-bold text-[#1B4332]" dir="ltr">14/20</div>
                    <div className="text-[11px] text-stone-600">{isAr ? 'دالة للعجز المائي' : 'Significatives (WD)'}</div>
                  </div>
                  <div>
                    <div className="text-xl font-mono-num font-bold text-[#0F766E]">8</div>
                    <div className="text-[11px] text-stone-600">{isAr ? 'اتجاه متدرج' : 'Inclinées'}</div>
                  </div>
                  <div>
                    <div className="text-xl font-mono-num font-bold text-[#9A3412]">7</div>
                    <div className="text-[11px] text-stone-600">{isAr ? 'منحنى جرسي' : 'En cloche'}</div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-[#1C1917] leading-relaxed">
                  <div>
                    <strong className="text-[#9A3412]">{isAr ? 'عتبة الانهيار المناخي (> 300 مم):' : 'Seuil critique d’aridité (> 300 mm) :'}</strong>{' '}
                    {isAr
                      ? 'تتراجع الغالبية العظمى من طيور الغابات بشكل حاد عندما يتجاوز العجز المائي السنوي 300 مم بسبب بطء تعافي الغطاء النباتي.'
                      : 'La quasi-totalité des espèces forestières chute nettement au-delà de 300 mm de déficit hydrique en raison du ralentissement de la régénération végétale.'}
                  </div>
                  <div>
                    <strong className="text-[#1B4332]">{isAr ? 'تفسير مفارقة التنوع بيتا:' : 'Explication du paradoxe de la diversité β :'}</strong>{' '}
                    {isAr
                      ? 'لماذا يرتفع التنوع بيتا في المناطق الأكثر جفافاً بينما ينخفض التنوع ألفا؟ لأن التنوع الإقليمي (γ) يكون منخفضاً أساساً في الأحزمة الجافة، مما يضخّم نسبة الاستبدال النسبي بين المقاطع.'
                      : 'Alors que la richesse locale α chute en zone sèche, la diversité β augmente car un pool régional γ très faible amplifie mathématiquement la différenciation relative.'}
                  </div>
                </div>
              </div>

              <div className="bg-[#F9F7F2] border border-stone-300/70 rounded-lg p-3 text-xs text-stone-700">
                {isAr
                  ? 'ملاحظة بيئية: حتى المقاطع الرطبة شهدت تراجعاً بعد الحريق، ما يثبت أن توفر المياه عامل مُيسِّر وليس كافياً وحده للتعافي.'
                  : 'Nuance clé : même les transects humides subissent un déclin post-feu ; l’eau facilite la résilience mais ne compense pas seule la perte structurale.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 09: Pyrodiversity & Spatial Legacies                               */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 8) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-7">
            <PyrodiversityEffectChart lang={lang} />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 space-y-3 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <div className="text-xs font-semibold text-[#1B4332]">
                  {isAr ? 'الخلاصة النظرية: فرضية إعادة توزيع الموارد' : 'Synthèse théorique : redistribution des ressources'}
                </div>
                <p className="text-xs text-[#1C1917] leading-relaxed">
                  {isAr
                    ? 'تثبت النتائج بقوة أطروحة Fahrig et al. (2011): إعادة توزيع الموارد داخل المساحة المحترقة أهم من الحريق ذاته في تحديد توزع الطيور.'
                    : 'Les résultats confirment Fahrig et al. (2011) : la redistribution fonctionnelle des ressources au sein des zones brûlées l’emporte sur l’effet du feu en tant que tel.'}
                </p>

                <dl className="space-y-2 text-xs">
                  <div className="bg-[#F9F7F2] p-2.5 rounded border border-stone-200/80 flex items-center justify-between gap-2">
                    <dt className="text-stone-700">{isAr ? 'كثافة البقع غير المحترقة' : 'Densité d’îlots non brûlés'}</dt>
                    <dd className="font-mono-num font-bold text-[#1B4332]" dir="ltr">17/20 esp. (+) · 6/6 div.</dd>
                  </div>
                  <div className="bg-[#F9F7F2] p-2.5 rounded border border-stone-200/80 flex items-center justify-between gap-2">
                    <dt className="text-stone-700">{isAr ? 'التباين المكاني لشدة الحريق' : 'Hétérogénéité (SD dNBR)'}</dt>
                    <dd className="font-mono-num font-bold text-[#1B4332]" dir="ltr">13/20 esp. (+) · 5/6 div.</dd>
                  </div>
                  <div className="bg-[#F9F7F2] p-2.5 rounded border border-stone-200/80 flex items-center justify-between gap-2">
                    <dt className="text-stone-700">{isAr ? 'شدة الحريق (Mean dNBR)' : 'Sévérité (Moy. dNBR)'}</dt>
                    <dd className="font-mono-num font-bold text-[#9A3412]" dir="ltr">7/20 esp. (−) · α −0.85</dd>
                  </div>
                  <div className="bg-[#F9F7F2] p-2.5 rounded border border-stone-200/80 flex items-center justify-between gap-2">
                    <dt className="text-stone-700">{isAr ? 'البُعد عن البقع + حجم الحريق' : 'Distance & surface brûlée'}</dt>
                    <dd className="font-mono-num font-bold text-[#9A3412]" dir="ltr">7 esp. (−) · 5 esp. (−)</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 10: Salvage Logging vs. Wood Debris Piles                          */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 9) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-7">
            <ManagementDivergingChart lang={lang} />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 space-y-3 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[#1C1917]">
                  {isAr ? 'الآليات الإيكولوجية وراء الأثر المتباين' : 'Mécanismes écologiques des effets divergents'}
                </h3>
                <div className="space-y-2.5 text-xs text-[#1C1917] leading-relaxed">
                  <div className="bg-[#F9F7F2]/85 p-3 rounded-lg">
                    <strong className="text-[#9A3412] block mb-1">
                      {isAr ? 'لماذا يضر القطع الإنقاذي بـ 10 أنواع؟' : 'Pourquoi les coupes pénalisent 10 espèces :'}
                    </strong>
                    {isAr
                      ? 'يزيل الأشجار الميتة القائمة (Snags) وتجاويف التعشيش ومنصات المراقبة، مما يضرب المختصين باللحاء والتجاويف كداب الشجر (−0.39) ونقار الخشب (−0.24) والقرقف المتوج (−0.32).'
                      : 'Elles éliminent les chandelles, cavités de nidification et perchoirs, frappant les spécialistes arboricoles : Grimpereau (−0,39), Pic épeiche (−0,24), Mésange huppée (−0,32).'}
                  </div>

                  <div className="bg-[#F9F7F2]/85 p-3 rounded-lg">
                    <strong className="text-[#1B4332] block mb-1">
                      {isAr ? 'الدور التعويضي والحدي لأكوام الحطب:' : 'Tas de rémanents : atténuation et compromis :'}
                    </strong>
                    {isAr
                      ? 'رفع غنى الطيور المقيمة (+0.06 ± 0.02) بتوفيره مأوى ونقاط تغذية، لكنه خفّض غنى المهاجرات (−0.07 ± 0.03) مثل الوقواق والعندليب.'
                      : 'Ils augmentent la richesse des sédentaires (+0,06 ± 0,02) en offrant refuge et nourriture, mais réduisent celle des migratrices (−0,07 ± 0,03) comme le Coucou et le Rossignol.'}
                  </div>
                </div>
              </div>
              <div className="text-[11px] text-stone-600 border-t border-stone-300/70 pt-2">
                {isAr
                  ? 'ملاحظة: ظل أثر القطع والأكوام على التنوع بيتا غير دال إحصائياً رغم الاتجاه السلبي العام.'
                  : 'Note : l’effet des traitements sylvicoles sur la diversité β reste statistiquement non significatif malgré une tendance négative.'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 11: Hypothesis Validation Scorecard                                */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 10) {
    const rows = [
      {
        id: 'H1',
        pred: { ar: 'وفاء الموقع يرفع الحضور الأولي ثم يتناقص', fr: 'La fidélité au site élève l’occurrence initiale puis décline' },
        verdict: { ar: 'مدعومة بتفصيل زمني', fr: 'Validée (nuancée)' },
        tone: 'text-[#1B4332]',
        evidence: {
          ar: 'تراجع 1–6 سنوات في 18–19 نوعاً والتنوع α/β، يليه تعافٍ بعد السنة 7–9 (منحنى الجرس المقلوب).',
          fr: 'Baisse nette sur 1–6 ans (18–19 esp., α/β), suivie d’une reprise à 7–9+ ans (cloche inversée).',
        },
      },
      {
        id: 'H2',
        pred: { ar: 'حضور وتنوع أكبر في المواقع الرطبة مقابل الجافة', fr: 'Occurrence et diversité plus élevées en milieu humide' },
        verdict: { ar: 'مدعومة (باستثناء β)', fr: 'Validée (sauf β)' },
        tone: 'text-[#0F766E]',
        evidence: {
          ar: '14/20 نوعاً وألفا يتراجعان بعد عتبة 300 مم؛ لكن التنوع بيتا ارتفع في الجفاف لتدني التنوع الإقليمي γ.',
          fr: '14/20 esp. et α chutent >300 mm WD ; mais β augmente en milieu aride faute de richesse γ.',
        },
      },
      {
        id: 'H3',
        pred: { ar: 'الشدة المنخفضة والتنوع الناري يرفعان التنوع', fr: 'Faible sévérité et hétérogénéité favorisent la diversité' },
        verdict: { ar: 'مدعومة بقوة', fr: 'Fortement validée' },
        tone: 'text-[#1B4332]',
        evidence: {
          ar: 'شدة الحريق خفضت α (−0.85±0.22) و7 أنواع؛ التباين الناري رفع 13 نوعاً وα (+0.86) وβ (+0.67).',
          fr: 'La sévérité réduit α (−0,85±0,22) et 7 esp. ; l’hétérogénéité stimule 13 esp., α (+0,86) et β (+0,67).',
        },
      },
      {
        id: 'H4',
        pred: { ar: 'البقع غير المحترقة تعزز الوجود والتنوع', fr: 'Les îlots non brûlés stimulent occurrence et diversité' },
        verdict: { ar: 'مدعومة كلياً', fr: 'Validée à l’unanimité' },
        tone: 'text-[#1B4332]',
        evidence: {
          ar: 'كثافة البقع (>625 م²) إيجابية لـ 17/20 نوعاً وجميع مؤشرات التنوع الستة؛ البعد عنها خفض α (−0.29±0.07).',
          fr: 'Densité des îlots positive pour 17/20 esp. et les 6 indices de diversité ; la distance pénalise α (−0,29±0,07).',
        },
      },
      {
        id: 'H5',
        pred: { ar: 'القطع الإنقاذي يخفض الوجود والتنوع', fr: 'Les coupes de sauvetage réduisent occurrence et diversité' },
        verdict: { ar: 'مدعومة (عدا β)', fr: 'Validée (α & résidentes)' },
        tone: 'text-[#0F766E]',
        evidence: {
          ar: 'سلبي لـ 10 أنواع، التنوع ألفا (−0.07) والمقيمة (−0.11)، لكنه غير دال إحصائياً للتنوع بيتا.',
          fr: 'Négatif sur 10 esp., α (−0,07) et résidentes (−0,11) ; non significatif sur β ; tas de bois bénéfiques (+0,06).',
        },
      },
    ];

    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="bg-[#F9F7F2] border border-stone-300/80 rounded-xl overflow-hidden flex-1 flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="bg-[#EFECE4] border-b border-stone-300/80 text-[#1C1917]">
                  <th className="py-2.5 px-3 text-start font-mono-num w-14">ID</th>
                  <th className="py-2.5 px-3 text-start">{isAr ? 'الفرضية النظرية' : 'Prédiction théorique'}</th>
                  <th className="py-2.5 px-3 text-start w-44">{isAr ? 'الحكم الإمبريقي' : 'Verdict empirique'}</th>
                  <th className="py-2.5 px-3 text-start">{isAr ? 'الأدلة الإحصائية والفوارق الدقيقة' : 'Preuves statistiques et nuances'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {rows.map((r) => (
                  <tr key={r.id} className="hover:bg-[#EFECE4]/45 transition-colors">
                    <td className="py-3 px-3 font-mono-num font-bold text-[#1B4332] align-top">{r.id}</td>
                    <td className="py-3 px-3 font-medium text-[#1C1917] align-top">{r.pred[lang]}</td>
                    <td className={`py-3 px-3 font-bold align-top ${r.tone}`}>{r.verdict[lang]}</td>
                    <td className="py-3 px-3 text-stone-700 leading-relaxed align-top">{r.evidence[lang]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-[#EFECE4]/60 border-t border-stone-300/70 px-4 py-2.5 text-xs text-stone-600 flex items-center justify-between">
            <span>
              {isAr
                ? 'خلاصة الاختبار: اتساق عالٍ بين التصميم النظري والنمذجة المختلطة مع إبراز تعقيدات التنوع بيتا والسمات الوظيفية.'
                : 'Bilan : forte cohérence hypothético-déductive mettant en lumière les effets d’échelle sur β et les traits fonctionnels.'}
            </span>
            <button
              type="button"
              onClick={() => onJumpToSlide(11)}
              className="text-[#1B4332] font-semibold hover:underline whitespace-nowrap shrink-0 ms-3"
            >
              {isAr ? 'انتقل إلى النقد المنهجي ←' : 'Suite : Relecture critique →'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 12: Rigorous Peer-Review & Critical Appraisal                      */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 11) {
    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-5 bg-[#EFECE4]/75 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#1B4332] border-b border-stone-300/70 pb-2">
                {isAr ? 'نقاط القوة المنهجية (Methodological Rigor)' : 'Forces méthodologiques majeures'}
              </h3>
              <ul className="space-y-2.5 text-xs text-[#1C1917] leading-relaxed">
                <li>
                  <strong>{isAr ? 'نطاق زمكاني استثنائي:' : 'Échelle spatio-temporelle rare :'}</strong>{' '}
                  {isAr
                    ? '68 حريقاً و3,048 تعداداً على مدى 11 سنة تمنح قوة إحصائية نادرة في إيكولوجيا الحرائق.'
                    : '68 zones brûlées et 3 048 relevés standardisés sur une chronoséquence de 11 ans.'}
                </li>
                <li>
                  <strong>{isAr ? 'هندسة نمذجة منضبطة:' : 'Modélisation mixte rigoureuse :'}</strong>{' '}
                  {isAr
                    ? 'دمج GAMMs (المرونة غير الخطية) مع GLMMs، وهيكلة التداخل العشوائي وفحص GVIF ≤ 2.5.'
                    : 'Couplage GAMMs + GLMMs avec effets aléatoires emboîtés et contrôle de colinéarité (GVIF ≤ 2,5).'}
                </li>
                <li>
                  <strong>{isAr ? 'تطبيع التنوع بيتا:' : 'Standardisation de la diversité β :'}</strong>{' '}
                  {isAr
                    ? 'ابتكار معادلة (β/γ)×10 أتاح مقارنة عادلة بين مواقع متفاوتة الغنى الإقليمي.'
                    : 'La normalisation (β/γ)×10 sur [0–10] permet des comparaisons valides entre bassins régionaux.'}
                </li>
                <li>
                  <strong>{isAr ? 'ربط ميداني واستشعاري:' : 'Synergie terrain et télédétection :'}</strong>{' '}
                  {isAr
                    ? 'مواءمة تاريخ خرائط CORINE وLandsat dNBR مع المسوحات الميدانية.'
                    : 'Appariement temporel strict des cartes CORINE pré-feu et des indices Landsat dNBR.'}
                </li>
              </ul>
            </div>
            <a
              href="/assets/aistudio/crf_1e2a48f3.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4332] hover:underline pt-2 border-t border-stone-300/70"
            >
              <span>{isAr ? 'مراجعة الجداول 1–4 في الملف الأصلي' : 'Vérifier les Tables 1–4 dans le PDF source'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="lg:col-span-7 bg-[#F9F7F2] border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-3">
            <h3 className="text-sm font-bold text-[#9A3412] border-b border-stone-300/70 pb-2">
              {isAr ? 'القيود المنهجية وملاحظات التدقيق التحريري (Peer-Review Audit)' : 'Limites méthodologiques et audit éditorial'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-[#EFECE4]/75 p-3 rounded-lg space-y-1">
                <div className="font-bold text-[#1C1917]">{isAr ? '1. غياب خط الأساس (Pre-fire BACI)' : '1. Absence d’état de référence pré-feu'}</div>
                <p className="text-stone-700 leading-relaxed">
                  {isAr
                    ? 'عدم وجود بيانات قبل الحريق أو توسيم (Capture-Recapture) يجعل الفصل بين بقاء الأفراد (Site Fidelity) والهجرة المبكرة استدلالياً لا تجريبياً.'
                    : 'Sans comptages pré-incendie ni baguage (CMR), dissocier la fidélité réelle de l’immigration immédiate reste inférentiel.'}
                </p>
              </div>
              <div className="bg-[#EFECE4]/75 p-3 rounded-lg space-y-1">
                <div className="font-bold text-[#1C1917]">{isAr ? '2. تفاوت القابلية للاكتشاف' : '2. Détectabilité non modélisée'}</div>
                <p className="text-stone-700 leading-relaxed">
                  {isAr
                    ? 'الاعتماد على تكرار الظهور (0–1) يقلل التحيز بين الأنواع لكنه لا يستخدم نماذج إشغال هرمية تعالج تغيّر الرؤية مع تعاقب الشجيرات.'
                    : 'La fréquence d’occurrence (0–1) omet des covariables de détection hiérarchiques liées à la fermeture du couvert.'}
                </p>
              </div>
              <div className="bg-[#EFECE4]/75 p-3 rounded-lg space-y-1">
                <div className="font-bold text-[#1C1917]">{isAr ? '3. قياس رتبي للقطع والأخشاب (0–4)' : '3. Scores ordinaux grossiers (0–4)'}</div>
                <p className="text-stone-700 leading-relaxed">
                  {isAr
                    ? 'اختزال القطع الإنقاذي وبقايا الأخشاب في مقياس بصري (0–4) يُغفل الفروق الدقيقة في كثافة الأخشاب الميتة (m³/ha) أو طرق الاستخراج.'
                    : 'Réduire les coupes et rémanents à une note visuelle 0–4 occulte le volume réel de bois mort (m³/ha) et la structure 3D.'}
                </p>
              </div>
              <div className="bg-[#9A3412]/10 p-3 rounded-lg space-y-1">
                <div className="font-bold text-[#9A3412]">{isAr ? '4. هفوات تحريرية مرصودة بالتدقيق' : '4. Écarts éditoriaux mineurs relevés'}</div>
                <p className="text-stone-700 leading-relaxed">
                  {isAr
                    ? 'عنوان Table 4 يذكر خطأً "open-habitat" بدل "forest"؛ ونص ص7 يذكر 18 نوعاً لـ TSF و9 سلبية للقطع بينما Table 2 وTable 4 يظهران 19 و10 على التوالي.'
                    : 'Légende Table 4 erronée (« open-habitat ») ; p. 7 cite 18 esp. (TSF) et 9 négatives aux coupes contre 19 et 10 dans les Tables 2 et 4.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 13: Management Implications & Future Research                      */
  /* ------------------------------------------------------------------------ */
  if (slideIndex === 12) {
    const recommendations = [
      {
        num: '01',
        title: { ar: 'صون الجزر غير المحترقة (> 625 م²)', fr: 'Préserver les îlots non brûlés (> 625 m²)' },
        desc: {
          ar: 'حماية البقع الحية داخل المحيط المحترق لكونها العامل الأقوى إيجاباً لـ 17 نوعاً وجميع مقاييس التنوع ألفا وبيتا.',
          fr: 'Protéger ces refuges biologiques au cœur des périmètres incendiés : facteur le plus favorable (17 espèces et 6/6 métriques de diversité).',
        },
      },
      {
        num: '02',
        title: { ar: 'الحد من القطع الإنقاذي التقليدي', fr: 'Limiter les coupes de sauvetage classiques' },
        desc: {
          ar: 'إعطاء الأولوية للتعافي الطبيعي، ومنع دخول الآليات الثقيلة إلى الجزر الحية ومجاري الأودية للحفاظ على الأشجار القائمة.',
          fr: 'Privilégier la régénération naturelle et bannir les engins lourds des îlots intacts et des cours d’eau afin de conserver les arbres morts.',
        },
      },
      {
        num: '03',
        title: { ar: 'إدارة ذكية لبقايا الأخشاب', fr: 'Gérer sélectivement les tas de rémanents' },
        desc: {
          ar: 'عند إجراء قطع جزئي، تُجمع بقايا الأخشاب في أكوام لدعم تعافي النباتات والطيور المقيمة مع مراقبة أثرها على المهاجرات.',
          fr: 'En cas d’exploitation partielle, empiler les rémanents pour soutenir la flore et les oiseaux résidents, tout en surveillant l’effet sur les migrateurs.',
        },
      },
      {
        num: '04',
        title: { ar: 'هندسة الفسيفساء والأولوية المناخية', fr: 'Mosaïques paysagères et priorité climatique' },
        desc: {
          ar: 'تشكيل فسيفساء غابية تقلل شدة الحرائق المستقبلية وتسهل إخمادها، مع تركيز الحماية في المناطق الجافة (> 300 مم عجز مائي).',
          fr: 'Entretenir des mosaïques freinant la propagation des feux extrêmes, en priorisant les ceintures arides dépassant 300 mm de déficit hydrique.',
        },
      },
    ];

    return (
      <div className="flex flex-col h-full">
        {renderSlideHeader()}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {recommendations.map((rec) => (
              <div key={rec.num} className="bg-[#EFECE4]/80 border border-stone-300/80 rounded-xl p-4 flex flex-col justify-between gap-2">
                <div className="text-xs font-mono-num font-bold text-[#1B4332]">{rec.num}</div>
                <h3 className="text-sm font-bold text-[#1C1917]">{rec.title[lang]}</h3>
                <p className="text-xs text-stone-700 leading-relaxed">{rec.desc[lang]}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 bg-[#1B4332] text-[#F9F7F2] rounded-xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-mono-num opacity-80">
                {isAr ? 'آفاق البحث المستقبلي' : 'Perspectives de recherche'}
              </div>
              <h3 className="font-display text-xl font-bold leading-snug">
                {isAr ? 'نحو جيل ثانٍ من دراسات بيئة الحرائق' : 'Vers une écologie post-feu de 2e génération'}
              </h3>
              <ul className="space-y-2 text-xs opacity-90 leading-relaxed pt-1">
                <li>
                  • {isAr ? 'تصميم BACI مع التوسيم الفردي (Ringing) لفصل الوفاء المكاني عن الهجرة بدقة.' : 'Protocoles BACI avec baguage pour isoler la survie locale de l’immigration.'}
                </li>
                <li>
                  • {isAr ? 'توظيف مسح LiDAR لقياس البنية العمودية والأخشاب الميتة كمياً بدل الدرجات الرتبية.' : 'Métriques LiDAR / drone remplaçant les scores ordinaux 0–4 de bois mort.'}
                </li>
                <li>
                  • {isAr ? 'نمذجة التنوع الوظيفي والتطوري (Functional & Phylogenetic) في ظل سيناريوهات المناخ 2050.' : 'Trajectoires taxonomiques, fonctionnelles et phylogénétiques à l’horizon 2050.'}
                </li>
              </ul>
            </div>
            <div className="border-t border-white/20 pt-3 text-[11px] opacity-80 font-mono-num">
              Puig-Gironès, Brotons, Pons &amp; Franch (2023) · FEM 549
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------------ */
  /* Slide 14: Thank You / Remerciements                                      */
  /* ------------------------------------------------------------------------ */
  return (
    <div className="flex flex-col justify-between h-full gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 border-b border-stone-300/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono-num font-semibold text-[#1B4332]" dir="ltr">14 / {SLIDES_META.length}</span>
          <span aria-hidden="true">·</span>
          <span>{isAr ? 'خاتمة وشكر وتقدير' : 'Clôture & Remerciements'}</span>
        </div>
        <span className="font-mono-num text-stone-500">{PRESENTER_META.institution[lang]}</span>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-[#1B4332] text-[#F9F7F2] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="text-xs font-mono-num uppercase tracking-wider text-emerald-200/90">
              {isAr ? 'شكراً لحضوركم ومناقشاتكم العلمية' : 'Merci pour votre aimable attention'}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-snug text-balance">
              {isAr ? 'شكراً جزيلاً لحسن إصغائكم وتفاعلكم' : 'Merci pour votre attention et vos échanges'}
            </h1>
            <p className="text-sm text-emerald-50/90 leading-relaxed max-w-2xl">
              {isAr
                ? 'نتقدم بخالص الشكر والامتنان إلى الأستاذ المشرف وأعضاء هيئة التدريس بالمدرسة الوطنية العليا للغابات، وكافة الزملاء على حسن المتابعة والنقاش البناء حول ديناميكيات الطيور الغابية بعد الحرائق.'
                : 'Nous exprimons toute notre gratitude à notre encadrant, aux membres du jury ainsi qu’à nos collègues de l’École Nationale Supérieure des Forêts pour leur écoute et l’intérêt porté à cette analyse critique.'}
            </p>
          </div>

          <div className="border-t border-white/20 pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onJumpToSlide(0)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#F9F7F2] text-[#1B4332] hover:bg-[#EFECE4] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'العودة إلى واجهة الموضوع' : 'Retour à la page de garde'}</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToSlide(5)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-white/30 text-[#F9F7F2] hover:bg-white/10 transition-colors"
            >
              <span>{isAr ? 'استعراض صور الأنواع الـ 20' : 'Explorer les 20 espèces'}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          <div className="bg-[#EFECE4]/85 border border-stone-300/80 rounded-xl p-5 space-y-4 flex-1">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-stone-500">
                  {isAr ? 'إعداد وتقديم الباحثَين' : 'Présenté par'}
                </div>
                <div className="text-base font-bold text-[#1C1917] mt-0.5" dir="ltr">
                  Chenah Abderrahim &amp; Guettaf Oussama
                </div>
              </div>
            </div>

            <div className="border-t border-stone-300/70 pt-3.5 flex items-start gap-3">
              <Award className="w-5 h-5 text-[#9A3412] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-stone-500">
                  {isAr ? 'تحت إشراف وتوجيه' : 'Sous la direction de'}
                </div>
                <div className="text-base font-bold text-[#1C1917] mt-0.5" dir="ltr">
                  {PRESENTER_META.supervisor}
                </div>
                <div className="text-xs text-stone-600 mt-0.5">{PRESENTER_META.institution[lang]}</div>
              </div>
            </div>

            <div className="border-t border-stone-300/70 pt-3.5 flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#0F766E] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-semibold text-stone-500">
                  {isAr ? 'المرجع العلمي المحلّل' : 'Référence de l’article analysé'}
                </div>
                <p className="text-xs text-[#1C1917] leading-relaxed">
                  Puig-Gironès, R., Brotons, L., Pons, P., &amp; Franch, M. (2023).{' '}
                  <em>{PAPER_META.titleEn}</em> Forest Ecology and Management, 549, 121439.
                </p>
                <a
                  href="/assets/aistudio/crf_1e2a48f3.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4332] hover:underline pt-1"
                >
                  <span>{isAr ? 'تحميل/فتح المقال الأصلي (PDF)' : 'Consulter l’article PDF'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
