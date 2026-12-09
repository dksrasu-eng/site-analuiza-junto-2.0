import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocumentType = 'privacy' | 'terms' | null;

interface LegalDocumentModalProps {
  activeDoc: LegalDocumentType;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalDocumentType, null>,
  { title: string; updatedLabel: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Política de Privacidade',
    updatedLabel: 'Como este site utiliza os dados de contato',
    paragraphs: [
      'Este site tem caráter institucional e informativo sobre a atuação da Analuiza Junto (CRP 03/27799), nos canais oficiais de atendimento.',
      'Os dados digitados ficam no navegador durante o preenchimento. O site prepara uma mensagem e não possui servidor próprio de agendamento. Apenas ao continuar no WhatsApp você escolhe enviar a mensagem ao canal oficial da JUNTO, conforme as políticas do WhatsApp.',
      'Não solicitamos nem armazenamos informações clínicas, prontuários ou dados sensíveis de saúde por meio deste site. Caso deseje esclarecer dúvidas sobre privacidade ou solicitar a exclusão de dados de contato, entre em contato diretamente pelos canais oficiais do consultório.',
    ],
  },
  terms: {
    title: 'Termos de Uso',
    updatedLabel: 'Informações institucionais e responsabilidade profissional',
    paragraphs: [
      'Todo o conteúdo publicado neste site — incluindo textos e informações gerais sobre psicologia e cuidado emocional — possui caráter estritamente informativo e educacional.',
      'Nenhuma informação apresentada substitui o atendimento psicológico individualizado com profissional habilitado.',
      'O envio de solicitação de pré-agendamento não configura confirmação automática de consulta, estando sujeito à confirmação de disponibilidade junto à equipe do consultório.',
    ],
  },
};

export function LegalDocumentModal({
  activeDoc,
  onClose,
}: LegalDocumentModalProps) {
  useEffect(() => {
    if (!activeDoc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;

  const doc = LEGAL_CONTENT[activeDoc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#303329]/70 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-[24px] border border-[#4B503F]/15 bg-[#F6F2E9] p-6 text-[#303329] shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5F6251] transition-colors hover:bg-[#EAE3D8] hover:text-[#303329] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <h2
          id="legal-modal-title"
          className="pr-8 font-serif text-2xl font-normal text-[#303329]"
        >
          {doc.title}
        </h2>
        <p className="mt-1 font-sans text-xs text-[#5F6251]">
          {doc.updatedLabel}
        </p>

        <div className="mt-5 space-y-3.5 font-sans text-sm leading-[1.68] text-[#4B503F]">
          {doc.paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-full bg-[#303329] px-6 py-2 font-sans text-xs font-medium text-[#F6F2E9] transition-colors hover:bg-[#4B503F] cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
