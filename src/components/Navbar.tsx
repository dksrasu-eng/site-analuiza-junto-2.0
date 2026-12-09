import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { Calendar, Menu } from 'lucide-react';
import { BotanicalMark } from './BotanicalMark';

interface NavbarProps {
  heroRef: React.RefObject<HTMLElement | null>;
  onOpenBooking: () => void;
  onExploreTreatments: () => void;
  onOpenMenu: () => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'sobre', label: 'Sobre', href: '#sobre' },
  { id: 'cuidados', label: 'Cuidados', href: '#inicio' },
  { id: 'contato', label: 'Contato', href: '#agendar' },
];

export function Navbar({
  heroRef,
  onOpenBooking,
  onExploreTreatments,
  onOpenMenu,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('inicio');
  const [isEditorialMode, setIsEditorialMode] = useState(false);
  const [leftTone, setLeftTone] = useState<'light' | 'dark'>('light');
  const [centerTone, setCenterTone] = useState<'light' | 'dark'>('light');
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  const { scrollY } = useScroll();
  const [transitionRange, setTransitionRange] = useState<[number, number]>([320, 620]);

  useEffect(() => {
    const computeRange = () => {
      setIsMobileViewport(window.innerWidth < 768);
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const height = heroEl.offsetHeight || 720;
      const start = Math.max(180, Math.round(height * 0.48));
      const end = Math.max(start + 160, Math.round(height * 0.88));
      setTransitionRange([start, end]);
    };

    computeRange();
    window.addEventListener('resize', computeRange);
    return () => window.removeEventListener('resize', computeRange);
  }, [heroRef]);

  // Continuous scroll-driven progress: 0 = Estado 01 (Hero), 1 = Estado 02 (Editorial)
  const progress = useTransform(scrollY, transitionRange, [0, 1], { clamp: true });

  // Background solid -> transparent
  const headerBg = useTransform(
    progress,
    [0, 0.85, 1],
    ['rgba(246,242,233, 1)', 'rgba(246,242,233, 0.15)', 'rgba(246,242,233, 0)']
  );

  // Estado 01 links & CTA fade out smoothly
  const heroControlsOpacity = useTransform(progress, [0, 0.5], [1, 0]);
  const heroLinksX = useTransform(progress, [0, 0.5], [0, -14]);
  const heroCtaX = useTransform(progress, [0, 0.5], [0, 14]);
  const heroControlsScale = useTransform(progress, [0, 0.5], [1, 0.95]);

  // Estado 02 "Menu" fades in smoothly on top-left
  const menuTriggerOpacity = useTransform(progress, [0.4, 0.9], [0, 1]);
  const menuTriggerX = useTransform(progress, [0.4, 0.9], [-12, 0]);
  const menuTriggerScale = useTransform(progress, [0.4, 0.9], [0.92, 1]);

  // Brand subtle editorial scale elevation + mobile re-centering when right CTA fades out
  const brandScale = useTransform(progress, [0, 1], [1, 1.04]);
  const brandMobileX = useTransform(progress, [0, 0.85], [0, 44]);

  useMotionValueEvent(progress, 'change', (latest) => {
    const nextEditorial = latest >= 0.45;
    if (nextEditorial !== isEditorialMode) {
      setIsEditorialMode(nextEditorial);
    }
    if (latest >= 0.85) {
      setActiveId('sobre');
    } else if (latest <= 0.15) {
      setActiveId('inicio');
    }
  });

  // Dynamic contrast sampling underneath left ("Menu") and center ("Analuiza Junto")
  useEffect(() => {
    let rafId = 0;

    const sampleContrast = () => {
      if (progress.get() < 0.42) {
        setLeftTone('light');
        setCenterTone('light');
        return;
      }

      const zones = document.querySelectorAll<HTMLElement>('[data-nav-tone]');
      const sampleY = 26;
      const leftX = Math.max(24, Math.min(window.innerWidth * 0.04, 72));
      const centerX = window.innerWidth / 2;

      let detectedLeft: 'light' | 'dark' = 'dark';
      let detectedCenter: 'light' | 'dark' = 'dark';

      zones.forEach((zone) => {
        const rect = zone.getBoundingClientRect();
        if (rect.top <= sampleY && rect.bottom >= sampleY) {
          const tone = zone.dataset.navTone === 'light' ? 'light' : 'dark';
          if (rect.left <= leftX && rect.right >= leftX) {
            detectedLeft = tone;
          }
          if (rect.left <= centerX && rect.right >= centerX) {
            detectedCenter = tone;
          }
        }
      });

      setLeftTone(detectedLeft);
      setCenterTone(detectedCenter);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(sampleContrast);
    };

    sampleContrast();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [progress]);

  const handleLinkClick = (id: string) => {
    setActiveId(id);
    if (id === 'cuidados') {
      onExploreTreatments();
    } else if (id === 'contato') {
      onOpenBooking();
    }
  };

  const leftColorClass =
    isEditorialMode && leftTone === 'dark'
      ? 'text-[#F6F2E9] drop-shadow-[0_1px_10px_rgba(48,51,41,0.55)]'
      : 'text-[#454A39]';

  const centerColorClass =
    isEditorialMode && centerTone === 'dark'
      ? 'text-[#F6F2E9] drop-shadow-[0_1px_10px_rgba(48,51,41,0.55)]'
      : 'text-[#303329]';

  const centerMarkColorClass =
    isEditorialMode && centerTone === 'dark'
      ? 'text-[#E3D8C8]'
      : 'text-[#5F6251]';

  return (
    <motion.header
      style={{ backgroundColor: headerBg }}
      className="fixed inset-x-0 top-0 z-40 w-full transition-[backdrop-filter] duration-300"
    >
      <div className="site-container flex items-center justify-between gap-1.5 py-2 sm:gap-3 sm:py-2.5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 transition-all duration-500">
        {/* Zone 1 (Left): Hero nav links morphing into minimal "Menu" trigger */}
        <div className="relative flex shrink-0 items-center md:justify-self-start">
          {/* Estado 01: Desktop Navigation Links */}
          <motion.nav
            aria-label="Navegação principal"
            style={{
              opacity: heroControlsOpacity,
              x: heroLinksX,
              scale: heroControlsScale,
            }}
            className={`hidden items-center gap-3 lg:gap-6 md:flex ${
              isEditorialMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  tabIndex={isEditorialMode ? -1 : 0}
                  onClick={(e) => {
                    if (link.id === 'cuidados' || link.id === 'contato') {
                      e.preventDefault();
                    }
                    handleLinkClick(link.id);
                  }}
                  className={`whitespace-nowrap shrink-0 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F6251] ${
                    isActive
                      ? 'text-[#5F6251]'
                      : 'text-[#4B503F] hover:text-[#303329]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.nav>

          {/* Mobile Estado 01 Icon Trigger (fades cleanly into Estado 02 Menu label) */}
          <motion.button
            type="button"
            onClick={onOpenMenu}
            aria-label="Abrir menu"
            style={{
              opacity: heroControlsOpacity,
            }}
            className={`relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E3D8C8] text-[#303329] transition-colors after:absolute after:-inset-1.5 after:content-[''] hover:bg-[#EEE8DE] md:hidden cursor-pointer ${
              isEditorialMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <Menu className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </motion.button>

          {/* Estado 02: Minimal Hamburger + "Menu" */}
          <motion.button
            type="button"
            onClick={onOpenMenu}
            aria-label="Menu — abrir navegação"
            tabIndex={isEditorialMode ? 0 : -1}
            style={{
              opacity: menuTriggerOpacity,
              x: menuTriggerX,
              scale: menuTriggerScale,
            }}
            className={`absolute left-0 inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap shrink-0 py-1 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F6251] sm:gap-2.5 sm:text-sm cursor-pointer ${leftColorClass} ${
              isEditorialMode ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Menu</span>
          </motion.button>
        </div>

        {/* Zone 2 (Center): Perfectly Centered Brand Wordmark */}
        <motion.a
          href="#inicio"
          onClick={() => setActiveId('inicio')}
          style={{
            scale: brandScale,
            x: isMobileViewport ? brandMobileX : 0,
          }}
          className={`inline-flex items-center justify-self-center gap-1.5 whitespace-nowrap shrink-0 font-serif text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 min-[390px]:text-[16px] sm:gap-2 sm:text-xl md:text-lg lg:text-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5F6251] ${centerColorClass}`}
        >
          <BotanicalMark
            className={`h-3.5 w-3.5 shrink-0 transition-colors duration-300 sm:h-4 sm:w-4 ${centerMarkColorClass}`}
          />
          <span className="sm:hidden">JUNTO</span><span className="hidden sm:inline">JUNTO · Analuiza</span>
        </motion.a>

        {/* Zone 3 (Right): Primary CTA fading cleanly out in Estado 02 */}
        <div className="shrink-0 md:justify-self-end">
          <motion.button
            type="button"
            onClick={onOpenBooking}
            tabIndex={isEditorialMode ? -1 : 0}
            style={{
              opacity: heroControlsOpacity,
              x: heroCtaX,
              scale: heroControlsScale,
            }}
            className={`relative inline-flex min-h-[32px] items-center gap-1 whitespace-nowrap shrink-0 rounded-full border border-[#E3D8C8] bg-[#EEE8DE] px-2.5 py-1 text-[11px] font-medium tracking-[-0.01em] text-[#303329] transition-colors duration-200 after:absolute after:-inset-x-1 after:-inset-y-1.5 after:content-[''] hover:border-[#303329] hover:bg-[#303329] hover:text-[#F6F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6251] min-[390px]:gap-1.5 min-[390px]:px-3 min-[390px]:text-[11.5px] sm:min-h-[34px] sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-normal cursor-pointer ${
              isEditorialMode ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            <Calendar className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
            <span><span className="min-[360px]:hidden">Agendar</span><span className="hidden min-[360px]:inline">Agendar Consulta</span></span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
