import { ResponsiveImage } from './ResponsiveImage';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { InteractiveGuideBook } from './InteractiveGuideBook';
import { FAMILY_MATERIALS } from '../config/doctor';

const GUIDE_CHECKOUT_URL = 'https://wa.me/5571982987474';

const IMAGES = {
  skinLight: '/assets/analuiza/evento.webp',
  morningRitual: '/assets/analuiza/profissional.webp',
  showcaseSurface: '/assets/analuiza/paper.svg',
};

export function HolisticGuideSection() {
  const [imgErrors, setImgErrors] = useState<
    Record<'skinLight' | 'morningRitual' | 'showcaseSurface', boolean>
  >({
    skinLight: false,
    morningRitual: false,
    showcaseSurface: false,
  });

  return (
    <section
      id="guia"
      data-nav-tone="light"
      aria-label="Conheça a JUNTO"
      className="w-full overflow-x-clip bg-[#F6F2E9] pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pt-6 lg:pb-24"
    >
      <div className="site-container">
        {/* PARTE 01 — INTRODUÇÃO CONCEITUAL (COM FUNDO BEGE SUAVE E PONTAS ARREDONDADAS) */}
        <div className="w-full min-w-0 overflow-hidden rounded-[var(--section-radius)] bg-[#EAE3D8] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-20">
          <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 xl:gap-20">
            {/* Bloco Tipográfico Sereno */}
            <div className="min-w-0 max-w-xl">
              <h2 className="font-serif text-[clamp(2.35rem,4.3vw,4.15rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#303329] text-balance">
                O cuidado também{' '}
                <span className="italic text-[#5F6251]">começa com você.</span>
              </h2>

              <p className="mt-7 font-serif text-[clamp(1.25rem,1.8vw,1.65rem)] font-normal leading-[1.38] text-[#4B503F] text-balance">
                A terapia começa com o que você está vivendo.
              </p>

              <p className="mt-5 max-w-[44ch] font-sans text-[15px] leading-[1.75] text-[#5F6251] sm:text-base">
                É um espaço para olhar para a sua história, reconhecer o que precisa de atenção e construir caminhos possíveis, com cuidado e clareza.
              </p>
            </div>

            {/* Díptico Fotográfico Editorial Estático */}
            <div className="grid min-w-0 grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="group col-span-7 min-w-0 overflow-hidden rounded-[var(--section-radius)] bg-[#EEE8DE]">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  {!imgErrors.skinLight ? (
                    <ResponsiveImage
                      src={IMAGES.skinLight}
                      alt="Analuiza Junto em evento profissional — Instagram oficial"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, skinLight: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-gradient-to-br from-[#D8C9B4] to-[#D8C9B4]"
                    />
                  )}
                </div>
              </div>

              <div className="group col-span-5 min-w-0 overflow-hidden rounded-[var(--section-radius)] bg-[#EEE8DE]">
                <div className="aspect-[4/4.6] w-full overflow-hidden">
                  {!imgErrors.morningRitual ? (
                    <ResponsiveImage
                      src={IMAGES.morningRitual}
                      alt="Retrato oficial da Analuiza Junto"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          morningRitual: true,
                        }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-gradient-to-br from-[#EEE8DE] to-[#D8C9B4]"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PARTE 02 — APRESENTAÇÃO DO GUIA DIGITAL (COM PRÉVIA INTERATIVA DO LIVRO) */}
        <div className="mt-10 w-full min-w-0 overflow-hidden rounded-[var(--section-radius)] bg-[#EAE3D8] sm:mt-14 lg:mt-16">
          <div className="grid w-full min-w-0 items-stretch lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)]">
            {/* Coluna Visual: Showcase Editorial com Livro Interativo */}
            <div className="group relative flex min-h-[440px] min-w-0 items-center justify-center overflow-hidden bg-[#E3D8C8] px-4 py-12 sm:min-h-[540px] sm:px-8 sm:py-16 lg:min-h-[600px]">
              {!imgErrors.showcaseSurface ? (
                <ResponsiveImage
                  src={IMAGES.showcaseSurface}
                  alt="Textura decorativa com linhas que se conectam"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, showcaseSurface: true }))
                  }
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-editorial group-hover:scale-[1.015]"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#EEE8DE] to-[#E3D8C8]"
                />
              )}

              {/* Véu luminoso suave para integrar e dar respiro ao objeto do guia */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(246,242,233,0.34)_0%,rgba(232,218,200,0.52)_100%)]"
              />

              <InteractiveGuideBook />
            </div>

            {/* Coluna Editorial: Apresentação do Produto */}
            <div className="flex min-w-0 flex-col justify-center px-6 py-12 sm:px-12 sm:py-16 lg:px-12 xl:px-18">
              <p className="font-sans text-[13px] font-normal text-[#5F6251]">
                JUNTO · Analuiza Junto
              </p>

              <h3 className="mt-3 font-serif text-[clamp(2.1rem,3.4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#303329] text-balance">
                JUNTO, com você
              </h3>

              <p className="mt-3 font-serif text-[clamp(1.15rem,1.45vw,1.38rem)] font-normal italic leading-[1.38] text-[#4B503F] text-balance">
                Escuta, vínculo e caminhos possíveis
              </p>

              <p className="mt-6 max-w-[44ch] font-sans text-[15px] leading-[1.72] text-[#4B503F] sm:text-base">
                Além do trabalho clínico, Analuiza é escritora, ministra palestras e realiza mentorias para psicólogas. Conheça sua atuação e converse sobre o que você procura.
              </p>

              <p className="mt-6 border-t border-[#303329]/10 pt-5 font-sans text-[13px] leading-[1.6] text-[#5F6251]">
                Folheie a apresentação da JUNTO e conheça as possibilidades de cuidado.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#303329]/10 pt-5">
                {FAMILY_MATERIALS.map(material => <li key={material.url}>
                  <a href={material.url} className="font-serif text-lg text-[#4B503F] underline decoration-[#D1904A] underline-offset-4">{material.title}</a>
                  <p className="mt-1 text-sm leading-relaxed text-[#5F6251]">{material.description}</p>
                </li>)}
              </ul>
              <div className="mt-8">
                <a
                  href={GUIDE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-[#303329] px-7 py-3.5 font-sans text-sm font-medium text-[#F6F2E9] transition-colors duration-200 ease-editorial hover:bg-[#4B503F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#303329]"
                >
                  <span>Conversar com a JUNTO</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 ease-editorial group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
