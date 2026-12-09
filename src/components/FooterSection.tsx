import { ResponsiveImage } from './ResponsiveImage';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CLINIC_LOCATION,
  CLINIC_WHATSAPP_NUMBER,
  buildClinicDirectionsUrl,
} from '../config/contact';
import { FOOTER_ORBIT_ITEMS, FooterOrbitItem } from '../data/footerOrbit';
import { BotanicalMark } from './BotanicalMark';
import type { LegalDocumentType } from './LegalDocumentModal';

const LegalDocumentModal = lazy(() =>
  import('./LegalDocumentModal').then(module => ({
    default: module.LegalDocumentModal,
  }))
);

const INSTAGRAM_URL = 'https://www.instagram.com/psicologanaluiza/';
const WHATSAPP_DIRECT_URL = `https://wa.me/${CLINIC_WHATSAPP_NUMBER.replace(/\D/g, '')}`;

const NAVIGATION_LINKS = [
  { label: 'Sobre Analuiza', href: '#sobre-analuiza' },
  { label: 'Áreas de atuação', href: '#sobre' },
  { label: 'Acompanhamento psicológico', href: '#acompanhamento' },
  { label: 'Conheça a JUNTO', href: '#guia' },
  { label: 'Perguntas frequentes', href: '#duvidas' },
  { label: 'Agendamento', href: '#agendar' },
] as const;

function OrbitCard({
  item,
  angleDeg,
  failed,
  onError,
}: {
  item: FooterOrbitItem;
  angleDeg: number;
  failed: boolean;
  onError: () => void;
}) {
  return (
    <div
      className="absolute top-1/2 left-1/2"
      style={{
        transform: `translate(-50%, -50%) rotate(${angleDeg.toFixed(2)}deg) translateY(calc(-1 * var(--footer-orbit-radius))) rotate(${item.tiltDeg}deg)`,
      }}
    >
      {item.kind === 'guide-cover' ? (
        <div
          aria-label={item.alt}
          className="flex h-[50px] w-[40px] flex-col justify-between overflow-hidden rounded-[8px] border border-[#E3D8C8]/35 bg-gradient-to-br from-[#EEE8DE] via-[#EEE8DE] to-[#E3D8C8] p-1 text-left text-[#5F6251] shadow-[0_14px_30px_-12px_rgba(0,0,0,0.65)] sm:h-[94px] sm:w-[76px] sm:rounded-[12px] sm:p-2 lg:h-[108px] lg:w-[86px] xl:h-[118px] xl:w-[94px]"
        >
          <BotanicalMark className="h-2 w-2 text-[#5F6251] sm:h-3 sm:w-3" />
          <div>
            <p className="font-serif text-[5.5px] font-medium leading-[1.06] tracking-[-0.01em] text-[#5F6251] sm:text-[9px] lg:text-[10px]">
              JUNTO
              <span className="block italic text-[#5F6251]">com você</span>
            </p>
            <p className="mt-1 hidden font-sans text-[6px] tracking-[0.04em] text-[#5F6251] sm:block">
              Analuiza Junto
            </p>
          </div>
        </div>
      ) : (
        <div className="h-[50px] w-[40px] overflow-hidden rounded-[8px] bg-[#303329] ring-1 ring-[#F6F2E9]/14 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.65)] sm:h-[94px] sm:w-[76px] sm:rounded-[12px] lg:h-[108px] lg:w-[86px] xl:h-[118px] xl:w-[94px]">
          {!failed && item.src ? (
            <ResponsiveImage
              src={item.src}
              sizes="(max-width: 639px) 50px, 100px"
              alt={item.alt}
              loading="lazy"
              decoding="async"
              draggable={false}
              referrerPolicy="no-referrer"
              onError={onError}
              className={`h-full w-full object-cover brightness-[0.94] contrast-[1.02] ${
                item.objectPosition || 'object-center'
              }`}
            />
          ) : (
            <div
              aria-hidden="true"
              className="h-full w-full bg-gradient-to-br from-[#4B503F] via-[#303329] to-[#303329]"
            />
          )}
        </div>
      )}
    </div>
  );
}

