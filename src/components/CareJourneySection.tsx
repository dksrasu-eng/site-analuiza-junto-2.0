import { useAnimationEngine } from '../hooks/useAnimationEngine';
import { ResponsiveImage } from './ResponsiveImage';
import { useNearViewport } from '../hooks/useNearViewport';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CARE_CONVERSATIONS,
  CARE_STAGES,
} from '../data/careJourney';


interface CareJourneySectionProps {
  onOpenBooking: (treatmentLabel?: string) => void;
}

const IMAGES = {
  device: '/assets/analuiza/evento.webp',
  handpiece: '/assets/analuiza/evento.webp',
  skin: '/assets/analuiza/profissional.webp',
};

export function CareJourneySection({ onOpenBooking }: CareJourneySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldInitialize = useNearViewport(sectionRef);
  const engine = useAnimationEngine(shouldInitialize);
  const hardwareWrapRef = useRef<HTMLDivElement | null>(null);

  const [activeFeatureId, setActiveFeatureId] = useState<string>(
    CARE_CONVERSATIONS[0].id
  );
  const [activeLayerId, setActiveLayerId] = useState<string>(
    CARE_STAGES[1].id
  );
  const [imgErrors, setImgErrors] = useState<
    Record<'device' | 'handpiece' | 'skin', boolean>
  >({
    device: false,
    handpiece: false,
    skin: false,
  });

  const activeFeature =
    CARE_CONVERSATIONS.find((f) => f.id === activeFeatureId) ??
    CARE_CONVERSATIONS[0];
  const activeLayer =
    CARE_STAGES.find((l) => l.id === activeLayerId) ??
    CARE_STAGES[0];

  useEffect(() => {
    if (!engine) return;
    const { gsap, ScrollTrigger } = engine;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let cleanupPointer: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // ====================================================================
      // DESKTOP CONTINUOUS SCROLL CHOREOGRAPHY (> 768px)
      // ====================================================================
      mm.add('(min-width: 769px)', () => {
        // Initial states
        gsap.set('#lzMoment1Text', { autoAlpha: 1, y: 0 });
        gsap.set('#lzHardwareStage', {
          autoAlpha: 0.72,
          scale: 0.9,
          xPercent: 18,
          yPercent: 4,
          rotationY: -8,
        });
        gsap.set('#lzMoment2Text', { autoAlpha: 0, y: 28 });

        gsap.set('#lzMoment3Layer', { autoAlpha: 0 });
        gsap.set('#lzHandpieceFrame', {
          clipPath: 'inset(10% 6% 10% 6% round 20px)',
          scale: 1.08,
        });
        gsap.set('#lzMoment3Info', { autoAlpha: 0, y: 24 });

        gsap.set('#lzMoment4Layer', { autoAlpha: 0 });
        gsap.set('#lzSkinFrame', {
          clipPath: 'inset(8% 0% 8% 0%)',
          scale: 1.1,
        });
        gsap.set('#lzMoment4Copy', { autoAlpha: 0, y: 24 });

        gsap.set('#lzMoment5Layer', { autoAlpha: 0, y: 28 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#lzScrollTrack',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        /* ----------------------------------------------------------------
           MOMENTO 01 — APRESENTAÇÃO (Entrada 0–4 | Permanência 4–14 | Saída 14–20)
           ---------------------------------------------------------------- */
        tl.to(
          '#lzHardwareStage',
          {
            autoAlpha: 0.88,
            scale: 0.96,
            rotationY: -4,
            duration: 4,
            ease: 'power2.out',
          },
          0
        )
          // Permanência 4 -> 14 (~60vh stable reading)
          .to(
            '#lzMoment1Text',
            {
              autoAlpha: 0,
              y: -36,
              duration: 5.5,
              ease: 'power2.inOut',
            },
            14
          )

          /* ----------------------------------------------------------------
             MOMENTO 02 — DESCOBERTA ACOMPANHAMENTO PSICOLÓGICO (Entrada 15–22 | Permanência 22–34 | Saída 34–40)
             ---------------------------------------------------------------- */
          .to(
            '#lzHardwareStage',
            {
              autoAlpha: 1,
              scale: 1.04,
              xPercent: 16,
              yPercent: 0,
              rotationY: 0,
              duration: 7,
              ease: 'power3.inOut',
            },
            15
          )
          .to(
            '#lzMoment2Text',
            {
              autoAlpha: 1,
              y: 0,
              duration: 5.5,
              ease: 'power3.out',
            },
            17
          )
          // Permanência 22.5 -> 34
          .to(
            '#lzMoment2Text',
            {
              autoAlpha: 0,
              y: -26,
              duration: 5,
              ease: 'power2.in',
            },
            34
          )
          .to(
            '#lzHardwareStage',
            {
              autoAlpha: 0,
              scale: 1.16,
              xPercent: 26,
              duration: 6,
              ease: 'power2.inOut',
            },
            34
          )

          /* ----------------------------------------------------------------
             MOMENTO 03 — EXPLORAÇÃO INTERATIVA DA PEÇA DE MÃO (38–64)
             Entrada 38–45 | Permanência 45–58 | Saída 58–64
             ---------------------------------------------------------------- */
          .to(
            '#lzMoment3Layer',
            {
              autoAlpha: 1,
              duration: 2,
              ease: 'none',
            },
            38
          )
          .to(
            '#lzHandpieceFrame',
            {
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              scale: 1,
              duration: 6.5,
              ease: 'power3.out',
            },
            38.5
          )
          .to(
            '#lzMoment3Info',
            {
              autoAlpha: 1,
              y: 0,
              duration: 5.5,
              ease: 'power3.out',
            },
            40.5
          )
          // Permanência 46 -> 58 (permite explorar os 3 pontos da ponteira com calma)
          .to(
            '#lzMoment3Info',
            {
              autoAlpha: 0,
              y: -22,
              duration: 4.5,
              ease: 'power2.in',
            },
            58
          )
          .to(
            '#lzHandpieceFrame',
            {
              scale: 1.07,
              clipPath: 'inset(6% 4% 6% 4% round 20px)',
              duration: 5.5,
              ease: 'power2.inOut',
            },
            58.5
          )
          .to(
            '#lzMoment3Layer',
            {
              autoAlpha: 0,
              duration: 2.5,
              ease: 'sine.inOut',
            },
            61.5
          )

          /* ----------------------------------------------------------------
             MOMENTO 04 — APLICAÇÕES & PROFUNDIDADES (62–86)
             Entrada 62–68 | Permanência 68–80 | Saída 80–86
             ---------------------------------------------------------------- */
          .to(
            '#lzMoment4Layer',
            {
              autoAlpha: 1,
              duration: 2,
              ease: 'none',
            },
            62
          )
          .to(
            '#lzSkinFrame',
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1.02,
              duration: 6.5,
              ease: 'power3.out',
            },
            62.5
          )
          .to(
            '#lzMoment4Copy',
            {
              autoAlpha: 1,
              y: 0,
              duration: 5.5,
              ease: 'power3.out',
            },
            64
          )
          // Permanência 69.5 -> 80
          .to(
            '#lzMoment4Copy',
            {
              autoAlpha: 0,
              y: -24,
              duration: 4.5,
              ease: 'power2.in',
            },
            80
          )
          .to(
            '#lzSkinFrame',
            {
              scale: 1.08,
              opacity: 0.25,
              duration: 6,
              ease: 'power2.inOut',
            },
            80.5
          )
          .to(
            '#lzMoment4Layer',
            {
              autoAlpha: 0,
              duration: 2.5,
              ease: 'sine.inOut',
            },
            84
          )

          /* ----------------------------------------------------------------
             MOMENTO 05 — ENCERRAMENTO & AVALIAÇÃO INDIVIDUALIZADA (84–100)
             ---------------------------------------------------------------- */
          .to(
            '#lzMoment5Layer',
            {
              autoAlpha: 1,
              y: 0,
              duration: 6,
              ease: 'power3.out',
            },
            84.5
          )
          // Permanência final estável 90.5 -> 100
          .to({}, { duration: 9.5 }, 90.5);

        // Subtle pointer response on Compreender para transformar studio hardware
        if (
          window.matchMedia('(pointer: fine)').matches &&
          hardwareWrapRef.current
        ) {
          const rotY = gsap.quickTo(hardwareWrapRef.current, 'rotationY', {
            duration: 0.9,
            ease: 'power2.out',
          });
          const rotX = gsap.quickTo(hardwareWrapRef.current, 'rotationX', {
            duration: 0.9,
            ease: 'power2.out',
          });
          const shiftX = gsap.quickTo(hardwareWrapRef.current, 'x', {
            duration: 0.9,
            ease: 'power2.out',
          });

          const onMove = (e: MouseEvent) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            rotY(nx * 3.5);
            rotX(-ny * 2.5);
            shiftX(-nx * 10);
          };

          window.addEventListener('mousemove', onMove, { passive: true });
          cleanupPointer = () => window.removeEventListener('mousemove', onMove);
        }

        return () => {
          cleanupPointer?.();
        };
      });

      // ====================================================================
      // MOBILE DYNAMIC SCROLL CHOREOGRAPHY (<= 768px)
      // ====================================================================
      mm.add('(max-width: 768px)', () => {
        gsap.utils
          .toArray<HTMLElement>('.lz-mobile-reveal', sectionEl)
          .forEach((el) => {
            gsap.from(el, {
              y: 28,
              opacity: 0,
              duration: 0.85,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
              },
            });
          });

        gsap.utils
          .toArray<HTMLElement>('.lz-mobile-media', sectionEl)
          .forEach((media) => {
            const img = media.querySelector('img');
            gsap.fromTo(
              media,
              { clipPath: 'inset(6% 3% 6% 3% round 18px)' },
              {
                clipPath: 'inset(0% 0% 0% 0% round 18px)',
                ease: 'none',
                scrollTrigger: {
                  trigger: media,
                  start: 'top 88%',
                  end: 'top 42%',
                  scrub: true,
                },
              }
            );
            if (img) {
              gsap.fromTo(
                img,
                { scale: 1.12 },
                {
                  scale: 1,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: media,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              );
            }
          });
      });
    }, sectionRef);

    return () => {
      cleanupPointer?.();
      ctx.revert();
    };
  }, [engine]);

  return (
    <section
      ref={sectionRef}
      id="acompanhamento"
      data-nav-tone="light"
      aria-label="Uma conversa sobre o acompanhamento psicológico"
      className="w-full bg-[#F6F2E9]"
    >
      {/* ==================================================================
          DESKTOP INTERACTIVE KEYNOTE EXPERIENCE (> 768px)
          ================================================================== */}
      <div id="lzScrollTrack" className="relative hidden h-[720vh] w-full md:block">
        <div className="sticky top-0 h-screen w-full py-2.5 sm:py-3.5 lg:py-4">
          <div className="site-container h-full">
            <div
              data-nav-tone="dark"
              className="relative h-full w-full overflow-hidden rounded-[var(--section-radius)] bg-[#454A39] text-[#F6F2E9] [perspective:1400px]"
            >
              {/* Subtle ambient warm spotlight behind hardware */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_66%_52%,rgba(122,92,67,0.22)_0%,rgba(36,27,22,0)_58%)]"
              />

              {/* ACOMPANHAMENTO PSICOLÓGICO HARDWARE STUDIO STAGE (Momentos 01 & 02) */}
              <div
                id="lzHardwareStage"
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
              >
                <div
                  ref={hardwareWrapRef}
                  className="relative h-[78%] w-[44%] max-w-[540px] [transform-style:preserve-3d]"
                >
                  {!imgErrors.device ? (
                    <ResponsiveImage
                      src={IMAGES.device}
                      alt="Analuiza Junto em evento profissional — capa de publicação oficial"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, device: true }))
                      }
                      className="h-full w-full object-contain drop-shadow-[0_32px_64px_rgba(12,8,5,0.65)]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full rounded-3xl bg-gradient-to-b from-[#303329] to-[#454A39]"
                    />
                  )}
                </div>
              </div>

              {/* MOMENTO 01: APRESENTAÇÃO */}
              <div
                id="lzMoment1Text"
                className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center px-10 lg:px-16 xl:px-24"
              >
                <div className="max-w-2xl">
                  <h2 className="font-serif text-[clamp(2.6rem,4.8vw,4.75rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F6F2E9] text-balance">
                    A terapia começa com{' '}
                    <span className="italic text-[#EEE8DE]">
                      o que você vive.
                    </span>
                  </h2>
                  <p className="mt-5 max-w-md font-sans text-base leading-[1.6] text-[#EEE8DE] lg:text-[17px]">
                    Um espaço para compreender a sua história e construir caminhos possíveis.
                  </p>
                </div>
              </div>

              {/* MOMENTO 02: DESCOBERTA DO ACOMPANHAMENTO PSICOLÓGICO */}
              <div
                id="lzMoment2Text"
                className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-center px-10 lg:px-16 xl:px-24"
              >
                <div className="max-w-xl">
                  <h3 className="font-serif text-[clamp(3.25rem,6vw,5.75rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#F6F2E9]">
                    Compreender para transformar
                  </h3>
                  <p className="mt-4 font-serif text-xl italic text-[#EEE8DE] lg:text-2xl">
                    Cuidado com a sua história.
                  </p>
                  <p className="mt-4 max-w-md font-sans text-sm leading-[1.65] text-[#EEE8DE] lg:text-[15px]">
                    A terapia considera a sua história, o contexto em que você vive e os objetivos que traz.
                  </p>
                </div>
              </div>

              {/* MOMENTO 03: EXPLORAÇÃO INTERATIVA DA PEÇA DE MÃO */}
              <div
                id="lzMoment3Layer"
                className="absolute inset-0 z-30 grid grid-cols-[1.15fr_0.85fr] items-center gap-8 px-10 py-12 lg:gap-14 lg:px-16 xl:px-20"
              >
                {/* Left: Macro Handpiece with Interactive Engineering Hotspots */}
                <div
                  id="lzHandpieceFrame"
                  className="relative h-[68vh] max-h-[620px] w-full overflow-hidden rounded-[20px] bg-[#303329]"
                >
                  {!imgErrors.handpiece ? (
                    <ResponsiveImage
                      src={IMAGES.handpiece}
                      alt="Analuiza Junto em evento profissional"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, handpiece: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-gradient-to-br from-[#4B503F] to-[#454A39]"
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#303329]/65 via-transparent to-[#303329]/20"
                  />

                  {/* Interactive functional hotspots over the handpiece */}
                  {CARE_CONVERSATIONS.map((feature) => {
                    const isActive = feature.id === activeFeature.id;
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => setActiveFeatureId(feature.id)}
                        aria-pressed={isActive}
                        style={{
                          left: `${feature.xPercent}%`,
                          top: `${feature.yPercent}%`,
                        }}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] ${
                          isActive
                            ? 'border-[#F6F2E9] bg-[#F6F2E9] text-[#454A39] shadow-lg scale-105'
                            : 'border-white/40 bg-[#454A39]/75 text-[#F6F2E9] hover:border-white/80 hover:bg-[#454A39]/90'
                        }`}
                      >
                        <span>{feature.label}</span>
                      </button>
                    );
                  })}

                  <p className="pointer-events-none absolute bottom-5 left-6 font-sans text-xs text-[#EEE8DE]/90">
                    Escolha um tema para conhecer
                  </p>
                </div>

                {/* Right: Selected Hardware Detail Readout */}
                <div id="lzMoment3Info" className="max-w-md">
                  <h3 className="font-serif text-[clamp(2rem,3.4vw,3.25rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#F6F2E9] text-balance">
                    Uma conversa sobre o que importa.
                  </h3>

                  <div className="mt-8 border-t border-[#F6F2E9]/15 pt-6">
                    <p className="font-sans text-xs font-medium text-[#EEE8DE]">
                      {activeFeature.spec}
                    </p>
                    <h4 className="mt-2 font-serif text-2xl font-normal text-[#F6F2E9]">
                      {activeFeature.label}
                    </h4>
                    <p className="mt-3 font-sans text-sm leading-[1.65] text-[#EEE8DE] lg:text-[15px]">
                      {activeFeature.description}
                    </p>
                  </div>

                  {/* Quick keyboard/click switcher for the 3 features */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {CARE_CONVERSATIONS.map((feature) => {
                      const isActive = feature.id === activeFeature.id;
                      return (
                        <button
                          key={feature.id}
                          type="button"
                          onClick={() => setActiveFeatureId(feature.id)}
                          className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                            isActive
                              ? 'border-[#E3D8C8] bg-[#E3D8C8] text-[#454A39]'
                              : 'border-[#F6F2E9]/22 text-[#EEE8DE] hover:border-[#F6F2E9]/55 hover:text-[#F6F2E9]'
                          }`}
                        >
                          {feature.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* MOMENTO 04: APLICAÇÕES & ETAPAS DO ACOMPANHAMENTO */}
              <div
                id="lzMoment4Layer"
                className="absolute inset-0 z-30 grid grid-cols-[1.05fr_0.95fr] items-center"
              >
                {/* Left: Editorial Skin Profile + Depth Indicator */}
                <div
                  id="lzSkinFrame"
                  className="relative h-full w-full overflow-hidden bg-[#303329]"
                >
                  {!imgErrors.skin ? (
                    <ResponsiveImage
                      src={IMAGES.skin}
                      alt="Analuiza Junto em retrato publicado no Instagram"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, skin: true }))
                      }
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-gradient-to-br from-[#4B503F] to-[#454A39]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#454A39]/25 to-[#454A39]"
                  />

                  {/* Technical millimeter depth scale synced to selected anatomical layer */}
                  <div className="absolute bottom-8 left-8 z-10 flex items-end gap-5 rounded-2xl border border-white/15 bg-[#303329]/78 px-5 py-4 backdrop-blur-md">
                    <div className="relative h-28 w-[2px] bg-white/20">
                      <div
                        className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E3D8C8] shadow-[0_0_12px_rgba(228,207,192,0.8)] transition-all duration-300 ease-editorial"
                        style={{ top: `${activeLayer.progressPercent}%` }}
                      />
                    </div>
                    <div>
                      <p className="font-sans text-xs text-[#EEE8DE]">
                        {activeLayer.stageCaption}
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#F6F2E9] tabular-nums">
                        {activeLayer.stageLabel}
                      </p>
                      <p className="mt-0.5 font-sans text-xs text-[#EEE8DE]">
                        {activeLayer.layerName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Applications & Layer Selector */}
                <div
                  id="lzMoment4Copy"
                  className="flex flex-col justify-center px-10 py-12 lg:px-14 xl:px-18"
                >
                  <h3 className="font-serif text-[clamp(2rem,3.4vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#F6F2E9] text-balance">
                    Presença a serviço{' '}
                    <span className="italic text-[#EEE8DE]">do cuidado.</span>
                  </h3>

                  <div className="mt-7 divide-y divide-[#F6F2E9]/14 border-y border-[#F6F2E9]/14">
                    {CARE_STAGES.map((layer) => {
                      const isSelected = layer.id === activeLayer.id;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setActiveLayerId(layer.id)}
                          aria-expanded={isSelected}
                          className="w-full py-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3D8C8]"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <span
                              className={`font-serif text-xl transition-colors ${
                                isSelected
                                  ? 'text-[#F6F2E9]'
                                  : 'text-[#F6F2E9] hover:text-[#F6F2E9]'
                              }`}
                            >
                              {layer.layerName}
                            </span>
                            <span className="font-sans text-xs tabular-nums text-[#EEE8DE] whitespace-nowrap shrink-0">
                              {layer.stageLabel}
                            </span>
                          </div>
                          {isSelected && (
                            <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#EEE8DE]">
                              {layer.summary}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* MOMENTO 05: ENCERRAMENTO */}
              <div
                id="lzMoment5Layer"
                className="absolute inset-0 z-40 flex flex-col items-center justify-center px-10 text-center"
              >
                <h3 className="max-w-2xl font-serif text-[clamp(2.5rem,4.6vw,4.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#F6F2E9] text-balance">
                  Acolhimento como{' '}
                  <span className="italic text-[#EEE8DE]">princípio.</span>
                </h3>
                <p className="mt-5 max-w-lg font-sans text-base leading-[1.6] text-[#EEE8DE] lg:text-[17px]">
                  Eu vejo você. Juntos, vamos compreender o que você está vivendo e encontrar caminhos possíveis.
                </p>
                <p className="mt-2 font-sans text-xs tracking-[0.02em] text-[#F6F2E9]">
                  Psicoterapia · Cuidado individual · Analuiza Junto
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking('Psicoterapia individual')
                  }
                  className="mt-9 inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-full bg-[#F6F2E9] px-7 py-3 text-sm font-medium text-[#454A39] transition-colors duration-200 ease-editorial hover:bg-[#EEE8DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] cursor-pointer"
                >
                  <span>Converse com a JUNTO</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================================================================
          MOBILE INTERACTIVE EXPERIENCE (<= 768px)
          ================================================================== */}
      <div className="site-container py-4 md:hidden">
        <div
          data-nav-tone="dark"
          className="overflow-hidden rounded-[var(--section-radius)] bg-[#454A39] px-5 py-12 text-[#F6F2E9] space-y-12"
        >
          {/* 1. Opening + Hardware */}
          <div className="lz-mobile-reveal space-y-5">
            <h2 className="font-serif text-[clamp(2.15rem,9vw,2.9rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F6F2E9] text-balance">
              A terapia começa com{' '}
              <span className="italic text-[#EEE8DE]">o que você vive.</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-[#EEE8DE]">
              Um espaço para olhar para a sua história, com cuidado e clareza.
            </p>
            <div className="lz-mobile-media relative h-[420px] w-full overflow-hidden rounded-[18px] bg-[#303329]">
              {!imgErrors.device ? (
                <ResponsiveImage
                  src={IMAGES.device}
                  alt="Analuiza Junto — psicologia e cuidado"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, device: true }))
                  }
                  className="h-full w-full object-contain py-3"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-b from-[#303329] to-[#454A39]" />
              )}
            </div>
          </div>

          {/* 2. Interactive Handpiece Explorer */}
          <div className="lz-mobile-reveal space-y-5">
            <div>
              <h3 className="font-serif text-2xl font-normal text-[#F6F2E9]">
                Cuidado com a sua história.
              </h3>
              <p className="mt-1.5 font-sans text-xs text-[#EEE8DE]">
                Toque nos pontos para conhecer os temas da conversa
              </p>
            </div>

            <div className="lz-mobile-media relative h-[280px] w-full overflow-hidden rounded-[18px] bg-[#303329]">
              {!imgErrors.handpiece ? (
                <ResponsiveImage
                  src={IMAGES.handpiece}
                  alt="Analuiza Junto — atenção e escuta"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, handpiece: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#4B503F] to-[#454A39]" />
              )}

              {CARE_CONVERSATIONS.map((feature, idx) => {
                const isActive = feature.id === activeFeature.id;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveFeatureId(feature.id)}
                    aria-label={feature.label}
                    style={{
                      left: `${feature.xPercent}%`,
                      top: `${feature.yPercent}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-medium backdrop-blur-md transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#F6F2E9] bg-[#F6F2E9] text-[#454A39] scale-110'
                        : 'border-white/50 bg-[#454A39]/80 text-[#F6F2E9]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[#F6F2E9]/15 pt-4">
              <p className="font-sans text-xs text-[#EEE8DE]">
                {activeFeature.spec}
              </p>
              <h4 className="mt-1 font-serif text-xl text-[#F6F2E9]">
                {activeFeature.label}
              </h4>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#EEE8DE]">
                {activeFeature.description}
              </p>
            </div>
          </div>

          {/* 3. Tissue Depths & Skin Profile */}
          <div className="lz-mobile-reveal space-y-5">
            <h3 className="font-serif text-2xl font-normal text-[#F6F2E9]">
              Presença a serviço{' '}
              <span className="italic text-[#EEE8DE]">do cuidado.</span>
            </h3>

            <div className="lz-mobile-media relative h-[240px] w-full overflow-hidden rounded-[18px] bg-[#303329]">
              {!imgErrors.skin ? (
                <ResponsiveImage
                  src={IMAGES.skin}
                  alt="Analuiza Junto — retrato oficial"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, skin: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-[#4B503F] to-[#454A39]" />
              )}
            </div>

            <div className="divide-y divide-[#F6F2E9]/14 border-y border-[#F6F2E9]/14">
              {CARE_STAGES.map((layer) => {
                const isSelected = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerId(layer.id)}
                    className="w-full py-3.5 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`font-serif text-lg ${
                          isSelected ? 'text-[#F6F2E9]' : 'text-[#F6F2E9]'
                        }`}
                      >
                        {layer.layerName}
                      </span>
                      <span className="font-sans text-xs tabular-nums text-[#EEE8DE] shrink-0">
                        {layer.stageLabel}
                      </span>
                    </div>
                    {isSelected && (
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#EEE8DE]">
                        {layer.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Closing */}
          <div className="lz-mobile-reveal border-t border-[#F6F2E9]/15 pt-8">
            <h3 className="font-serif text-[clamp(1.9rem,8vw,2.5rem)] font-normal leading-[1.1] text-[#F6F2E9]">
              Acolhimento como{' '}
              <span className="italic text-[#EEE8DE]">princípio.</span>
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#EEE8DE]">
              Eu vejo você. Juntos, vamos compreender o que você está vivendo e encontrar caminhos possíveis.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenBooking('Psicoterapia individual')
              }
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#F6F2E9] px-6 py-2.5 text-sm font-medium text-[#454A39] transition-colors hover:bg-[#EEE8DE] cursor-pointer"
            >
              <span>Converse com a JUNTO</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
