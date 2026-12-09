export interface TreatmentItem {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  summary: string;
  duration: string;
  swatchColor: string;
}


export const HERO_TREATMENTS: TreatmentItem[] = [
  {
    "id": "individual",
    "label": "Psicoterapia individual",
    "shortLabel": "Individual",
    "category": "Psicoterapia",
    "summary": "Um espaço para olhar para a sua história, reconhecer o que precisa de atenção e construir caminhos possíveis.",
    "duration": "Online e presencial",
    "swatchColor": "#D8C9B4"
  },
  {
    "id": "casal",
    "label": "Psicoterapia de casal",
    "shortLabel": "Casal",
    "category": "Psicoterapia",
    "summary": "Acompanhamento que considera a história, o contexto e os objetivos trazidos pelo casal.",
    "duration": "Online e presencial",
    "swatchColor": "#659EBA"
  },
  {
    "id": "familiar",
    "label": "Psicoterapia familiar",
    "shortLabel": "Familiar",
    "category": "Psicoterapia",
    "summary": "Um espaço de cuidado que considera a singularidade e o contexto de cada família.",
    "duration": "Online e presencial",
    "swatchColor": "#D1904A"
  },
  {
    "id": "grupo",
    "label": "Psicoterapia em grupo",
    "shortLabel": "Em grupo",
    "category": "Psicoterapia",
    "summary": "Conheça as possibilidades e a disponibilidade de psicoterapia em grupo diretamente com a JUNTO.",
    "duration": "Online e presencial",
    "swatchColor": "#B9775D"
  },
  {
    "id": "parental",
    "label": "Orientação parental",
    "shortLabel": "Pais",
    "category": "Orientação",
    "summary": "Orientação para pais, com espaço para conversar sobre o contexto e as necessidades da família.",
    "duration": "Saiba mais",
    "swatchColor": "#D8C9B4"
  },
  {
    "id": "educadores",
    "label": "Orientação para educadores",
    "shortLabel": "Educadores",
    "category": "Orientação",
    "summary": "Orientação para professores e educadores. Converse sobre o contexto e os objetivos do encontro.",
    "duration": "Saiba mais",
    "swatchColor": "#659EBA"
  },
  {
    "id": "palestras",
    "label": "Palestras",
    "shortLabel": "Palestras",
    "category": "Atuação profissional",
    "summary": "Analuiza também ministra palestras. Consulte temas, formatos e disponibilidade pelo contato oficial.",
    "duration": "Saiba mais",
    "swatchColor": "#D1904A"
  },
  {
    "id": "mentorias",
    "label": "Mentorias para psicólogas",
    "shortLabel": "Mentorias",
    "category": "Atuação profissional",
    "summary": "Analuiza realiza mentorias para psicólogas. Consulte os detalhes e a disponibilidade com a JUNTO.",
    "duration": "Saiba mais",
    "swatchColor": "#B9775D"
  }
];
