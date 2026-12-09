import { ResponsiveImage } from './ResponsiveImage';
import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';

interface EditorialSectionProps {
  onOpenBooking: (treatmentLabel?: string) => void;
}

interface FlipBlockConfig {
  id: string;
  orderMobileClass: string;
  variant: 'photo' | 'cream';
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  frontTitle: string;
  frontTitleItalicWord?: string;
  frontHint: string;
  backTitle: string;
  backDescription: string;
  backTheme: 'espresso' | 'umber' | 'sand';
  bookingValue: string;
}

const FLIPPABLE_BLOCKS: FlipBlockConfig[] = [
  {
    "id": "individual",
    "orderMobileClass": "order-2 md:order-none",
    "variant": "photo",
    "frontTitle": "Psicoterapia individual",
    "frontHint": "Clique para conhecer",
    "backTitle": "Psicoterapia individual",
    "backDescription": "Um espaço para olhar para a sua história, reconhecer o que precisa de atenção e construir caminhos possíveis.",
    "backTheme": "espresso",
    "bookingValue": "Psicoterapia individual",
    "imageSrc": "/assets/analuiza/profissional.webp",
    "imageAlt": "Analuiza Junto de blazer e óculos — fotografia do Instagram oficial",
    "imagePosition": "object-[50%_20%]"
  },
  {
    "id": "casal",
    "orderMobileClass": "order-5 md:order-none",
    "variant": "photo",
    "frontTitle": "Psicoterapia de casal",
    "frontHint": "Clique para conhecer",
    "backTitle": "Psicoterapia de casal",
    "backDescription": "Acompanhamento que considera a história, o contexto e os objetivos trazidos pelo casal.",
    "backTheme": "umber",
    "bookingValue": "Psicoterapia de casal",
    "imageSrc": "/assets/analuiza/evento.webp",
    "imageAlt": "Analuiza Junto em evento profissional — Instagram oficial",
    "imagePosition": "object-[50%_20%]"
  },
  {
    "id": "familiar",
    "orderMobileClass": "order-3 md:order-none",
    "variant": "photo",
    "frontTitle": "Psicoterapia familiar",
    "frontHint": "Clique para conhecer",
    "backTitle": "Psicoterapia familiar",
    "backDescription": "Um espaço de cuidado que considera a singularidade e o contexto de cada família.",
    "backTheme": "espresso",
    "bookingValue": "Psicoterapia familiar",
    "imageSrc": "/assets/analuiza/profissional.webp",
    "imageAlt": "Analuiza Junto de blazer e óculos — fotografia do Instagram oficial",
    "imagePosition": "object-[50%_20%]"
  },
  {
    "id": "grupo",
    "orderMobileClass": "order-4 md:order-none",
    "variant": "cream",
    "frontTitle": "Psicoterapia em grupo",
    "frontHint": "Clique para conhecer",
    "backTitle": "Psicoterapia em grupo",
    "backDescription": "Conheça as possibilidades e a disponibilidade de psicoterapia em grupo diretamente com a JUNTO.",
    "backTheme": "sand",
    "bookingValue": "Psicoterapia em grupo"
  },
  {
    "id": "parental",
    "orderMobileClass": "order-6 md:order-none",
    "variant": "photo",
    "frontTitle": "Orientação parental",
    "frontHint": "Clique para conhecer",
    "backTitle": "Orientação parental",
    "backDescription": "Orientação para pais, com espaço para conversar sobre o contexto e as necessidades da família.",
    "backTheme": "umber",
    "bookingValue": "Orientação parental",
    "imageSrc": "/assets/analuiza/profissional.webp",
    "imageAlt": "Analuiza Junto de blazer e óculos — fotografia do Instagram oficial",
    "imagePosition": "object-[50%_20%]"
  }
];

interface FlipBlockCardProps {
  block: FlipBlockConfig;
  isFlipped: boolean;
  onToggle: () => void;
  onOpenBooking: (treatmentLabel: string) => void;
}

