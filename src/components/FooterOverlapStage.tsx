import { useNearViewport } from '../hooks/useNearViewport';
import { useAnimationEngine } from '../hooks/useAnimationEngine';
import { ReactNode, useEffect, useRef, useState } from 'react';


interface FooterOverlapStageProps {
  underlay: ReactNode;
  overlay: ReactNode;
}

/**
 * Estágio estrutural de sobreposição em camadas entre a seção de consultório
 * e o rodapé. Mantém a seção anterior estacionada na base enquanto o rodapé
 * sobe com as bordas superiores arredondadas cobrindo-a suavemente no desktop e mobile.
 */
export function FooterOverlapStage({
  underlay,
  overlay,
}: FooterOverlapStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shouldInitialize = useNearViewport(stageRef);
  const engine = useAnimationEngine(shouldInitialize);
  const underlayRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const [stickyTopPx, setStickyTopPx] = useState<number>(56);

  useEffect(() => {
    const underlayEl = underlayRef.current;
    if (!underlayEl || typeof window === 'undefined') return;

    const updateStickyOffset = () => {
      if (window.innerWidth >= 1024) {
        setStickyTopPx(56);
        return;
      }
      const vh = window.innerHeight || 800;
      const elHeight = underlayEl.offsetHeight || vh;
      // Permite rolar toda a seção de consultório no mobile antes de fixar a base para a subida do rodapé
      setStickyTopPx(Math.min(52, vh - elHeight));
    };

    updateStickyOffset();

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateStickyOffset)
        : null;
    ro?.observe(underlayEl);
    window.addEventListener('resize', updateStickyOffset);

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', updateStickyOffset);
    };
  }, []);

  useEffect(() => {
    if (!engine) return;
    const { gsap, ScrollTrigger } = engine;

    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const underlayEl = underlayRef.current;
    const veilEl = veilRef.current;
    const overlayEl = overlayRef.current;
    if (!underlayEl || !veilEl || !overlayEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: overlayEl,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          underlayEl,
          {
            scale: 0.968,
            y: -14,
            ease: 'none',
          },
          0
        ).to(
          veilEl,
          {
            opacity: 0.28,
            ease: 'none',
          },
          0
        );
      });

      mm.add('(max-width: 1023px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: overlayEl,
            start: 'top bottom',
            end: 'top 15%',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          underlayEl,
          {
            scale: 0.978,
            ease: 'none',
          },
          0
        ).to(
          veilEl,
          {
            opacity: 0.24,
            ease: 'none',
          },
          0
        );
      });
    }, stageRef);

    return () => {
      ctx.revert();
    };
  }, [engine]);

  return (
    <div
      id="consultorio-topo"
      ref={stageRef}
      className="relative w-full scroll-mt-[56px]"
    >
      {/* Camada inferior: seção de consultório e localização */}
      <div
        ref={underlayRef}
        style={{ top: `${stickyTopPx}px` }}
        className="sticky z-10 origin-bottom will-change-transform lg:origin-top motion-reduce:static"
      >
        {underlay}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[#303329] opacity-0"
        />
      </div>

      {/* Camada superior: rodapé full-width com cantos superiores arredondados */}
      <div ref={overlayRef} className="relative z-20">
        {overlay}
      </div>
    </div>
  );
}
