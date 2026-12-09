/**
 * Configuração centralizada de contato e WhatsApp da equipe da Analuiza Junto.
 *
 * Para atualizar o número de destino do pré-agendamento, altere apenas o valor
 * de CLINIC_WHATSAPP_NUMBER abaixo utilizando o formato internacional sem símbolos:
 * código do país (55) + DDD (71) + número (9 dígitos).
 */
import { DOCTOR } from './doctor';
export const CLINIC_WHATSAPP_NUMBER = DOCTOR.whatsappNumber;

export const BOOKING_CARE_AREAS = [
  "Psicoterapia individual",
  "Psicoterapia de casal",
  "Psicoterapia familiar",
  "Psicoterapia em grupo",
  "Orientação parental",
  "Orientação para educadores",
  "Palestras",
  "Mentorias para psicólogas",
  "Gostaria de conversar com a equipe"
] as const;

export type BookingCareArea = (typeof BOOKING_CARE_AREAS)[number];

export const BOOKING_PERIODS = [
  'Manhã',
  'Tarde',
  'Sem preferência',
] as const;

export type BookingPeriod = (typeof BOOKING_PERIODS)[number];

/**
 * Formata números de telefone brasileiros progressivamente:
 * (00) 0000-0000 para 10 dígitos ou (00) 00000-0000 para 11 dígitos.
 */
export function formatBrazilianPhone(rawValue: string): string {
  const digits = rawValue.replace(/\D/g, '').slice(0, 11);

  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }

  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

/**
 * Valida se o telefone possui DDD válido (11–99) e 10 ou 11 dígitos não repetidos.
 */
export function isValidBrazilianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 10 && digits.length !== 11) return false;

  const ddd = Number(digits.slice(0, 2));
  if (Number.isNaN(ddd) || ddd < 11 || ddd > 99) return false;

  // Rejeita sequências triviais repetidas (ex.: 99999999999)
  if (/^(\d)\1+$/.test(digits)) return false;

  // Celulares com 11 dígitos iniciam com o dígito 9 após o DDD
  if (digits.length === 11 && digits[2] !== '9') return false;

  return true;
}

export interface BookingMessagePayload {
  name: string;
  phone: string;
  careArea: BookingCareArea;
  period: BookingPeriod;
}

export function buildBookingWhatsAppMessage({
  name,
  phone,
  careArea,
  period,
}: BookingMessagePayload): string {
  return [
    'Olá! Gostaria de saber mais sobre o atendimento com Analuiza Junto, da JUNTO.',
    '',
    `Seu nome: ${name.trim()}`,
    `Seu WhatsApp: ${phone.trim()}`,
    `Área de interesse: ${careArea}`,
    `Preferência de horário: ${period}`,
    '',
    'Gostaria de verificar a disponibilidade para uma consulta.',
  ].join('\n');
}

export function buildBookingWhatsAppUrl(payload: BookingMessagePayload): string {
  const cleanNumber = CLINIC_WHATSAPP_NUMBER.replace(/\D/g, '');
  const message = buildBookingWhatsAppMessage(payload);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Informações centralizadas de localização e contato do consultório.
 *
 * Endereço ainda não confirmado nos canais oficiais consultados.
 * Atualize horários e telefone abaixo assim que estiverem confirmados.
 */
export const CLINIC_LOCATION = {
  doctorName: DOCTOR.name,
  specialtyCity: 'Psicologia · Online e presencial',
  addressLine1: 'Atendimentos online e presenciais',
  addressLine2: 'Endereço do presencial informado pela equipe ao agendar',
  mapsQuery: '',
  hours: 'Consulte horários e disponibilidade pelo WhatsApp',
  phoneDisplay: DOCTOR.whatsappDisplay,
} as const;

export function buildClinicDirectionsUrl(destination?: string): string {
  const target = destination || CLINIC_LOCATION.mapsQuery;
  if (!target) return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    target
  )}`;
}

