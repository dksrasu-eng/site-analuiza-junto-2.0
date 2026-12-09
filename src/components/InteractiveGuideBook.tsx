import { ResponsiveImage } from './ResponsiveImage';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { BotanicalMark } from './BotanicalMark';
import {
  BookPageContent,
  GUIDE_MOBILE_PAGES,
  GUIDE_PREVIEW_SPREADS,
} from '../data/guidePreview';

interface TurningLeafState {
  fromIndex: number;
  toIndex: number;
  rotated: boolean;
}

function BookPageSheet({
  page,
  side,
}: {
  page: BookPageContent;
  side: 'left' | 'right';
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between bg-[#F6F2E9] px-4 py-5 text-[#303329] sm:px-5 sm:py-6 xl:px-6 xl:py-7 ${
        side === 'left'
          ? 'rounded-l-[6px] border-r border-[#303329]/10'
          : 'rounded-r-[6px] border-l border-[#303329]/10'
      }`}
    >
      {/* Sombra sutil junto à lombada central para sensação física de papel encadernado */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 w-6 ${
          side === 'left'
            ? 'right-0 bg-gradient-to-l from-[#303329]/10 to-transparent'
            : 'left-0 bg-gradient-to-r from-[#303329]/10 to-transparent'
        }`}
      />

      <div className="relative flex items-center justify-between gap-2 border-b border-[#303329]/10 pb-2">
        <span className="font-sans text-[10px] tracking-[0.02em] text-[#5F6251]">
          {page.sectionLabel ?? 'Prévia'}
        </span>
        <span className="font-sans text-[10px] tabular-nums text-[#5F6251]">
          {page.pageNumber}
        </span>
      </div>

      <div className="relative my-auto py-2.5">
        <p className="font-serif text-[15px] font-normal leading-[1.2] text-[#303329] sm:text-base xl:text-[18px]">
          {page.title}
        </p>

        <div className="mt-2.5 space-y-2">
          {page.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-sans text-[10.5px] leading-[1.55] text-[#4B503F] sm:text-[11px] xl:text-[11.5px]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {page.imageSrc && (
          <div className="mt-3 overflow-hidden rounded-[6px] bg-[#EAE3D8]">
            <ResponsiveImage
              src={page.imageSrc}
              sizes="240px"
              alt={page.imageAlt || page.title}
              referrerPolicy="no-referrer"
              className="h-20 w-full object-cover"
            />
          </div>
        )}

        {page.highlight && (
          <p className="mt-3 border-t border-[#303329]/10 pt-2 font-serif text-[11px] italic leading-[1.45] text-[#5F6251] xl:text-xs">
            {page.highlight}
          </p>
        )}
      </div>

      <div className="relative flex items-center justify-between pt-1 text-[9.5px] text-[#5F6251]">
        <span className="truncate">JUNTO, com você</span>
        <span className="tabular-nums">{page.pageNumber}</span>
      </div>
    </div>
  );
}

function InsideCoverEndpaper() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between rounded-l-[6px] bg-[#EEE8DE] p-5 text-[#303329] sm:p-6 xl:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-[#303329]/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-[4px] border border-[#303329]/10"
      />

      <div className="relative flex items-center justify-between">
        <BotanicalMark className="h-3.5 w-3.5 text-[#5F6251]" />
        <span className="font-sans text-[10px] text-[#5F6251]">
          Conheça a JUNTO
        </span>
      </div>

      <div className="relative my-auto py-3">
        <p className="font-serif text-lg leading-[1.15] text-[#303329] xl:text-xl">
          JUNTO <span className="italic text-[#5F6251]">com você</span>
        </p>
        <p className="mt-2 font-sans text-[10.5px] leading-[1.5] text-[#5F6251]">
          Escuta, vínculo e caminhos possíveis
        </p>
        <div
          aria-hidden="true"
          className="my-3 h-px w-8 bg-[#5F6251]/35"
        />
        <p className="font-sans text-[10px] leading-[1.5] text-[#5F6251]">
          Eu vejo você. Juntos, vamos encontrar caminhos possíveis.
        </p>
      </div>

      <p className="relative font-sans text-[10px] font-medium text-[#5F6251]">
        Analuiza Junto
      </p>
    </div>
  );
}

