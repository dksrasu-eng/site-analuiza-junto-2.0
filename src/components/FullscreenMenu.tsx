import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { BotanicalMark } from './BotanicalMark';

interface FullscreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  onExploreTreatments: () => void;
}

interface MenuLinkItem {
  id: string;
  index: string;
  label: string;
  action: 'scroll' | 'treatments' | 'booking' | 'external';
  target: string;
}

const MENU_ITEMS: MenuLinkItem[] = [
  { id: 'inicio', index: '01', label: 'Início', action: 'scroll', target: '#inicio' },
  { id: 'sobre', index: '02', label: 'Sobre Analuiza', action: 'scroll', target: '#sobre-analuiza' },
  { id: 'cuidados', index: '03', label: 'Cuidados', action: 'treatments', target: '#inicio' },
  { id: 'acompanhamento', index: '04', label: 'Acompanhamento', action: 'scroll', target: '#acompanhamento' },
  { id: 'guia', index: '05', label: 'Conheça a JUNTO', action: 'scroll', target: '#guia' },
  {
    id: 'instagram',
    index: '06',
    label: 'Instagram',
    action: 'external',
    target: 'https://www.instagram.com/psicologanaluiza/',
  },
  { id: 'duvidas', index: '07', label: 'Dúvidas frequentes', action: 'scroll', target: '#duvidas' },
  { id: 'agendar', index: '08', label: 'Agendar consulta', action: 'booking', target: '' },
];

export function FullscreenMenu({
  isOpen,
  onClose,
  onOpenBooking,
  onExploreTreatments,
}: FullscreenMenuProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelectItem = (item: MenuLinkItem) => {
    onClose();

    if (item.action === 'external') {
      window.open(item.target, '_blank', 'noopener,noreferrer');
      return;
    }

    if (item.action === 'booking') {
      setTimeout(() => onOpenBooking(), 160);
      return;
    }

    if (item.action === 'treatments') {
      const heroEl = document.querySelector('#inicio');
      heroEl?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => onExploreTreatments(), 250);
      return;
    }

    const targetEl = document.querySelector(item.target);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação editorial"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#303329] text-[#F6F2E9]"
        >
          {/* Top Bar inside Fullscreen Menu */}
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center px-5 py-3 sm:px-8 lg:px-12">
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar menu"
              className="inline-flex min-h-[36px] items-center gap-2 justify-self-start whitespace-nowrap text-sm font-medium text-[#F6F2E9]/85 transition-colors hover:text-[#F6F2E9] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Fechar</span>
            </button>

            <div className="inline-flex items-center justify-self-center gap-2 whitespace-nowrap font-serif text-lg font-medium tracking-[-0.01em] text-[#F6F2E9] sm:text-xl">
              <BotanicalMark className="h-4 w-4 text-[#EEE8DE]" />
              <span>Analuiza Junto</span>
            </div>

            <div className="justify-self-end" />
          </div>

          {/* Editorial Oversized Navigation Links */}
          <div className="mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1.4fr_0.6fr] lg:px-12">
            <nav aria-label="Menu completo" className="grid gap-y-2 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-4">
              {MENU_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex items-baseline gap-4 border-b border-[#F6F2E9]/10 py-3 text-left transition-colors duration-200 hover:border-[#D8C9B4]/50 cursor-pointer"
                >
                  <span className="font-sans text-xs tabular-nums text-[#D8C9B4] transition-colors group-hover:text-[#F6F2E9]">
                    {item.index}
                  </span>
                  <span className="font-serif text-[clamp(1.65rem,3vw,2.65rem)] font-normal leading-[1.15] tracking-[-0.01em] text-[#F6F2E9] transition-transform duration-200 ease-editorial group-hover:translate-x-2 group-hover:italic">
                    {item.label}
                  </span>
                  {item.action === 'external' && (
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 shrink-0 text-[#D8C9B4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F6F2E9]"
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              ))}
            </nav>

            {/* Editorial Clinic Context Column */}
            <motion.aside
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.5,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="hidden border-t border-[#F6F2E9]/15 pt-6 lg:block"
            >
              <p className="font-serif text-xl italic text-[#E3D8C8]">
                Psicologia com escuta, presença e acolhimento.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#E3D8C8]">
                Um espaço para compreender o que você está vivendo.
              </p>

              <div className="mt-8 space-y-1.5 text-xs text-[#D8C9B4]">
                <p>Local e modalidade informados pela equipe</p>
                <p>Online e presencial</p>
                <p className="tabular-nums pt-1">CRP 03/27799</p>
              </div>
            </motion.aside>
          </div>

          {/* Quiet Editorial Footer inside Menu */}
          <div className="mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-2 border-t border-[#F6F2E9]/10 px-5 py-5 text-xs text-[#D8C9B4] sm:flex-row sm:items-center sm:px-8 lg:px-12">
            <span>Analuiza Junto · Psicologia</span>
            <a
              href="https://www.instagram.com/psicologanaluiza/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#F6F2E9]/80 transition-colors hover:text-[#F6F2E9]"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>@psicologanaluiza</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
