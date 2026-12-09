import { ResponsiveImage } from './ResponsiveImage';
import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
} from 'lucide-react';
import {
  INSTAGRAM_POSTS,
  INSTAGRAM_PROFILE_URL,
} from '../data/instagramPosts';

const DOCTOR_AVATAR = '/assets/analuiza/profissional.webp';

interface CarouselSizing {
  cardW: number;
  cardH: number;
  gap: number;
}

function getCarouselSizing(): CarouselSizing {
  if (typeof window === 'undefined') {
    return { cardW: 256, cardH: 432, gap: 28 };
  }
  const w = window.innerWidth;
  const h = window.innerHeight;

  if (w < 640) {
    // Full blue container inner width = w - 24px (.site-container gutter).
    // 0.68 * containerW + 0.045 * containerW gap leaves ~9.5% of the next post
    // clearly peeking on the right across 360px–430px viewports.
    const containerW = Math.max(320, w - 24);
    const cardW = Math.min(266, Math.max(216, Math.round(containerW * 0.675)));
    const cardH = Math.round(cardW * 1.66);
    const gap = Math.max(14, Math.round(containerW * 0.042));
    return { cardW, cardH, gap };
  }
  if (w < 1400 || h < 820) {
    return { cardW: 232, cardH: 394, gap: 26 };
  }
  return { cardW: 262, cardH: 444, gap: 30 };
}

