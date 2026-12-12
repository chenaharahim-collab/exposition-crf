import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X, ZoomIn } from 'lucide-react';
import {
  DIVERSITY_METRICS,
  Lang,
  PRESENTER_META,
  SPECIES_DATA,
  SpeciesRecord,
  TOP_DETECTION_SPECIES,
  filterSpecies,
  formatCoef,
  getBirdImagePath,
} from '../data/paperAnalysis';

/* -------------------------------------------------------------------------- */
/* 1. Slide 4: Interactive Sampling & GIS Protocol Diagram (Fig. 1 Schematic) */
/* -------------------------------------------------------------------------- */
export const SamplingDesignDiagram: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [activeLayer, setActiveLayer] = useState<'all' | 'bands' | 'gis'>('all');

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
        <div className="text-xs font-medium text-stone-600">
          {lang === 'ar'
            ? 'مخطط المقطع الميداني والنطاق الجغرافي (محاكاة Fig. 1B–C)'
            : 'Schéma du transect et du tampon SIG (d’après Fig. 1B–C)'}
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#EAE6DC] rounded-lg">
          {(['all', 'bands', 'gis'] as const).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setActiveLayer(layer)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeLayer === layer
                  ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm'
                  : 'text-stone-600 hover:text-[#1C1917]'
              }`}
            >
              {layer === 'all'
                ? lang === 'ar'
                  ? 'الكل'
                  : 'Vue complète'
                : layer === 'bands'
                  ? lang === 'ar'
                    ? 'نطاقات الرصد'
                    : 'Bandes d’écoute'
                  : lang === 'ar'
                    ? 'طبقات GIS'
                    : 'SIG & dNBR'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-[#F2EFE7] border border-stone-300/80 rounded-xl p-3 flex items-center justify-center min-h-[240px]">
        <svg
          viewBox="0 0 640 270"
          className="w-full h-full max-h-[260px]"
          role="img"
          aria-label={
            lang === 'ar'
              ? 'رسم تخطيطي لمقطع مسح بطول 500 متر وعرض 200 متر مع نطاقات المسافة وبقع غير محترقة'
              : 'Schéma d’un transect de 500×200 m avec bandes de distance et îlots non brûlés'
          }
        >
          <rect x="14" y="14" width="612" height="242" rx="10" fill="#E8E1D3" stroke="#9A3412" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="30" y="34" fontSize="11" fill="#9A3412" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            PÉRIMÈTRE BRÛLÉ (51 – 6 647 ha) · ≥50 m marge
          </text>

          <g opacity={activeLayer === 'bands' ? 0.3 : 1}>
            <path
              d="M70,80 C95,62 128,74 134,102 C140,126 105,140 82,126 C62,114 54,94 70,80 Z"
              fill="#1B4332"
              fillOpacity="0.82"
              stroke="#14532D"
              strokeWidth="1.5"
            />
            <path
              d="M492,66 C528,55 562,74 558,106 C554,132 518,136 496,118 C478,104 472,74 492,66 Z"
              fill="#1B4332"
              fillOpacity="0.82"
              stroke="#14532D"
              strokeWidth="1.5"
            />
            <rect x="440" y="182" width="52" height="44" rx="8" fill="#1B4332" fillOpacity="0.78" />
            <text x="515" y="150" textAnchor="middle" fontSize="10" fill="#1B4332" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              Îlot non brûlé (&gt;625 m², dNBR &lt; -251)
            </text>
          </g>

          <g opacity={activeLayer === 'bands' ? 0.25 : 1}>
            <rect
              x="160"
              y="62"
              width="310"
              height="146"
              rx="18"
              fill="#0F766E"
              fillOpacity="0.10"
              stroke="#0F766E"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <text x="315" y="77" textAnchor="middle" fontSize="10" fill="#0F766E" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              Tampon SIG 100 m (Landsat dNBR + CORINE pré-feu)
            </text>
          </g>

          <g opacity={activeLayer === 'gis' ? 0.35 : 1}>
            <rect x="190" y="88" width="250" height="94" rx="4" fill="#B45309" fillOpacity="0.12" stroke="#B45309" strokeWidth="1" />
            <rect x="190" y="104" width="250" height="62" fill="#B45309" fillOpacity="0.16" stroke="#B45309" strokeWidth="1" />
            <rect x="190" y="119" width="250" height="32" fill="#1C1917" fillOpacity="0.08" stroke="#1C1917" strokeWidth="1" />
            <line x1="190" y1="135" x2="440" y2="135" stroke="#1C1917" strokeWidth="2.5" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((idx) => (
              <circle key={idx} cx={190 + idx * 25} cy={135} r="3" fill="#F9F7F2" stroke="#1C1917" strokeWidth="1.5" />
            ))}
            <text x="315" y="198" textAnchor="middle" fontSize="10.5" fill="#1C1917" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
              Transect : 500 × 200 m (10 ha) · 15 min (3×5 min) · nœuds 10 m
            </text>
          </g>

          <line x1="190" y1="135" x2="128" y2="112" stroke="#1B4332" strokeWidth="1.75" strokeDasharray="3 2" />
          <circle cx="128" cy="112" r="3.5" fill="#1B4332" />
          <text x="148" y="148" textAnchor="middle" fontSize="9.5" fill="#1B4332" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            dist. min
          </text>

          <text x="448" y="138" fontSize="9" fill="#1C1917" fontFamily="IBM Plex Mono, monospace">0–25 m</text>
          <text x="448" y="115" fontSize="9" fill="#B45309" fontFamily="IBM Plex Mono, monospace">25–50 m</text>
          <text x="448" y="97" fontSize="9" fill="#B45309" fontFamily="IBM Plex Mono, monospace">50–100 m</text>
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2.5 text-xs">
        <div className="bg-[#EFECE4] rounded-lg px-3 py-2 border border-stone-200/80">
          <div className="font-mono-num font-semibold text-[#1B4332]" dir="ltr">≥ 150 m</div>
          <div className="text-stone-600">{lang === 'ar' ? 'أدنى تباعد بين المقاطع' : 'Espacement min. entre transects'}</div>
        </div>
        <div className="bg-[#EFECE4] rounded-lg px-3 py-2 border border-stone-200/80">
          <div className="font-mono-num font-semibold text-[#9A3412]" dir="ltr">0 – 4</div>
          <div className="text-stone-600">{lang === 'ar' ? 'مقياس رتبي للقطع والبقع' : 'Score ordinal de terrain'}</div>
        </div>
        <div className="bg-[#EFECE4] rounded-lg px-3 py-2 border border-stone-200/80">
          <div className="font-mono-num font-semibold text-[#0F766E]" dir="ltr">10 mai – 15 juin</div>
          <div className="text-stone-600">{lang === 'ar' ? 'موسم التكاثر (4 ساعات فجراً)' : 'Période de nidification (+4h aube)'}</div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Slide 6: Interactive 20-Species Explorer & Pop-out Bird Portraits       */
/* -------------------------------------------------------------------------- */
export const SpeciesExplorerPanel: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [guildFilter, setGuildFilter] = useState<'all' | 'Sedentary' | 'Migrant'>('all');
  const [selectedCode, setSelectedCode] = useState<string>('CERBRA');
  const [popupCode, setPopupCode] = useState<string | null>(null);
  const [showFullPlate, setShowFullPlate] = useState<boolean>(false);

  const filtered = filterSpecies(SPECIES_DATA, guildFilter);
  const selected: SpeciesRecord =
    filtered.find((s) => s.code === selectedCode) ?? filtered[0] ?? SPECIES_DATA[0];

  const popupSpecies: SpeciesRecord | null = popupCode
    ? SPECIES_DATA.find((s) => s.code === popupCode) ?? null
    : null;

  useEffect(() => {
    if (!popupCode && !showFullPlate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setPopupCode(null);
        setShowFullPlate(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [popupCode, showFullPlate]);

  const openSpeciesPopup = (code: string) => {
    setSelectedCode(code);
    setPopupCode(code);
  };

  const stepPopupSpecies = (delta: number) => {
    if (!popupCode) return;
    const idx = SPECIES_DATA.findIndex((s) => s.code === popupCode);
    if (idx < 0) return;
    const nextIdx = (idx + delta + SPECIES_DATA.length) % SPECIES_DATA.length;
    const nextCode = SPECIES_DATA[nextIdx].code;
    setSelectedCode(nextCode);
    setPopupCode(nextCode);
  };

  const maxDetections = 1177;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-full items-stretch">
      {/* Left: Top 6 Detections + Guild Summary */}
      <div className="lg:col-span-5 flex flex-col justify-between bg-[#EFECE4]/70 border border-stone-300/70 rounded-xl p-4 gap-3">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <h3 className="text-sm font-semibold text-[#1C1917]">
              {lang === 'ar' ? 'الأنواع الستة الأكثر رصداً (61% من الإجمالي)' : 'Top 6 des espèces détectées (61 % des 7 471 contacts)'}
            </h3>
            <span className="text-xs font-mono-num text-stone-500" dir="ltr">n = 4,573</span>
          </div>
          <div className="space-y-2">
            {TOP_DETECTION_SPECIES.map((sp) => {
              const pct = (sp.detections / maxDetections) * 100;
              return (
                <button
                  key={sp.code}
                  type="button"
                  onClick={() => {
                    setGuildFilter('all');
                    openSpeciesPopup(sp.code);
                  }}
                  className={`w-full text-start p-1.5 rounded-lg transition-colors flex items-center gap-2.5 ${
                    selected.code === sp.code ? 'bg-[#F9F7F2] ring-1 ring-[#1B4332]/40' : 'hover:bg-[#F9F7F2]/60'
                  }`}
                >
                  <span className="w-7 h-7 rounded-full overflow-hidden shrink-0 border border-[#1B4332]/30 bg-[#F9F7F2]">
                    <img
                      src={getBirdImagePath(sp.code)}
                      alt={lang === 'ar' ? sp.ar : sp.fr}
                      className="w-full h-full object-cover scale-[1.08]"
                    />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-[#1C1917] truncate">
                        {lang === 'ar' ? sp.ar : sp.fr}{' '}
                        <span className="italic text-stone-500 font-normal">({sp.scientific})</span>
                      </span>
                      <span className="font-mono-num font-semibold text-[#1B4332] shrink-0 ms-2">
                        {sp.detections.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${sp.migratory === 'Migrant' ? 'bg-[#0F766E]' : 'bg-[#1B4332]'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-stone-300/70 pt-2.5 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-lg font-mono-num font-bold text-[#1C1917]">13.5</div>
            <div className="text-[11px] text-stone-600">{lang === 'ar' ? 'متوسط/حريق' : 'Moy./incendie'}</div>
          </div>
          <div>
            <div className="text-lg font-mono-num font-bold text-[#1C1917]">6.2</div>
            <div className="text-[11px] text-stone-600">{lang === 'ar' ? 'متوسط/مقطع' : 'Moy./transect'}</div>
          </div>
          <div>
            <div className="text-lg font-mono-num font-bold text-[#9A3412]">7</div>
            <div className="text-[11px] text-stone-600">{lang === 'ar' ? 'أنواع مستبعدة (<12)' : 'Exclues (<12)'}</div>
          </div>
        </div>
      </div>

      {/* Right: Interactive 20-Species Selector & Model Readout */}
      <div className="lg:col-span-7 flex flex-col justify-between bg-[#F9F7F2] border border-stone-300/80 rounded-xl p-4 gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold text-[#1C1917]">
            {lang === 'ar' ? 'مستكشف الأنواع العشرين (اضغط على النوع لإخراج صورته)' : 'Explorateur des 20 espèces (cliquer pour agrandir le portrait)'}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowFullPlate(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg border border-stone-300 bg-[#EFECE4] text-[#1B4332] hover:bg-[#E5E0D4] transition-colors whitespace-nowrap shrink-0"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'اللوحة الكاملة' : 'Planche (20)'}</span>
            </button>
            <div className="flex items-center gap-1 p-1 bg-[#EAE6DC] rounded-lg" role="group" aria-label="Filtrer par statut migratoire">
              {(['all', 'Sedentary', 'Migrant'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setGuildFilter(mode)}
                  className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    guildFilter === mode
                      ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm'
                      : 'text-stone-600 hover:text-[#1C1917]'
                  }`}
                >
                  {mode === 'all'
                    ? lang === 'ar'
                      ? 'الكل (20)'
                      : 'Toutes (20)'
                    : mode === 'Sedentary'
                      ? lang === 'ar'
                        ? 'مقيمة (15)'
                        : 'Sédentaires (15)'
                      : lang === 'ar'
                        ? 'مهاجرة (5)'
                        : 'Migratrices (5)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Complete 5-row species selector grid with portrait thumbnails */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {filtered.map((sp) => {
            const isActive = sp.code === selected.code;
            return (
              <button
                key={sp.code}
                type="button"
                onClick={() => openSpeciesPopup(sp.code)}
                className={`text-start px-2 py-1.5 rounded-lg border text-[11px] leading-tight transition-colors flex items-center gap-1.5 min-w-0 ${
                  isActive
                    ? 'bg-[#1B4332] text-[#F9F7F2] border-[#1B4332]'
                    : 'bg-[#F4F1E9] text-[#1C1917] border-stone-200 hover:border-[#1B4332]/60'
                }`}
                title={`${sp.frenchName} (${sp.scientificName})`}
              >
                <span className="w-5 h-5 rounded-full overflow-hidden shrink-0 border border-black/15 bg-[#F9F7F2]">
                  <img
                    src={getBirdImagePath(sp.code)}
                    alt={lang === 'ar' ? sp.arabicName : sp.frenchName}
                    className="w-full h-full object-cover scale-[1.08]"
                  />
                </span>
                <span className="truncate">
                  <span className="font-mono-num font-semibold me-1" dir="ltr">{sp.code}</span>
                  <span className="opacity-90">{lang === 'ar' ? sp.arabicName : sp.frenchName}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Species Detail Section */}
        <div className="bg-[#EFECE4]/70 rounded-lg p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-300/70 pb-2">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPopupCode(selected.code)}
                aria-label={lang === 'ar' ? `عرض صورة ${selected.arabicName}` : `Agrandir le portrait : ${selected.frenchName}`}
                className="relative group w-11 h-11 rounded-full overflow-hidden border-2 border-[#1B4332]/40 shrink-0 bg-[#F9F7F2] hover:border-[#1B4332] transition-colors"
              >
                <img
                  src={getBirdImagePath(selected.code)}
                  alt={lang === 'ar' ? selected.arabicName : selected.frenchName}
                  className="w-full h-full object-cover scale-[1.08]"
                />
                <span className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </button>
              <div>
                <div>
                  <span className="text-base font-bold text-[#1C1917] me-2">
                    {lang === 'ar' ? selected.arabicName : selected.frenchName}
                  </span>
                  <span className="text-xs italic text-stone-600 font-display">{selected.scientificName}</span>
                </div>
                <div className="text-xs text-stone-600 font-mono-num">
                  {selected.migratory === 'Sedentary'
                    ? lang === 'ar' ? 'مقيمة' : 'Sédentaire'
                    : lang === 'ar' ? 'مهاجرة' : 'Migratrice'}{' '}
                  · {selected.areasPresent}/68 {lang === 'ar' ? 'منطقة' : 'feux'} · {selected.transectsPresent}/685 {lang === 'ar' ? 'مقطع' : 'transects'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPopupCode(selected.code)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-[#1B4332] text-[#F9F7F2] hover:bg-[#143326] transition-colors shrink-0"
            >
              <ZoomIn className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'تكبير الصورة' : 'Voir le portrait'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-[#F9F7F2] p-2 rounded">
              <div className="text-stone-500 mb-0.5">{lang === 'ar' ? 'شدة الحريق' : 'Sévérité du feu'}</div>
              <div dir="ltr" className={`inline-block font-mono-num font-semibold ${selected.gamm.fireSeverity.significant ? 'text-[#9A3412]' : 'text-stone-500'}`}>
                {formatCoef(selected.gamm.fireSeverity)}
              </div>
            </div>
            <div className="bg-[#F9F7F2] p-2 rounded">
              <div className="text-stone-500 mb-0.5">{lang === 'ar' ? 'تباين الحريق' : 'Hétérogénéité'}</div>
              <div dir="ltr" className={`inline-block font-mono-num font-semibold ${selected.gamm.fireHeterogeneity.significant ? 'text-[#1B4332]' : 'text-stone-500'}`}>
                {formatCoef(selected.gamm.fireHeterogeneity)}
              </div>
            </div>
            <div className="bg-[#F9F7F2] p-2 rounded">
              <div className="text-stone-500 mb-0.5">{lang === 'ar' ? 'كثافة البقع الحية' : 'Densité îlots'}</div>
              <div dir="ltr" className={`inline-block font-mono-num font-semibold ${selected.spatial.unburntDensity.significant ? 'text-[#1B4332]' : 'text-stone-500'}`}>
                {formatCoef(selected.spatial.unburntDensity)}
              </div>
            </div>
            <div className="bg-[#F9F7F2] p-2 rounded">
              <div className="text-stone-500 mb-0.5">{lang === 'ar' ? 'القطع الإنقاذي' : 'Coupe sauvetage'}</div>
              <div
                dir="ltr"
                className={`inline-block font-mono-num font-semibold ${
                  selected.management.salvageLogging.significant
                    ? (selected.management.salvageLogging.estimate ?? 0) < 0
                      ? 'text-[#9A3412]'
                      : 'text-[#0F766E]'
                    : 'text-stone-500'
                }`}
              >
                {formatCoef(selected.management.salvageLogging)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700 pt-0.5">
            <span>
              {lang === 'ar' ? 'اتجاه الزمن (TSF):' : 'Tendance TSF :'}{' '}
              <strong className="font-mono-num text-[#1C1917]">{selected.tsfTrend}</strong>{' '}
              <span className="text-stone-500 font-mono-num" dir="ltr">
                (edf: {selected.gamm.tsfEdf !== null ? selected.gamm.tsfEdf.toFixed(2) : 'ns'})
              </span>
            </span>
            <span>
              {lang === 'ar' ? 'اتجاه العجز المائي:' : 'Déficit hydrique :'}{' '}
              <strong className="font-mono-num text-[#1C1917]">{selected.wdTrend}</strong>{' '}
              <span className="text-stone-500 font-mono-num" dir="ltr">
                (edf: {selected.gamm.wdEdf !== null ? selected.gamm.wdEdf.toFixed(2) : 'ns'})
              </span>
            </span>
            <span>
              {lang === 'ar' ? 'أكوام الحطب:' : 'Tas de bois :'}{' '}
              <strong dir="ltr" className="inline-block font-mono-num">{formatCoef(selected.management.woodDebris)}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Pop-Out Species Portrait Lightbox Modal */}
      {popupSpecies && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? popupSpecies.arabicName : popupSpecies.frenchName}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[3px] flex items-center justify-center p-4"
          onClick={() => setPopupCode(null)}
        >
          <div
            className="bg-[#F9F7F2] border border-stone-300 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-300/80 bg-[#EFECE4]/75">
              <div className="flex items-center gap-2 text-xs font-mono-num text-[#1B4332] font-semibold">
                <span>{popupSpecies.code}</span>
                <span>·</span>
                <span>
                  {popupSpecies.migratory === 'Sedentary'
                    ? lang === 'ar' ? 'مقيمة (Sédentaire)' : 'Sédentaire'
                    : lang === 'ar' ? 'مهاجرة (Migratrice)' : 'Migratrice'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPopupCode(null)}
                aria-label={lang === 'ar' ? 'إغلاق بطاقة النوع' : 'Fermer le portrait'}
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-200/80 hover:text-[#1C1917]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-[#1B4332]/30 shadow-md shrink-0 bg-[#EFECE4]">
                  <img
                    src={getBirdImagePath(popupSpecies.code)}
                    alt={`${popupSpecies.frenchName} / ${popupSpecies.arabicName}`}
                    className="w-full h-full object-cover scale-[1.08]"
                  />
                </div>

                <div className="space-y-1.5 text-center sm:text-start">
                  <h2 className="font-display text-2xl font-bold text-[#1C1917]">
                    {lang === 'ar' ? popupSpecies.arabicName : popupSpecies.frenchName}
                  </h2>
                  <div className="text-sm font-medium text-stone-700">
                    {lang === 'ar' ? popupSpecies.frenchName : popupSpecies.arabicName}
                  </div>
                  <div className="text-sm italic font-display text-[#1B4332]" dir="ltr">
                    {popupSpecies.scientificName}
                  </div>
                  <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-2 text-xs font-mono-num text-stone-600">
                    <span className="bg-[#EFECE4] px-2.5 py-1 rounded-md border border-stone-300/70">
                      {popupSpecies.areasPresent}/68 {lang === 'ar' ? 'منطقة محترقة' : 'feux'}
                    </span>
                    <span className="bg-[#EFECE4] px-2.5 py-1 rounded-md border border-stone-300/70">
                      {popupSpecies.transectsPresent}/685 {lang === 'ar' ? 'مقطع' : 'transects'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs bg-[#EFECE4]/65 p-3.5 rounded-xl border border-stone-300/70">
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'شدة الحريق' : 'Sévérité du feu'}</div>
                  <div dir="ltr" className="inline-block font-mono-num font-semibold text-[#1C1917]">
                    {formatCoef(popupSpecies.gamm.fireSeverity)}
                  </div>
                </div>
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'التباين الناري' : 'Hétérogénéité'}</div>
                  <div dir="ltr" className="inline-block font-mono-num font-semibold text-[#1B4332]">
                    {formatCoef(popupSpecies.gamm.fireHeterogeneity)}
                  </div>
                </div>
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'كثافة البقع الحية' : 'Densité îlots'}</div>
                  <div dir="ltr" className="inline-block font-mono-num font-semibold text-[#1B4332]">
                    {formatCoef(popupSpecies.spatial.unburntDensity)}
                  </div>
                </div>
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'اتجاه الزمن (TSF)' : 'Tendance TSF'}</div>
                  <div className="font-mono-num font-semibold text-[#1C1917]">
                    {popupSpecies.tsfTrend} ({popupSpecies.gamm.tsfEdf !== null ? popupSpecies.gamm.tsfEdf.toFixed(2) : 'ns'})
                  </div>
                </div>
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'القطع الإنقاذي' : 'Coupe sauvetage'}</div>
                  <div dir="ltr" className="inline-block font-mono-num font-semibold text-[#9A3412]">
                    {formatCoef(popupSpecies.management.salvageLogging)}
                  </div>
                </div>
                <div>
                  <div className="text-stone-500">{lang === 'ar' ? 'أكوام الحطب' : 'Tas de bois'}</div>
                  <div dir="ltr" className="inline-block font-mono-num font-semibold text-[#0F766E]">
                    {formatCoef(popupSpecies.management.woodDebris)}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => stepPopupSpecies(-1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] hover:bg-[#EFECE4]"
                >
                  {lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                  <span>{lang === 'ar' ? 'النوع السابق' : 'Espèce préc.'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPopupCode(null)}
                  className="px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#1B4332] text-[#F9F7F2] hover:bg-[#143326]"
                >
                  {lang === 'ar' ? 'إغلاق' : 'Fermer'}
                </button>
                <button
                  type="button"
                  onClick={() => stepPopupSpecies(1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] hover:bg-[#EFECE4]"
                >
                  <span>{lang === 'ar' ? 'النوع التالي' : 'Espèce suiv.'}</span>
                  {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full 20-Species Botanical Plate Modal */}
      {showFullPlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'لوحة أنواع طيور الغابة العشرين' : 'Planche des 20 espèces d’oiseaux de la forêt'}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[3px] flex items-center justify-center p-4"
          onClick={() => setShowFullPlate(false)}
        >
          <div
            className="bg-[#F9F7F2] border border-stone-300 rounded-2xl max-w-5xl w-full shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-stone-300/80">
              <h2 className="font-display text-lg font-bold text-[#1C1917]">
                {lang === 'ar' ? 'طيور الغابة — 20 نوعاً (اللوحة الكاملة)' : 'Oiseaux de la Forêt — Planche complète des 20 espèces'}
              </h2>
              <button
                type="button"
                onClick={() => setShowFullPlate(false)}
                aria-label={lang === 'ar' ? 'إغلاق اللوحة' : 'Fermer la planche'}
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-200/80"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 bg-[#EFECE4] flex items-center justify-center">
              <img
                src={PRESENTER_META.speciesPlateImage}
                alt={lang === 'ar' ? 'لوحة طيور الغابة العشرين' : 'Oiseaux de la Forêt — 20 espèces'}
                className="w-full max-h-[76vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Slide 6: Temporal Dynamics Curve (Years 1-11, Fig. 2 & Fig. 5)         */
/* -------------------------------------------------------------------------- */
export const TemporalTrajectoryChart: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [selectedCurve, setSelectedCurve] = useState<'community' | 'guilds'>('community');
  const [hoverYear, setHoverYear] = useState<number>(6);

  const years = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const alphaCurve = [3.15, 2.75, 2.42, 2.18, 1.98, 1.88, 1.94, 2.12, 2.38, 2.66, 2.92];
  const residentCurve = [2.65, 2.32, 2.04, 1.82, 1.66, 1.56, 1.59, 1.71, 1.90, 2.10, 2.28];
  const migrantCurve = [0.68, 0.65, 0.63, 0.63, 0.66, 0.72, 0.83, 0.96, 1.09, 1.18, 1.24];

  const width = 580;
  const height = 225;
  const padL = 44;
  const padR = 24;
  const padT = 22;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (yr: number) => padL + ((yr - 1) / 10) * plotW;
  const toY = (val: number, maxVal = 3.5) => padT + plotH - (val / maxVal) * plotH;

  const buildPath = (vals: number[], maxVal = 3.5) =>
    vals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${toX(years[i]).toFixed(1)} ${toY(v, maxVal).toFixed(1)}`).join(' ');

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-stone-600">
          {lang === 'ar'
            ? 'منحنى التغيّر الحدّي للتنوع ألفا عبر الزمن بعد الحريق (Fig. 5)'
            : 'Effets marginaux GAMM sur la diversité α selon le temps post-feu (Fig. 5)'}
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#EAE6DC] rounded-lg">
          <button
            type="button"
            onClick={() => setSelectedCurve('community')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedCurve === 'community' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'التنوع الكلي (α)' : 'Diversité α globale'}
          </button>
          <button
            type="button"
            onClick={() => setSelectedCurve('guilds')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              selectedCurve === 'guilds' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'مقيمة مقابل مهاجرة' : 'Résidentes vs Migratrices'}
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#F2EFE7] border border-stone-300/80 rounded-xl p-3 flex flex-col justify-center">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-h-[225px]" role="img" aria-label="Trajectoire temporelle post-incendie années 1 à 11">
          <rect x={toX(1)} y={padT} width={toX(6) - toX(1)} height={plotH} fill="#9A3412" fillOpacity="0.06" />
          <rect x={toX(7)} y={padT} width={toX(11) - toX(7)} height={plotH} fill="#1B4332" fillOpacity="0.07" />
          <text x={(toX(1) + toX(6)) / 2} y={padT + 14} textAnchor="middle" fontSize="10" fill="#9A3412" fontWeight="600">
            {lang === 'ar' ? 'طور التراجع (1–6 سنوات)' : 'Phase de déclin (Ans 1–6)'}
          </text>
          <text x={(toX(7) + toX(11)) / 2} y={padT + 14} textAnchor="middle" fontSize="10" fill="#1B4332" fontWeight="600">
            {lang === 'ar' ? 'طور التعافي (7–11 سنة)' : 'Phase de reprise (Ans 7–11)'}
          </text>

          {[1, 2, 3].map((tick) => (
            <g key={tick}>
              <line x1={padL} y1={toY(tick)} x2={width - padR} y2={toY(tick)} stroke="#D6D3C9" strokeDasharray="3 3" />
              <text x={padL - 8} y={toY(tick) + 3} textAnchor="end" fontSize="10" fill="#57534E" fontFamily="IBM Plex Mono, monospace">
                {tick}.0
              </text>
            </g>
          ))}

          {years.map((yr) => (
            <g key={yr}>
              <line x1={toX(yr)} y1={padT + plotH} x2={toX(yr)} y2={padT + plotH + 4} stroke="#78716C" />
              <text x={toX(yr)} y={padT + plotH + 17} textAnchor="middle" fontSize="10" fill="#57534E" fontFamily="IBM Plex Mono, monospace">
                {yr}
              </text>
            </g>
          ))}

          <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#78716C" strokeWidth="1.2" />
          <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#78716C" strokeWidth="1.2" />

          {selectedCurve === 'community' ? (
            <>
              <path d={buildPath(alphaCurve)} fill="none" stroke="#1B4332" strokeWidth="3" />
              {years.map((yr, i) => (
                <circle
                  key={yr}
                  cx={toX(yr)}
                  cy={toY(alphaCurve[i])}
                  r={hoverYear === yr ? 5.5 : 3.2}
                  fill={hoverYear === yr ? '#9A3412' : '#1B4332'}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverYear(yr)}
                  onClick={() => setHoverYear(yr)}
                />
              ))}
            </>
          ) : (
            <>
              <path d={buildPath(residentCurve)} fill="none" stroke="#1B4332" strokeWidth="2.8" />
              <path d={buildPath(migrantCurve)} fill="none" stroke="#0F766E" strokeWidth="2.8" strokeDasharray="6 3" />
              {years.map((yr, i) => (
                <g key={yr}>
                  <circle
                    cx={toX(yr)}
                    cy={toY(residentCurve[i])}
                    r={hoverYear === yr ? 5 : 3}
                    fill="#1B4332"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverYear(yr)}
                    onClick={() => setHoverYear(yr)}
                  />
                  <circle
                    cx={toX(yr)}
                    cy={toY(migrantCurve[i])}
                    r={hoverYear === yr ? 5 : 3}
                    fill="#0F766E"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverYear(yr)}
                    onClick={() => setHoverYear(yr)}
                  />
                </g>
              ))}
            </>
          )}

          <line
            x1={toX(hoverYear)}
            y1={padT}
            x2={toX(hoverYear)}
            y2={padT + plotH}
            stroke="#1C1917"
            strokeWidth="1"
            strokeDasharray="2 2"
            opacity="0.5"
          />
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-300/70 pt-2 mt-1 text-xs">
          <div className="font-mono-num text-[#1C1917]">
            {lang === 'ar' ? `السنة ${hoverYear} بعد الحريق:` : `Année ${hoverYear} post-feu :`}{' '}
            <strong className="text-[#1B4332]" dir="ltr">α = {alphaCurve[hoverYear - 1].toFixed(2)}</strong>
            {selectedCurve === 'guilds' && (
              <span className="ms-3 text-[#0F766E]">
                {lang === 'ar' ? 'المهاجرة:' : 'Migratrices :'}{' '}
                <strong dir="ltr">{migrantCurve[hoverYear - 1].toFixed(2)}</strong>
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 text-[11px] text-stone-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-[#1B4332] inline-block" />
              {selectedCurve === 'community' ? (lang === 'ar' ? 'التنوع ألفا (edf=6.07)' : 'Alpha (edf=6,07)') : lang === 'ar' ? 'المقيمة (edf=4.84)' : 'Résidentes (edf=4,84)'}
            </span>
            {selectedCurve === 'guilds' && (
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#0F766E] inline-block" />
                {lang === 'ar' ? 'المهاجرة (edf=5.82)' : 'Migratrices (edf=5,82)'}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Slide 7: Water Deficit & Aridity Paradox Chart                          */
/* -------------------------------------------------------------------------- */
export const WaterDeficitChart: React.FC<{ lang: Lang }> = ({ lang }) => {
  const wdPoints = [0, 100, 200, 300, 400, 500];
  const alphaVals = [2.42, 2.52, 2.48, 2.25, 1.72, 1.15];
  const betaVals = [0.68, 0.65, 0.67, 0.85, 1.25, 1.85];

  const width = 540;
  const height = 220;
  const padL = 44;
  const padR = 44;
  const padT = 24;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (wd: number) => padL + (wd / 520) * plotW;
  const toY = (val: number) => padT + plotH - (val / 3.0) * plotH;

  const pathAlpha = wdPoints.map((w, i) => `${i === 0 ? 'M' : 'L'} ${toX(w).toFixed(1)} ${toY(alphaVals[i]).toFixed(1)}`).join(' ');
  const pathBeta = wdPoints.map((w, i) => `${i === 0 ? 'M' : 'L'} ${toX(w).toFixed(1)} ${toY(betaVals[i]).toFixed(1)}`).join(' ');

  return (
    <div className="bg-[#F2EFE7] border border-stone-300/80 rounded-xl p-4 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#1C1917]">
          {lang === 'ar' ? 'منحنيات العجز المائي: التنوع ألفا مقابل بيتا (Fig. 5)' : 'Gradient hydrique : diversité α vs diversité β (Fig. 5)'}
        </span>
        <span className="font-mono-num text-[#9A3412] font-semibold">
          {lang === 'ar' ? 'عتبة حرجة: 300 مم' : 'Seuil critique : 300 mm'}
        </span>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-h-[215px]" role="img" aria-label="Courbes déficit hydrique diversité alpha et bêta">
        <rect x={toX(300)} y={padT} width={toX(520) - toX(300)} height={plotH} fill="#9A3412" fillOpacity="0.08" />
        <line x1={toX(300)} y1={padT} x2={toX(300)} y2={padT + plotH} stroke="#9A3412" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x={toX(410)} y={padT + 14} textAnchor="middle" fontSize="10" fill="#9A3412" fontWeight="600">
          {lang === 'ar' ? 'منطقة الجفاف الشديد (>300 mm)' : 'Aridité sévère (>300 mm)'}
        </text>

        {[0.5, 1.5, 2.5].map((t) => (
          <g key={t}>
            <line x1={padL} y1={toY(t)} x2={width - padR} y2={toY(t)} stroke="#D6D3C9" strokeDasharray="3 3" />
            <text x={padL - 8} y={toY(t) + 3} textAnchor="end" fontSize="10" fill="#57534E" fontFamily="IBM Plex Mono, monospace">
              {t.toFixed(1)}
            </text>
          </g>
        ))}

        {wdPoints.map((w) => (
          <text key={w} x={toX(w)} y={padT + plotH + 17} textAnchor="middle" fontSize="10" fill="#57534E" fontFamily="IBM Plex Mono, monospace">
            {w}
          </text>
        ))}

        <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#78716C" />
        <line x1={padL} y1={padT + plotH} x2={width - padR} y2={padT + plotH} stroke="#78716C" />

        <path d={pathAlpha} fill="none" stroke="#1B4332" strokeWidth="3" />
        <path d={pathBeta} fill="none" stroke="#9A3412" strokeWidth="2.8" strokeDasharray="6 3" />

        {wdPoints.map((w, i) => (
          <g key={w}>
            <circle cx={toX(w)} cy={toY(alphaVals[i])} r="3.5" fill="#1B4332" />
            <circle cx={toX(w)} cy={toY(betaVals[i])} r="3.5" fill="#9A3412" />
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600 border-t border-stone-300/70 pt-2">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#1B4332]">
            <span className="w-3 h-0.5 bg-[#1B4332] inline-block" />
            {lang === 'ar' ? 'التنوع ألفا (edf = 2.22): يتراجع' : 'Diversité α (edf = 2,22) : décline'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#9A3412]">
            <span className="w-3 h-0.5 bg-[#9A3412] inline-block" />
            {lang === 'ar' ? 'التنوع بيتا (edf = 5.60): يرتفع' : 'Diversité β (edf = 5,60) : augmente'}
          </span>
        </div>
        <span className="font-mono-num" dir="ltr">WD = PET − ETr (mm)</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Slide 8: Pyrodiversity & Spatial Legacies Diverging Effect Chart        */
/* -------------------------------------------------------------------------- */
export const PyrodiversityEffectChart: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [predictor, setPredictor] = useState<'gamm' | 'spatial'>('gamm');

  const items =
    predictor === 'gamm'
      ? DIVERSITY_METRICS.map((m) => ({
          id: m.id,
          label: m.label,
          aLabel: { ar: 'شدة الحريق', fr: 'Sévérité du feu' },
          aVal: m.gamm.fireSeverity,
          bLabel: { ar: 'تباين الحريق', fr: 'Hétérogénéité du feu' },
          bVal: m.gamm.fireHeterogeneity,
        }))
      : DIVERSITY_METRICS.map((m) => ({
          id: m.id,
          label: m.label,
          aLabel: { ar: 'المسافة للبقع الحية', fr: 'Distance aux îlots' },
          aVal: m.spatial.distUnburnt,
          bLabel: { ar: 'كثافة البقع الحية', fr: 'Densité des îlots' },
          bVal: m.spatial.unburntDensity,
        }));

  const maxAbs = predictor === 'gamm' ? 1.45 : 0.42;

  return (
    <div className="bg-[#F2EFE7] border border-stone-300/80 rounded-xl p-4 flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-[#1C1917]">
          {lang === 'ar'
            ? 'مقارنة أحجام الأثر المعيارية (±SE) على مقاييس التنوع الستة'
            : 'Coefficients des modèles (±ES) sur les 6 indices de diversité'}
        </div>
        <div className="flex items-center gap-1 p-1 bg-[#EAE6DC] rounded-lg">
          <button
            type="button"
            onClick={() => setPredictor('gamm')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              predictor === 'gamm' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'الشدة مقابل التباين (Table 2)' : 'Sévérité vs Hétérogénéité'}
          </button>
          <button
            type="button"
            onClick={() => setPredictor('spatial')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              predictor === 'spatial' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'المسافة مقابل الكثافة (Table 3)' : 'Distance vs Densité d’îlots'}
          </button>
        </div>
      </div>

      <div className="space-y-2.5 flex-1 flex flex-col justify-center">
        {items.map((row) => {
          const estA = row.aVal.significant && row.aVal.estimate !== null ? row.aVal.estimate : 0;
          const estB = row.bVal.significant && row.bVal.estimate !== null ? row.bVal.estimate : 0;
          const pctA = Math.min(48, (Math.abs(estA) / maxAbs) * 48);
          const pctB = Math.min(48, (Math.abs(estB) / maxAbs) * 48);

          return (
            <div key={row.id} className="grid grid-cols-12 items-center gap-2 text-xs">
              <div className="col-span-4 font-medium text-[#1C1917] truncate">{row.label[lang]}</div>

              <div className="col-span-5 relative h-6 bg-[#E6E1D6] rounded overflow-hidden flex items-center" dir="ltr">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-500/70 z-10" />
                {row.aVal.significant && (
                  <div
                    className="absolute top-1 h-2 bg-[#9A3412] rounded-xs"
                    style={{
                      left: estA < 0 ? `${50 - pctA}%` : '50%',
                      width: `${pctA}%`,
                    }}
                  />
                )}
                {row.bVal.significant && (
                  <div
                    className="absolute bottom-1 h-2 bg-[#1B4332] rounded-xs"
                    style={{
                      left: estB < 0 ? `${50 - pctB}%` : '50%',
                      width: `${pctB}%`,
                    }}
                  />
                )}
              </div>

              <div className="col-span-3 flex items-center justify-end gap-2 font-mono-num text-[11px]" dir="ltr">
                <span className={row.aVal.significant ? 'text-[#9A3412] font-semibold' : 'text-stone-400'}>
                  {formatCoef(row.aVal)}
                </span>
                <span className={row.bVal.significant ? 'text-[#1B4332] font-semibold' : 'text-stone-400'}>
                  {formatCoef(row.bVal)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600 border-t border-stone-300/70 pt-2">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#9A3412] rounded-xs inline-block" />
          {items[0].aLabel[lang]}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 bg-[#1B4332] rounded-xs inline-block" />
          {items[0].bLabel[lang]}
        </span>
        <span className="font-mono-num text-stone-500">{lang === 'ar' ? '(+/-) غير دال إحصائياً' : '(+/-) Non significatif'}</span>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. Slide 9: Salvage Logging vs. Wood Debris Forest Plot (Table 4)          */
/* -------------------------------------------------------------------------- */
export const ManagementDivergingChart: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [treatment, setTreatment] = useState<'logging' | 'debris'>('logging');

  const sigSpecies = SPECIES_DATA.filter((s) =>
    treatment === 'logging' ? s.management.salvageLogging.significant : s.management.woodDebris.significant
  ).sort((a, b) => {
    const valA = (treatment === 'logging' ? a.management.salvageLogging.estimate : a.management.woodDebris.estimate) ?? 0;
    const valB = (treatment === 'logging' ? b.management.salvageLogging.estimate : b.management.woodDebris.estimate) ?? 0;
    return valA - valB;
  });

  const maxRange = treatment === 'logging' ? 0.6 : 2.1;

  return (
    <div className="bg-[#F2EFE7] border border-stone-300/80 rounded-xl p-4 flex flex-col gap-3 h-full">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-xs font-semibold text-[#1C1917]">
            {treatment === 'logging'
              ? lang === 'ar'
                ? 'تأثير القطع الإنقاذي على الأنواع الدالة (12 نوعاً في Table 4)'
                : 'Effet des coupes de sauvetage sur les espèces (12 esp., Table 4)'
              : lang === 'ar'
                ? 'تأثير أكوام بقايا الأخشاب على الأنواع الدالة (9 أنواع في Table 4)'
                : 'Effet des tas de rémanents sur les espèces (9 esp., Table 4)'}
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#EAE6DC] rounded-lg">
          <button
            type="button"
            onClick={() => setTreatment('logging')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              treatment === 'logging' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'القطع الإنقاذي (10− / 2+)' : 'Coupes (10− / 2+)'}
          </button>
          <button
            type="button"
            onClick={() => setTreatment('debris')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              treatment === 'debris' ? 'bg-[#F9F7F2] text-[#1C1917] shadow-sm' : 'text-stone-600'
            }`}
          >
            {lang === 'ar' ? 'أكوام الحطب (6+ / 3−)' : 'Tas de bois (6+ / 3−)'}
          </button>
        </div>
      </div>

      <div className="space-y-1.5 flex-1 flex flex-col justify-center">
        {sigSpecies.map((sp) => {
          const coef = treatment === 'logging' ? sp.management.salvageLogging : sp.management.woodDebris;
          const val = coef.estimate ?? 0;
          const pct = Math.min(48, (Math.abs(val) / maxRange) * 48);
          const isNeg = val < 0;

          return (
            <div key={sp.code} className="grid grid-cols-12 items-center gap-2 text-xs">
              <div className="col-span-5 truncate text-[#1C1917]">
                <span className="font-medium">{lang === 'ar' ? sp.arabicName : sp.frenchName}</span>{' '}
                <span className="text-[11px] italic text-stone-500">({sp.code})</span>
              </div>
              <div className="col-span-4 relative h-3.5 bg-[#E6E1D6] rounded overflow-hidden" dir="ltr">
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-stone-500 z-10" />
                <div
                  className={`absolute top-0.5 bottom-0.5 rounded-xs ${isNeg ? 'bg-[#9A3412]' : 'bg-[#1B4332]'}`}
                  style={{
                    left: isNeg ? `${50 - pct}%` : '50%',
                    width: `${pct}%`,
                  }}
                />
              </div>
              <div dir="ltr" className={`col-span-3 text-right font-mono-num text-[11px] font-semibold ${isNeg ? 'text-[#9A3412]' : 'text-[#1B4332]'}`}>
                {formatCoef(coef)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-stone-300/70 pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600">
        <span>
          {lang === 'ar'
            ? 'أثر المجتمع: القطع يخفض التنوع ألفا (−0.07) والمقيمة (−0.11)'
            : 'Communauté : les coupes réduisent α (−0,07±0,01) et résidentes (−0,11±0,01)'}
        </span>
        <span className="font-mono-num text-[#0F766E] font-medium" dir="ltr">
          {lang === 'ar' ? 'Debris: +0.06 Res. | −0.07 Mig.' : 'Tas de bois : +0,06 Rés. | −0,07 Mig.'}
        </span>
      </div>
    </div>
  );
};
