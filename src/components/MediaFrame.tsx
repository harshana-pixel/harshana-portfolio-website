import {useState} from 'react';
import {Code2} from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F6] via-[#E6ECF5] to-[#F1F5F9] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Code2 className="h-6 w-6 text-[#1D4ED8]/60 mb-2" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#334155]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EEF2F6] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
