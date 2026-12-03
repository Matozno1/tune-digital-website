interface TuneLogoProps {
  className?: string;
}

export function TuneLogo({ className = '' }: TuneLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src="/assets/aistudio/new_logo_90e06111.png"
        alt="Tune Digital"
        className="h-7 w-auto object-contain shrink-0 sm:h-8"
      />
      <span
        style={{ fontFamily: '"Montserrat", var(--font-sans)' }}
        className="inline-flex items-baseline gap-[0.38em] text-[15px] leading-none tracking-[0.14em] uppercase text-white sm:text-[17px] sm:tracking-[0.16em]"
      >
        <span className="font-extrabold">TUNE</span>
        <span className="font-light">DIGITAL</span>
      </span>
    </span>
  );
}
