export interface FaqLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  link?: FaqLink;
}


export const FAQ_ITEMS: FaqItem[] = [
  {
    "id": "inicio",
    "number": "01",
    "question": "Como a terapia começa?",
    "answer": "A terapia começa com o que você está vivendo e com aquilo que deseja compreender ou transformar. É um espaço para olhar para a sua história, reconhecer o que precisa de atenção e construir caminhos possíveis, com cuidado e clareza."
  },
  {
    "id": "profissional",
    "number": "02",
    "question": "Quem é Analuiza Junto?",
    "answer": "Analuiza é psicóloga clínica (CRP 03/27799), fundadora da JUNTO, escritora e palestrante. Também realiza mentorias para psicólogas."
  },
  {
    "id": "modalidades",
    "number": "03",
    "question": "Quais modalidades de psicoterapia são oferecidas?",
    "answer": "Analuiza acompanha pessoas em psicoterapia individual, de casal, familiar e em grupo. Converse com a JUNTO para saber qual modalidade está disponível e esclarecer suas dúvidas."
  },
  {
    "id": "online",
    "number": "04",
    "question": "Os atendimentos são online ou presenciais?",
    "answer": "Os atendimentos são online e presenciais. Consulte horários, disponibilidade e endereço do atendimento presencial pelo WhatsApp oficial."
  },
  {
    "id": "orientacao",
    "number": "05",
    "question": "Há orientação para pais e educadores?",
    "answer": "Sim. Analuiza realiza orientação parental para pais e orientação para professores e educadores. Entre em contato para conversar sobre o contexto e os objetivos."
  },
  {
    "id": "pratica",
    "number": "06",
    "question": "Como Analuiza descreve sua prática?",
    "answer": "Sua prática une escuta cuidadosa, vínculo e conhecimento psicológico orientado por evidências científicas, com respeito à singularidade de cada pessoa, casal ou família."
  },
  {
    "id": "valores",
    "number": "07",
    "question": "Como confirmo valores, endereço e horários?",
    "answer": "Esses detalhes são informados diretamente pela JUNTO no WhatsApp oficial: (71) 98298-7474. O horário fica confirmado após o retorno da equipe."
  },
  {
    "id": "agendar",
    "number": "08",
    "question": "Como posso iniciar o contato?",
    "answer": "Use um dos botões de agendamento ou o formulário para preparar uma mensagem no WhatsApp oficial. O site não confirma consultas automaticamente."
  }
];
