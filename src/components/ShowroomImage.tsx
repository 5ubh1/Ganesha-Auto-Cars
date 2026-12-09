import { useState } from 'react';
import { Car } from 'lucide-react';

interface ShowroomImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export function ShowroomImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Ganesha Auto Cars',
  fallbackSubtitle = 'WTC Mangga Dua · Jakarta Utara',
}: ShowroomImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECEAE4] via-[#E3E0D7] to-[#D6D2C7] text-[#3A3F47] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 border border-[#CFCBC0] flex items-center justify-center mb-3">
          <Car className="w-6 h-6 text-[#8C6629]" aria-hidden="true" />
        </div>
        <p className="font-display text-base font-semibold text-[#14181F]">{fallbackTitle}</p>
        <p className="text-xs text-[#5A606A] mt-1">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
