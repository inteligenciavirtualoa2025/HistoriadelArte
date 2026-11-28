import React, { useState } from 'react';
import { getArtworkImageSrc } from '../utils/artworkPlates';
import { ARTWORK_PLATES } from '../data/artHistoryData';

interface ArtworkImageProps {
  imageKey: string;
  className?: string;
  aspectClass?: string;
  onInspect?: (imageKey: string) => void;
  showCaption?: boolean;
  captionPrefix?: string;
}

export const ArtworkImage: React.FC<ArtworkImageProps> = ({
  imageKey,
  className = '',
  aspectClass = 'aspect-[4/3]',
  onInspect,
  showCaption = false,
  captionPrefix,
}) => {
  const [failed, setFailed] = useState(false);
  const meta = ARTWORK_PLATES[imageKey];
  const src = getArtworkImageSrc(imageKey);
  const title = meta?.title ?? 'Lámina de Historia del Arte';

  return (
    <figure className={`group relative overflow-hidden ${className}`}>
      <div
        className={`relative w-full ${aspectClass} bg-[#EBE4D8] border border-[#D6CEBE] overflow-hidden`}
      >
        {!failed ? (
          <img
            src={src}
            alt={title}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#EBE4D8] text-[#1C1917]">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="mb-2 text-[#9A3412]"
            >
              <rect x="3" y="3" width="18" height="18" rx="1" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span className="text-xs font-medium">{title}</span>
          </div>
        )}

        {onInspect && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspect(imageKey);
            }}
            aria-label={`Ampliar lámina: ${title}`}
            className="absolute bottom-2.5 right-2.5 px-3 py-1.5 text-xs font-medium bg-[#1C1917]/90 text-[#FBF9F5] border border-[#FBF9F5]/20 hover:bg-[#9A3412] transition-colors cursor-pointer whitespace-nowrap"
          >
            Ver lámina
          </button>
        )}
      </div>

      {showCaption && meta && (
        <figcaption className="mt-2 text-xs text-[#57534E] leading-relaxed">
          {captionPrefix && <span className="font-semibold text-[#1C1917] mr-1">{captionPrefix}</span>}
          <span className="font-serif-display italic text-sm text-[#1C1917]">{meta.title}</span>
          <span> · {meta.artist} ({meta.year})</span>
        </figcaption>
      )}
    </figure>
  );
};

interface InlineThumbProps {
  imageKey: string;
  alt?: string;
  sizeClass?: string;
}

export const InlineThumb: React.FC<InlineThumbProps> = ({
  imageKey,
  alt,
  sizeClass = 'w-6 h-5',
}) => {
  const meta = ARTWORK_PLATES[imageKey];
  const src = getArtworkImageSrc(imageKey);
  return (
    <img
      src={src}
      alt={alt ?? meta?.title ?? 'Cuadro'}
      referrerPolicy="no-referrer"
      className={`${sizeClass} object-cover border border-[#D6CEBE] shrink-0 bg-[#EBE4D8]`}
    />
  );
};

interface WorkThumbnailLinkProps {
  imageKey: string;
  label?: string;
  onInspect: (imageKey: string) => void;
  stopPropagation?: boolean;
  compact?: boolean;
}

export const WorkThumbnailLink: React.FC<WorkThumbnailLinkProps> = ({
  imageKey,
  label,
  onInspect,
  stopPropagation = false,
  compact = false,
}) => {
  const meta = ARTWORK_PLATES[imageKey];
  const title = label ?? meta?.title ?? imageKey;
  const src = getArtworkImageSrc(imageKey);

  return (
    <button
      type="button"
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        onInspect(imageKey);
      }}
      title={meta ? `Ver cuadro: ${meta.title} (${meta.artist})` : `Ver cuadro: ${title}`}
      className={`inline-flex items-center gap-2 border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] hover:bg-[#EBE4D8] text-left transition-colors cursor-pointer group ${
        compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
      }`}
    >
      <img
        src={src}
        alt={title}
        referrerPolicy="no-referrer"
        className={`${
          compact ? 'w-7 h-5' : 'w-9 h-7'
        } object-cover border border-[#D6CEBE] shrink-0 bg-[#EBE4D8] group-hover:scale-105 transition-transform duration-200`}
      />
      <span className="font-semibold text-[#1C1917] group-hover:text-[#9A3412] leading-tight">
        {title}
      </span>
    </button>
  );
};
