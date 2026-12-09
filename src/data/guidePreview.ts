export interface BookPageContent {
  pageNumber: string;
  sectionLabel?: string;
  title: string;
  paragraphs: string[];
  highlight?: string;
  /** Espaço reservado para futura imagem editorial interna do guia */
  imageSrc?: string;
  imageAlt?: string;
}

export interface BookSpread {
  id: string;
  /** null representa o verso interno da capa dura na primeira abertura */
  leftPage: BookPageContent | null;
  rightPage: BookPageContent;
}


export const GUIDE_PREVIEW_SPREADS: BookSpread[] = [
  {
    "id": "inicio",
    "leftPage": null,
    "rightPage": {
      "pageNumber": "01",
      "sectionLabel": "JUNTO",
      "title": "Aqui, juntos cuidamos de você.",
      "paragraphs": [
        "A terapia começa com o que você está vivendo e com aquilo que deseja compreender ou transformar.",
        "Um espaço para olhar para a sua história, com cuidado e clareza."
      ],
      "highlight": "Analuiza Junto · CRP 03/27799"
    }
  },
  {
    "id": "spread-0",
    "leftPage": {
      "pageNumber": "02",
      "sectionLabel": "Psicoterapia",
      "title": "Um espaço para a sua história",
      "paragraphs": [
        "Psicoterapia individual, de casal, familiar e em grupo.",
        "Atendimentos online e presenciais."
      ]
    },
    "rightPage": {
      "pageNumber": "03",
      "sectionLabel": "Orientação",
      "title": "Cuidar de quem educa",
      "paragraphs": [
        "Orientação parental para pais.",
        "Orientação para professores e educadores."
      ]
    }
  },
  {
    "id": "spread-2",
    "leftPage": {
      "pageNumber": "04",
      "sectionLabel": "Atuação",
      "title": "Para além da clínica",
      "paragraphs": [
        "Analuiza é escritora, ministra palestras e realiza mentorias para psicólogas.",
        "Consulte formatos e disponibilidade nos canais oficiais."
      ]
    },
    "rightPage": {
      "pageNumber": "05",
      "sectionLabel": "Sua Psi",
      "title": "Eu vejo você.",
      "paragraphs": [
        "Juntos, vamos compreender o que você está vivendo e encontrar caminhos possíveis. Avante.",
        "Com precisão, Sua Psi. Analuiza Junto."
      ]
    }
  }
];
export const GUIDE_MOBILE_PAGES = GUIDE_PREVIEW_SPREADS.flatMap(s => s.leftPage ? [s.leftPage, s.rightPage] : [s.rightPage]);