export function InstagramShowcaseSection() {
  // Identical first render in static HTML and hydration; measure after mounting.
  const [sizing, setSizing] = useState<CarouselSizing>({ cardW: 256, cardH: 432, gap: 28 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragDeltaX, setDragDeltaX] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const [bgImgFailed, setBgImgFailed] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});

  const dragStateRef = useRef<{
    pointerDown: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    moved: boolean;
    latestDx: number;
  }>({
    pointerDown: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    moved: false,
    latestDx: 0,
  });

  useEffect(() => {
    const onResize = () => setSizing(getCarouselSizing());
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const step = sizing.cardW + sizing.gap;
  const baseOffset = -activeIndex * step;
  const currentOffset = baseOffset + dragDeltaX;
  const activePost = INSTAGRAM_POSTS[activeIndex] ?? INSTAGRAM_POSTS[0];

  const clampIndex = (idx: number) =>
    Math.max(0, Math.min(INSTAGRAM_POSTS.length - 1, idx));

  const handleStep = (direction: -1 | 1) => {
    setActiveIndex((prev) => clampIndex(prev + direction));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('a')) return;

    dragStateRef.current = {
      pointerDown: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      latestDx: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.pointerDown) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;

    if (!state.moved && Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
      state.moved = true;
      setIsDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    if (state.moved) {
      const rawNext = baseOffset + dx;
      const minOffset = -(INSTAGRAM_POSTS.length - 1) * step;
      let clampedDx = dx;
      if (rawNext > 0) {
        clampedDx = -baseOffset + rawNext * 0.32;
      } else if (rawNext < minOffset) {
        clampedDx = minOffset - baseOffset + (rawNext - minOffset) * 0.32;
      }
      state.latestDx = clampedDx;
      setDragDeltaX(clampedDx);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state.pointerDown) return;

    const wasMoved = state.moved;
    const finalDx = state.latestDx;
    state.pointerDown = false;
    state.moved = false;
    state.latestDx = 0;

    if (isDragging) {
      setIsDragging(false);
    }

    try {
      if (
        state.pointerId !== null &&
        e.currentTarget.hasPointerCapture(state.pointerId)
      ) {
        e.currentTarget.releasePointerCapture(state.pointerId);
      }
    } catch {
      // Ignore
    }

    if (wasMoved) {
      const snappedIndex = clampIndex(
        Math.round(-(baseOffset + finalDx) / step)
      );
      setActiveIndex(snappedIndex);
      setDragDeltaX(0);
    } else {
      setDragDeltaX(0);
      const targetEl = (e.target as HTMLElement).closest<HTMLElement>(
        '[data-post-index]'
      );
      if (targetEl) {
        const clickedIndex = Number(targetEl.dataset.postIndex);
        if (!Number.isNaN(clickedIndex) && clickedIndex !== activeIndex) {
          setActiveIndex(clampIndex(clickedIndex));
        }
      }
    }
  };

  return (
    <section
      id="instagram"
      data-nav-tone="light"
      aria-label="Conteúdos no Instagram da Analuiza Junto"
      className="w-full overflow-x-clip bg-[#F6F2E9] pt-2 pb-10 sm:pb-14 lg:pb-16"
    >
      <div className="site-container">
        <div
          data-nav-tone="light"
          className="relative flex w-full flex-col justify-between overflow-hidden rounded-[var(--section-radius)] bg-[#659EBA] px-5 py-7 sm:px-9 sm:py-9 lg:h-[calc(100svh-76px)] lg:min-h-[630px] lg:max-h-[880px] lg:px-14 lg:py-8 xl:px-20 xl:py-9"
        >
          {/* Fundo Aquático Fotográfico Estático */}
          {!bgImgFailed ? (
            <ResponsiveImage
              src="/assets/analuiza/paper.svg"
              sizes="100vw"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setBgImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#D1E0E4_0%,#B4CBD2_45%,#9EB8C1_75%,#7898A5_100%)]"
            />
          )}

          {/* Véu difuso sutil para harmonizar os reflexos e garantir contraste do texto marrom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(209,224,228,0.46)_0%,rgba(180,203,210,0.18)_48%,rgba(120,152,165,0.24)_100%)]"
          />

          {/* CABEÇALHO COMPACTO E HORIZONTAL */}
          <header className="relative z-20 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-[clamp(1.85rem,3.3vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#4B503F] text-balance">
                Cuidar também é{' '}
                <span className="italic">compartilhar conhecimento.</span>
              </h2>
              <p className="mt-2 max-w-[54ch] font-sans text-[13.5px] leading-[1.55] text-[#4B503F]/86 sm:text-[14.5px]">
                Reflexões, conversas e conteúdos de Analuiza Junto. Acompanhe a Sua Psi nos canais oficiais.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/65 bg-white/24 px-6 py-2.5 font-sans text-xs font-medium text-[#4B503F] backdrop-blur-md backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_12px_28px_-14px_rgba(32,52,64,0.32)] transition-all duration-200 ease-editorial hover:border-white/85 hover:bg-white/38 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B503F] sm:text-sm"
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Acompanhe meu Instagram</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </header>

          {/* CARROSSEL HORIZONTAL PASSANDO POR DENTRO DO CELULAR CENTRAL */}
          <div className="relative z-10 my-auto flex w-full flex-col items-center py-4 lg:py-2">
            <div
              role="region"
              aria-roledescription="carrossel"
              aria-label="Temas para explorar no Instagram"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              style={{
                height: sizing.cardH + 28,
              }}
              className={`relative -mx-5 w-[calc(100%+2.5rem)] select-none overflow-hidden touch-pan-y [mask-image:linear-gradient(to_right,transparent_0%,black_2%,black_98%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_2%,black_98%,transparent_100%)] sm:mx-0 sm:w-full sm:[mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(to_right,transparent_0%,black_6%,black_94%,transparent_100%)] ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Faixa Horizontal de Publicações */}
              <div
                className="absolute top-1/2 left-1/2 flex items-center"
                style={{
                  gap: sizing.gap,
                  marginLeft: -sizing.cardW / 2,
                  marginTop: -sizing.cardH / 2,
                  transform: `translate3d(${currentOffset}px, 0, 0)`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {INSTAGRAM_POSTS.map((post, idx) => {
                  const relX = idx * step + currentOffset;
                  const dist = Math.abs(relX) / step;
                  const scale = 1 - 0.13 * Math.min(dist, 1);
                  const opacity = 1 - 0.18 * Math.min(dist, 1);
                  const isCentered = idx === activeIndex && !isDragging;
                  const imgFailed = Boolean(cardImgErrors[post.id]);

                  return (
                    <article
                      key={post.id}
                      data-post-index={idx}
                      style={{
                        width: sizing.cardW,
                        height: sizing.cardH,
                        transform: `scale(${scale.toFixed(4)})`,
                        opacity: opacity.toFixed(3),
                        transition: isDragging
                          ? 'none'
                          : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease',
                      }}
                      className={`relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[26px] bg-[#F6F2E9] text-[#4B503F] ${
                        isCentered
                          ? 'shadow-none'
                          : 'shadow-[0_18px_38px_-18px_rgba(32,52,64,0.34)] ring-1 ring-[#4B503F]/8'
                      }`}
                    >
                      {/* Cabeçalho discreto estilo publicação do Instagram */}
                      <div className="flex items-center justify-between gap-2 px-3.5 pt-6 pb-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <div className="h-6 w-6 shrink-0 overflow-hidden rounded-full bg-[#E2EBED]">
                            {!avatarFailed ? (
                              <ResponsiveImage
                                src={DOCTOR_AVATAR}
                                sizes="36px"
                                alt="Analuiza Junto"
                                draggable={false}
                                referrerPolicy="no-referrer"
                                onError={() => setAvatarFailed(true)}
                                className="h-full w-full object-cover object-[50%_15%]"
                              />
                            ) : (
                              <div className="h-full w-full bg-[#659EBA]" />
                            )}
                          </div>
                          <span className="truncate font-sans text-[11px] font-medium text-[#4B503F]">
                            @psicologanaluiza
                          </span>
                        </div>

                        <span className="shrink-0 font-sans text-[10px] text-[#4B503F]/65">
                          {post.topic} · {post.postType}
                        </span>
                      </div>

                      {/* Fotografia / Capa da Publicação */}
                      <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#E2EBED]">
                        {!imgFailed ? (
                          <ResponsiveImage
                            src={post.coverImage}
                            sizes="280px"
                            alt={post.imageAlt}
                            draggable={false}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setCardImgErrors((prev) => ({
                                ...prev,
                                [post.id]: true,
                              }))
                            }
                            className={`h-full w-full object-cover ${
                              post.imagePosition ?? 'object-center'
                            }`}
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="h-full w-full bg-gradient-to-br from-[#E2EBED] to-[#659EBA]"
                          />
                        )}
                      </div>

                      {/* Legenda Enxuta + Link Original */}
                      <div className="px-3.5 pt-2.5 pb-4">
                        <h3 className="line-clamp-1 font-serif text-[14.5px] font-normal leading-[1.2] text-[#4B503F] xl:text-[15.5px]">
                          {post.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-[1.42] text-[#4B503F]/78">
                          {post.caption}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <a
                            href={post.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={idx === activeIndex ? 0 : -1}
                            onClick={(ev) => {
                              if (idx !== activeIndex) {
                                ev.preventDefault();
                                setActiveIndex(idx);
                              }
                            }}
                            className="inline-flex items-center gap-1 font-sans text-[10.5px] font-medium text-[#4B503F] transition-opacity hover:opacity-70"
                          >
                            <span>Ver publicação</span>
                            <ArrowUpRight
                              className="h-3 w-3 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* MOLDURA FIXA DO SMARTPHONE NO CENTRO DO CARROSSEL */}
              <div
                aria-hidden="true"
                style={{
                  width: sizing.cardW + 18,
                  height: sizing.cardH + 18,
                }}
                className="pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-[34px] border-[9px] border-[#454A39] shadow-[0_28px_64px_-18px_rgba(24,42,54,0.48),inset_0_0_0_1px_rgba(245,241,235,0.22)] ring-1 ring-[#F6F2E9]/40 sm:rounded-[36px] sm:border-[10px]"
              >
                {/* Alto-falante discreto na borda superior interna */}
                <div className="absolute top-[5px] left-1/2 h-[12px] w-[62px] -translate-x-1/2 rounded-full bg-[#303329]" />
                {/* Barra discreta na base interna */}
                <div className="absolute bottom-[5px] left-1/2 h-[3px] w-[68px] -translate-x-1/2 rounded-full bg-[#4B503F]/22" />
              </div>
            </div>
          </div>

          {/* CONTROLES DISCRETOS DE NAVEGAÇÃO DO CARROSSEL */}
          <div className="relative z-20 flex items-center justify-between gap-4 pt-1">
            <p className="hidden font-sans text-xs text-[#4B503F]/75 sm:block">
              Explore os temas e acesse o perfil oficial
            </p>

            <div className="mx-auto flex items-center gap-3 sm:mx-0">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={activeIndex === 0}
                aria-label="Tema anterior"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4B503F]/22 bg-[#F6F2E9]/75 text-[#4B503F] backdrop-blur-sm transition-colors hover:bg-[#F6F2E9] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span className="min-w-[44px] text-center font-sans text-xs tabular-nums text-[#4B503F]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(INSTAGRAM_POSTS.length).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={activeIndex === INSTAGRAM_POSTS.length - 1}
                aria-label="Próximo tema"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4B503F]/22 bg-[#F6F2E9]/75 text-[#4B503F] backdrop-blur-sm transition-colors hover:bg-[#F6F2E9] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={activePost.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 whitespace-nowrap font-sans text-xs font-medium text-[#4B503F] underline-offset-4 hover:underline md:inline-flex md:pl-2"
              >
                <span>Abrir no Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
