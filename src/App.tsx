import React, { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  LayoutGrid,
  Maximize2,
  Minimize2,
  StickyNote,
  X,
} from 'lucide-react';
import { Lang, clampSlideIndex } from './data/paperAnalysis';
import { NAV_CHAPTERS, SLIDES_META } from './data/slidesMeta';
import { SlideCanvas } from './components/SlideCanvas';

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [lang, setLang] = useState<Lang>('ar');
  const [showNotes, setShowNotes] = useState<boolean>(false);
  const [showOverview, setShowOverview] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const totalSlides = SLIDES_META.length;
  const currentSlide = SLIDES_META[slideIndex];

  const goTo = useCallback(
    (idx: number) => {
      setSlideIndex(clampSlideIndex(idx, totalSlides));
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    setSlideIndex((prev) => clampSlideIndex(prev + 1, totalSlides));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setSlideIndex((prev) => clampSlideIndex(prev - 1, totalSlides));
  }, [totalSlides]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'Escape') {
        setShowOverview(false);
        return;
      }
      if (e.key === 'PageDown' || (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON')) {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        if (lang === 'ar') prevSlide();
        else nextSlide();
      } else if (e.key === 'ArrowLeft') {
        if (lang === 'ar') nextSlide();
        else prevSlide();
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setShowOverview((v) => !v);
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goTo, lang, nextSlide, prevSlide, totalSlides]);

  const progressPct = ((slideIndex + 1) / totalSlides) * 100;

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen flex flex-col bg-[#EAE6DC] text-[#1C1917] font-sans-ui"
    >
      {/* Top Bar Contract: Single row, 3 zones separated by gap-8 */}
      <header className="bg-[#F9F7F2] border-b border-stone-300/80 px-6 py-3 no-print">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand mark */}
          <a
            href="#slide-01"
            onClick={(e) => {
              e.preventDefault();
              goTo(0);
            }}
            className="font-display text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'تحليل نقدي · Puig-Gironès 2023' : 'Analyse critique · Puig-Gironès 2023'}
          </a>

          {/* Zone 2: 5 concise single-line section links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600" aria-label={lang === 'ar' ? 'أقسام العرض' : 'Sections de la présentation'}>
            {NAV_CHAPTERS.map((ch) => {
              const active = currentSlide.sectionId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goTo(ch.targetSlideIndex)}
                  className={`transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b-2 ${
                    active
                      ? 'text-[#1B4332] border-[#1B4332] font-semibold'
                      : 'border-transparent hover:text-[#1C1917]'
                  }`}
                >
                  {ch.label[lang]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F9F7F2] bg-[#1B4332] rounded-lg hover:bg-[#143326] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isFullscreen ? (lang === 'ar' ? 'إنهاء العرض' : 'Quitter') : lang === 'ar' ? 'وضع العرض' : 'Présenter'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Thin Progress Rail */}
      <div className="h-1 w-full bg-stone-300/70 no-print" role="progressbar" aria-valuenow={slideIndex + 1} aria-valuemin={1} aria-valuemax={totalSlides}>
        <div
          className="h-full bg-[#1B4332] transition-all duration-200"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Main Presentation Stage */}
      <main className="flex-1 flex flex-col items-center justify-center px-3 sm:px-6 py-4">
        <section
          aria-live="polite"
          data-testid="slide-stage"
          data-slide-index={slideIndex}
          className="w-full max-w-[1260px] bg-[#F9F7F2] border border-stone-300/90 rounded-2xl shadow-sm p-5 sm:p-8 lg:min-h-[640px] flex flex-col justify-between"
        >
          <SlideCanvas slideIndex={slideIndex} lang={lang} onJumpToSlide={goTo} />
        </section>

        {/* Speaker Notes Drawer (toggleable) */}
        {showNotes && (
          <aside
            aria-label={lang === 'ar' ? 'ملاحظات المحاضر' : 'Notes de l’orateur'}
            className="w-full max-w-[1260px] mt-3 bg-[#F9F7F2] border border-stone-300/90 rounded-xl p-4 flex items-start justify-between gap-4 no-print"
          >
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#1B4332]">
                {lang === 'ar' ? `ملاحظات المحاضر — الشريحة ${currentSlide.number}` : `Notes de l’orateur — Diapositive ${currentSlide.number}`}
              </div>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed max-w-4xl">
                {currentSlide.speakerNotes[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              aria-label={lang === 'ar' ? 'إغلاق الملاحظات' : 'Fermer les notes'}
              className="p-1.5 rounded-lg text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60 shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </aside>
        )}
      </main>

      {/* Bottom Presenter Control Dock */}
      <footer className="bg-[#F9F7F2] border-t border-stone-300/80 px-4 sm:px-6 py-2.5 no-print">
        <div className="max-w-[1260px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              disabled={slideIndex === 0}
              aria-label={lang === 'ar' ? 'الشريحة السابقة' : 'Diapositive précédente'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] text-[#1C1917] hover:bg-[#EFECE4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              {lang === 'ar' ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              <span>{lang === 'ar' ? 'السابق' : 'Précédent'}</span>
            </button>

            <span className="px-2.5 text-xs font-mono-num font-semibold text-[#1C1917]" data-testid="slide-counter" dir="ltr">
              {currentSlide.number} / {totalSlides}
            </span>

            <button
              type="button"
              onClick={nextSlide}
              disabled={slideIndex === totalSlides - 1}
              aria-label={lang === 'ar' ? 'الشريحة التالية' : 'Diapositive suivante'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] text-[#1C1917] hover:bg-[#EFECE4] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <span>{lang === 'ar' ? 'التالي' : 'Suivant'}</span>
              {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-1.5" role="tablist" aria-label={lang === 'ar' ? 'محدد الشرائح' : 'Sélecteur de diapositives'}>
            {SLIDES_META.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === slideIndex}
                aria-label={`${s.number}: ${s.sectionLabel[lang]}`}
                onClick={() => goTo(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === slideIndex ? 'w-6 bg-[#1B4332]' : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowOverview(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] text-[#1C1917] hover:bg-[#EFECE4] transition-colors whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'الشرائح' : 'Diapositives'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowNotes((v) => !v)}
              aria-pressed={showNotes}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                showNotes
                  ? 'bg-[#1B4332] text-[#F9F7F2] border-[#1B4332]'
                  : 'bg-[#F9F7F2] text-[#1C1917] border-stone-300 hover:bg-[#EFECE4]'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'ملاحظات المحاضر' : 'Notes'}</span>
            </button>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ar' ? 'fr' : 'ar'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-stone-300 bg-[#F9F7F2] text-[#1C1917] hover:bg-[#EFECE4] transition-colors whitespace-nowrap shrink-0"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'Français' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Slide Overview Grid Modal */}
      {showOverview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? 'فهرس الشرائح' : 'Vue d’ensemble des diapositives'}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
        >
          <div className="bg-[#F9F7F2] border border-stone-300 rounded-2xl max-w-5xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-300/80">
              <h2 className="font-display text-xl font-bold text-[#1C1917]">
                {lang === 'ar'
                  ? `فهرس شرائح العرض الأكاديمي (${totalSlides} شريحة)`
                  : `Index de la présentation académique (${totalSlides} diapositives)`}
              </h2>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                aria-label={lang === 'ar' ? 'إغلاق الفهرس' : 'Fermer l’index'}
                className="p-1.5 rounded-lg text-stone-600 hover:bg-stone-200/70"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {SLIDES_META.map((s, idx) => {
                const isCurrent = idx === slideIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      goTo(idx);
                      setShowOverview(false);
                    }}
                    className={`text-start p-4 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${
                      isCurrent
                        ? 'bg-[#1B4332] text-[#F9F7F2] border-[#1B4332]'
                        : 'bg-[#EFECE4]/70 text-[#1C1917] border-stone-300/80 hover:border-[#1B4332]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs opacity-80">
                      <span className="font-mono-num font-bold">{s.number}</span>
                      <span>{s.sectionLabel[lang]}</span>
                    </div>
                    <div className="font-semibold text-sm leading-snug">{s.title[lang]}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
