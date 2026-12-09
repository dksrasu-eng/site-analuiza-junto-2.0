import { ResponsiveImage } from './ResponsiveImage';

export function DoctorCharacterVisual({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={compact ? "relative flex w-[96px] flex-col items-center sm:w-[112px]" : "relative mx-auto flex w-full max-w-[310px] flex-col items-center"}>
      <ResponsiveImage
        src="/assets/analuiza/profissional.webp"
        alt="Retrato de Analuiza Junto"
        sizes={compact ? "(max-width:639px) 96px, 112px" : "(max-width:639px) 228px, (max-width:1023px) 272px, 310px"}
        className={compact ? "aspect-[3/4] w-full object-cover rounded-[28px] drop-shadow-[0_8px_10px_rgba(56,37,28,0.12)]" : "aspect-[3/4] w-full max-w-[228px] object-cover rounded-[28px] drop-shadow-[0_18px_20px_rgba(56,37,28,0.12)] sm:max-w-[272px] lg:max-w-[310px]"}
      />
      {!compact && <figcaption className="mt-4 text-center font-serif text-sm text-[#5F6251]">
        Analuiza Junto · Psicóloga clínica
      </figcaption>}
    </figure>
  );
}
