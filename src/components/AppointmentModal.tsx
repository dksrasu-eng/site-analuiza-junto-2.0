import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { HERO_TREATMENTS } from '../data/treatments';
import { BotanicalMark } from './BotanicalMark';
import { CLINIC_WHATSAPP_NUMBER, isValidBrazilianPhone } from '../config/contact';

interface AppointmentModalProps {
  isOpen: boolean;
  initialTreatment?: string;
  onClose: () => void;
}

export function AppointmentModal({
  isOpen,
  initialTreatment,
  onClose,
}: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(
    initialTreatment || HERO_TREATMENTS[0].label
  );
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
  }, [initialTreatment]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const message = [
    'Olá! Gostaria de agendar uma consulta com a Analuiza Junto.',
    `Seu nome: ${name.trim()}`,
    `Seu WhatsApp: ${phone.trim()}`,
    `Motivo do contato: ${treatment}`,
    notes.trim() ? `Preferência de horário: ${notes.trim()}` : '',
  ].filter(Boolean).join('\n');
  const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }
    if (!isValidBrazilianPhone(digits)) {
      setError('Informe um WhatsApp ou telefone válido com DDD.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setPhone('');
    setNotes('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-booking-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#303329]/60 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-3xl border border-[#E3D8C8] bg-[#F6F2E9] p-6 text-[#303329] shadow-xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Fechar janela de agendamento"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5F6251] transition-colors hover:bg-[#EEE8DE] hover:text-[#303329] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <div className="flex items-center gap-2 text-xs font-medium text-[#5F6251]">
              <BotanicalMark className="h-4 w-4" />
              <span>Psicologia · Atendimento com hora marcada</span>
            </div>

            <h2
              id="modal-booking-title"
              className="mt-2 font-serif text-2xl font-medium text-[#303329]"
            >
              Agendar Consulta
            </h2>
            <p className="mt-1.5 text-sm text-[#5F6251]">
              Informe seus dados para preparar sua mensagem de agendamento com a Analuiza Junto.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#4B503F]"
                >
                  Seu nome
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="mt-1.5 w-full rounded-xl border border-[#E3D8C8] bg-white px-3.5 py-2.5 text-sm text-[#303329] placeholder:text-[#5F6251] focus:border-[#5F6251] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#4B503F]"
                >
                  Seu WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(71) 99999-9999"
                  className="mt-1.5 w-full rounded-xl border border-[#E3D8C8] bg-white px-3.5 py-2.5 text-sm text-[#303329] placeholder:text-[#5F6251] focus:border-[#5F6251] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-treatment"
                  className="block text-xs font-medium text-[#4B503F]"
                >
                  Motivo do contato
                </label>
                <select
                  id="booking-treatment"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E3D8C8] bg-white px-3.5 py-2.5 text-sm text-[#303329] focus:border-[#5F6251] focus:outline-none"
                >
                  {Array.from(new Set(['Psicoterapia individual', 'Dúvida sobre atendimento psicológico', ...(initialTreatment ? [initialTreatment] : []), ...HERO_TREATMENTS.map(item => item.label)])).map(label => <option key={label} value={label}>{label}</option>)}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-medium text-[#4B503F]"
                >
                  Observações (opcional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferência de período (manhã ou tarde)"
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#E3D8C8] bg-white px-3.5 py-2.5 text-sm text-[#303329] placeholder:text-[#5F6251] focus:border-[#5F6251] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#B9775D]/30 bg-[#B9775D]/10 px-3 py-2 text-xs font-medium text-[#8A4431]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[44px] rounded-full bg-[#303329] px-5 py-2.5 text-sm font-medium text-[#F6F2E9] transition-colors hover:bg-[#4B503F] cursor-pointer"
              >
                Preparar mensagem
              </button>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEE8DE] text-[#5F6251]">
              <Check className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-medium text-[#303329]">
              Mensagem pronta para enviar
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5F6251]">
              Obrigada, <span className="font-medium text-[#303329]">{name}</span>.
              Sua mensagem sobre{' '}
              <span className="font-medium text-[#303329]">{treatment}</span> está preparada. Continue no WhatsApp para enviar à equipe e confirmar os detalhes.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#303329] px-6 py-2 text-sm font-medium text-[#F6F2E9]">Continuar no WhatsApp</a>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-6 min-h-[42px] rounded-full border border-[#E3D8C8] bg-[#EEE8DE] px-6 py-2 text-sm font-medium text-[#303329] transition-colors hover:bg-[#EEE8DE] cursor-pointer"
            >
              Voltar para a página
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
