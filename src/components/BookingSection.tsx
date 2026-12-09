import { ResponsiveImage } from './ResponsiveImage';
import { FormEvent, useState } from 'react';
import { AlertCircle, ArrowUpRight, Check } from 'lucide-react';
import {
  BOOKING_CARE_AREAS,
  BOOKING_PERIODS,
  BookingCareArea,
  BookingPeriod,
  buildBookingWhatsAppUrl,
  formatBrazilianPhone,
  isValidBrazilianPhone,
} from '../config/contact';

const DOCTOR_PORTRAIT = '/assets/analuiza/profissional.webp';

interface FieldErrors {
  name?: string;
  whatsapp?: string;
  careArea?: string;
  period?: string;
}

export function BookingSection() {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [careArea, setCareArea] = useState<BookingCareArea | ''>('');
  const [period, setPeriod] = useState<BookingPeriod | ''>('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handlePhoneChange = (value: string) => {
    setWhatsapp(formatBrazilianPhone(value));
    if (errors.whatsapp) {
      setErrors((prev) => ({ ...prev, whatsapp: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    if (errors.name) {
      setErrors((prev) => ({ ...prev, name: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSelectCareArea = (option: BookingCareArea) => {
    setCareArea(option);
    if (errors.careArea) {
      setErrors((prev) => ({ ...prev, careArea: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSelectPeriod = (option: BookingPeriod) => {
    setPeriod(option);
    if (errors.period) {
      setErrors((prev) => ({ ...prev, period: undefined }));
    }
    if (submittedUrl) setSubmittedUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FieldErrors = {};
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Informe como podemos chamar você.';
    }

    if (!isValidBrazilianPhone(whatsapp)) {
      nextErrors.whatsapp = 'Informe um WhatsApp válido com DDD.';
    }

    if (!careArea) {
      nextErrors.careArea = 'Selecione uma opção para continuarmos.';
    }

    if (!period) {
      nextErrors.period = 'Escolha a sua preferência de período.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});

    const whatsappUrl = buildBookingWhatsAppUrl({
      name: trimmedName,
      phone: whatsapp,
      careArea: careArea as BookingCareArea,
      period: period as BookingPeriod,
    });

    setSubmittedUrl(whatsappUrl);

    // The prepared link opens only when the visitor chooses to continue.
  };

  return (
    <section
      id="agendar"
      data-nav-tone="light"
      aria-labelledby="booking-section-title"
      className="relative w-full overflow-x-clip bg-[#F6F2E9] pt-1 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="site-container">
        {/* Container principal em marrom espresso profundo com arredondamento exclusivo nas extremidades externas */}
        <div
          data-nav-tone="dark"
          className="relative flex w-full items-center overflow-hidden rounded-[var(--section-radius)] bg-[#5F6251] text-[#F6F2E9] lg:min-h-[min(calc(100svh-104px),760px)]"
        >
          {/* Profundidade tonal quente e sutil sobre o espresso */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_14%_16%,rgba(185,154,127,0.12)_0%,rgba(56,37,28,0.18)_38%,rgba(34,21,16,0.45)_100%)]"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1380px] items-center gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 lg:px-14 lg:py-10 xl:gap-16 xl:px-16 xl:py-11">
            {/* LADO ESQUERDO — Copy editorial + Fotografia da psicóloga + Identificação profissional */}
            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <h2
                  id="booking-section-title"
                  className="max-w-[13ch] font-serif text-[clamp(2.2rem,3.65vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.018em] text-[#F6F2E9] text-balance"
                >
                  O primeiro passo é{' '}
                  <span className="italic text-[#EEE8DE]">cuidar de você.</span>
                </h2>

                <p className="mt-4 max-w-[44ch] font-sans text-[14.5px] leading-[1.64] tracking-[0.008em] text-[#EEE8DE] sm:text-[15.5px]">
                  Converse com a JUNTO para conhecer as modalidades e confirmar as informações do seu atendimento.
                </p>
              </div>

              {/* Composição assimétrica com retrato da psicóloga e identificação profissional */}
              <div className="mt-7 flex items-end gap-5 sm:gap-7 lg:mt-9">
                <div className="relative aspect-[3/4] w-[124px] shrink-0 overflow-hidden rounded-[18px] bg-[#4B503F] ring-1 ring-[#D1904A]/20 sm:w-[168px] lg:w-[196px] xl:w-[220px]">
                  {!portraitFailed ? (
                    <ResponsiveImage
                      src={DOCTOR_PORTRAIT}
                      sizes="(max-width: 639px) 124px, 160px"
                      alt="Analuiza Junto sorrindo em retrato editorial"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-[50%_15%]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-gradient-to-br from-[#4B503F] via-[#4B503F] to-[#303329]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5F6251]/55 via-transparent to-[#5F6251]/10"
                  />
                </div>

                <div className="min-w-0 border-t border-[#D1904A]/25 pt-4 pb-1">
                  <p className="font-serif text-[19px] font-normal leading-snug tracking-[-0.01em] text-[#F6F2E9] sm:text-[22px]">
                    Analuiza Junto
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-relaxed text-[#EEE8DE] sm:text-[14px]">
                    Psicóloga · Online e presencial
                  </p>
                  <p className="mt-1 font-sans text-[12px] tracking-[0.02em] text-[#EEE8DE] tabular-nums sm:text-[12.5px]">
                    CRP 03/27799
                  </p>
                </div>
              </div>
            </div>

            {/* LADO DIREITO — Formulário de pré-agendamento integrado diretamente ao fundo escuro */}
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Formulário de pré-agendamento de consulta"
              className="w-full min-w-0 border-t border-[#D1904A]/16 pt-7 lg:border-t-0 lg:border-l lg:border-[#D1904A]/16 lg:pt-0 lg:pl-12 xl:pl-14"
            >
              {/* Campos 01 e 02 — Identificação básica */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="booking-patient-name"
                    className="block font-sans text-[13px] font-medium tracking-[0.01em] text-[#F6F2E9]"
                  >
                    Seu nome
                  </label>
                  <input
                    id="booking-patient-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="Seu nome"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? 'booking-name-error' : undefined
                    }
                    className={`mt-2 w-full min-h-[44px] rounded-xl border bg-[#4B503F]/52 px-3.5 py-2.5 font-sans text-[14px] text-[#F6F2E9] placeholder:text-[#EEE8DE]/45 transition-colors duration-150 focus:bg-[#4B503F]/82 focus:outline-none ${
                      errors.name
                        ? 'border-[#F0C7B6]/80 focus:border-[#F0C7B6]'
                        : 'border-[#D1904A]/24 hover:border-[#D1904A]/45 focus:border-[#E3D8C8]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="booking-name-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0C7B6]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-patient-whatsapp"
                    className="block font-sans text-[13px] font-medium tracking-[0.01em] text-[#F6F2E9]"
                  >
                    Seu WhatsApp
                  </label>
                  <input
                    id="booking-patient-whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    placeholder="(71) 99999-9999"
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={
                      errors.whatsapp ? 'booking-whatsapp-error' : undefined
                    }
                    className={`mt-2 w-full min-h-[44px] rounded-xl border bg-[#4B503F]/52 px-3.5 py-2.5 font-sans text-[14px] tabular-nums text-[#F6F2E9] placeholder:text-[#EEE8DE]/45 transition-colors duration-150 focus:bg-[#4B503F]/82 focus:outline-none ${
                      errors.whatsapp
                        ? 'border-[#F0C7B6]/80 focus:border-[#F0C7B6]'
                        : 'border-[#D1904A]/24 hover:border-[#D1904A]/45 focus:border-[#E3D8C8]'
                    }`}
                  />
                  {errors.whatsapp && (
                    <p
                      id="booking-whatsapp-error"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0C7B6]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.whatsapp}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Campo 03 — Área de interesse */}
              <fieldset className="mt-5">
                <legend className="block font-sans text-[13px] font-medium tracking-[0.01em] text-[#F6F2E9]">
                  Sobre qual cuidado você quer conversar?
                </legend>

                <div
                  role="radiogroup"
                  aria-label="Sobre qual cuidado você quer conversar?"
                  className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2"
                >
                  {BOOKING_CARE_AREAS.map((option) => {
                    const isSelected = careArea === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectCareArea(option)}
                        className={`group flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl border px-3.5 py-2 text-left font-sans text-[13px] leading-[1.32] transition-all duration-150 ease-editorial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3D8C8] cursor-pointer ${
                          isSelected
                            ? 'border-[#E3D8C8]/85 bg-[#D1904A]/22 text-[#F6F2E9]'
                            : 'border-[#D1904A]/22 bg-[#4B503F]/44 text-[#EEE8DE] hover:border-[#D1904A]/50 hover:bg-[#4B503F]/75 hover:text-[#F6F2E9]'
                        }`}
                      >
                        <span>{option}</span>
                        <span
                          aria-hidden="true"
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
                            isSelected
                              ? 'border-[#F6F2E9] bg-[#F6F2E9] text-[#5F6251]'
                              : 'border-[#D1904A]/40 bg-transparent'
                          }`}
                        >
                          {isSelected && <Check className="h-2.5 w-2.5 stroke-[2.6]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errors.careArea && (
                  <p
                    role="alert"
                    className="mt-2 inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0C7B6]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.careArea}</span>
                  </p>
                )}
              </fieldset>

              {/* Campo 04 — Preferência de período */}
              <fieldset className="mt-5">
                <legend className="block font-sans text-[13px] font-medium tracking-[0.01em] text-[#F6F2E9]">
                  Qual período é melhor para você?
                </legend>

                <div
                  role="radiogroup"
                  aria-label="Qual período é melhor para você?"
                  className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3"
                >
                  {BOOKING_PERIODS.map((option, index) => {
                    const isSelected = period === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectPeriod(option)}
                        className={`flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-center font-sans text-[13px] transition-all duration-150 ease-editorial focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3D8C8] cursor-pointer ${
                          index === 2 ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          isSelected
                            ? 'border-[#E3D8C8]/85 bg-[#D1904A]/22 font-medium text-[#F6F2E9]'
                            : 'border-[#D1904A]/22 bg-[#4B503F]/44 text-[#EEE8DE] hover:border-[#D1904A]/50 hover:bg-[#4B503F]/75 hover:text-[#F6F2E9]'
                        }`}
                      >
                        {isSelected && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[#F6F2E9]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-2 font-sans text-[12px] leading-relaxed text-[#EEE8DE]/78">
                  Esta seleção indica apenas uma preferência, sujeita à
                  disponibilidade da equipe.
                </p>

                {errors.period && (
                  <p
                    role="alert"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[12px] text-[#F0C7B6]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.period}</span>
                  </p>
                )}
              </fieldset>

              {/* CTA principal e aviso de continuidade pelo WhatsApp */}
              <div className="mt-6">
                <button
                  type="submit"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#F6F2E9] px-7 py-3 font-sans text-[14px] font-medium text-[#5F6251] transition-colors duration-200 ease-editorial hover:bg-[#EEE8DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F2E9] cursor-pointer"
                >
                  <span>Preparar mensagem</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </button>

                <p className="mt-3 text-center font-sans text-[12.5px] leading-relaxed text-[#EEE8DE]/82">
                  Nossa equipe dará continuidade ao seu atendimento pelo
                  WhatsApp.
                </p>

                {submittedUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D1904A]/35 bg-[#303329]/65 px-3.5 py-2.5 text-[12.5px] text-[#EEE8DE]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-[#EEE8DE]"
                        aria-hidden="true"
                      />
                      <span>Mensagem pronta para envio.</span>
                    </span>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#F6F2E9] underline decoration-[#D1904A]/60 underline-offset-4 transition-colors hover:text-[#EEE8DE]"
                    >
                      <span>Abrir WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