function FlipBlockCard({
  block,
  isFlipped,
  onToggle,
  onOpenBooking,
}: FlipBlockCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const frontRef = useRef<HTMLDivElement>(null);
  const returnRef = useRef<HTMLButtonElement>(null);
  const previousFlipped = useRef(isFlipped);
  const visibleFrontTitle = [block.frontTitle, block.frontTitleItalicWord]
    .filter(Boolean)
    .join(' ');

  useEffect(() => {
    if (previousFlipped.current === isFlipped) return;
    previousFlipped.current = isFlipped;
    const target = isFlipped ? returnRef.current : frontRef.current;
    target?.focus({ preventScroll: true });
  }, [isFlipped]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle();
    }
  };

  const isSandBack = block.backTheme === 'sand';
  const backBgClass =
    block.backTheme === 'espresso'
      ? 'bg-[#303329] text-[#F6F2E9]'
      : block.backTheme === 'umber'
      ? 'bg-[#303329] text-[#F6F2E9]'
      : 'bg-[#EEE8DE] text-[#303329]';

  const navToneFront = block.variant === 'cream' ? 'light' : 'dark';
  const navToneBack = isSandBack ? 'light' : 'dark';

  return (
    <div
      data-nav-tone={isFlipped ? navToneBack : navToneFront}
      className={`flip-perspective relative h-[320px] w-full sm:h-[400px] lg:h-[450px] xl:h-[470px] ${block.orderMobileClass}`}
    >
      <div
        data-flipped={isFlipped ? 'true' : 'false'}
        className="flip-card-inner group"
      >
        {/* FRONT FACE */}
        <div
          ref={frontRef}
          role="button"
          tabIndex={isFlipped ? -1 : 0}
          aria-label={`${visibleFrontTitle} ${block.frontHint}`}
          aria-expanded={isFlipped}
          onClick={onToggle}
          onKeyDown={handleKeyDown}
          aria-hidden={isFlipped}
          className="flip-card-face cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#5F6251]"
        >
          {block.variant === 'photo' ? (
            <>
              {!imageFailed && block.imageSrc ? (
                <ResponsiveImage
                  src={block.imageSrc}
                  sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 33vw"
                  alt={block.imageAlt || block.frontTitle}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03] ${
                    block.imagePosition || 'object-center'
                  }`}
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="h-full w-full bg-gradient-to-br from-[#5F6251] via-[#4B503F] to-[#303329]"
                />
              )}

              {/* Subtle top scrim for navbar legibility + bottom scrim for crisp white typography */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#303329]/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#303329]/72 via-[#303329]/28 to-transparent"
              />

              {/* Front Overlay Copy (bottom-left matching reference) */}
              <div className="absolute inset-x-0 bottom-0 p-4 text-[#F6F2E9] sm:p-7 lg:p-9">
                <h3 className="font-serif text-[clamp(1.35rem,2.3vw,2.15rem)] font-normal leading-[1.1] tracking-[-0.01em]">
                  {block.frontTitle}
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-normal text-[#F6F2E9]/88 transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[13px]">
                  <span>{block.frontHint}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                </p>
              </div>
            </>
          ) : (
            /* Bloco 5 Front: Warm Cream / Soft Beige Editorial Surface */
            <div className="relative flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_52%_44%,#FCF6EF_0%,#F4E8D9_72%,#EAD8C4_100%)] p-5 text-[#303329] sm:p-9 lg:p-12 xl:p-14">
              <div aria-hidden="true" className="h-2" />

              <div className="my-auto w-full max-w-[92%] sm:max-w-[88%] lg:max-w-[20ch]">
                <h3 className="font-serif text-[clamp(1.35rem,2.65vw,2.6rem)] font-normal leading-[1.12] tracking-[-0.015em] text-[#303329] text-balance">
                  {block.frontTitle}{' '}
                  {block.frontTitleItalicWord && (
                    <span className="italic">{block.frontTitleItalicWord}</span>
                  )}
                </h3>
              </div>

              <p className="inline-flex items-center gap-1 text-[11px] font-normal text-[#5F6251] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-[13px]">
                <span>{block.frontHint}</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </p>
            </div>
          )}
        </div>

        {/* BACK FACE */}
        <div
          aria-hidden={!isFlipped}
          className={`flip-card-face flip-card-back flex flex-col justify-between p-5 sm:p-8 lg:p-10 ${backBgClass}`}
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-[clamp(1.25rem,2.1vw,1.85rem)] font-normal leading-[1.15] tracking-[-0.01em]">
              {block.backTitle}
            </h3>

            <button
              ref={returnRef}
              type="button"
              tabIndex={isFlipped ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                onToggle();
              }}
              aria-label={`Voltar para a frente de ${block.backTitle}`}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                isSandBack
                  ? 'border-[#303329]/20 text-[#303329]/75 hover:bg-[#303329]/10 hover:text-[#303329]'
                  : 'border-[#F6F2E9]/25 text-[#F6F2E9]/80 hover:bg-white/12 hover:text-[#F6F2E9]'
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <p
            className={`my-auto max-w-[42ch] text-xs leading-[1.6] sm:text-sm lg:text-[15px] ${
              isSandBack ? 'text-[#4B503F]' : 'text-[#EEE8DE]'
            }`}
          >
            {block.backDescription}
          </p>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              tabIndex={isFlipped ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation();
                onOpenBooking(block.bookingValue);
              }}
              className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                isSandBack
                  ? 'bg-[#303329] text-[#F6F2E9] hover:bg-[#4B503F]'
                  : 'bg-[#F6F2E9] text-[#303329] hover:bg-[#EEE8DE]'
              }`}
            >
              <span>Conversar sobre atendimento</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EditorialSection({ onOpenBooking }: EditorialSectionProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleBlock = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="sobre"
      aria-label="Cuidado que considera a sua história"
      className="site-container pb-10 sm:pb-12 lg:pb-16"
    >
      {/* Aligned 6-block editorial mosaic: rounded only on the 4 outer corners, zero internal gaps */}
      <div className="isolate grid w-full grid-cols-1 gap-0 sm:grid-cols-2 overflow-hidden rounded-[var(--section-radius)] md:grid-cols-3">
        {/* BLOCO 1 — Superior Esquerdo (Estático / Institucional) */}
        <div
          data-nav-tone="dark"
          className="order-1 relative flex h-[320px] w-full flex-col justify-center bg-[linear-gradient(158deg,#6D5441_0%,#B2957D_25%,#EAD9C7_58%,#F7EDE2_100%)] p-5 text-[#303329] sm:h-[400px] sm:p-9 md:order-none lg:h-[450px] lg:p-12 xl:h-[470px] xl:p-14"
        >
          <div className="mt-6 w-full max-w-[92%] sm:max-w-[88%] lg:max-w-[22ch]">
            <h2 className="font-serif text-[clamp(1.35rem,2.75vw,2.7rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#303329] text-balance">
              Cuidado que considera a sua história
            </h2>
            <p className="mt-3 font-sans text-[11px] font-normal tracking-[0.01em] text-[#5F6251] sm:mt-4 sm:text-[13px] lg:text-sm">
              Psicoterapia • Escuta • Vínculo
            </p>
          </div>
        </div>

        {/* BLOCOS 2, 3, 4, 5, 6 — Interativos com Flip 3D no eixo Y */}
        {FLIPPABLE_BLOCKS.map((block) => (
          <FlipBlockCard
            key={block.id}
            block={block}
            isFlipped={Boolean(flippedIds[block.id])}
            onToggle={() => toggleBlock(block.id)}
            onOpenBooking={(topic) => onOpenBooking(topic)}
          />
        ))}
      </div>
    </section>
  );
}
