interface ClinicLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function ClinicLogo({ variant = 'dark', compact = false }: ClinicLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 32 : 36}
        height={compact ? 32 : 36}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="12"
          fill={isLight ? 'rgba(255,255,255,0.08)' : '#0C1F38'}
          stroke={isLight ? 'rgba(217,190,137,0.65)' : 'rgba(198,164,100,0.55)'}
          strokeWidth="1.75"
        />
        <path
          d="M22.5 23.5C22.5 18.8 26.2 15.5 32 15.5C37.8 15.5 41.5 18.8 41.5 23.5C41.5 28.4 39.2 31.8 38 38.2C37.2 42.3 36.2 46.5 34.4 46.5C33.1 46.5 32.8 41.4 32 38.8C31.2 41.4 30.9 46.5 29.6 46.5C27.8 46.5 26.8 42.3 26 38.2C24.8 31.8 22.5 28.4 22.5 23.5Z"
          stroke={isLight ? '#D9BE89' : '#C6A464'}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.5 22.2C28.1 20.6 30.1 20.1 32 20.7"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.88"
        />
      </svg>
      <span
        className={`font-display text-[1.2rem] sm:text-[1.35rem] font-semibold tracking-tight leading-none ${
          isLight ? 'text-white' : 'text-navy-900'
        }`}
      >
        Clínica do Calhabé
      </span>
    </span>
  );
}
