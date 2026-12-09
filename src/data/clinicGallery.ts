export interface ClinicGallerySlide { id: string; title: string; caption: string; src: string; alt: string; isProvisional: boolean; }
export const CLINIC_GALLERY_SLIDES: ClinicGallerySlide[] = [
  {
    "id": "retrato",
    "title": "Analuiza Junto",
    "caption": "Psicóloga clínica · CRP 03/27799",
    "src": "/assets/analuiza/profissional.webp",
    "alt": "Analuiza Junto de blazer e óculos — Instagram oficial",
    "isProvisional": false
  },
  {
    "id": "evento",
    "title": "Analuiza em evento profissional",
    "caption": "Psicoterapia online e presencial",
    "src": "/assets/analuiza/evento.webp",
    "alt": "Analuiza Junto em evento profissional — capa de publicação oficial",
    "isProvisional": false
  }
];
