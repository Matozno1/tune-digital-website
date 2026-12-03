import { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1C1C] via-[#141414] to-[#0E0E0E] p-6 text-center ${className}`}
      >
        <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#A0A0A0]">
          {fallbackTitle || 'Tune Digital'}
        </span>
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
