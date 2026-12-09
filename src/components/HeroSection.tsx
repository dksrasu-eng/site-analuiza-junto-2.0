import { ResponsiveImage } from './ResponsiveImage';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { HERO_TREATMENTS, TreatmentItem } from '../data/treatments';
import { BotanicalMark } from './BotanicalMark';

interface HeroSectionProps {
  heroRef?: React.RefObject<HTMLElement | null>;
  selectedTreatment: TreatmentItem | null;
  onSelectTreatment: (treatment: TreatmentItem | null) => void;
  onOpenBooking: (treatmentLabel?: string) => void;
}

const ANGLE_STEP = 25; // 25deg separation between adjacent capsules
const TOTAL_SPAN = HERO_TREATMENTS.length * ANGLE_STEP; // 200deg seamless wrap range
const HALF_SPAN = TOTAL_SPAN / 2; // [-100deg, +100deg]
const ORBIT_SPEED_DEG_PER_SEC = 7.5; // Smooth gentle clockwise-to-left orbital speed (right -> left)

function wrapAngle(deg: number): number {
  return ((deg + HALF_SPAN) % TOTAL_SPAN + TOTAL_SPAN) % TOTAL_SPAN - HALF_SPAN;
}

export function HeroSection({
  heroRef,
  selectedTreatment,
  onSelectTreatment,
  onOpenBooking,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const localSectionRef = useRef<HTMLElement | null>(null);
  const capsuleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const offsetRef = useRef<number>(0);
  const pausedRef = useRef<boolean>(false);
  const inViewportRef = useRef<boolean>(true);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const sectionEl = heroRef?.current ?? localSectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          inViewportRef.current = entry.isIntersecting;
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, [heroRef]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const applyPositions = (offsetDeg: number) => {
      const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
      const isMobile = w < 768;

      // Mobile proportional circular radius & smooth angular fade so zero capsules clip horizontally
      const orbitRadiusPx = isMobile ? (w < 385 ? 58 : 64) : 100;
      const fadeStartDeg = isMobile ? (w < 385 ? 44 : 48) : 72;
      const fadeSpanDeg = isMobile ? 16 : 18;

      HERO_TREATMENTS.forEach((_, idx) => {
        const el = capsuleRefs.current[idx];
        if (!el) return;

        // Subtract offsetDeg so capsules glide smoothly from right (+angle) toward left (-angle)
        const baseAngle = idx * ANGLE_STEP - HALF_SPAN + ANGLE_STEP / 2;
        const angle = wrapAngle(baseAngle - offsetDeg);
        const absAngle = Math.abs(angle);

        let opacity = 1;
        if (absAngle > fadeStartDeg) {
          opacity = Math.max(0, 1 - (absAngle - fadeStartDeg) / fadeSpanDeg);
        }

        el.style.transform = `translateX(-50%) rotate(${angle.toFixed(3)}deg) translateY(-${orbitRadiusPx}px)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.pointerEvents = opacity < 0.15 ? 'none' : 'auto';
      });
    };

    const onResize = () => applyPositions(offsetRef.current);
    window.addEventListener('resize', onResize);

    applyPositions(offsetRef.current);

    if (prefersReducedMotion) {
      return () => window.removeEventListener('resize', onResize);
    }

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && inViewportRef.current) {
        offsetRef.current =
          (offsetRef.current + ORBIT_SPEED_DEG_PER_SEC * dt) % TOTAL_SPAN;
        applyPositions(offsetRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handleExploreClick = () => {
    if (selectedTreatment) {
      onSelectTreatment(null);
    } else {
      onSelectTreatment(HERO_TREATMENTS[0]);
    }
  };

  return (
    <section
      id="inicio"
      ref={(node) => {
        localSectionRef.current = node;
        if (heroRef) {
          heroRef.current = node;
        }
      }}
      data-nav-tone="light"
      className="site-container pb-5 sm:pb-6 lg:pb-8"
    >
      {/* Rounded Editorial Hero Frame */}
      <div
        data-nav-tone="dark"
        className="relative flex h-[calc(100svh-68px)] min-h-[550px] max-h-[820px] flex-col justify-between overflow-hidden rounded-[var(--section-radius)] bg-[#5F6251] md:h-auto md:max-h-none md:min-h-[calc(100svh-104px)] lg:min-h-[calc(100svh-108px)] lg:max-h-[960px]"
      >
        {/* Full-bleed WebP Portrait or Fallback */}
        {!imageFailed ? (
          <ResponsiveImage
            src="/assets/analuiza/profissional.webp"
            sizes="(max-width: 767px) 100vw, 60vw"
            loading="eager"
            fetchPriority="high"
            alt="Analuiza Junto em fotografia publicada no perfil oficial"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="hero-portrait absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#4B503F] via-[#5F6251] to-[#303329]"
          />
        )}

        {/* Mobile Contrast Scrim: keeps upper portrait face luminous and clear while grounding lower copy & orbital arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(48,51,41,0.06)_0%,rgba(48,51,41,0.04)_40%,rgba(48,51,41,0.52)_64%,rgba(48,51,41,0.82)_100%)] md:hidden"
        />

        {/* Desktop Measured Contrast Scrims (100% preserved) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#303329]/74 via-[#303329]/34 to-transparent md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#303329]/26 via-transparent to-[#303329]/62 md:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_92%_88%,rgba(48,51,41,0.68)_0%,rgba(48,51,41,0.28)_34%,rgba(48,51,41,0)_62%)] md:block"
        />

        {/* Mobile Upper Portrait Breathing Spacer so Analuiza's face stays 100% unobstructed */}
        <div aria-hidden="true" className="min-h-[38%] flex-1 md:hidden" />

        {/* Editorial Headline (+ Mobile CTA positioned below face; Desktop upper-left headline preserved) */}
        <div className="relative z-10 max-w-2xl px-5 sm:px-10 md:px-12 md:pt-14 lg:px-16 lg:pt-20 xl:px-20">
          <h1 className="max-w-[14.5ch] font-serif text-[clamp(1.68rem,6.6vw,2.08rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F6F2E9] text-balance md:max-w-none md:text-[clamp(2.35rem,4.3vw,4.35rem)] md:leading-[1.06]">
            Aqui, juntos cuidamos de você
            <span className="md:hidden">.</span>
          </h1>

          {/* Mobile-only Booking CTA positioned directly under headline, above the circular orbital arc */}
          <div className="mt-3.5 flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="relative inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#F6F2E9] px-5 py-2 text-[12.5px] font-medium text-[#303329] shadow-[0_12px_28px_-12px_rgba(48,51,41,0.55)] transition-colors duration-200 ease-editorial after:absolute after:-inset-y-1 after:-inset-x-0.5 after:content-[''] hover:bg-[#EEE8DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] cursor-pointer"
            >
              <span>Agendar consulta</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop-only Bottom-Right Subtitle & Booking CTA (100% preserved) */}
        <div className="hidden lg:pointer-events-auto lg:absolute lg:z-30 lg:flex lg:flex-col lg:items-end lg:text-right lg:right-14 lg:bottom-12 lg:max-w-[330px] xl:right-20 xl:bottom-14 xl:max-w-[360px]">
          <p className="max-w-sm text-[14.5px] leading-[1.58] text-[#F6F2E9]/92 drop-shadow-[0_1px_10px_rgba(48,51,41,0.45)] sm:text-[15.5px] lg:text-base">
            Psicoterapia para compreender o que você vive e construir caminhos possíveis. Analuiza Junto · CRP 03/27799.
          </p>

          <div className="mt-5 flex items-center justify-end">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-[#F6F2E9] px-7 py-3 text-sm font-medium text-[#303329] transition-colors duration-200 ease-editorial hover:bg-[#EEE8DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] cursor-pointer"
            >
              <span>Agendar consulta</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Selected Treatment Inline Detail Panel */}
        {selectedTreatment && (
          <div
            role="region"
            aria-label={`Detalhes de ${selectedTreatment.label}`}
            className="absolute inset-x-4 bottom-[62px] z-30 mx-auto max-w-sm rounded-2xl border border-white/25 bg-[#34382D]/88 p-4 text-[#F6F2E9] backdrop-blur-md sm:inset-x-8 sm:p-5 md:relative md:inset-auto md:mx-10 md:mb-4 md:mt-6 md:bg-[#34382D]/82 lg:absolute lg:bottom-8 lg:left-12 lg:mx-0 lg:mb-0"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium text-[#EEE8DE] sm:text-xs">
                  {selectedTreatment.category} · {selectedTreatment.duration}
                </p>
                <h2 className="mt-0.5 font-serif text-lg font-medium text-[#F6F2E9] sm:mt-1 sm:text-xl">
                  {selectedTreatment.label}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onSelectTreatment(null)}
                aria-label="Fechar detalhes do cuidado"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#F6F2E9]/75 transition-colors hover:bg-white/15 hover:text-[#F6F2E9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#F6F2E9]/85 sm:mt-2.5 sm:text-sm">
              {selectedTreatment.summary}
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking(selectedTreatment.label)}
              className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#F6F2E9] px-4 py-1.5 text-xs font-medium text-[#303329] transition-colors hover:bg-[#EEE8DE] sm:mt-4 sm:min-h-[40px] sm:py-2 cursor-pointer"
            >
              <span>Conversar sobre esse cuidado</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Infinite Orbital Radial Treatment Arc (Mobile scaled proportionally + Desktop preserved) */}
        <div
          className="relative z-20 mt-2 h-[184px] w-full shrink-0 select-none sm:h-[196px] md:mt-auto md:h-[275px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onTouchCancel={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            aria-label="Modalidades de atendimento e atuação"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2"
          >
            {HERO_TREATMENTS.map((item, idx) => {
              const isSelected = selectedTreatment?.id === item.id;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    capsuleRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelectTreatment(item)}
                  aria-pressed={isSelected}
                  title={item.label}
                  style={{
                    transform: `translateX(-50%) rotate(${idx * ANGLE_STEP - HALF_SPAN + ANGLE_STEP / 2}deg) translateY(calc(-1 * var(--hero-orbit-radius)))`,
                    opacity: Math.abs(idx * ANGLE_STEP - HALF_SPAN + ANGLE_STEP / 2) > 65 ? 0 : 1,
                    transformOrigin: 'bottom center',
                    willChange: 'transform, opacity',
                  }}
                  className={`pointer-events-auto absolute bottom-0 left-0 flex h-[116px] w-[27px] flex-col items-center gap-1.5 rounded-full border px-0.5 pt-1.5 pb-2.5 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:h-[166px] md:w-[36px] md:gap-3 md:px-1 md:pt-2 md:pb-3.5 ${
                    isSelected
                      ? 'border-white/85 bg-white/32 shadow-lg'
                      : 'border-white/28 bg-white/14 hover:border-white/60 hover:bg-white/24'
                  }`}
                >
                  {/* Top circular tonal medallion */}
                  <span
                    aria-hidden="true"
                    className="h-[15px] w-[15px] shrink-0 rounded-full border border-white/50 shadow-inner md:h-[20px] md:w-[20px]"
                    style={{
                      background: `radial-gradient(circle at 35% 30%, #F6F2E9 0%, ${item.swatchColor} 78%)`,
                    }}
                  />

                  {/* Vertical rotated treatment label with zero truncation */}
                  <span className="flex flex-1 items-center justify-center">
                    <span className="[writing-mode:vertical-rl] whitespace-nowrap text-[8.5px] font-medium leading-none tracking-[0.015em] text-[#F6F2E9] drop-shadow-sm md:text-[10px] md:tracking-[0.02em]">
                      {item.shortLabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom-Center Scalloped Dome Cutout ("Explorar cuidados") */}
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-20 -translate-x-1/2">
          <div className="relative flex h-[54px] w-[186px] items-end justify-center sm:h-[62px] sm:w-[216px] md:h-[74px] md:w-[254px]">
            <svg
              viewBox="0 0 270 84"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full text-[#F6F2E9]"
              preserveAspectRatio="none"
            >
              <path
                d="M0 84C36 84 52 72 68 48C84 24 103 4 135 4C167 4 186 24 202 48C218 72 234 84 270 84H0Z"
                fill="currentColor"
              />
            </svg>

            <button
              type="button"
              onClick={handleExploreClick}
              className="pointer-events-auto relative z-10 mb-1.5 flex flex-col items-center gap-0.5 whitespace-nowrap px-3 py-0.5 text-center transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6251] md:mb-2.5 md:gap-1 md:px-4 md:py-1 cursor-pointer"
            >
              <BotanicalMark className="h-3.5 w-3.5 text-[#5F6251] md:h-4 md:w-4" />
              <span className="text-[10.5px] font-medium tracking-[-0.01em] text-[#303329] md:text-xs">
                Explorar cuidados
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiet Unboxed Editorial Metadata Strip */}
      <div className="mt-4 flex flex-col items-center justify-between gap-2 px-1 text-center text-xs text-[#5F6251] sm:flex-row sm:text-left">
        <p className="tracking-[0.02em]">
          <span>Psicologia clínica</span>
          <span aria-hidden="true" className="mx-2 text-[#D8C9B4]">
            ·
          </span>
          <span className="tabular-nums">CRP 03/27799</span>
          <span aria-hidden="true" className="mx-2 text-[#D8C9B4]">
            ·
          </span>
          <span>JUNTO</span>
          <span aria-hidden="true" className="mx-2 text-[#D8C9B4]">
            ·
          </span>
          <span>Online e presencial</span>
        </p>

        <a
          href="https://www.instagram.com/psicologanaluiza/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#4B503F] transition-colors hover:text-[#303329]"
        >
          <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
          <span>@psicologanaluiza</span>
        </a>
      </div>
    </section>
  );
}