export function FooterSection() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isOffscreen, setIsOffscreen] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocumentType>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsOffscreen(!entry.isIntersecting);
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionsUrl = buildClinicDirectionsUrl();
  const totalOrbitItems = FOOTER_ORBIT_ITEMS.length;
  const mobileOrbitItems = FOOTER_ORBIT_ITEMS.filter(
    (item) => item.showOnMobile
  );

  return (
    <>
      <footer
        id="rodape"
        ref={footerRef}
        data-nav-tone="dark"
        aria-label="Rodapé Analuiza Junto"
        className="relative z-20 w-full overflow-x-clip rounded-t-[clamp(30px,3.6vw,56px)] bg-[#303329] text-[#F6F2E9] shadow-[0_-28px_72px_-18px_rgba(12,7,4,0.48)]"
      >
        {/* Brilho atmosférico sutil na borda superior arredondada */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D1904A]/28 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_50%_22%,rgba(197,161,129,0.08)_0%,rgba(48,32,25,0.14)_40%,rgba(33,22,17,0)_76%)]"
        />

        <div className="site-container relative z-10">
          {/* BLOCO 01 — COMPOSIÇÃO CIRCULAR DE FOTOGRAFIAS + CHAMADA CENTRAL ESTÁTICA */}
          <div className="footer-orbit-stage relative -mx-[var(--site-gutter)] flex h-[390px] w-screen max-w-none items-center justify-center pt-8 pb-6 sm:mx-auto sm:h-[620px] sm:w-full sm:max-w-[1160px] sm:pt-14 sm:pb-12 lg:h-[710px] lg:pt-16 lg:pb-14 xl:h-[770px]">
            {/* Anel orbital mobile (10 fotografias equidistantes) */}
            <div
              aria-hidden="true"
              data-paused={isOffscreen ? 'true' : 'false'}
              className="footer-orbit-ring pointer-events-none absolute inset-0 sm:hidden"
            >
              {mobileOrbitItems.map((item, index) => {
                const angleDeg = (index / mobileOrbitItems.length) * 360;
                return (
                  <OrbitCard
                    key={`mobile-${item.id}`}
                    item={item}
                    angleDeg={angleDeg}
                    failed={Boolean(failedPhotos[item.id])}
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [item.id]: true }))
                    }
                  />
                );
              })}
            </div>

            {/* Anel orbital tablet e desktop (14 fotografias equidistantes) */}
            <div
              aria-hidden="true"
              data-paused={isOffscreen ? 'true' : 'false'}
              className="footer-orbit-ring pointer-events-none absolute inset-0 hidden sm:block"
            >
              {FOOTER_ORBIT_ITEMS.map((item, index) => {
                const angleDeg = (index / totalOrbitItems) * 360;
                return (
                  <OrbitCard
                    key={item.id}
                    item={item}
                    angleDeg={angleDeg}
                    failed={Boolean(failedPhotos[item.id])}
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [item.id]: true }))
                    }
                  />
                );
              })}
            </div>

            {/* Conteúdo central completamente estático */}
            <div className="relative z-10 flex max-w-[164px] flex-col items-center text-center sm:max-w-[360px] lg:max-w-[410px]">
              <h2 className="font-serif text-[1.32rem] font-normal leading-[1.08] tracking-[-0.018em] text-[#F6F2E9] text-balance min-[390px]:text-[1.48rem] sm:text-[clamp(1.75rem,3.6vw,3.35rem)]">
                A sua história merece
                <span className="block">
                  um olhar{' '}
                  <span className="italic text-[#D8C9B4]">especial</span>.
                </span>
              </h2>

              <p className="mt-2 max-w-[24ch] font-sans text-[11px] leading-[1.45] text-[#EEE8DE] sm:mt-4 sm:max-w-[30ch] sm:text-[15px] sm:leading-[1.6]">
                Seu próximo passo começa com cuidado.
              </p>

              <div className="mt-3.5 sm:mt-7">
                <a
                  href="#agendar"
                  className="group relative inline-flex min-h-[36px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#F6F2E9] px-4 py-1.5 font-sans text-[11.5px] font-medium text-[#303329] transition-colors duration-200 ease-editorial after:absolute after:-inset-1.5 after:content-[''] hover:bg-[#EEE8DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] sm:min-h-[48px] sm:gap-2 sm:px-7 sm:py-3 sm:text-[14px] sm:after:hidden"
                >
                  <span>Agendar consulta</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* BLOCO 02 — INFORMAÇÕES INSTITUCIONAIS EM 4 COLUNAS */}
          <div className="border-t border-[#F6F2E9]/10 pt-12 pb-10 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14">
            <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-12">
              {/* Coluna 01 — Identidade profissional */}
              <div className="min-w-0">
                <p className="font-serif text-[22px] font-normal leading-tight tracking-[-0.01em] text-[#F6F2E9]">
                  Analuiza Junto
                </p>
                <p className="mt-1.5 font-sans text-[11px] font-medium tracking-[0.16em] text-[#EEE8DE]">
                  PSICÓLOGA
                </p>
                <p className="mt-2 font-sans text-[12.5px] tracking-[0.02em] text-[#EEE8DE] tabular-nums">
                  CRP 03/27799
                </p>
                <p className="mt-4 max-w-[30ch] font-sans text-[13.5px] leading-[1.68] text-[#EEE8DE]/88">
                  Psicoterapia com escuta cuidadosa, vínculo e respeito à sua história.
                </p>
              </div>

              {/* Coluna 02 — Contato */}
              <div className="min-w-0">
                <h3 className="font-serif text-[16px] font-normal text-[#F6F2E9]">
                  Contato
                </h3>
                <ul className="mt-4 space-y-2.5 font-sans text-[13.5px] text-[#EEE8DE]">
                  <li>
                    <a
                      href={WHATSAPP_DIRECT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F6F2E9]"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#EEE8DE]" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F6F2E9]"
                    >
                      <span>Instagram — @psicologanaluiza</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#EEE8DE]" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="#agendar"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F6F2E9]"
                    >
                      <span>Agendar consulta</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Coluna 03 — Atendimento */}
              <div className="min-w-0">
                <h3 className="font-serif text-[16px] font-normal text-[#F6F2E9]">
                  Atendimento
                </h3>
                <div className="mt-4 space-y-1.5 font-sans text-[13.5px] leading-[1.6] text-[#EEE8DE]">
                  <p className="text-[#F6F2E9]/92">Psicologia · Online e presencial</p>
                  <p>{CLINIC_LOCATION.addressLine1}</p>
                  <p className="text-[12.5px] text-[#EEE8DE]/80">
                    {CLINIC_LOCATION.addressLine2}
                  </p>
                </div>

                <ul className="mt-4 space-y-2 font-sans text-[13px] text-[#EEE8DE]">
                  <li>
                    <a
                      href="#consultorio-topo"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F6F2E9]"
                    >
                      <span>Ver informações de atendimento</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#F6F2E9]"
                    >
                      <span>Confirmar endereço com a equipe</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Coluna 04 — Navegação */}
              <div className="min-w-0">
                <h3 className="font-serif text-[16px] font-normal text-[#F6F2E9]">
                  Explore o site
                </h3>
                <nav aria-label="Navegação do rodapé" className="mt-4">
                  <ul className="space-y-2.5 font-sans text-[13.5px] text-[#EEE8DE]">
                    {NAVIGATION_LINKS.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="inline-block transition-colors duration-150 hover:text-[#F6F2E9]"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </div>

          {/* BLOCO 03 — ASSINATURA CALIGRÁFICA EM GRANDES DIMENSÕES (MARCA-D'ÁGUA INTEGRADA) */}
          <div
            aria-hidden="true"
            className="select-none overflow-hidden px-2 py-4 text-center sm:px-0 sm:py-6 lg:py-8"
          >
            <p aria-hidden="true" className="footer-signature-script mx-auto max-w-full whitespace-nowrap text-[clamp(1.85rem,10.2vw,3.35rem)] font-normal leading-[1.3] tracking-[0.01em] text-[#EEE8DE]/65 sm:text-[clamp(3.35rem,11.6vw,10.6rem)] sm:leading-[1.12] sm:text-[#EEE8DE]/65">
              Analuiza Junto
            </p>
          </div>

          {/* BLOCO 04 — INFORMAÇÕES LEGAIS DISCRETAS */}
          <div className="border-t border-[#F6F2E9]/10 py-6 sm:py-7">
            <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 text-[12px] leading-[1.6] text-[#EEE8DE]/78 lg:flex-row lg:items-end lg:gap-8">
              <div className="space-y-1.5">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#EEE8DE]/90">
                  <span>© 2026 Analuiza Junto. Todos os direitos reservados.</span>
                  <span aria-hidden="true" className="text-[#EEE8DE]/45">
                    ·
                  </span>
                  <span className="tabular-nums">CRP 03/27799</span>
                </p>

                <p className="max-w-[74ch] text-[11.5px] text-[#EEE8DE]/80">
                  O conteúdo deste site possui caráter informativo e não
                  substitui uma avaliação psicológica individualizada.
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11.5px]">
                  <button
                    type="button"
                    onClick={() => setActiveLegalDoc('privacy')}
                    className="text-[#EEE8DE]/80 underline decoration-[#D1904A]/30 underline-offset-4 transition-colors hover:text-[#F6F2E9] cursor-pointer"
                  >
                    Política de Privacidade
                  </button>
                  <span aria-hidden="true" className="text-[#EEE8DE]/40">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveLegalDoc('terms')}
                    className="text-[#EEE8DE]/80 underline decoration-[#D1904A]/30 underline-offset-4 transition-colors hover:text-[#F6F2E9] cursor-pointer"
                  >
                    Termos de Uso
                  </button>
                </div>
              </div>

              <p className="shrink-0 whitespace-nowrap font-sans text-[12px] text-[#EEE8DE]/82">
                JUNTO · Psicologia.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {activeLegalDoc && (
        <Suspense fallback={
          <div role="status" className="fixed inset-0 z-50 flex items-center justify-center bg-[#303329]/60 text-white">
            Carregando documento…
          </div>
        }>
          <LegalDocumentModal
            activeDoc={activeLegalDoc}
            onClose={() => setActiveLegalDoc(null)}
          />
        </Suspense>
      )}
    </>
  );
}
