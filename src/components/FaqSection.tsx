import { ResponsiveImage } from './ResponsiveImage';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Send,
} from 'lucide-react';
import { FAQ_ITEMS, FaqItem } from '../data/faq';
import { DoctorCharacterVisual } from './DoctorCharacterVisual';

interface FaqSectionProps {
  onOpenBooking: (treatmentLabel?: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'visitor';
  text: string;
  link?: FaqItem['link'];
  showBookingShortcut?: boolean;
}

const DOCTOR_AVATAR = '/assets/analuiza/profissional.webp';

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'doctor',
  text: 'Olá! Selecione abaixo a pergunta que você gostaria de esclarecer sobre psicoterapia, acompanhamento e os canais de atendimento.',
};

export function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [askedIds, setAskedIds] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [questionsExpanded, setQuestionsExpanded] = useState(true);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const threadRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = threadRef.current;
    if (!el) return;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [messages, isTyping, prefersReducedMotion]);

  const handleSelectQuestion = (item: FaqItem) => {
    if (isTyping) return;

    const visitorMsg: ChatMessage = {
      id: `q-${item.id}-${Date.now()}`,
      sender: 'visitor',
      text: item.question,
    };

    setMessages((prev) => [...prev, visitorMsg]);
    setAskedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));

    const doctorReply: ChatMessage = {
      id: `a-${item.id}-${Date.now() + 1}`,
      sender: 'doctor',
      text: item.answer,
      link: item.link,
      showBookingShortcut: item.id === 'agendar-consulta',
    };

    if (prefersReducedMotion) {
      setMessages((prev) => [...prev, doctorReply]);
      return;
    }

    setIsTyping(true);
    replyTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, doctorReply]);
      replyTimerRef.current = null;
    }, 420);
  };

  const handleResetChat = () => {
    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
      replyTimerRef.current = null;
    }
    setIsTyping(false);
    setAskedIds([]);
    setMessages([INITIAL_MESSAGE]);
    setQuestionsExpanded(true);
  };

  return (
    <section
      id="duvidas"
      data-nav-tone="light"
      aria-label="Perguntas frequentes sobre psicoterapia e atendimento da Analuiza Junto"
      className="relative w-full overflow-x-clip bg-[#F6F2E9] pt-2 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="site-container">
        {/* FUNDO COMPLETO EM EFEITO GLASS COM PROFUNDIDADE ORGÂNICA TRANSLÚCIDA */}
        <div
          data-nav-tone="light"
          className="relative w-full overflow-hidden rounded-[var(--section-radius)] bg-[#EAE3D8]/55 shadow-[0_30px_70px_-34px_rgba(56,37,28,0.22)] ring-1 ring-[#4B503F]/[0.09]"
        >
          {/* Camada difusa atrás do vidro para criar refração real e perceptível em toda a extensão */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -top-24 -left-16 h-[380px] w-[420px] rounded-full bg-[#E3D8C8]/65 blur-[78px]" />
            <div className="absolute top-[18%] right-[-8%] h-[340px] w-[420px] rounded-full bg-[#D8C9B4]/50 blur-[88px]" />
            <div className="absolute -bottom-24 left-[28%] h-[360px] w-[460px] rounded-full bg-[#E3D8C8]/75 blur-[84px]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_24%_22%,rgba(255,255,255,0.88)_0%,rgba(255,255,255,0.22)_52%,rgba(232,218,200,0.34)_100%)]" />
          </div>

          {/* Superfície de vidro fosco cobrindo 100% da seção */}
          <div className="relative z-10 w-full rounded-[var(--section-radius)] border border-white/80 bg-white/38 px-5 py-8 backdrop-blur-[28px] backdrop-saturate-150 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95),inset_0_-1.5px_0_rgba(122,92,67,0.12)] sm:px-9 sm:py-10 lg:px-14 lg:py-9 xl:px-20 xl:py-10">
            {/* Reflexo diagonal sutil de vidro nas extremidades arredondadas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[var(--section-radius)] bg-[linear-gradient(130deg,rgba(255,255,255,0.58)_0%,rgba(255,255,255,0.12)_28%,rgba(255,255,255,0)_54%,rgba(255,255,255,0.32)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[1px] rounded-[calc(var(--section-radius)-1px)] border border-white/50"
            />

            <div className="relative z-10 mx-auto grid w-full max-w-[1240px] min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,0.75fr)_minmax(0,1.15fr)] lg:gap-8 xl:gap-12">
              {/* COLUNA ESQUERDA: Título editorial + Chamada discreta de contato */}
              <div className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
                <h2 className="w-full max-w-[14ch] py-1 font-serif text-[clamp(2rem,3.2vw,3.4rem)] font-normal leading-[1.15] [overflow-wrap:anywhere] tracking-[-0.02em] text-[#303329] text-balance">
                  Vamos esclarecer{' '}
                  <span className="italic text-[#5F6251]">suas dúvidas?</span>
                </h2>

                {/* Encerramento discreto integrado à coluna esquerda no desktop */}
                <div className="mt-8 hidden flex-col items-start gap-3 border-t border-[#4B503F]/12 pt-6 lg:flex">
                  <div>
                    <p className="font-serif text-lg font-normal leading-snug text-[#303329]">
                      Ainda ficou alguma dúvida?
                    </p>
                    <p className="mt-0.5 font-sans text-[13.5px] text-[#5F6251]">
                      Entre em contato com nossa equipe.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking('Dúvida sobre atendimento psicológico')
                    }
                    className="group mt-1 inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-white/75 bg-white/50 px-6 py-2.5 font-sans text-xs font-medium text-[#303329] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.88),0_10px_24px_-14px_rgba(56,37,28,0.22)] transition-all duration-200 ease-editorial hover:bg-white/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#303329] cursor-pointer sm:text-sm"
                  >
                    <span>Fale conosco</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* COLUNA CENTRAL: Personagem grande conectando visualmente o título ao celular */}
              <div className="hidden min-w-0 items-end justify-center self-end lg:flex">
                <DoctorCharacterVisual />
              </div>

              {/* COLUNA DIREITA: FAQ dinâmico em formato de conversa dentro do celular */}
              <div className="flex min-w-0 flex-col items-center lg:items-end">
                <div className="w-full max-w-[396px] xl:max-w-[420px]">
                  <div className="flex justify-end pr-3 pb-1 lg:hidden">
                    <DoctorCharacterVisual compact />
                  </div>
                  {/* Moldura do Smartphone */}
                  <div className="relative rounded-[40px] border-[9px] border-[#454A39] bg-[#F6F2E9] shadow-[0_28px_64px_-22px_rgba(36,27,22,0.34),inset_0_0_0_1px_rgba(255,255,255,0.3)] ring-1 ring-white/60">
                    {/* Alto-falante discreto no topo da tela */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-[8px] left-1/2 z-20 h-[14px] w-[72px] -translate-x-1/2 rounded-full bg-[#303329]"
                    />

                    <div className="flex h-[500px] flex-col overflow-hidden rounded-[31px] bg-[#F6F2E9] text-[#303329] sm:h-[525px] lg:h-[530px] xl:h-[555px]">
                      {/* Cabeçalho do Atendimento no Celular */}
                      <div className="flex items-center justify-between gap-2 border-b border-[#4B503F]/10 bg-white/85 px-4 pt-7 pb-3 backdrop-blur-md">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#D8C9B4]">
                            {!avatarFailed ? (
                              <ResponsiveImage
                                src={DOCTOR_AVATAR}
                                sizes="48px"
                                alt="Retrato de Analuiza Junto"
                                referrerPolicy="no-referrer"
                                onError={() => setAvatarFailed(true)}
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <div className="h-full w-full bg-[#D8C9B4]" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-serif text-[15px] font-medium leading-tight text-[#303329]">
                              Analuiza Junto
                            </p>
                            <p className="truncate font-sans text-[11px] text-[#5F6251]">
                              Dúvidas frequentes
                            </p>
                          </div>
                        </div>

                        {messages.length > 1 && (
                          <button
                            type="button"
                            onClick={handleResetChat}
                            aria-label="Reiniciar conversa"
                            title="Reiniciar conversa"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5F6251] transition-colors hover:bg-[#4B503F]/8 hover:text-[#303329] cursor-pointer"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      {/* Área de Mensagens */}
                      <div
                        ref={threadRef}
                        data-lenis-prevent
                        className="flex-1 space-y-3 overflow-y-auto px-3.5 py-4 [scrollbar-width:thin] [scrollbar-color:rgba(122,92,67,0.28)_transparent]"
                      >
                        <AnimatePresence initial={false}>
                          {messages.map((msg) => {
                            const isVisitor = msg.sender === 'visitor';
                            return (
                              <motion.div
                                key={msg.id}
                                initial={
                                  prefersReducedMotion
                                    ? { opacity: 1 }
                                    : { opacity: 0, y: 8, scale: 0.98 }
                                }
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{
                                  duration: prefersReducedMotion ? 0 : 0.24,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className={`flex ${
                                  isVisitor ? 'justify-end' : 'justify-start'
                                }`}
                              >
                                <div
                                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-[1.58] sm:text-[13px] ${
                                    isVisitor
                                      ? 'rounded-br-[5px] bg-[#4B503F] text-[#F6F2E9]'
                                      : 'rounded-bl-[5px] border border-[#4B503F]/10 bg-white text-[#303329] shadow-[0_6px_18px_-12px_rgba(56,37,28,0.22)]'
                                  }`}
                                >
                                  <p>{msg.text}</p>

                                  {msg.link && (
                                    <a
                                      href={msg.link.href}
                                      target={
                                        msg.link.external ? '_blank' : undefined
                                      }
                                      rel={
                                        msg.link.external
                                          ? 'noopener noreferrer'
                                          : undefined
                                      }
                                      className="mt-2 inline-flex items-center gap-1 font-sans text-[12px] font-medium text-[#5F6251] underline decoration-[#5F6251]/35 underline-offset-4 transition-colors hover:text-[#303329]"
                                    >
                                      <span>{msg.link.label}</span>
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  )}

                                  {msg.showBookingShortcut && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        onOpenBooking(
                                          'Psicoterapia individual'
                                        )
                                      }
                                      className="mt-2 inline-flex items-center gap-1 font-sans text-[12px] font-medium text-[#5F6251] underline decoration-[#5F6251]/35 underline-offset-4 transition-colors hover:text-[#303329] cursor-pointer"
                                    >
                                      <span>Solicitar agendamento</span>
                                      <ArrowUpRight
                                        className="h-3.5 w-3.5 shrink-0"
                                        aria-hidden="true"
                                      />
                                    </button>
                                  )}
                                </div>
                              </motion.div>
                            );
                          })}
                        </AnimatePresence>

                        {/* Indicador suave de digitação */}
                        {isTyping && (
                          <motion.div
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-start"
                          >
                            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-[5px] border border-[#4B503F]/10 bg-white px-3.5 py-2.5">
                              {[0, 1, 2].map((dot) => (
                                <motion.span
                                  key={dot}
                                  className="h-1.5 w-1.5 rounded-full bg-[#5F6251]/65"
                                  animate={{ opacity: [0.35, 1, 0.35], y: [0, -2, 0] }}
                                  transition={{
                                    duration: 0.7,
                                    delay: dot * 0.14,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                  }}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>

                      {/* Bandeja Interativa com as 8 Perguntas Frequentes */}
                      <div className="border-t border-[#4B503F]/10 bg-[#EEE8DE]/92 px-3 pt-2.5 pb-3 backdrop-blur-md">
                        <button
                          type="button"
                          onClick={() => setQuestionsExpanded((prev) => !prev)}
                          aria-expanded={questionsExpanded}
                          className="flex w-full items-center justify-between px-1 pb-2 text-left font-sans text-[11px] font-medium text-[#5F6251] transition-colors hover:text-[#303329] cursor-pointer"
                        >
                          <span>Escolha uma dúvida ({FAQ_ITEMS.length})</span>
                          {questionsExpanded ? (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>

                        {questionsExpanded && (
                          <div
                            data-lenis-prevent
                            className="max-h-[168px] space-y-1.5 overflow-y-auto pr-0.5 [scrollbar-width:thin] [scrollbar-color:rgba(122,92,67,0.28)_transparent]"
                          >
                            {FAQ_ITEMS.map((item) => {
                              const alreadyAsked = askedIds.includes(item.id);
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  disabled={isTyping}
                                  onClick={() => handleSelectQuestion(item)}
                                  className={`group flex w-full items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#5F6251] cursor-pointer disabled:opacity-60 ${
                                    alreadyAsked
                                      ? 'border-[#4B503F]/10 bg-[#F6F2E9]/65 text-[#5F6251] hover:bg-white hover:text-[#303329]'
                                      : 'border-[#4B503F]/12 bg-white/92 text-[#303329] hover:border-[#5F6251]/45 hover:bg-white'
                                  }`}
                                >
                                  <span className="font-sans text-[11.5px] leading-[1.35] sm:text-[12px]">
                                    {item.question}
                                  </span>
                                  <Send
                                    className="h-3 w-3 shrink-0 text-[#5F6251] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#303329]"
                                    aria-hidden="true"
                                  />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Encerramento discreto no mobile/tablet */}
                  <div className="mt-5 flex flex-col items-center justify-between gap-3 px-1 text-center sm:flex-row sm:text-left lg:hidden">
                    <p className="font-sans text-[13px] text-[#4B503F]">
                      Ainda ficou alguma dúvida?{' '}
                      <span className="text-[#5F6251]">
                        Entre em contato com nossa equipe.
                      </span>
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenBooking('Dúvida sobre atendimento psicológico')
                      }
                      className="group inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-white/75 bg-white/48 px-5 py-2 font-sans text-xs font-medium text-[#303329] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_10px_24px_-14px_rgba(56,37,28,0.22)] transition-all duration-200 ease-editorial hover:bg-white/72 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#303329] cursor-pointer"
                    >
                      <span>Fale conosco</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
