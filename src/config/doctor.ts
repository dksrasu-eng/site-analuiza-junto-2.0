/** Instagram oficial consultado em 09/12/2026; apresentação e serviços fornecidos pela profissional via cliente. */
export const DOCTOR = {
  name: 'Analuiza Junto', brand: 'JUNTO', specialty: 'Psicóloga clínica',
  registration: 'CRP 03/27799', qualification: '',
  instagram: 'https://www.instagram.com/psicologanaluiza/',
  instagramHandle: '@psicologanaluiza', links: 'https://www.threads.com/@psicologanaluiza',
  whatsappNumber: '5571982987474', whatsappDisplay: '(71) 98298-7474',
  portrait: '/assets/analuiza/profissional.webp', carePhoto: '/assets/analuiza/profissional.webp',
  conversationPhoto: '/assets/analuiza/profissional.webp', presentationPhoto: '/assets/analuiza/profissional.webp',
} as const;
export const FAMILY_MATERIALS = [
  { title: 'Instagram', url: DOCTOR.instagram, description: 'Reflexões e conteúdos de Analuiza nos canais oficiais.' },
  { title: 'Threads', url: DOCTOR.links, description: 'Mais conversas com a Sua Psi.' },
] as const;
