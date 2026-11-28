import React from 'react';
import { Box, BookOpen } from 'lucide-react';
import { Room3DId } from '../data/artHistoryData';
import { InlineThumb } from './ArtworkImage';

interface HeaderProps {
  mode: 'compendium' | '3d';
  active3DRoom: Room3DId;
  onToggleMode: (target: 'compendium' | '3d') => void;
  readProgress: number;
  onNavigateSection: (sectionId: string, imageKey: string) => void;
}

const ROOM_THUMB_MAP: Record<Room3DId, string> = {
  cinquecento: 'hero_athens',
  venecia: 'master_tiziano',
  manierismo: 'parmigianino_cuello',
  flandes: 'flemish_vaneyck',
};

const NAV_LINKS = [
  { id: 'sec-cinquecento', label: 'Cinquecento', imageKey: 'hero_athens' },
  { id: 'sec-maestros', label: 'Maestros', imageKey: 'master_leonardo' },
  { id: 'sec-manierismo', label: 'Manierismo', imageKey: 'parmigianino_cuello' },
  { id: 'sec-flamenca', label: 'Flandes', imageKey: 'flemish_vaneyck' },
  { id: 'sec-evaluacion', label: 'Evaluación', imageKey: 'sixtina_juicio' },
];

export const Header: React.FC<HeaderProps> = ({
  mode,
  active3DRoom,
  onToggleMode,
  readProgress,
  onNavigateSection,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5] border-b border-[#D6CEBE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark with miniature framed painting */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onToggleMode('compendium');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-serif-display text-xl font-bold tracking-tight text-[#1C1917] inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 hover:text-[#9A3412] transition-colors"
        >
          <InlineThumb imageKey="hero_athens" alt="La escuela de Atenas" sizeClass="w-7 h-5" />
          <span>Historia del Arte</span>
        </a>

        {/* Zone 2: Clean single-line nav links, each carrying its corresponding painting thumbnail */}
        {mode === 'compendium' ? (
          <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-medium text-[#57534E]">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id, item.imageKey)}
                className="inline-flex items-center gap-2 hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <InlineThumb imageKey={item.imageKey} alt={item.label} sizeClass="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        ) : (
          <div className="hidden md:flex items-center gap-2 text-xs text-[#57534E] whitespace-nowrap shrink-0">
            <InlineThumb imageKey={ROOM_THUMB_MAP[active3DRoom]} sizeClass="w-6 h-5" />
            <span>Galería Espacial 3D</span>
            <span aria-hidden="true">·</span>
            <span>Haz clic en las obras para ampliar su lámina</span>
          </div>
        )}

        {/* Zone 3: Single Primary Action with room/compendium painting thumbnail */}
        <div className="shrink-0">
          {mode === 'compendium' ? (
            <button
              type="button"
              onClick={() => onToggleMode('3d')}
              className="py-1.5 px-3.5 bg-[#1C1917] text-[#FBF9F5] hover:bg-[#9A3412] transition-colors text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <InlineThumb imageKey={ROOM_THUMB_MAP[active3DRoom]} sizeClass="w-5 h-4" />
              <Box className="w-3.5 h-3.5" />
              <span>Museo 3D</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onToggleMode('compendium')}
              className="py-1.5 px-3.5 bg-[#1C1917] text-[#FBF9F5] hover:bg-[#9A3412] transition-colors text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <InlineThumb imageKey="hero_athens" sizeClass="w-5 h-4" />
              <BookOpen className="w-3.5 h-3.5" />
              <span>Volver al texto</span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      {mode === 'compendium' && (
        <div className="w-full h-[2px] bg-[#EBE4D8]">
          <div
            className="h-full bg-[#9A3412] transition-all duration-150"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      )}
    </header>
  );
};