function BookFrontCover({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between rounded-r-[14px] rounded-l-[4px] bg-[#5F6251] text-[#F6F2E9] ${
        compact ? 'p-6 sm:p-7' : 'p-6 sm:p-7 xl:p-9'
      }`}
    >
      {/* Vinco sutil de lombada editorial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-4 rounded-l-[4px] bg-gradient-to-r from-black/30 via-white/6 to-transparent"
      />
      {/* Filete interno delicado */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-r-[8px] rounded-l-[2px] border border-[#E3D8C8]/16"
      />

      <div className="relative flex items-center justify-between pl-1.5">
        <BotanicalMark className="h-4 w-4 text-[#EEE8DE]" />
        <span className="font-sans text-[11px] tracking-[0.02em] text-[#EEE8DE]/85">
          Sua Psi
        </span>
      </div>

      <div className="relative my-auto py-3 pl-1.5">
        <p className="font-serif text-[clamp(1.45rem,2.1vw,1.95rem)] font-normal leading-[1.08] tracking-[-0.015em] text-[#F6F2E9]">
          JUNTO
          <br />
          <span className="italic text-[#EEE8DE]">com você</span>
        </p>
        <div
          aria-hidden="true"
          className="my-3.5 h-px w-9 bg-[#D8C9B4]/40"
        />
        <p className="font-sans text-[11.5px] leading-[1.5] text-[#EEE8DE]/90 xl:text-[12.5px]">
          Escuta, vínculo e caminhos possíveis
        </p>
      </div>

      <p className="relative pl-1.5 font-sans text-[11.5px] font-medium tracking-[0.01em] text-[#EEE8DE]">
        Analuiza Junto
      </p>
    </div>
  );
}

export function InteractiveGuideBook() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [turningLeaf, setTurningLeaf] = useState<TurningLeafState | null>(null);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);

  const turnTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (turnTimeoutRef.current !== null) {
        window.clearTimeout(turnTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleCloseBook();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const totalSpreads = GUIDE_PREVIEW_SPREADS.length;
  const totalMobilePages = GUIDE_MOBILE_PAGES.length;

  const handleOpenBook = () => {
    if (isOpen) return;
    setSpreadIndex(0);
    setMobilePageIndex(0);
    setTurningLeaf(null);
    setIsOpen(true);
  };

  const handleCloseBook = () => {
    if (turnTimeoutRef.current !== null) {
      window.clearTimeout(turnTimeoutRef.current);
      turnTimeoutRef.current = null;
    }
    setTurningLeaf(null);
    setIsOpen(false);
  };

  const handleTurnSpread = (direction: 'prev' | 'next') => {
    if (turningLeaf) return;
    const targetIndex =
      direction === 'next' ? spreadIndex + 1 : spreadIndex - 1;
    if (targetIndex < 0 || targetIndex >= totalSpreads) return;

    if (prefersReducedMotion) {
      setSpreadIndex(targetIndex);
      return;
    }

    const startRotated = direction === 'prev';
    setTurningLeaf({
      fromIndex: spreadIndex,
      toIndex: targetIndex,
      rotated: startRotated,
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTurningLeaf((prev) =>
          prev ? { ...prev, rotated: direction === 'next' } : null
        );
      });
    });

    turnTimeoutRef.current = window.setTimeout(() => {
      setSpreadIndex(targetIndex);
      setTurningLeaf(null);
      turnTimeoutRef.current = null;
    }, 560);
  };

  // Calcula páginas visíveis por baixo da folha em movimento no desktop/tablet
  const isTurningNext =
    turningLeaf !== null && turningLeaf.toIndex > turningLeaf.fromIndex;
  const isTurningPrev =
    turningLeaf !== null && turningLeaf.toIndex < turningLeaf.fromIndex;

  const visibleLeftSpreadIndex = isTurningPrev
    ? turningLeaf.toIndex
    : spreadIndex;
  const visibleRightSpreadIndex = isTurningNext
    ? turningLeaf.toIndex
    : spreadIndex;

  const leftSpread = GUIDE_PREVIEW_SPREADS[visibleLeftSpreadIndex];
  const rightSpread = GUIDE_PREVIEW_SPREADS[visibleRightSpreadIndex];

  const leafFrontSpread =
    turningLeaf !== null
      ? GUIDE_PREVIEW_SPREADS[
          isTurningNext ? turningLeaf.fromIndex : turningLeaf.toIndex
        ]
      : null;
  const leafBackSpread =
    turningLeaf !== null
      ? GUIDE_PREVIEW_SPREADS[
          isTurningNext ? turningLeaf.toIndex : turningLeaf.fromIndex
        ]
      : null;

  const currentSpread = GUIDE_PREVIEW_SPREADS[spreadIndex];
  const spreadLabel = currentSpread.leftPage
    ? `Págs. ${currentSpread.leftPage.pageNumber}–${currentSpread.rightPage.pageNumber}`
    : `Pág. ${currentSpread.rightPage.pageNumber}`;

  const currentMobilePage = GUIDE_MOBILE_PAGES[mobilePageIndex];

  return (
    <div className="relative z-10 flex w-full flex-col items-center">
      {/* ==================================================================
          DESKTOP & TABLET (>= 640px): LIVRO DE DUAS PÁGINAS COM ABERTURA 3D
          ================================================================== */}
      <div className="hidden w-full flex-col items-center sm:flex">
        <div className="relative flex w-full items-center justify-center [perspective:1800px]">
          <div
            className="relative aspect-[3/4.1] w-[224px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-[224px] xl:w-[260px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'translateX(50%)' : 'translateX(0%)',
            }}
          >
            {/* LADO ESQUERDO (Páginas viradas sobre o verso da capa) */}
            {leftSpread.leftPage && (
              <div
                className={`absolute inset-y-0 right-full z-20 h-full w-full rounded-l-[14px] rounded-r-[4px] bg-[#5F6251] p-[5px] shadow-[0_24px_48px_-18px_rgba(36,27,22,0.35)] transition-opacity duration-300 ${
                  isOpen
                    ? 'pointer-events-auto opacity-100'
                    : 'pointer-events-none opacity-0'
                }`}
                style={{
                  transform: 'translateZ(2px)',
                }}
              >
                <BookPageSheet page={leftSpread.leftPage} side="left" />
              </div>
            )}

            {/* LADO DIREITO (Base do miolo): Bloco de páginas à direita da lombada */}
            <div
              className="relative z-10 h-full w-full rounded-r-[14px] rounded-l-[4px] border-r-[3px] border-b-[2px] border-[#E3D8C8] bg-[#5F6251] p-[5px] shadow-[0_28px_60px_-18px_rgba(36,27,22,0.42)]"
              style={{ transform: 'translateZ(1px)' }}
            >
              <BookPageSheet page={rightSpread.rightPage} side="right" />
            </div>

            {/* FOLHA EM MOVIMENTO (Animação realista de virar página pela lombada) */}
            {turningLeaf && leafFrontSpread && leafBackSpread && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30 origin-left transition-transform duration-[540ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: turningLeaf.rotated
                    ? 'translateZ(4px) rotateY(-180deg)'
                    : 'translateZ(4px) rotateY(0deg)',
                }}
              >
                {/* Frente da folha que vira (página direita anterior) */}
                <div
                  className="absolute inset-0 p-[5px]"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <BookPageSheet page={leafFrontSpread.rightPage} side="right" />
                </div>

                {/* Verso da folha que vira (próxima página esquerda) */}
                <div
                  className="absolute inset-0 p-[5px]"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  {leafBackSpread.leftPage ? (
                    <BookPageSheet page={leafBackSpread.leftPage} side="left" />
                  ) : (
                    <InsideCoverEndpaper />
                  )}
                </div>
              </div>
            )}

            {/* CAPA DURA FRONTAL ARTICULADA NA LOMBADA ESQUERDA */}
            <button
              type="button"
              onClick={handleOpenBook}
              aria-expanded={isOpen}
              aria-label={
                isOpen
                  ? 'Apresentação da JUNTO JUNTO, com você aberta'
                  : 'JUNTO, com você — conhecer os temas'
              }
              className={`group/book absolute inset-0 origin-left rounded-r-[14px] rounded-l-[4px] text-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#303329] ${
                isOpen
                  ? 'pointer-events-none z-10'
                  : 'z-40 cursor-pointer hover:-translate-y-1'
              }`}
              style={{
                transformStyle: 'preserve-3d',
                transform: isOpen
                  ? 'translateZ(0px) rotateY(-180deg)'
                  : 'translateZ(3px) rotateY(0deg)',
              }}
            >
              {/* Frente da Capa */}
              <div
                className="absolute inset-0 rounded-r-[14px] rounded-l-[4px] border-r-[3px] border-b-[2px] border-[#E3D8C8] shadow-[0_28px_60px_-18px_rgba(36,27,22,0.42)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <BookFrontCover />
              </div>

              {/* Verso da Capa (guarda interna quando o livro abre) */}
              <div
                className="absolute inset-0 rounded-l-[14px] rounded-r-[4px] bg-[#5F6251] p-[5px] shadow-[0_24px_48px_-18px_rgba(36,27,22,0.35)]"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                <InsideCoverEndpaper />
              </div>
            </button>
          </div>
        </div>

        {/* Indicação discreta no hover quando fechado / Controles de página quando aberto */}
        <div className="mt-6 flex min-h-[40px] items-center justify-center">
          {!isOpen ? (
            <button
              type="button"
              onClick={handleOpenBook}
              className="cursor-pointer font-sans text-xs tracking-[0.01em] text-[#4B503F] opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:text-[#303329] focus-visible:opacity-100"
            >
              Conhecer a JUNTO
            </button>
          ) : (
            <div className="flex items-center gap-3 rounded-full border border-[#303329]/14 bg-[#F6F2E9]/90 px-3 py-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() => handleTurnSpread('prev')}
                disabled={spreadIndex === 0 || Boolean(turningLeaf)}
                aria-label="Página anterior"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#303329] transition-colors hover:bg-[#303329]/8 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[82px] text-center font-sans text-xs tabular-nums text-[#4B503F]">
                {spreadLabel}
              </span>

              <button
                type="button"
                onClick={() => handleTurnSpread('next')}
                disabled={
                  spreadIndex === totalSpreads - 1 || Boolean(turningLeaf)
                }
                aria-label="Próxima página"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#303329] transition-colors hover:bg-[#303329]/8 disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-[#303329]/15"
              />

              <button
                type="button"
                onClick={handleCloseBook}
                aria-label="Fechar prévia do livro"
                className="inline-flex h-8 items-center gap-1 whitespace-nowrap rounded-full px-2.5 font-sans text-xs text-[#4B503F] transition-colors hover:bg-[#303329]/8 hover:text-[#303329] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fechar</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ==================================================================
          MOBILE (< 640px): FOLHEAR PÁGINA ÚNICA COM CAPA ARTICULADA
          ================================================================== */}
      <div className="flex w-full flex-col items-center sm:hidden">
        <div className="relative flex w-full items-center justify-center [perspective:1400px]">
          <div className="relative aspect-[3/4.1] w-[236px]">
            {/* Miolo de página legível */}
            <div className="relative h-full w-full rounded-r-[14px] rounded-l-[4px] border-r-[3px] border-b-[2px] border-[#E3D8C8] bg-[#5F6251] p-[5px] shadow-[0_24px_50px_-16px_rgba(36,27,22,0.4)]">
              <BookPageSheet page={currentMobilePage} side="right" />
            </div>

            {/* Capa articulada que abre suavemente ao tocar */}
            <button
              type="button"
              onClick={handleOpenBook}
              aria-expanded={isOpen}
              aria-label={
                isOpen
                  ? 'Apresentação da JUNTO aberta'
                  : 'JUNTO, com você — conhecer os temas'
              }
              className={`absolute inset-0 origin-left rounded-r-[14px] rounded-l-[4px] text-left transition-[transform,opacity] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? 'pointer-events-none opacity-0'
                  : 'z-20 cursor-pointer opacity-100'
              }`}
              style={{
                transform: isOpen ? 'rotateY(-115deg)' : 'rotateY(0deg)',
              }}
            >
              <div className="h-full w-full rounded-r-[14px] rounded-l-[4px] border-r-[3px] border-b-[2px] border-[#E3D8C8] shadow-[0_24px_50px_-16px_rgba(36,27,22,0.4)]">
                <BookFrontCover compact />
              </div>
            </button>
          </div>
        </div>

        <div className="mt-5 flex min-h-[44px] items-center justify-center">
          {!isOpen ? (
            <button
              type="button"
              onClick={handleOpenBook}
              className="cursor-pointer font-sans text-xs tracking-[0.01em] text-[#4B503F]"
            >
              Conhecer a JUNTO
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-full border border-[#303329]/14 bg-[#F6F2E9]/92 px-3 py-1 backdrop-blur-sm">
              <button
                type="button"
                onClick={() =>
                  setMobilePageIndex((prev) => Math.max(0, prev - 1))
                }
                disabled={mobilePageIndex === 0}
                aria-label="Página anterior"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#303329] transition-colors hover:bg-[#303329]/8 disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[70px] text-center font-sans text-xs tabular-nums text-[#4B503F]">
                Pág. {currentMobilePage.pageNumber}/{String(totalMobilePages).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() =>
                  setMobilePageIndex((prev) =>
                    Math.min(totalMobilePages - 1, prev + 1)
                  )
                }
                disabled={mobilePageIndex === totalMobilePages - 1}
                aria-label="Próxima página"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#303329] transition-colors hover:bg-[#303329]/8 disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                aria-hidden="true"
                className="h-4 w-px bg-[#303329]/15"
              />

              <button
                type="button"
                onClick={handleCloseBook}
                aria-label="Fechar prévia do livro"
                className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-full px-2.5 font-sans text-xs text-[#4B503F] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fechar</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
