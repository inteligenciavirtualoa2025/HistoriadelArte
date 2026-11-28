import { useEffect, useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { Header } from './components/Header';
import { CompendiumSections } from './components/CompendiumSections';
import { QuizSection } from './components/QuizSection';
import { Museum3DViewport } from './components/Museum3DViewport';
import { ImageModal } from './components/ImageModal';
import { ARTWORK_PLATES, Room3DId } from './data/artHistoryData';
import { getArtworkImageSrc } from './utils/artworkPlates';

export default function App() {
  const [mode, setMode] = useState<'compendium' | '3d'>('compendium');
  const [active3DRoom, setActive3DRoom] = useState<Room3DId>('cinquecento');
  const [inspectImageKey, setInspectImageKey] = useState<string | null>(null);
  const [sectionSpotlightKey, setSectionSpotlightKey] = useState<string | null>(null);
  const [readProgress, setReadProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      if (mode !== 'compendium') return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setReadProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  const handleOpen3DRoom = (roomId: Room3DId) => {
    setActive3DRoom(roomId);
    setSectionSpotlightKey(null);
    setMode('3d');
    window.scrollTo({ top: 0 });
  };

  const handleNavigateSection = (sectionId: string, imageKey: string) => {
    setSectionSpotlightKey(imageKey);
    if (mode !== 'compendium') {
      setMode('compendium');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const spotlightMeta = sectionSpotlightKey ? ARTWORK_PLATES[sectionSpotlightKey] : null;

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      <Header
        mode={mode}
        active3DRoom={active3DRoom}
        onToggleMode={(target) => {
          setMode(target);
          if (target === '3d') {
            setSectionSpotlightKey(null);
            window.scrollTo({ top: 0 });
          }
        }}
        readProgress={readProgress}
        onNavigateSection={handleNavigateSection}
      />

      {mode === 'compendium' ? (
        <>
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <CompendiumSections
              onInspectImage={(key) => setInspectImageKey(key)}
              onOpen3DRoom={handleOpen3DRoom}
            />
            <QuizSection onInspectImage={(key) => setInspectImageKey(key)} />
          </main>

          <footer className="border-t border-[#D6CEBE] bg-[#F4EFE6] py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#57534E]">
              <p className="font-semibold text-[#1C1917]">
                Historia del Arte · Cuaderno Universitario Interactivo
              </p>
              <p>Cinquecento · Escuela Veneciana · Manierismo · Primitivos Flamencos</p>
            </div>
          </footer>

          {spotlightMeta && (
            <aside className="fixed bottom-4 right-4 z-30 w-80 border border-[#1C1917] bg-[#FBF9F5] p-3 flex items-center gap-3 shadow-sm">
              <button
                type="button"
                onClick={() => setInspectImageKey(spotlightMeta.key)}
                className="w-16 h-14 shrink-0 border border-[#D6CEBE] bg-[#EBE4D8] overflow-hidden cursor-pointer"
                aria-label={`Ampliar ${spotlightMeta.title}`}
              >
                <img
                  src={getArtworkImageSrc(spotlightMeta.key)}
                  alt={spotlightMeta.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-[#9A3412] font-semibold">
                  Lámina de Sección
                </p>
                <p className="font-serif-display text-sm font-bold text-[#1C1917] truncate">
                  {spotlightMeta.title}
                </p>
                <button
                  type="button"
                  onClick={() => setInspectImageKey(spotlightMeta.key)}
                  className="text-[11px] font-semibold text-[#1C1917] hover:text-[#9A3412] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>Ampliar cuadro</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setSectionSpotlightKey(null)}
                aria-label="Cerrar lámina destacada"
                className="p-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer self-start"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </aside>
          )}
        </>
      ) : (
        <main className="flex-1">
          <Museum3DViewport
            key={active3DRoom}
            initialRoom={active3DRoom}
            onInspectImage={(key) => setInspectImageKey(key)}
          />
        </main>
      )}

      <ImageModal
        imageKey={inspectImageKey}
        onClose={() => setInspectImageKey(null)}
        onOpen3DRoom={handleOpen3DRoom}
      />
    </div>
  );
}
