import { ResponsiveImage } from './ResponsiveImage';
import { PointerEvent, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CLINIC_LOCATION,
  buildClinicDirectionsUrl,
} from '../config/contact';
import { CLINIC_GALLERY_SLIDES } from '../data/clinicGallery';
import { DeferredClinicMap } from './DeferredClinicMap';

const SLIDE_STEP_PERCENT = 86; // Deixa ~14% da próxima fotografia visível como convite visual

export function ClinicLocationSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [directionsTarget, setDirectionsTarget] = useState<string>(
    CLINIC_LOCATION.mapsQuery
  );

  const trackViewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef(0);
  const dragStartYRef = useRef(0);
  const dragLockRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const activePointerIdRef = useRef<number | null>(null);

  const totalSlides = CLINIC_GALLERY_SLIDES.length;
  const activeSlide = CLINIC_GALLERY_SLIDES[activeIndex];
  const directionsUrl = buildClinicDirectionsUrl(directionsTarget);

  const goToPrev = () => {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => Math.min(totalSlides - 1, prev + 1));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    activePointerIdRef.current = event.pointerId;
    dragStartXRef.current = event.clientX;
    dragStartYRef.current = event.clientY;
    dragLockRef.current = 'none';
    setIsDragging(true);
    setDragOffsetPx(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== event.pointerId) return;

    const dx = event.clientX - dragStartXRef.current;
    const dy = event.clientY - dragStartYRef.current;

    if (dragLockRef.current === 'none' && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      dragLockRef.current = Math.abs(dx) >= Math.abs(dy) ? 'horizontal' : 'vertical';
    }

    if (dragLockRef.current !== 'horizontal') return;

    // Resistência suave nas extremidades do carrossel
    const isAtEdge =
      (activeIndex === 0 && dx > 0) ||
      (activeIndex === totalSlides - 1 && dx < 0);

    setDragOffsetPx(isAtEdge ? dx * 0.28 : dx);
  };

  const finishDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== event.pointerId) return;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const viewportWidth = trackViewportRef.current?.clientWidth || 600;
    const threshold = Math.min(84, viewportWidth * 0.14);

    if (dragLockRef.current === 'horizontal') {
      if (dragOffsetPx <= -threshold && activeIndex < totalSlides - 1) {
        setActiveIndex((prev) => prev + 1);
      } else if (dragOffsetPx >= threshold && activeIndex > 0) {
        setActiveIndex((prev) => prev - 1);
      }
    }

    activePointerIdRef.current = null;
    dragLockRef.current = 'none';
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const baseTranslatePercent = -(activeIndex * SLIDE_STEP_PERCENT);
  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(totalSlides).padStart(2, '0');

  return (
    <section
      id="consultorio"
      data-nav-tone="light"
      aria-labelledby="clinic-location-title"
      className="relative w-full overflow-x-clip bg-[#F6F2E9] pt-1 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="site-container">
        {/* Container principal claro com arredondamento exclusivo nas extremidades externas */}
        <div
          data-nav-tone="light"
          className="relative w-full overflow-hidden rounded-[var(--section-radius)] border border-[#4B503F]/[0.08] bg-[#EAE3D8]/78 text-[#303329]"
        >
          <div className="mx-auto flex w-full max-w-[1380px] flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 lg:min-h-[min(calc(100svh-104px),760px)] lg:px-14 lg:py-9 xl:px-16 xl:py-10">
            {/* Cabeçalho superior — Título e texto de apoio sem microtítulos ou etiquetas */}
            <header className="flex flex-col justify-between gap-3 border-b border-[#4B503F]/10 pb-5 sm:pb-6 lg:flex-row lg:items-end lg:gap-10">
              <h2
                id="clinic-location-title"
                className="font-serif text-[clamp(2.15rem,3.4vw,3.45rem)] font-normal leading-[1.06] tracking-[-0.018em] text-[#303329] text-balance"
              >
                Uma conversa que{' '}
                <span className="italic text-[#5F6251]">acolhe.</span>
              </h2>

              <p className="max-w-[44ch] font-sans text-[14.5px] leading-[1.58] text-[#5F6251] sm:text-[15.5px] lg:pb-1 lg:text-right">
                Conheça Analuiza e confirme com a equipe as informações para seu atendimento.
              </p>
            </header>

            {/* Composição principal — Galeria fotográfica à esquerda + Localização e mapa à direita */}
            <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:mt-7 lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-10 xl:gap-12">
              {/* LADO ESQUERDO — Carrossel editorial arquitetônico (drag + swipe + setas) */}
              <div className="flex min-w-0 flex-col justify-between">
                <div
                  ref={trackViewportRef}
                  role="region"
                  aria-roledescription="carousel"
                  aria-label="Fotografias oficiais da Analuiza Junto"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={finishDrag}
                  onPointerCancel={finishDrag}
                  className={`relative w-full overflow-hidden rounded-[18px] select-none touch-pan-y ${
                    isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  <div
                    className={`flex will-change-transform ${
                      isDragging
                        ? 'transition-none'
                        : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
                    }`}
                    style={{
                      transform: `translate3d(calc(${baseTranslatePercent}% + ${dragOffsetPx}px), 0, 0)`,
                    }}
                  >
                    {CLINIC_GALLERY_SLIDES.map((slide, index) => {
                      const isCurrent = index === activeIndex;
                      const isNextPeek = index === activeIndex + 1;
                      const hasFailed = Boolean(failedImages[slide.id]);

                      return (
                        <figure
                          key={slide.id}
                          aria-hidden={!isCurrent}
                          onClick={() => {
                            if (isNextPeek && Math.abs(dragOffsetPx) < 6) {
                              goToNext();
                            }
                          }}
                          className={`relative shrink-0 pr-3 sm:pr-4 ${
                            isNextPeek ? 'cursor-pointer' : ''
                          }`}
                          style={{ width: `${SLIDE_STEP_PERCENT}%` }}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[#E3D8C8] lg:h-[420px] lg:aspect-auto xl:h-[468px]">
                            {!hasFailed ? (
                              <ResponsiveImage
                                src={slide.src}
                                alt={slide.alt}
                                draggable={false}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setFailedImages((prev) => ({
                                    ...prev,
                                    [slide.id]: true,
                                  }))
                                }
                                className={`h-full w-full object-cover object-center transition-opacity duration-500 ${
                                  isCurrent ? 'opacity-100' : 'opacity-82'
                                }`}
                              />
                            ) : (
                              <div
                                aria-hidden="true"
                                className="h-full w-full bg-gradient-to-br from-[#E3D8C8] via-[#D8C9B4] to-[#D8C9B4]"
                              />
                            )}
                          </div>
                        </figure>
                      );
                    })}
                  </div>
                </div>

                {/* Barra discreta inferior da galeria: legenda do ambiente + contagem + setas minimalistas */}
                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="truncate font-serif text-[16.5px] font-normal leading-snug text-[#303329] sm:text-[18px]">
                      {activeSlide.title}
                    </p>
                    <p className="mt-0.5 truncate font-sans text-[12.5px] text-[#5F6251] sm:text-[13px]">
                      {activeSlide.caption}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                    <span
                      aria-live="polite"
                      className="font-sans text-[12px] tracking-[0.04em] text-[#5F6251] tabular-nums"
                    >
                      {formattedCurrent} / {formattedTotal}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goToPrev}
                        disabled={activeIndex === 0}
                        aria-label="Fotografia anterior de Analuiza"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4B503F]/16 bg-[#F6F2E9]/80 text-[#303329] transition-colors duration-150 hover:border-[#4B503F]/35 hover:bg-[#F6F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6251] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={goToNext}
                        disabled={activeIndex === totalSlides - 1}
                        aria-label="Próxima fotografia de Analuiza"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4B503F]/16 bg-[#F6F2E9]/80 text-[#303329] transition-colors duration-150 hover:border-[#4B503F]/35 hover:bg-[#F6F2E9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5F6251] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* LADO DIREITO — Localização tradicional, limpa, funcional + Mapa integrado */}
              <div className="flex min-w-0 flex-col justify-between border-t border-[#4B503F]/10 pt-6 lg:border-t-0 lg:border-l lg:border-[#4B503F]/10 lg:pt-0 lg:pl-10 xl:pl-12">
                <div>
                  <h3 className="font-serif text-[22px] font-normal leading-tight tracking-[-0.012em] text-[#303329] sm:text-[25px]">
                    {CLINIC_LOCATION.doctorName}
                  </h3>
                  <p className="mt-1 font-sans text-[13.5px] text-[#5F6251] sm:text-[14px]">
                    {CLINIC_LOCATION.specialtyCity}
                  </p>

                  {/* Informações essenciais de localização e atendimento */}
                  <dl className="mt-4 divide-y divide-[#4B503F]/10 border-y border-[#4B503F]/10">
                    <div className="py-2.5">
                      <dt className="font-sans text-[11.5px] font-medium text-[#5F6251]">
                        Local de atendimento
                      </dt>
                      <dd className="mt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#303329]">
                        {CLINIC_LOCATION.addressLine1}
                        <span className="block text-[12.5px] text-[#5F6251]">
                          {CLINIC_LOCATION.addressLine2}
                        </span>
                      </dd>
                    </div>

                    <div className="py-2.5">
                      <dt className="font-sans text-[11.5px] font-medium text-[#5F6251]">
                        Horários de atendimento
                      </dt>
                      <dd className="mt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#303329]">
                        {CLINIC_LOCATION.hours}
                      </dd>
                    </div>

                    <div className="py-2.5">
                      <dt className="font-sans text-[11.5px] font-medium text-[#5F6251]">
                        Telefone e WhatsApp
                      </dt>
                      <dd className="mt-0.5 font-sans text-[13.5px] leading-[1.45] text-[#303329] tabular-nums">
                        {CLINIC_LOCATION.phoneDisplay}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Mapa interativo do Google Maps integrado ao visual claro e neutro */}
                <div
                  data-lenis-prevent
                  className="mt-4 h-[215px] w-full overflow-hidden rounded-[16px] border border-[#4B503F]/12 bg-[#EEE8DE] sm:h-[235px] lg:h-[210px] lg:flex-1 lg:min-h-[195px]"
                >
                  <DeferredClinicMap
                    onResolvedDirectionsTarget={setDirectionsTarget}
                  />
                </div>

                {/* Botão principal de rotas para o Google Maps */}
                <div className="mt-4">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#303329] px-7 py-2.5 font-sans text-[14px] font-medium text-[#F6F2E9] transition-colors duration-200 ease-editorial hover:bg-[#4B503F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#303329]"
                  >
                    <span>Consultar local de atendimento</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
