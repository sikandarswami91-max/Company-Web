import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  fallbackSubtitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#EAF2FF] via-[#DCEBFF] to-[#E6FAFC] text-[#172554]"
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 border border-[#2563EB]/20 flex items-center justify-center mb-3 shadow-sm">
          <Layers className="w-6 h-6 text-[#2563EB]" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="font-semibold text-sm text-[#172554]">{fallbackTitle}</p>
        )}
        {fallbackSubtitle && (
          <p className="text-xs text-[#475569] mt-1">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
