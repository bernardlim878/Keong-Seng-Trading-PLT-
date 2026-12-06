import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Implements the Zero-Broken-Image Policy with referrerPolicy="no-referrer"
 * and a clean architectural fallback frame if an asset ever fails to load.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Commercial Interior Project',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#101C33] via-[#172744] to-[#0A111F] text-[#FAF9F6] p-6 text-center ${className}`}
      >
        <i className="fa-solid fa-building-columns text-2xl text-[#B5945B] mb-3" aria-hidden="true" />
        <span className="font-serif text-base font-medium tracking-wide">{fallbackTitle}</span>
        <span className="text-xs text-slate-300 mt-1">Architectural Fit-Out &amp; Ceiling</span>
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
};
