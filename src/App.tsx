import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type Lenis from 'lenis';
import { loadAnimationEngine } from './lib/animationEngine';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialSection } from './components/EditorialSection';
import { AboutDoctorSection } from './components/AboutDoctorSection';
import { CareJourneySection } from './components/CareJourneySection';
import { HolisticGuideSection } from './components/HolisticGuideSection';
import { InstagramShowcaseSection } from './components/InstagramShowcaseSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { ClinicLocationSection } from './components/ClinicLocationSection';
import { FooterOverlapStage } from './components/FooterOverlapStage';
import { FooterSection } from './components/FooterSection';
import { FullscreenMenu } from './components/FullscreenMenu';
import { HERO_TREATMENTS, TreatmentItem } from './data/treatments';

const AppointmentModal = lazy(() =>
  import('./components/AppointmentModal').then(module => ({
    default: module.AppointmentModal,
  }))
);

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedTreatment, setSelectedTreatment] =
    useState<TreatmentItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTreatment, setBookingTreatment] = useState<string | undefined>(
    undefined
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  // Global Lenis soft scroll synchronized with GSAP ScrollTrigger & Motion
  useEffect(() => {
    // Touch devices use native scrolling without downloading a wheel-smoothing engine.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void (async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([
        import('lenis'), loadAnimationEngine(),
      ]);
      if (disposed) return;

      const lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        anchors: true,
      });

      lenisRef.current = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis.off('scroll', ScrollTrigger.update);
        lenis.destroy();
        lenisRef.current = null;
      };

    })().then(result => {
      cleanup = result;
      if (disposed) cleanup?.();
    });
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  // Pause background soft scroll while modal or fullscreen menu is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (menuOpen || bookingOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [menuOpen, bookingOpen]);

  const handleOpenBooking = (treatmentLabel?: string) => {
    setBookingTreatment(treatmentLabel);
    setBookingOpen(true);
  };

  const handleExploreTreatments = () => {
    setSelectedTreatment((prev) => prev ?? HERO_TREATMENTS[0]);
  };

  return (
    <div className="min-h-screen bg-[#F6F2E9] text-[#303329]">
      {mapsQuotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        heroRef={heroRef}
        onOpenBooking={() => handleOpenBooking()}
        onExploreTreatments={handleExploreTreatments}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main className="pt-[52px] sm:pt-[56px]">
        <HeroSection
          heroRef={heroRef}
          selectedTreatment={selectedTreatment}
          onSelectTreatment={setSelectedTreatment}
          onOpenBooking={handleOpenBooking}
        />

        <EditorialSection onOpenBooking={handleOpenBooking} />

        <AboutDoctorSection onOpenBooking={handleOpenBooking} />

        <CareJourneySection onOpenBooking={handleOpenBooking} />

        <HolisticGuideSection />

        <InstagramShowcaseSection />

        <FaqSection onOpenBooking={handleOpenBooking} />

        <BookingSection />

        <FooterOverlapStage
          underlay={<ClinicLocationSection />}
          overlay={<FooterSection />}
        />
      </main>

      <FullscreenMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
        onExploreTreatments={handleExploreTreatments}
      />

      {bookingOpen && (
        <Suspense fallback={
          <div role="status" className="fixed inset-0 z-50 flex items-center justify-center bg-[#303329]/60 text-white">
            Carregando agendamento…
          </div>
        }>
          <AppointmentModal
            isOpen={bookingOpen}
            initialTreatment={bookingTreatment}
            onClose={() => setBookingOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
