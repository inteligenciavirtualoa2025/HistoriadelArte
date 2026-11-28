import React, { useEffect } from 'react';
import { X, Box, MapPin, Palette, Calendar } from 'lucide-react';
import { ARTWORK_PLATES, Room3DId } from '../data/artHistoryData';
import { getArtworkImageSrc } from '../utils/artworkPlates';

interface ImageModalProps {
  imageKey: string | null;
  onClose: () => void;
  onOpen3DRoom: (roomId: Room3DId) => void;
}

const ROOM_LABELS: Record<Room3DId, string> = {
  cinquecento: 'Sala I · Cinquecento',
  venecia: 'Sala II · Tríada y Venecia',
  manierismo: 'Sala III · Manierismo',
  flandes: 'Sala IV · Escuela Flamenca',
};

export const ImageModal: React.FC<ImageModalProps> = ({
  imageKey,
  onClose,
  onOpen3DRoom,
}) => {
  useEffect(() => {
    if (!imageKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [imageKey, onClose]);

  if (!imageKey) return null;
  const meta = ARTWORK_PLATES[imageKey];
  if (!meta) return null;

  const src = getArtworkImageSrc(imageKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-artwork-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-[#1C1917] text-[#1C1917] grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Artwork Image Side */}
        <div className="md:col-span-7 bg-[#EBE4D8] border-b md:border-b-0 md:border-r border-[#D6CEBE] flex items-center justify-center p-4 sm:p-6">
          <img
            src={src}
            alt={meta.title}
            referrerPolicy="no-referrer"
            className="max-h-[65vh] w-auto object-contain border border-[#1C1917]/20"
          />
        </div>

        {/* Curatorial Accession Data Side */}
        <div className="md:col-span-5 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#D6CEBE] pb-3">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                  Ficha Curatorial
                </p>
                <h3
                  id="modal-artwork-title"
                  className="font-serif-display text-2xl font-bold leading-tight mt-1"
                >
                  {meta.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar lámina"
                className="p-2 border border-[#D6CEBE] hover:border-[#1C1917] hover:bg-[#EBE4D8] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <Palette className="w-3.5 h-3.5 mt-0.5 text-[#57534E] shrink-0" />
                <div>
                  <dt className="text-[#57534E]">Autoría y técnica</dt>
                  <dd className="font-semibold text-[#1C1917]">
                    {meta.artist} · {meta.medium}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="w-3.5 h-3.5 mt-0.5 text-[#57534E] shrink-0" />
                <div>
                  <dt className="text-[#57534E]">Datación</dt>
                  <dd className="font-semibold tabular-nums text-[#1C1917]">{meta.year}</dd>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#57534E] shrink-0" />
                <div>
                  <dt className="text-[#57534E]">Conservación</dt>
                  <dd className="font-semibold text-[#1C1917]">{meta.location}</dd>
                </div>
              </div>
            </dl>

            <div className="border-t border-[#D6CEBE] pt-3">
              <p className="text-sm leading-relaxed text-[#292524]">{meta.description}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D6CEBE] pt-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpen3DRoom(meta.room3d);
              }}
              className="w-full py-2.5 px-4 bg-[#1C1917] text-[#FBF9F5] hover:bg-[#9A3412] transition-colors text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Box className="w-4 h-4" />
              <span>Abrir en {ROOM_LABELS[meta.room3d]} (3D)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
