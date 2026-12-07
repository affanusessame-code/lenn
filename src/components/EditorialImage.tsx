import { useState } from 'react';
import { Camera } from 'lucide-react';
import { type MediaAsset } from '../config/media';
import { useLanguage } from '../context/LanguageContext';

interface EditorialImageProps {
  asset: MediaAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function EditorialImage({
  asset,
  className = '',
  imgClassName = '',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: EditorialImageProps) {
  const { lang } = useLanguage();
  const [hasError, setHasError] = useState(false);

  const alt = lang === 'ar' ? asset.altAr : asset.altEn;

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#DFD1BE]/40 text-[#292521] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Camera className="w-6 h-6 text-[#B39A68] mb-3" strokeWidth={1.25} />
        <span className="font-editorial text-sm opacity-80 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <picture className={`block overflow-hidden bg-[#DFD1BE]/25 ${className}`}>
      {asset.avifSrc && <source srcSet={asset.avifSrc} type="image/avif" sizes={sizes} />}
      {asset.webpSrc && <source srcSet={asset.webpSrc} type="image/webp" sizes={sizes} />}
      <img
        src={asset.src}
        alt={alt}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{ objectPosition: asset.objectPosition ?? 'center center' }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </picture>
  );
}
