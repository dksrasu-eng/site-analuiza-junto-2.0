export type InstagramPostType = "Conteúdo";
export interface InstagramPostItem { id: string; postType: InstagramPostType; topic: string; title: string; caption: string; coverImage: string; imageAlt: string; imagePosition?: string; instagramUrl: string; }
export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/psicologanaluiza/";
export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    "id": "reflexao",
    "postType": "Conteúdo",
    "topic": "Reflexões",
    "title": "O que você aprendeu com um erro",
    "caption": "Publicação no perfil oficial de Analuiza Junto.",
    "coverImage": "/assets/analuiza/post-reflexao.webp",
    "imageAlt": "Publicação oficial de Analuiza Junto: O que você aprendeu com um erro",
    "imagePosition": "object-center",
    "instagramUrl": "https://www.instagram.com/psicologanaluiza/p/Dgs0sKhErPT/"
  },
  {
    "id": "perguntas",
    "postType": "Conteúdo",
    "topic": "Sua Psi responde",
    "title": "Perguntas e conversas com a Sua Psi",
    "caption": "Acesse a publicação original para acompanhar o conteúdo completo.",
    "coverImage": "/assets/analuiza/post-perguntas.webp",
    "imageAlt": "Publicação oficial de Analuiza Junto: Perguntas e conversas com a Sua Psi",
    "imagePosition": "object-center",
    "instagramUrl": "https://www.instagram.com/psicologanaluiza/p/DgqXUa-Eu07/"
  },
  {
    "id": "viver",
    "postType": "Conteúdo",
    "topic": "Cotidiano",
    "title": "Reflexões sobre a vida",
    "caption": "Uma reflexão compartilhada no Instagram oficial.",
    "coverImage": "/assets/analuiza/post-viver.webp",
    "imageAlt": "Publicação oficial de Analuiza Junto: Reflexões sobre a vida",
    "imagePosition": "object-center",
    "instagramUrl": "https://www.instagram.com/psicologanaluiza/p/DgqLMEfkn-o/"
  },
  {
    "id": "profissional",
    "postType": "Conteúdo",
    "topic": "Analuiza Junto",
    "title": "Conheça a Sua Psi",
    "caption": "Retrato publicado por Analuiza no seu perfil oficial.",
    "coverImage": "/assets/analuiza/profissional.webp",
    "imageAlt": "Publicação oficial de Analuiza Junto: Conheça a Sua Psi",
    "imagePosition": "object-center",
    "instagramUrl": "https://www.instagram.com/psicologanaluiza/p/DgQAM39oWU4/"
  }
];
