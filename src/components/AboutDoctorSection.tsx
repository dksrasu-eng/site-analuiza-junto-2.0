import { useAnimationEngine } from '../hooks/useAnimationEngine';
import { ResponsiveImage } from './ResponsiveImage';
import { useNearViewport } from '../hooks/useNearViewport';
import { useEffect, useRef, useState } from 'react';

interface AboutDoctorSectionProps {
  onOpenBooking: (treatmentLabel?: string) => void;
}

const PORTRAITS = {
  corredor: '/assets/analuiza/profissional.webp',
  consultorio: '/assets/analuiza/evento.webp',
  mesa: '/assets/analuiza/profissional.webp',
};

export function AboutDoctorSection({ onOpenBooking }: AboutDoctorSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldInitialize = useNearViewport(sectionRef);
  const engine = useAnimationEngine(shouldInitialize);
  const stageWorldRef = useRef<HTMLDivElement | null>(null);
  const act1LayerRef = useRef<HTMLDivElement | null>(null);
  const act1FrameRef = useRef<HTMLDivElement | null>(null);
  const act1TypoLightRef = useRef<HTMLDivElement | null>(null);
  const portalMaskGroupRef = useRef<SVGGElement | null>(null);
  const portalApertureRef = useRef<SVGCircleElement | null>(null);
  const ctaConsultRef = useRef<HTMLAnchorElement | null>(null);

  const [imgErrors, setImgErrors] = useState<Record<'p1' | 'p2' | 'p3', boolean>>({
    p1: false,
    p2: false,
    p3: false,
  });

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

    let cleanupMouse: (() => void) | null = null;
    let nearby = false;
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting;
    }, { rootMargin: '200px' });
    visibilityObserver.observe(sectionEl);

    const ctx = gsap.context(() => {
      const syncAct1Clip = () => {
        if (!nearby || document.hidden) return;
        const stageWorld = stageWorldRef.current;
        const act1Layer = act1LayerRef.current;
        const act1Frame = act1FrameRef.current;
        const act1TypoLight = act1TypoLightRef.current;

        if (!stageWorld || !act1Frame || !act1TypoLight) {
          return;
        }
        if (act1Layer && parseFloat(window.getComputedStyle(act1Layer).opacity) <= 0.01) {
          return;
        }

        const sRect = stageWorld.getBoundingClientRect();
        const fRect = act1Frame.getBoundingClientRect();
        if (!sRect.width || !sRect.height) return;

        const top = Math.max(0, fRect.top - sRect.top);
        const left = Math.max(0, fRect.left - sRect.left);
        const right = Math.max(0, sRect.right - fRect.right);
        const bottom = Math.max(0, sRect.bottom - fRect.bottom);
        const radius = parseFloat(window.getComputedStyle(act1Frame).borderRadius) || 28;

        act1TypoLight.style.clipPath = `inset(${top.toFixed(1)}px ${right.toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px round ${radius.toFixed(0)}px)`;
      };

      const mm = gsap.matchMedia();

      // Desktop choreography (> 768px)
      mm.add('(min-width: 769px)', () => {
        gsap.ticker.add(syncAct1Clip);

        const openL1 = gsap.utils.toArray<HTMLElement>('.open-l1', sectionEl);
        const openL2 = gsap.utils.toArray<HTMLElement>('.open-l2', sectionEl);
        const act3Lines = gsap.utils.toArray<HTMLElement>('.act3-line', sectionEl);
        const closeLines = gsap.utils.toArray<HTMLElement>('.close-line', sectionEl);

        gsap.set('#act1Layer', { autoAlpha: 1 });
        gsap.set('.sync-act1-title', { scale: 1, xPercent: 0, opacity: 1 });
        gsap.set('#act1Frame', {
          x: 0,
          y: 0,
          xPercent: -22,
          yPercent: -50,
          width: '54vw',
          height: '86vh',
          scale: 1,
        });
        gsap.set('#act1Img', { scale: 1.08, x: 0, y: 0 });

        gsap.set('#act23PhotoStage', { autoAlpha: 0 });
        gsap.set('#act2Frame', {
          x: 0,
          y: 0,
          xPercent: -50,
          yPercent: -50,
          width: '94vw',
          height: '90vh',
          scale: 1,
          autoAlpha: 1,
        });
        gsap.set('#act2Img', { scale: 1.14, x: 0, y: 0 });

        gsap.set('#portalCurtainWrap', { autoAlpha: 0 });
        gsap.set('#portalMaskGroup', {
          attr: { transform: 'translate(960, 540) scale(0.92)' },
        });
        gsap.set('#portalAperture', { attr: { r: 0 } });
        gsap.set('#portalSolidOverlay', { scale: 0.92, autoAlpha: 0 });

        gsap.set(act3Lines, { yPercent: 118 });

        gsap.set('#act4PhilosophyStage', { autoAlpha: 0 });
        gsap.set(['#philo1', '#philo2', '#philo3'], {
          autoAlpha: 0,
          scale: 0.94,
          yPercent: 24,
        });

        gsap.set('#act56Stage', { autoAlpha: 0 });
        gsap.set('#act56Frame', {
          x: 0,
          y: 0,
          xPercent: -50,
          yPercent: -50,
          width: '94vw',
          height: '90vh',
          scale: 0.52,
        });
        gsap.set('#act56Img', { scale: 1.16, x: 0, y: 0 });
        gsap.set('#act5Veil', { autoAlpha: 0 });
        gsap.set('#act5Line1', { autoAlpha: 0, xPercent: -12, yPercent: 16 });
        gsap.set('#act5Line2', { autoAlpha: 0, xPercent: 12, yPercent: -16 });

        gsap.set('#act6ClosingPanel', { autoAlpha: 0, pointerEvents: 'auto' });
        gsap.set(closeLines, { yPercent: 118 });

        // Smooth entrance reveal
        gsap.from([...openL1, ...openL2], {
          yPercent: 110,
          duration: 1.05,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#scrollTrack',
            start: 'top 82%',
          },
        });

        const proxyPortal = { scale: 0.92, aperture: 0 };
        const updatePortalTransform = () => {
          const group = portalMaskGroupRef.current;
          const circle = portalApertureRef.current;
          if (group) {
            group.setAttribute(
              'transform',
              `translate(960, 540) scale(${proxyPortal.scale.toFixed(3)})`
            );
          }
          if (circle) {
            circle.setAttribute('r', proxyPortal.aperture.toFixed(1));
          }
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#scrollTrack',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        // Momento 01 -> 02
        tl.to(
          '.sync-act1-title',
          {
            scale: 1.14,
            xPercent: -8,
            opacity: 0,
            ease: 'power2.inOut',
            duration: 5.5,
          },
          6
        )
          .to(
            '#act1Frame',
            {
              xPercent: -50,
              width: '94vw',
              height: '92vh',
              scale: 1.05,
              ease: 'power2.inOut',
              duration: 7.5,
            },
            6.5
          )
          .to(
            '#act1Img',
            {
              scale: 1.0,
              ease: 'sine.inOut',
              duration: 7.5,
            },
            6.5
          )
          .to(
            '#portalCurtainWrap',
            {
              autoAlpha: 1,
              duration: 3,
              ease: 'sine.inOut',
            },
            11
          )
          .to(
            '#act23PhotoStage',
            {
              autoAlpha: 1,
              duration: 1,
              ease: 'none',
            },
            13.5
          )
          .to(
            '#act1Layer',
            {
              autoAlpha: 0,
              duration: 1.5,
              ease: 'none',
            },
            13.5
          );

        // Momento 02 — Portal "O cuidado começa pela escuta."
        tl.to(
          '#portalSolidOverlay',
          {
            autoAlpha: 1,
            scale: 1,
            duration: 4,
            ease: 'power2.out',
          },
          14
        )
          .to(
            proxyPortal,
            {
              scale: 1,
              duration: 4,
              ease: 'power2.out',
              onUpdate: updatePortalTransform,
            },
            14
          )
          .to(
            '#portalSolidOverlay',
            {
              autoAlpha: 0,
              scale: 1.22,
              duration: 3,
              ease: 'power2.inOut',
            },
            26
          )
          .to(
            proxyPortal,
            {
              scale: 1.22,
              duration: 3,
              ease: 'power2.inOut',
              onUpdate: updatePortalTransform,
            },
            26
          )
          .to(
            proxyPortal,
            {
              scale: 24,
              aperture: 95,
              duration: 6,
              ease: 'expo.inOut',
              onUpdate: updatePortalTransform,
            },
            29
          )
          .to(
            '#act2Img',
            {
              scale: 1.05,
              duration: 9,
              ease: 'power2.out',
            },
            26
          )
          .to(
            '#portalCurtainWrap',
            {
              autoAlpha: 0,
              duration: 2.5,
              ease: 'sine.inOut',
            },
            33
          );

        // Momento 03 — Apresentação Profissional
        tl.to(
          '#act2Frame',
          {
            xPercent: -96,
            width: '48vw',
            height: '86vh',
            ease: 'power3.inOut',
            duration: 5.5,
          },
          37
        )
          .to(
            '#act2Img',
            {
              scale: 1.0,
              duration: 5.5,
              ease: 'sine.inOut',
            },
            37
          )
          .to(
            act3Lines,
            {
              yPercent: 0,
              stagger: 0.35,
              ease: 'power3.out',
              duration: 2.8,
            },
            40.5
          )
          .to(
            act3Lines,
            {
              yPercent: -118,
              stagger: 0.2,
              ease: 'power2.in',
              duration: 2.2,
            },
            53
          )
          .to(
            '#act2Frame',
            {
              scale: 0.9,
              autoAlpha: 0,
              ease: 'power2.inOut',
              duration: 4,
            },
            54.5
          )
          .to(
            '#cinematicStage',
            {
              backgroundColor: '#EAE3D8',
              duration: 4,
              ease: 'sine.inOut',
            },
            54.5
          )
          .to(
            '#act23PhotoStage',
            {
              autoAlpha: 0,
              duration: 1,
              ease: 'none',
            },
            57.5
          );

        // Momento 04 — Filosofia de Atendimento
        tl.to(
          '#act4PhilosophyStage',
          {
            autoAlpha: 1,
            duration: 1,
            ease: 'none',
          },
          58
        )
          .to(
            '#philo1',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            58.5
          )
          .to(
            '#philo1',
            {
              autoAlpha: 0,
              scale: 1.14,
              yPercent: -20,
              duration: 3,
              ease: 'power2.in',
            },
            69
          )
          .to(
            '#philo2',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            72
          )
          .to(
            '#philo2',
            {
              autoAlpha: 0,
              scale: 1.14,
              yPercent: -20,
              duration: 3,
              ease: 'power2.in',
            },
            82.5
          )
          .to(
            '#philo3',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            85.5
          )
          .to(
            '#philo3',
            {
              autoAlpha: 0,
              scale: 1.24,
              yPercent: -16,
              duration: 3,
              ease: 'power2.inOut',
            },
            96
          )
          .to(
            '#act4PhilosophyStage',
            {
              autoAlpha: 0,
              duration: 1,
              ease: 'none',
            },
            99
          );

        // Momento 05 — Abordagem Clínica
        tl.to(
          '#act56Stage',
          {
            autoAlpha: 1,
            duration: 2,
            ease: 'sine.out',
          },
          98.5
        )
          .to(
            '#act56Frame',
            {
              scale: 1,
              ease: 'power3.out',
              duration: 5.5,
            },
            98.5
          )
          .to(
            '#act56Img',
            {
              scale: 1.05,
              duration: 6.5,
              ease: 'power2.out',
            },
            98.5
          )
          .to(
            '#act5Veil',
            {
              autoAlpha: 1,
              duration: 3.5,
              ease: 'sine.inOut',
            },
            100.5
          )
          .to(
            '#act5Line1',
            {
              autoAlpha: 1,
              xPercent: 0,
              yPercent: 0,
              duration: 3.2,
              ease: 'power3.out',
            },
            102
          )
          .to(
            '#act5Line2',
            {
              autoAlpha: 1,
              xPercent: 0,
              yPercent: 0,
              duration: 3.2,
              ease: 'power3.out',
            },
            103
          );

        // Momento 06 — Encerramento & CTA
        tl.to(
          '#act5Line1',
          {
            autoAlpha: 0,
            xPercent: -10,
            duration: 2.8,
            ease: 'power2.in',
          },
          114
        )
          .to(
            '#act5Line2',
            {
              autoAlpha: 0,
              xPercent: 10,
              duration: 2.8,
              ease: 'power2.in',
            },
            114
          )
          .to(
            '#act5Veil',
            {
              autoAlpha: 0,
              duration: 4,
              ease: 'sine.inOut',
            },
            115
          )
          .to(
            '#cinematicStage',
            {
              backgroundColor: '#F6F2E9',
              duration: 4.5,
              ease: 'sine.inOut',
            },
            115.5
          )
          .to(
            '#act56Frame',
            {
              xPercent: -96,
              width: '47vw',
              height: '86vh',
              ease: 'power3.inOut',
              duration: 5,
            },
            115.5
          )
          .to(
            '#act56Img',
            {
              scale: 1.0,
              duration: 5,
              ease: 'sine.inOut',
            },
            115.5
          )
          .to(
            '#act6ClosingPanel',
            {
              autoAlpha: 1,
              duration: 1,
              ease: 'none',
            },
            119
          )
          .to(
            closeLines,
            {
              yPercent: 0,
              stagger: 0.35,
              ease: 'power3.out',
              duration: 2.4,
            },
            119.5
          )
          .to({}, { duration: 7 }, 123);

        // Subtle pointer spatial parallax
        if (window.matchMedia('(pointer: fine)').matches) {
          const xWorld = gsap.quickTo('#stageWorld', 'x', {
            duration: 1.0,
            ease: 'power2.out',
          });
          const yWorld = gsap.quickTo('#stageWorld', 'y', {
            duration: 1.0,
            ease: 'power2.out',
          });
          const rotWorldY = gsap.quickTo('#stageWorld', 'rotationY', {
            duration: 1.1,
            ease: 'power2.out',
          });
          const rotWorldX = gsap.quickTo('#stageWorld', 'rotationX', {
            duration: 1.1,
            ease: 'power2.out',
          });

          const onMouseMove = (e: MouseEvent) => {
            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            xWorld(-nx * 10);
            yWorld(-ny * 8);
            rotWorldY(nx * 1.1);
            rotWorldX(-ny * 0.85);
          };

          window.addEventListener('mousemove', onMouseMove, { passive: true });

          const ctaConsult = ctaConsultRef.current;
          const onCtaMove = (e: MouseEvent) => {
            if (!ctaConsult) return;
            const rect = ctaConsult.getBoundingClientRect();
            const dx = e.clientX - rect.left - rect.width / 2;
            const dy = e.clientY - rect.top - rect.height / 2;
            gsap.to(ctaConsult, {
              x: dx * 0.22,
              y: dy * 0.26,
              duration: 0.35,
              ease: 'power2.out',
            });
          };
          const onCtaLeave = () => {
            if (!ctaConsult) return;
            gsap.to(ctaConsult, {
              x: 0,
              y: 0,
              duration: 0.65,
              ease: 'elastic.out(1, 0.5)',
            });
          };

          ctaConsult?.addEventListener('mousemove', onCtaMove);
          ctaConsult?.addEventListener('mouseleave', onCtaLeave);

          cleanupMouse = () => {
            window.removeEventListener('mousemove', onMouseMove);
            ctaConsult?.removeEventListener('mousemove', onCtaMove);
            ctaConsult?.removeEventListener('mouseleave', onCtaLeave);
          };
        }

        return () => {
          gsap.ticker.remove(syncAct1Clip);
          cleanupMouse?.();
        };
      });

      // Mobile continuous 6-moment scroll choreography (<= 768px)
      mm.add('(max-width: 768px)', () => {
        gsap.ticker.add(syncAct1Clip);

        const openL1 = gsap.utils.toArray<HTMLElement>('.open-l1', sectionEl);
        const openL2 = gsap.utils.toArray<HTMLElement>('.open-l2', sectionEl);
        const act3Lines = gsap.utils.toArray<HTMLElement>('.act3-line', sectionEl);
        const closeLines = gsap.utils.toArray<HTMLElement>('.close-line', sectionEl);

        const getMobilePortalBaseScale = () => {
          const vw = window.innerWidth || 390;
          const vh = window.innerHeight || 844;
          const cssFontPx = Math.min(51.2, Math.max(33.6, vw * 0.088));
          const svgUnitsPerPx = Math.min(1920 / vw, 1080 / vh);
          return Number(((cssFontPx * svgUnitsPerPx) / 118).toFixed(3));
        };

        const basePortalScale = getMobilePortalBaseScale();

        gsap.set('#cinematicStage', { backgroundColor: '#F6F2E9' });
        gsap.set('#act1Layer', { autoAlpha: 1 });
        gsap.set('.sync-act1-title', { scale: 1, xPercent: 0, yPercent: 0, opacity: 1 });
        gsap.set('#act1Frame', {
          x: 0,
          y: 0,
          xPercent: -36,
          yPercent: -54,
          scale: 0.78,
          clearProps: 'width,height',
        });
        gsap.set('#act1Img', { scale: 1.08, x: 0, y: 0 });

        gsap.set('#act23PhotoStage', { autoAlpha: 0 });
        gsap.set('#act2Frame', {
          x: 0,
          y: 0,
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          autoAlpha: 1,
          clearProps: 'width,height',
        });
        gsap.set('#act2Img', { scale: 1.14, x: 0, y: 0 });

        gsap.set('#portalCurtainWrap', { autoAlpha: 0 });
        gsap.set('#portalMaskGroup', {
          attr: {
            transform: `translate(960, 540) scale(${(basePortalScale * 0.92).toFixed(3)})`,
          },
        });
        gsap.set('#portalAperture', { attr: { r: 0 } });
        gsap.set('#portalSolidOverlay', { scale: 0.92, autoAlpha: 0 });

        gsap.set(act3Lines, { yPercent: 118 });

        gsap.set('#act4PhilosophyStage', { autoAlpha: 0 });
        gsap.set(['#philo1', '#philo2', '#philo3'], {
          autoAlpha: 0,
          scale: 0.94,
          yPercent: 24,
        });

        gsap.set('#act56Stage', { autoAlpha: 0 });
        gsap.set('#act56Frame', {
          x: 0,
          y: 0,
          xPercent: -50,
          yPercent: -50,
          scale: 0.52,
          clearProps: 'width,height',
        });
        gsap.set('#act56Img', { scale: 1.16, x: 0, y: 0 });
        gsap.set('#act5Veil', { autoAlpha: 0 });
        gsap.set('#act5Line1', { autoAlpha: 0, xPercent: -10, yPercent: 14 });
        gsap.set('#act5Line2', { autoAlpha: 0, xPercent: 10, yPercent: -14 });

        gsap.set('#act6ClosingPanel', { autoAlpha: 0, pointerEvents: 'none' });
        gsap.set(closeLines, { yPercent: 118 });

        gsap.from([...openL1, ...openL2], {
          yPercent: 110,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#scrollTrack',
            start: 'top 86%',
          },
        });

        const proxyPortal = {
          scale: basePortalScale * 0.92,
          aperture: 0,
        };
        const updatePortalTransform = () => {
          const group = portalMaskGroupRef.current;
          const circle = portalApertureRef.current;
          if (group) {
            group.setAttribute(
              'transform',
              `translate(960, 540) scale(${proxyPortal.scale.toFixed(3)})`
            );
          }
          if (circle) {
            circle.setAttribute('r', proxyPortal.aperture.toFixed(1));
          }
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '#scrollTrack',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });

        // Momento 01 -> 02: Título com máscara bicolor sai suavemente enquanto o retrato centraliza e expande
        tl.to(
          '.sync-act1-title',
          {
            scale: 1.08,
            xPercent: -6,
            opacity: 0,
            ease: 'power2.inOut',
            duration: 5.5,
          },
          6
        )
          .to(
            '#act1Frame',
            {
              xPercent: -50,
              yPercent: -50,
              scale: 1.02,
              ease: 'power2.inOut',
              duration: 7.5,
            },
            6.5
          )
          .to(
            '#act1Img',
            {
              scale: 1.0,
              ease: 'sine.inOut',
              duration: 7.5,
            },
            6.5
          )
          .to(
            '#portalCurtainWrap',
            {
              autoAlpha: 1,
              duration: 3,
              ease: 'sine.inOut',
            },
            11
          )
          .to(
            '#act23PhotoStage',
            {
              autoAlpha: 1,
              duration: 1,
              ease: 'none',
            },
            13.5
          )
          .to(
            '#act1Layer',
            {
              autoAlpha: 0,
              duration: 1.5,
              ease: 'none',
            },
            13.5
          );

        // Momento 02 — Portal tipográfico "O cuidado começa pela escuta."
        tl.to(
          '#portalSolidOverlay',
          {
            autoAlpha: 1,
            scale: 1,
            duration: 4,
            ease: 'power2.out',
          },
          14
        )
          .to(
            proxyPortal,
            {
              scale: () => getMobilePortalBaseScale(),
              duration: 4,
              ease: 'power2.out',
              onUpdate: updatePortalTransform,
            },
            14
          )
          .to(
            '#portalSolidOverlay',
            {
              autoAlpha: 0,
              scale: 1.18,
              duration: 3,
              ease: 'power2.inOut',
            },
            26
          )
          .to(
            proxyPortal,
            {
              scale: () => getMobilePortalBaseScale() * 1.18,
              duration: 3,
              ease: 'power2.inOut',
              onUpdate: updatePortalTransform,
            },
            26
          )
          .to(
            proxyPortal,
            {
              scale: 22,
              aperture: 115,
              duration: 6,
              ease: 'expo.inOut',
              onUpdate: updatePortalTransform,
            },
            29
          )
          .to(
            '#act2Img',
            {
              scale: 1.05,
              duration: 9,
              ease: 'power2.out',
            },
            26
          )
          .to(
            '#portalCurtainWrap',
            {
              autoAlpha: 0,
              duration: 2.5,
              ease: 'sine.inOut',
            },
            33
          );

        // Momento 03 — Retrato sobe e enquadra no topo enquanto a apresentação revela abaixo
        tl.to(
          '#act2Frame',
          {
            xPercent: -50,
            yPercent: -75,
            scale: 0.56,
            ease: 'power3.inOut',
            duration: 5.5,
          },
          37
        )
          .to(
            '#act2Img',
            {
              scale: 1.0,
              duration: 5.5,
              ease: 'sine.inOut',
            },
            37
          )
          .to(
            act3Lines,
            {
              yPercent: 0,
              stagger: 0.35,
              ease: 'power3.out',
              duration: 2.8,
            },
            40.5
          )
          .to(
            act3Lines,
            {
              yPercent: -118,
              stagger: 0.2,
              ease: 'power2.in',
              duration: 2.2,
            },
            53
          )
          .to(
            '#act2Frame',
            {
              scale: 0.48,
              autoAlpha: 0,
              ease: 'power2.inOut',
              duration: 4,
            },
            54.5
          )
          .to(
            '#cinematicStage',
            {
              backgroundColor: '#EAE3D8',
              duration: 4,
              ease: 'sine.inOut',
            },
            54.5
          )
          .to(
            '#act23PhotoStage',
            {
              autoAlpha: 0,
              duration: 1,
              ease: 'none',
            },
            57.5
          );

        // Momento 04 — Filosofia de Atendimento (3 frases em transição contínua)
        tl.to(
          '#act4PhilosophyStage',
          {
            autoAlpha: 1,
            duration: 1,
            ease: 'none',
          },
          58
        )
          .to(
            '#philo1',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            58.5
          )
          .to(
            '#philo1',
            {
              autoAlpha: 0,
              scale: 1.12,
              yPercent: -20,
              duration: 3,
              ease: 'power2.in',
            },
            69
          )
          .to(
            '#philo2',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            72
          )
          .to(
            '#philo2',
            {
              autoAlpha: 0,
              scale: 1.12,
              yPercent: -20,
              duration: 3,
              ease: 'power2.in',
            },
            82.5
          )
          .to(
            '#philo3',
            {
              autoAlpha: 1,
              scale: 1,
              yPercent: 0,
              duration: 3,
              ease: 'power2.out',
            },
            85.5
          )
          .to(
            '#philo3',
            {
              autoAlpha: 0,
              scale: 1.18,
              yPercent: -16,
              duration: 3,
              ease: 'power2.inOut',
            },
            96
          )
          .to(
            '#act4PhilosophyStage',
            {
              autoAlpha: 0,
              duration: 1,
              ease: 'none',
            },
            99
          );

        // Momento 05 — Abordagem Clínica em tela cheia
        tl.to(
          '#act56Stage',
          {
            autoAlpha: 1,
            duration: 2,
            ease: 'sine.out',
          },
          98.5
        )
          .to(
            '#act56Frame',
            {
              scale: 1,
              xPercent: -50,
              yPercent: -50,
              ease: 'power3.out',
              duration: 5.5,
            },
            98.5
          )
          .to(
            '#act56Img',
            {
              scale: 1.05,
              duration: 6.5,
              ease: 'power2.out',
            },
            98.5
          )
          .to(
            '#act5Veil',
            {
              autoAlpha: 1,
              duration: 3.5,
              ease: 'sine.inOut',
            },
            100.5
          )
          .to(
            '#act5Line1',
            {
              autoAlpha: 1,
              xPercent: 0,
              yPercent: 0,
              duration: 3.2,
              ease: 'power3.out',
            },
            102
          )
          .to(
            '#act5Line2',
            {
              autoAlpha: 1,
              xPercent: 0,
              yPercent: 0,
              duration: 3.2,
              ease: 'power3.out',
            },
            103
          );

        // Momento 06 — Encerramento Editorial & CTA
        tl.to(
          '#act5Line1',
          {
            autoAlpha: 0,
            xPercent: -8,
            duration: 2.8,
            ease: 'power2.in',
          },
          114
        )
          .to(
            '#act5Line2',
            {
              autoAlpha: 0,
              xPercent: 8,
              duration: 2.8,
              ease: 'power2.in',
            },
            114
          )
          .to(
            '#act5Veil',
            {
              autoAlpha: 0,
              duration: 4,
              ease: 'sine.inOut',
            },
            115
          )
          .to(
            '#cinematicStage',
            {
              backgroundColor: '#F6F2E9',
              duration: 4.5,
              ease: 'sine.inOut',
            },
            115.5
          )
          .to(
            '#act56Frame',
            {
              xPercent: -50,
              yPercent: -78,
              scale: 0.52,
              ease: 'power3.inOut',
              duration: 5,
            },
            115.5
          )
          .to(
            '#act56Img',
            {
              scale: 1.0,
              duration: 5,
              ease: 'sine.inOut',
            },
            115.5
          )
          .set('#act6ClosingPanel', { pointerEvents: 'auto' }, 118.5)
          .to(
            '#act6ClosingPanel',
            {
              autoAlpha: 1,
              duration: 1,
              ease: 'none',
            },
            119
          )
          .to(
            closeLines,
            {
              yPercent: 0,
              stagger: 0.35,
              ease: 'power3.out',
              duration: 2.4,
            },
            119.5
          )
          .to({}, { duration: 7 }, 123);

        return () => {
          gsap.ticker.remove(syncAct1Clip);
        };
      });
    }, sectionRef);

    return () => {
      visibilityObserver.disconnect();
      cleanupMouse?.();
      ctx.revert();
    };
  }, [engine]);

  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onOpenBooking('Psicoterapia individual');
  };

  return (
    <section
      ref={sectionRef}
      data-nav-tone="light"
      className="about-doctor-section"
      id="sobre-analuiza"
      aria-label="Conheça a Analuiza Junto"
    >
      {/* COREOGRAFIA CINEMATOGRÁFICA DESKTOP */}
      <div className="cinematic-scroll-track" id="scrollTrack">
        <div className="cinematic-stage" id="cinematicStage" data-nav-tone="light">
          <div className="stage-world" id="stageWorld" ref={stageWorldRef}>
            {/* MOMENTO 01: APRESENTAÇÃO (ANALUIZA JUNTO) */}
            <div className="act1-layer" id="act1Layer" ref={act1LayerRef}>
              <div className="act1-typo-dark">
                <div className="act1-title-pos sync-act1-title">
                  <h2 className="act1-display tone-dark">
                    <span className="line-mask">
                      <span className="line-inner open-l1">
                        <em>Analuiza</em>
                      </span>
                    </span>
                    <span className="line-mask">
                      <span className="line-inner open-l2">Junto</span>
                    </span>
                  </h2>
                </div>
              </div>

              <div className="act1-portrait-frame" id="act1Frame" ref={act1FrameRef}>
                {!imgErrors.p1 ? (
                  <ResponsiveImage
                    src={PORTRAITS.corredor}
                    alt="Analuiza Junto em retrato publicado no Instagram"
                    id="act1Img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, p1: true }))}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
                  />
                )}
                <div className="act1-contrast-veil" id="act1Veil" />
              </div>

              <div
                className="act1-typo-light"
                id="act1TypoLight"
                ref={act1TypoLightRef}
                aria-hidden="true"
              >
                <div className="act1-title-pos sync-act1-title">
                  <div className="act1-display tone-light">
                    <span className="line-mask">
                      <span className="line-inner open-l1">
                        <em>Analuiza</em>
                      </span>
                    </span>
                    <span className="line-mask">
                      <span className="line-inner open-l2">Junto</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* MOMENTOS 02 & 03: PORTAL TIPOGRÁFICO & APRESENTAÇÃO PROFISSIONAL */}
            <div className="act23-photo-stage" id="act23PhotoStage">
              <div className="act2-portrait-frame" id="act2Frame">
                {!imgErrors.p2 ? (
                  <ResponsiveImage
                    src={PORTRAITS.consultorio}
                    alt="Analuiza Junto em fotografia publicada no perfil oficial"
                    id="act2Img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, p2: true }))}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
                  />
                )}
              </div>

              <div className="act3-prof-copy" id="act3ProfCopy">
                <p className="act3-statement">
                  <span className="line-mask">
                    <span className="line-inner act3-line">
                      Psicóloga clínica e
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner act3-line">
                      fundadora da <em>JUNTO.</em>
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner act3-line">
                      Escuta, vínculo e
                    </span>
                  </span>
                  <span className="line-mask">
                    <span className="line-inner act3-line">cuidado com você.</span>
                  </span>
                </p>
              </div>
            </div>

            {/* Cortina Portal do Momento 02 */}
            <div className="portal-curtain-wrap" id="portalCurtainWrap">
              <svg
                className="portal-svg"
                viewBox="0 0 1920 1080"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <defs>
                  <mask id="escutaPortalMask">
                    <rect x="0" y="0" width="1920" height="1080" fill="#FFFFFF" />
                    <g
                      id="portalMaskGroup"
                      ref={portalMaskGroupRef}
                      transform="translate(960, 540)"
                    >
                      <text
                        x="0"
                        y="-32"
                        textAnchor="middle"
                        fill="#000000"
                        fontFamily="'New Astro Soft', 'New Astro', Montserrat, sans-serif"
                        fontSize="118"
                        fontWeight="500"
                        letterSpacing="-2"
                      >
                        O cuidado começa
                      </text>
                      <text
                        x="0"
                        y="92"
                        textAnchor="middle"
                        fill="#000000"
                        fontFamily="'New Astro Soft', 'New Astro', Montserrat, sans-serif"
                        fontStyle="italic"
                        fontSize="126"
                        fontWeight="500"
                        letterSpacing="-2"
                      >
                        pela escuta.
                      </text>
                      <circle
                        id="portalAperture"
                        ref={portalApertureRef}
                        cx="0"
                        cy="18"
                        r="0"
                        fill="#000000"
                      />
                    </g>
                  </mask>
                </defs>
                <rect
                  x="0"
                  y="0"
                  width="1920"
                  height="1080"
                  fill="#F6F2E9"
                  mask="url(#escutaPortalMask)"
                />
              </svg>

              <div className="portal-solid-overlay" id="portalSolidOverlay">
                <h3 className="portal-solid-phrase">
                  O cuidado começa
                  <br />
                  <em>pela escuta.</em>
                </h3>
              </div>
            </div>

            {/* MOMENTO 04: FILOSOFIA DE ATENDIMENTO */}
            <div className="act4-philosophy-stage" id="act4PhilosophyStage">
              <div className="philosophy-morph-box">
                <p className="philo-phrase" id="philo1">
                  Cada pessoa tem uma <em>história.</em>
                </p>
                <p className="philo-phrase" id="philo2">
                  Cada encontro, suas <em>possibilidades.</em>
                </p>
                <p className="philo-phrase" id="philo3">
                  Cada cuidado, um <em>olhar individual.</em>
                </p>
              </div>
            </div>

            {/* MOMENTOS 05 & 06: ABORDAGEM EM TELA CHEIA & ENCERRAMENTO */}
            <div className="act56-stage" id="act56Stage">
              <div className="act56-portrait-frame" id="act56Frame">
                {!imgErrors.p3 ? (
                  <ResponsiveImage
                    src={PORTRAITS.mesa}
                    alt="Analuiza Junto em retrato publicado no Instagram"
                    id="act56Img"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, p3: true }))}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
                  />
                )}
                <div className="act5-immersive-veil" id="act5Veil" />
              </div>

              <div className="act5-kinetic-overlay" id="act5KineticOverlay">
                <p className="act5-line line-left" id="act5Line1">
                  <em>Ciência</em> a serviço
                  <br />
                  do cuidado.
                </p>
                <p className="act5-line line-right" id="act5Line2">
                  <em>Acolhimento</em> em
                  <br />
                  cada detalhe.
                </p>
              </div>

              <div className="act6-closing-panel" id="act6ClosingPanel">
                <h3 className="closing-name">
                  <span className="line-mask">
                    <span className="line-inner close-line">Analuiza Junto</span>
                  </span>
                </h3>
                <p className="closing-role-city">
                  <span className="line-mask">
                    <span className="line-inner close-line">
                      Psicóloga clínica · JUNTO
                    </span>
                  </span>
                </p>
                <p className="closing-credentials">
                  <span className="line-mask">
                    <span className="line-inner close-line tabular-nums">
                      CRP 03/27799
                    </span>
                  </span>
                </p>
                <div className="line-mask" style={{ padding: '10px 0' }}>
                  <div className="line-inner close-line">
                    <a
                      href="#agendar"
                      ref={ctaConsultRef}
                      onClick={handleBookingClick}
                      className="btn-editorial-cta"
                      id="ctaConsult"
                    >
                      <span>Agendar minha consulta</span>
                      <span className="cta-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FLUXO NARRATIVO MOBILE */}
      <div className="mobile-narrative-flow" id="mobileFlow" data-nav-tone="light">
        <div className="m-hero-opening">
          <h2 className="m-hero-name">
            <em>Analuiza</em>
            <br />
            Junto
          </h2>
          <div className="m-photo-card m-anim-photo">
            {!imgErrors.p1 ? (
              <ResponsiveImage
                src={PORTRAITS.corredor}
                alt="Analuiza Junto"
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgErrors((prev) => ({ ...prev, p1: true }))}
              />
            ) : (
              <div
                aria-hidden="true"
                className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
              />
            )}
          </div>
        </div>

        <div className="m-anim-text">
          <h3 className="m-editorial-quote">
            O cuidado começa <em>pela escuta.</em>
          </h3>
        </div>

        <div className="m-photo-card m-anim-photo">
          {!imgErrors.p2 ? (
            <ResponsiveImage
              src={PORTRAITS.consultorio}
              alt="Analuiza Junto em fotografia do Instagram oficial"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((prev) => ({ ...prev, p2: true }))}
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
            />
          )}
        </div>

        <div className="m-anim-text">
          <p className="m-prof-statement">
            Sou Analuiza, psicóloga clínica e fundadora da JUNTO. Minha prática une escuta cuidadosa, vínculo e conhecimento psicológico orientado por evidências científicas.
          </p>
        </div>

        <div className="m-philosophy-seq m-anim-text">
          <p className="m-philo-item">
            Cada pessoa tem uma <em>história.</em>
          </p>
          <p className="m-philo-item">
            Cada encontro, suas <em>possibilidades.</em>
          </p>
          <p className="m-philo-item">
            Cada cuidado, um <em>olhar individual.</em>
          </p>
        </div>

        <div className="m-immersive-overlay-card m-anim-photo">
          {!imgErrors.p3 ? (
            <ResponsiveImage
              src={PORTRAITS.mesa}
              alt="Analuiza Junto em fotografia do Instagram oficial"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgErrors((prev) => ({ ...prev, p3: true }))}
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#8C8D7A]"
            />
          )}
          <div className="m-immersive-veil">
            <p className="m-immersive-line">
              <em>Ciência</em> a serviço do cuidado.
            </p>
            <p className="m-immersive-line">
              <em>Acolhimento</em> em cada detalhe.
            </p>
          </div>
        </div>

        <div className="m-closing-wrap m-anim-text">
          <h3 className="m-closing-name">Analuiza Junto</h3>
          <p className="m-closing-role">Psicóloga clínica · JUNTO</p>
          <p className="m-closing-cred tabular-nums">
            CRP 03/27799
          </p>
          <a
            href="#agendar"
            onClick={handleBookingClick}
            className="btn-editorial-cta"
          >
            <span>Agendar minha consulta</span>
            <span className="cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
