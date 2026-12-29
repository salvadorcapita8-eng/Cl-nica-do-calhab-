import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Clínica Dentária do Calhabé',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white p-8 text-center ${className}`}
      >
        <div className="w-10 h-px bg-gold-400/70 mb-4" aria-hidden="true" />
        <span className="font-display text-2xl tracking-tight text-white/95">
          {fallbackTitle}
        </span>
        <span className="text-xs text-gold-300/80 mt-2">Coimbra · Portugal</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
