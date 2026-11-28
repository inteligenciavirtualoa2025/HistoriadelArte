import React, { useState } from 'react';
import { Box, Maximize2, RotateCw, ChevronRight } from 'lucide-react';
import {
  ARTWORK_PLATES,
  ARCHITECTURE_MONUMENTS,
  CINQUECENTO_PILLARS,
  ERA_STAGES,
  FLEMISH_MASTERS,
  GRAND_MASTERS,
  MANIERISMO_TRAITS,
  Room3DId,
  VENETIAN_MASTERS,
} from '../data/artHistoryData';
import { getArtworkImageSrc } from '../utils/artworkPlates';
import { ArtworkImage } from './ArtworkImage';

interface CompendiumSectionsProps {
  onInspectImage: (imageKey: string) => void;
  onOpen3DRoom: (roomId: Room3DId) => void;
}

const HERO_CONCEPTS = [
  { id: 'concept_disegno', label: 'Disegno vs. Colorito' },
  { id: 'concept_sfumato', label: 'Sfumato y Terribilità' },
  { id: 'concept_serpentinata', label: 'Línea Serpentinata' },
  { id: 'concept_veladuras', label: 'Veladuras al Óleo' },
];

const TIMELINE_ITEMS = [
  {
    period: 'c. 1420 – 1569 · Flandes',
    text: 'Primitivos Flamencos (Van Eyck, Van der Weyden, El Bosco) hasta Bruegel el Viejo.',
    imageKey: 'timeline_flandes',
  },
  {
    period: 'c. 1500 – 1520 · Pleno Renacimiento',
    text: 'Roma papal: Leonardo, Miguel Ángel y Rafael alcanzan la armonía clásica.',
    imageKey: 'timeline_pleno',
  },
  {
    period: 'c. 1520 – 1600 · Manierismo y Venecia',
    text: 'Crisis tras el Saco de Roma (1527), artificio formal y auge cromático veneciano.',
    imageKey: 'timeline_manierismo',
  },
];

export const CompendiumSections: React.FC<CompendiumSectionsProps> = ({
  onInspectImage,
  onOpen3DRoom,
}) => {
  // Hero interactive concept state
  const [activeConceptKey, setActiveConceptKey] = useState<string>('concept_disegno');
  // Section 1A: 6 Pillars
  const [activePillarIdx, setActivePillarIdx] = useState<number>(0);
  // Section 1B: Era slider
  const [eraIdx, setEraIdx] = useState<number>(1);
  // Section 2A: Flip cards flipped map
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  // Section 2B: School comparator view
  const [schoolView, setSchoolView] = useState<'comparativa' | 'venecianos' | 'sixtina'>('comparativa');
  // Section 3A: Manierismo trait
  const [manierismoIdx, setManierismoIdx] = useState<number>(0);
  // Section 3B: Expanded architecture cards
  const [openArchIds, setOpenArchIds] = useState<Record<string, boolean>>({ 'arch-1': true });
  // Section 4A: Flemish filter
  const [flemishFilter, setFlemishFilter] = useState<'all' | 'xv' | 'xvi'>('all');
  // Section 4B: Museum focus mode
  const [museumFocus, setMuseumFocus] = useState<'flandes' | 'italia'>('flandes');

  const activeConceptMeta = ARTWORK_PLATES[activeConceptKey];
  const activePillar = CINQUECENTO_PILLARS[activePillarIdx];
  const activeEra = ERA_STAGES[eraIdx];
  const activeManierismo = MANIERISMO_TRAITS[manierismoIdx];
  const filteredFlemish =
    flemishFilter === 'all'
      ? FLEMISH_MASTERS
      : FLEMISH_MASTERS.filter((m) => m.era === flemishFilter);

  const toggleFlipCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleArchCard = (id: string) => {
    setOpenArchIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-16">
      {/* ===================================================================== */}
      {/* HERO EDITORIAL                                                        */}
      {/* ===================================================================== */}
      <section className="pt-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Compendio Sistematizado · Siglos XV – XVI
              </p>
              <h1
                className="font-serif-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight leading-[1.08] text-[#1C1917]"
                style={{ textWrap: 'balance' }}
              >
                Del Clasicismo del Cinquecento a la Revolución Óptica Flamenca
              </h1>
              <p className="text-base text-[#57534E] leading-relaxed max-w-2xl">
                Análisis historiográfico, técnico e iconográfico de las grandes escuelas pictóricas europeas: el equilibrio piramidal de Roma y Florencia, el cromatismo atmosférico de Venecia, la ruptura anticlásica del Manierismo tras 1527 y el empirismo luminoso de los Primitivos Flamencos.
              </p>
            </div>

            {/* Interactive Concept Selector (every click displays a related image) */}
            <div className="border border-[#D6CEBE] bg-[#F4EFE6] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
                  Conceptos Rectores · Selecciona para inspeccionar lámina
                </span>
                <button
                  type="button"
                  onClick={() => onOpen3DRoom(activeConceptMeta.room3d)}
                  className="text-xs font-semibold text-[#9A3412] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Ver sala 3D</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {HERO_CONCEPTS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveConceptKey(c.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      activeConceptKey === c.id
                        ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                        : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border-t border-[#D6CEBE] pt-4">
                <div className="sm:col-span-5">
                  <ArtworkImage
                    imageKey={activeConceptKey}
                    aspectClass="aspect-[4/3]"
                    onInspect={onInspectImage}
                  />
                </div>
                <div className="sm:col-span-7 space-y-1.5">
                  <p className="text-xs text-[#57534E]">
                    {activeConceptMeta.artist} · {activeConceptMeta.year}
                  </p>
                  <h3 className="font-serif-display text-xl font-bold text-[#1C1917]">
                    {activeConceptMeta.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#292524] leading-relaxed">
                    {activeConceptMeta.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <ArtworkImage
              imageKey="hero_athens"
              aspectClass="aspect-[16/10] lg:h-full"
              className="flex-1"
              onInspect={onInspectImage}
              showCaption
              captionPrefix="Fig. 1 —"
            />
          </div>
        </div>

        {/* Chronological Synthesis Strip (3 clickable cards with image thumbnails) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#D6CEBE] pt-6">
          {TIMELINE_ITEMS.map((item) => (
            <button
              key={item.imageKey}
              type="button"
              onClick={() => onInspectImage(item.imageKey)}
              className="text-left border border-[#D6CEBE] bg-[#F4EFE6] hover:border-[#1C1917] transition-colors p-4 flex items-center gap-4 cursor-pointer group"
            >
              <div className="w-20 h-20 shrink-0 bg-[#EBE4D8] border border-[#D6CEBE] overflow-hidden">
                <img
                  src={getArtworkImageSrc(item.imageKey)}
                  alt={item.period}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-bold text-[#9A3412] tabular-nums">{item.period}</p>
                <p className="text-xs text-[#292524] leading-relaxed">{item.text}</p>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534E] group-hover:text-[#1C1917]">
                  <span>Inspeccionar obra</span>
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MÓDULO 01: EL CINQUECENTO                                             */}
      {/* ===================================================================== */}
      <section id="sec-cinquecento" className="border-t border-[#D6CEBE] pt-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6CEBE] pb-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
              01. Italia Siglo XVI
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
              El Cinquecento: Plenitud del Clasicismo
            </h2>
          </div>
          <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
            El centro artístico se desplaza de Florencia (tras la caída de los Médici y Savonarola) hacia la Roma de los papas mecenas (Julio II, León X).
          </p>
        </div>

        {/* Foundations & Historiographical Distinction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 max-w-prose">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
              Fundamentos Históricos y Estéticos
            </p>
            <p className="text-base leading-relaxed text-[#292524] first-letter:text-5xl first-letter:font-serif-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none">
              El <strong>Cinquecento</strong> (los «quinientos», s. XVI) representa la fase madura del Renacimiento. No abarca estilísticamente todo el siglo de manera uniforme: su primer cuarto (<strong>c. 1500–1520</strong>) constituye el <strong>Alto Renacimiento o Clasicismo</strong>, donde el humanismo neoplatónico, la proporción matemática y la dignidad del artista como genio intelectual —superando el estatus artesanal medieval— alcanzan su cénit.
            </p>
            <p className="text-base leading-relaxed text-[#292524]">
              Se abandona lo anecdótico y decorativo propio del <em>Quattrocento</em> para buscar la <strong>simplificación, claridad y grandiosidad</strong>. La pintura se consolida como arte liberal y los grandes programas iconográficos exaltan tanto el poder del Pontificado como los ideales filosóficos de la Antigüedad clásica.
            </p>
          </div>

          <div className="lg:col-span-5 border border-[#D6CEBE] bg-[#F4EFE6] p-5 space-y-4">
            <button
              type="button"
              onClick={() => onInspectImage('era_cinquecento')}
              className="w-full text-left space-y-3 cursor-pointer group"
            >
              <ArtworkImage imageKey="era_cinquecento" aspectClass="aspect-[16/9]" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                  Distinción Historiográfica Clave
                </p>
                <h3 className="font-serif-display text-2xl font-bold text-[#1C1917] mt-0.5 group-hover:text-[#9A3412] transition-colors">
                  Cinquecento ≠ Manierismo
                </h3>
                <p className="text-sm text-[#292524] leading-relaxed mt-1">
                  Mientras el Pleno Renacimiento (1500–1520) persigue la <strong>serenidad, simetría y equilibrio</strong> (<em>La escuela de Atenas</em>, <em>La Gioconda</em>), a partir de c. 1520 y especialmente tras el <strong>Saco de Roma (1527)</strong> irrumpe el Manierismo, caracterizado por la tensión, el artificio y el desequilibrio.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onInspectImage('master_leonardo')}
              className="w-full text-left border-t border-[#D6CEBE] pt-3 flex items-center gap-3 cursor-pointer group"
            >
              <img
                src={getArtworkImageSrc('master_leonardo')}
                alt="Técnica de Leonardo da Vinci"
                referrerPolicy="no-referrer"
                className="w-14 h-14 object-cover border border-[#D6CEBE] shrink-0"
              />
              <p className="text-xs text-[#57534E] leading-relaxed group-hover:text-[#1C1917]">
                <strong className="text-[#1C1917]">Dato técnico:</strong> <em>La Última Cena</em> de Leonardo (1495–1498) no es un fresco tradicional, sino pintura mural al temple y óleo <em>al seco</em>, causa de su temprano deterioro.
              </p>
            </button>
          </div>
        </div>

        {/* Interactivo 1.1: Las 6 Innovaciones Pictóricas */}
        <div className="border border-[#1C1917] bg-[#F4EFE6] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D6CEBE] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Explorador Interactivo 1.1
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                Las 6 Innovaciones Pictóricas del Cinquecento
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onOpen3DRoom('cinquecento')}
              className="py-1.5 px-3.5 border border-[#1C1917] bg-[#FBF9F5] hover:bg-[#1C1917] hover:text-[#FBF9F5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap self-start"
            >
              <Box className="w-3.5 h-3.5" />
              <span>Explorar Sala I en 3D</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist">
            {CINQUECENTO_PILLARS.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={idx === activePillarIdx}
                onClick={() => setActivePillarIdx(idx)}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  idx === activePillarIdx
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                {pillar.tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-t border-[#D6CEBE] pt-5">
            <div className="md:col-span-7 space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                {activePillar.tag}
              </p>
              <h4 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                {activePillar.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#292524]">{activePillar.desc}</p>
              <p className="text-xs font-semibold text-[#57534E] pt-1">
                {activePillar.example}
              </p>
            </div>
            <div className="md:col-span-5">
              <ArtworkImage
                imageKey={activePillar.imageKey}
                aspectClass="aspect-[4/3]"
                onInspect={onInspectImage}
                showCaption
              />
            </div>
          </div>
        </div>

        {/* Interactivo 1.2: Deslizador Morfológico 1480 - 1550 */}
        <div className="border border-[#D6CEBE] bg-[#EBE4D8]/60 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Simulador Morfológico 1.2 · Deslizador Cronológico
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                Transformación de la Composición y la Luz (1480 – 1550)
              </h3>
            </div>
            <span className="text-xs font-bold tabular-nums text-[#1C1917] border border-[#1C1917] bg-[#FBF9F5] px-3 py-1 whitespace-nowrap">
              {activeEra.badge}
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="range"
              min={0}
              max={2}
              step={1}
              value={eraIdx}
              onChange={(e) => setEraIdx(parseInt(e.target.value, 10))}
              aria-label="Selector de etapa estilística"
              className="museum-slider"
            />
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setEraIdx(0)}
                className={`text-left cursor-pointer ${eraIdx === 0 ? 'text-[#9A3412]' : 'text-[#57534E]'}`}
              >
                1480 · Quattrocento Tardío
              </button>
              <button
                type="button"
                onClick={() => setEraIdx(1)}
                className={`text-center cursor-pointer ${eraIdx === 1 ? 'text-[#9A3412]' : 'text-[#57534E]'}`}
              >
                1508 · Pleno Cinquecento
              </button>
              <button
                type="button"
                onClick={() => setEraIdx(2)}
                className={`text-right cursor-pointer ${eraIdx === 2 ? 'text-[#9A3412]' : 'text-[#57534E]'}`}
              >
                1540 · Manierismo
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <ArtworkImage
                imageKey={activeEra.imageKey}
                aspectClass="aspect-[4/3]"
                onInspect={onInspectImage}
                showCaption
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-1.5">
                <p className="text-[11px] uppercase tracking-widest text-[#9A3412] font-semibold">
                  Estructura Espacial
                </p>
                <p className="text-xs leading-relaxed text-[#292524]">{activeEra.space}</p>
              </div>
              <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-1.5">
                <p className="text-[11px] uppercase tracking-widest text-[#9A3412] font-semibold">
                  Luz y Contorno
                </p>
                <p className="text-xs leading-relaxed text-[#292524]">{activeEra.light}</p>
              </div>
              <div className="border border-[#D6CEBE] bg-[#FBF9F5] p-4 space-y-1.5">
                <p className="text-[11px] uppercase tracking-widest text-[#9A3412] font-semibold">
                  Canon y Actitud
                </p>
                <p className="text-xs leading-relaxed text-[#292524]">{activeEra.body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MÓDULO 02: LA TRÍADA CLÁSICA Y LA ESCUELA VENECIANA                   */}
      {/* ===================================================================== */}
      <section id="sec-maestros" className="border-t border-[#D6CEBE] pt-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6CEBE] pb-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
              02. Focos Pictóricos Italianos
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
              La Tríada Clásica y la Escuela Veneciana
            </h2>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#57534E]">
            <span>Roma / Florencia (Disegno)</span>
            <span aria-hidden="true">·</span>
            <span>Venecia (Colorito)</span>
          </div>
        </div>

        {/* Interactivo 2.1: Tarjetas Giratorias con imagen real en portada y acceso a lámina */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
              Tarjetas Giratorias 2.1 · Haz clic en cada maestro para girar y consultar su obra
            </p>
            <button
              type="button"
              onClick={() => onOpen3DRoom('venecia')}
              className="text-xs font-semibold text-[#9A3412] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <Box className="w-3.5 h-3.5" />
              <span>Abrir Atelier en 3D</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GRAND_MASTERS.map((master) => {
              const isFlipped = !!flippedCards[master.id];
              return (
                <div
                  key={master.id}
                  onClick={() => toggleFlipCard(master.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlipCard(master.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Tarjeta de ${master.name}`}
                  className={`flip-card flip-perspective h-[390px] cursor-pointer ${
                    isFlipped ? 'flipped' : ''
                  }`}
                >
                  <div className="flip-inner">
                    {/* Front Face */}
                    <div className="flip-front border border-[#1C1917] bg-[#F4EFE6] flex flex-col justify-between overflow-hidden">
                      <div className="aspect-[4/3] w-full bg-[#EBE4D8] border-b border-[#D6CEBE] overflow-hidden">
                        <img
                          src={getArtworkImageSrc(master.imageKey)}
                          alt={master.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] text-[#9A3412] font-semibold tabular-nums">
                            {master.dates} · {master.origin}
                          </p>
                          <h3 className="font-serif-display text-xl font-bold text-[#1C1917] mt-0.5">
                            {master.name}
                          </h3>
                          <p className="text-xs text-[#57534E] mt-0.5">{master.role}</p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-[#D6CEBE] text-xs font-semibold">
                          <span>{master.tagline}</span>
                          <span className="inline-flex items-center gap-1 text-[#9A3412]">
                            <span>Girar</span>
                            <RotateCw className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Back Face */}
                    <div className="flip-back border border-[#1C1917] bg-[#FBF9F5] p-5 flex flex-col justify-between">
                      <div className="space-y-3 overflow-y-auto">
                        <div className="flex items-center justify-between border-b border-[#D6CEBE] pb-2">
                          <span className="text-[11px] uppercase tracking-widest text-[#9A3412] font-semibold">
                            {master.techTitle}
                          </span>
                          <span className="text-[11px] text-[#57534E]">{master.name}</span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#292524]">
                          {master.techText}
                        </p>
                        <div className="p-3 bg-[#F4EFE6] border border-[#D6CEBE] text-xs leading-relaxed">
                          <strong className="block text-[#1C1917] mb-0.5">Obras clave:</strong>
                          <span className="text-[#57534E]">{master.works}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#D6CEBE]">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onInspectImage(master.imageKey);
                          }}
                          className="text-xs font-semibold text-[#1C1917] hover:text-[#9A3412] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Ampliar lámina</span>
                        </button>
                        <span className="text-[11px] font-semibold text-[#57534E]">
                          Clic para volver
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactivo 2.2: Laboratorio Comparativo */}
        <div className="border border-[#D6CEBE] bg-[#F4EFE6] p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D6CEBE] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Laboratorio Comparativo 2.2
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                Contraste de Escuelas y Maestros de Venecia
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSchoolView('comparativa')}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  schoolView === 'comparativa'
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                Roma vs. Venecia
              </button>
              <button
                type="button"
                onClick={() => setSchoolView('venecianos')}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  schoolView === 'venecianos'
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                4 Maestros Venecianos
              </button>
              <button
                type="button"
                onClick={() => setSchoolView('sixtina')}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  schoolView === 'sixtina'
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                Caso: Capilla Sixtina
              </button>
            </div>
          </div>

          {schoolView === 'comparativa' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 overflow-x-auto">
                <table className="w-full text-left border-collapse border border-[#1C1917] text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#1C1917] text-[#FBF9F5]">
                      <th className="p-3 border border-[#1C1917]">Criterio Formal</th>
                      <th className="p-3 border border-[#1C1917]">Florentino-Romana</th>
                      <th className="p-3 border border-[#1C1917]">Escuela Veneciana</th>
                    </tr>
                  </thead>
                  <tbody className="bg-[#FBF9F5]">
                    {[
                      {
                        c: 'Principio Rector',
                        r: 'Primacía del dibujo (disegno) y la estructura racional.',
                        v: 'Primacía del color (colorito) y la luz atmosférica.',
                        key: 'school_comparison',
                      },
                      {
                        c: 'Contorno y Pincelada',
                        r: 'Contornos nítidos y definidos; modelado escultórico.',
                        v: 'Formas fundidas con la luz; pincelada suelta y visible.',
                        key: 'master_tiziano',
                      },
                      {
                        c: 'Soporte y Técnica',
                        r: 'Fresco monumental y pintura sobre tabla.',
                        v: 'Óleo sobre lienzo (adaptado a la humedad lagunar).',
                        key: 'venetian_giorgione',
                      },
                      {
                        c: 'Temática y Tono',
                        r: 'Religiosa, humanista y filosófica; belleza ideal heroica.',
                        v: 'Paisaje poético, mitología sensual y lujo palaciego.',
                        key: 'venetian_verones',
                      },
                    ].map((row) => (
                      <tr
                        key={row.c}
                        onClick={() => onInspectImage(row.key)}
                        className="hover:bg-[#EBE4D8] transition-colors cursor-pointer"
                      >
                        <td className="p-3 border border-[#D6CEBE] font-semibold bg-[#EBE4D8]/60">
                          {row.c}
                        </td>
                        <td className="p-3 border border-[#D6CEBE]">{row.r}</td>
                        <td className="p-3 border border-[#D6CEBE]">{row.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-[11px] text-[#57534E] mt-2">
                  Haz clic en cualquier fila de la tabla para abrir una obra representativa de ese criterio.
                </p>
              </div>
              <div className="lg:col-span-5">
                <ArtworkImage
                  imageKey="school_comparison"
                  aspectClass="aspect-[4/3]"
                  onInspect={onInspectImage}
                  showCaption
                />
              </div>
            </div>
          )}

          {schoolView === 'venecianos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {VENETIAN_MASTERS.map((vm) => (
                <button
                  key={vm.name}
                  type="button"
                  onClick={() => onInspectImage(vm.imageKey)}
                  className="text-left border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] transition-colors flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-[#EBE4D8] border-b border-[#D6CEBE] overflow-hidden">
                      <img
                        src={getArtworkImageSrc(vm.imageKey)}
                        alt={vm.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-[11px] text-[#9A3412] font-semibold tabular-nums">
                        {vm.dates}
                      </p>
                      <h4 className="font-serif-display text-xl font-bold text-[#1C1917]">
                        {vm.name}
                      </h4>
                      <p className="text-xs text-[#292524] leading-relaxed">{vm.desc}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-3 text-[11px] font-semibold text-[#57534E] group-hover:text-[#9A3412]">
                    Ver lámina →
                  </div>
                </button>
              ))}
            </div>
          )}

          {schoolView === 'sixtina' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                type="button"
                onClick={() => onInspectImage('sixtina_boveda')}
                className="text-left border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] transition-colors cursor-pointer group"
              >
                <ArtworkImage imageKey="sixtina_boveda" aspectClass="aspect-[16/9]" />
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#14532D] font-semibold tabular-nums">
                    1508 – 1512 · Encargo de Julio II
                  </p>
                  <h4 className="font-serif-display text-2xl font-bold text-[#1C1917] group-hover:text-[#9A3412]">
                    Bóveda de la Capilla Sixtina (Pleno Renacimiento)
                  </h4>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    Sustituye el cielo estrellado de Piermatteo d&apos;Amelia. Arquitectura fingida que enmarca 9 escenas del Génesis (<em>La Creación de Adán</em>), profetas, sibilas e <em>ignudi</em>. La restauración de 1980 reveló un Miguel Ángel sorprendentemente colorista.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onInspectImage('sixtina_juicio')}
                className="text-left border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] transition-colors cursor-pointer group"
              >
                <ArtworkImage imageKey="sixtina_juicio" aspectClass="aspect-[16/9]" />
                <div className="p-5 space-y-2">
                  <p className="text-xs text-[#9A3412] font-semibold tabular-nums">
                    1536 – 1541 · Encargo de Pablo III
                  </p>
                  <h4 className="font-serif-display text-2xl font-bold text-[#1C1917] group-hover:text-[#9A3412]">
                    El Juicio Final (Manierismo)
                  </h4>
                  <p className="text-sm text-[#292524] leading-relaxed">
                    Muro del altar (destruyendo frescos previos de Perugino). Composición única, abigarrada y sin marcos arquitectónicos, dominada por la <em>terribilità</em>, el pesimismo tras la Reforma y el Saco de Roma, y cuerpos en torsión dramática.
                  </p>
                </div>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MÓDULO 03: EL MANIERISMO Y ARQUITECTURA DE FIN DE SIGLO               */}
      {/* ===================================================================== */}
      <section id="sec-manierismo" className="border-t border-[#D6CEBE] pt-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6CEBE] pb-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
              03. Crisis del Clasicismo (c. 1520 – 1600)
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
              El Manierismo: Artificio, Tensión y Virtuosismo
            </h2>
          </div>
          <p className="text-xs font-semibold text-[#9A3412] tabular-nums">
            Hito histórico · Saco de Roma (1527)
          </p>
        </div>

        <p className="text-base leading-relaxed text-[#292524] max-w-3xl">
          Al alcanzar la perfección clásica en una sola generación, los artistas posteriores optan por pintar <strong><em>a la maniera</em></strong> («al estilo») de Miguel Ángel y Rafael, pero subvirtiendo deliberadamente sus reglas. En un contexto de guerras italianas, Reforma protestante (1517), Saco de Roma (1527) y Concilio de Trento (1545–1563), surge un arte cortesano, intelectual y sofisticado que preludia el Barroco.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactivo 3.1: Rasgos del Manierismo */}
          <div className="lg:col-span-7 border border-[#D6CEBE] bg-[#F4EFE6] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Selector de Rasgos 3.1
              </p>
              <button
                type="button"
                onClick={() => onOpen3DRoom('manierismo')}
                className="text-xs font-semibold text-[#1C1917] hover:text-[#9A3412] inline-flex items-center gap-1 cursor-pointer"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Ver Sala III en 3D</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MANIERISMO_TRAITS.map((trait, idx) => (
                <button
                  key={trait.id}
                  type="button"
                  onClick={() => setManierismoIdx(idx)}
                  className={`p-3 text-left text-xs font-semibold border transition-colors cursor-pointer ${
                    idx === manierismoIdx
                      ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                      : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                  }`}
                >
                  {trait.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center border-t border-[#D6CEBE] pt-5">
              <div className="sm:col-span-7 space-y-2">
                <h3 className="font-serif-display text-xl font-bold text-[#1C1917]">
                  {activeManierismo.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#292524]">{activeManierismo.text}</p>
                <p className="text-xs font-semibold text-[#57534E] pt-1">
                  {activeManierismo.examples}
                </p>
              </div>
              <div className="sm:col-span-5">
                <ArtworkImage
                  imageKey={activeManierismo.imageKey}
                  aspectClass="aspect-[3/4]"
                  onInspect={onInspectImage}
                />
              </div>
            </div>
          </div>

          {/* Obra Paradigma: La Virgen del cuello largo */}
          <div className="lg:col-span-5 border border-[#1C1917] bg-[#EBE4D8]/70 p-6 space-y-4">
            <ArtworkImage
              imageKey="parmigianino_cuello"
              aspectClass="aspect-[3/4]"
              onInspect={onInspectImage}
            />
            <div className="space-y-2">
              <p className="text-xs text-[#9A3412] font-semibold">
                Obra Paradigma · Galería de los Uffizi, Florencia
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                La Virgen del cuello largo
              </h3>
              <p className="text-xs font-semibold text-[#57534E] tabular-nums">
                Parmigianino · 1534–1540 · Óleo sobre tabla (216,5 × 132,5 cm)
              </p>
              <p className="text-sm leading-relaxed text-[#292524]">
                Presenta proporciones irreales (cuello y dedos estilizados), el Niño dormido prefigurando la <em>Pietà</em>, hacinamiento de ángeles a la izquierda y un vacío espacial a la derecha con una columna sin capitel y un diminuto San Jerónimo.
              </p>
              <p className="text-xs text-[#57534E] border-t border-[#D6CEBE] pt-2">
                <strong className="text-[#1C1917]">Proyección en España:</strong> El Greco sintetiza en Toledo el color veneciano y las figuras alargadas manieristas (<em>El entierro del señor de Orgaz</em>).
              </p>
            </div>
          </div>
        </div>

        {/* Interactivo 3.2: Apéndice Arquitectónico */}
        <div className="border border-[#D6CEBE] bg-[#F4EFE6] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D6CEBE] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Apéndice Arquitectónico 3.2
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                Del Rigor de Bramante al Artificio Manierista y Palladio
              </h3>
            </div>
            <span className="text-xs text-[#57534E]">
              Pulsa cada monumento para desplegar su ficha y ver su lámina
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ARCHITECTURE_MONUMENTS.map((arch) => {
              const isOpen = !!openArchIds[arch.id];
              return (
                <div
                  key={arch.id}
                  className="border border-[#D6CEBE] bg-[#FBF9F5] flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => toggleArchCard(arch.id)}
                    className="text-left w-full cursor-pointer group"
                  >
                    <div className="aspect-[16/10] w-full bg-[#EBE4D8] border-b border-[#D6CEBE] overflow-hidden">
                      <img
                        src={getArtworkImageSrc(arch.imageKey)}
                        alt={arch.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-[11px] font-semibold text-[#9A3412] tabular-nums">
                        {arch.date}
                      </p>
                      <h4 className="font-serif-display text-lg font-bold text-[#1C1917]">
                        {arch.title}
                      </h4>
                      {isOpen && (
                        <p className="text-xs leading-relaxed text-[#292524] pt-2 border-t border-[#D6CEBE]">
                          {arch.detail}
                        </p>
                      )}
                    </div>
                  </button>
                  <div className="px-4 pb-3 flex items-center justify-between text-[11px] font-semibold border-t border-[#D6CEBE]/60 pt-2">
                    <button
                      type="button"
                      onClick={() => toggleArchCard(arch.id)}
                      className="text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                    >
                      {isOpen ? 'Ocultar ficha −' : 'Ver ficha +'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectImage(arch.imageKey)}
                      className="text-[#9A3412] hover:underline cursor-pointer"
                    >
                      Ampliar lámina
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* MÓDULO 04: LA PINTURA FLAMENCA                                        */}
      {/* ===================================================================== */}
      <section id="sec-flamenca" className="border-t border-[#D6CEBE] pt-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D6CEBE] pb-5">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
              04. Renacimiento Nórdico (Siglos XV – XVI)
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#1C1917]">
              La Escuela Flamenca: Revolución del Óleo y Realismo
            </h2>
          </div>
          <p className="text-xs text-[#57534E]">Focos: Brujas, Gante, Bruselas y Amberes</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 max-w-prose">
            <p className="text-base leading-relaxed text-[#292524]">
              Paralelamente al Quattrocento italiano, en los <strong>Países Bajos borgoñones</strong> florece una escuela impulsada por el auge urbano y una <strong>burguesía mercantil</strong> que demanda obras de formato íntimo para devoción privada y prestigio social.
            </p>
            <p className="text-base leading-relaxed text-[#292524]">
              A diferencia de Italia, los <strong>Primitivos Flamencos</strong> no parten de la Antigüedad clásica ni de la perspectiva matemática lineal, sino de la tradición miniaturista del Gótico Internacional y de una <strong>observación empírica microscópica</strong>. Aunque no inventaron el óleo, sistematizaron su uso mediante capas finas y <strong>veladuras translúcidas</strong> sobre preparación blanca, logrando una luminosidad interna comparable a las joyas.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
              Géneros Innovadores en Flandes
            </p>
            <button
              type="button"
              onClick={() => onInspectImage('flemish_memling')}
              className="w-full text-left border border-[#D6CEBE] bg-[#F4EFE6] hover:border-[#1C1917] p-3.5 flex items-center gap-3.5 cursor-pointer group"
            >
              <img
                src={getArtworkImageSrc('flemish_memling')}
                alt="Retrato psicológico flamenco"
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-cover border border-[#D6CEBE] shrink-0"
              />
              <p className="text-xs leading-relaxed text-[#292524]">
                <strong className="text-[#1C1917] block">Retrato Psicológico:</strong>
                Busto de tres cuartos (no frontal), fondo oscuro neutro, rostro penetrante y manos portando símbolos (estilo <em>hispano-flamenco</em>).
              </p>
            </button>

            <button
              type="button"
              onClick={() => onInspectImage('flemish_patinir')}
              className="w-full text-left border border-[#D6CEBE] bg-[#F4EFE6] hover:border-[#1C1917] p-3.5 flex items-center gap-3.5 cursor-pointer group"
            >
              <img
                src={getArtworkImageSrc('flemish_patinir')}
                alt="Paisaje panorámico flamenco"
                referrerPolicy="no-referrer"
                className="w-16 h-16 object-cover border border-[#D6CEBE] shrink-0"
              />
              <p className="text-xs leading-relaxed text-[#292524]">
                <strong className="text-[#1C1917] block">Paisaje y Cotidianidad:</strong>
                Ventanas abiertas (Van Eyck), paisajes panorámicos en tres planos cromáticos (Patinir) y escenas campesinas (Bruegel).
              </p>
            </button>
          </div>
        </div>

        {/* Interactivo 4.1: Catálogo de 7 Maestros Flamencos */}
        <div className="border border-[#D6CEBE] bg-[#F4EFE6] p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D6CEBE] pb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Catálogo Interactivo 4.1
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                Maestros y Obras Clave de la Pintura Flamenca
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'Todos (7)' },
                { id: 'xv', label: 'Primitivos s. XV' },
                { id: 'xvi', label: 'Siglo XVI y Transición' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setFlemishFilter(btn.id as 'all' | 'xv' | 'xvi')}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    flemishFilter === btn.id
                      ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                      : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onOpen3DRoom('flandes')}
                className="px-3 py-1.5 text-xs font-semibold border border-[#1C1917] bg-[#FBF9F5] hover:bg-[#9A3412] hover:text-[#FBF9F5] inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Box className="w-3.5 h-3.5" />
                <span>Sala IV 3D</span>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#1C1917] text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1C1917] text-[#FBF9F5]">
                  <th className="p-3 border border-[#1C1917]">Artista y Lámina</th>
                  <th className="p-3 border border-[#1C1917]">Etapa</th>
                  <th className="p-3 border border-[#1C1917]">Obra Paradigmática</th>
                  <th className="p-3 border border-[#1C1917]">Rasgo Distintivo</th>
                </tr>
              </thead>
              <tbody className="bg-[#FBF9F5]">
                {filteredFlemish.map((m) => (
                  <tr
                    key={m.id}
                    onClick={() => onInspectImage(m.imageKey)}
                    className="hover:bg-[#EBE4D8] transition-colors cursor-pointer"
                  >
                    <td className="p-3 border border-[#D6CEBE]">
                      <div className="flex items-center gap-3">
                        <img
                          src={getArtworkImageSrc(m.imageKey)}
                          alt={m.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-11 object-cover border border-[#D6CEBE] shrink-0"
                        />
                        <div>
                          <span className="font-bold text-[#1C1917] block">{m.name}</span>
                          <span className="text-[11px] text-[#57534E] tabular-nums">
                            {m.dates}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 border border-[#D6CEBE] text-xs font-semibold text-[#57534E] whitespace-nowrap">
                      {m.eraLabel}
                    </td>
                    <td className="p-3 border border-[#D6CEBE] font-medium text-[#1C1917]">
                      {m.work}
                    </td>
                    <td className="p-3 border border-[#D6CEBE] text-[#292524]">{m.trait}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-[#57534E]">
            Pulsa sobre cualquier maestro en la tabla para inspeccionar la reproducción de su obra y su ficha técnica.
          </p>
        </div>

        {/* Interactivo 4.2: Contrastador Binario Flandes vs Italia */}
        <div className="border border-[#D6CEBE] bg-[#EBE4D8]/60 p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                Contrastador Binario 4.2
              </p>
              <h3 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                ¿Cómo distinguir en un museo Flandes frente a Italia?
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setMuseumFocus('flandes')}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  museumFocus === 'flandes'
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                Inspección Cercana (Flandes)
              </button>
              <button
                type="button"
                onClick={() => setMuseumFocus('italia')}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  museumFocus === 'italia'
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-[#FBF9F5] text-[#1C1917] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                Distancia Racional (Italia)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-t border-[#D6CEBE] pt-5">
            <div className="md:col-span-5">
              <ArtworkImage
                imageKey={museumFocus === 'flandes' ? 'museum_flandes' : 'museum_italia'}
                aspectClass="aspect-[4/3]"
                onInspect={onInspectImage}
              />
            </div>
            <div className="md:col-span-7 space-y-3">
              {museumFocus === 'flandes' ? (
                <>
                  <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                    Protocolo de Lectura Visual · Escuela Flamenca
                  </p>
                  <h4 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                    Inspección Microscópica y Simbolismo Oculto
                  </h4>
                  <p className="text-sm leading-relaxed text-[#292524]">
                    Exige acercarse a pocos centímetros de la tabla. La técnica mixta (base al temple para el dibujo y <strong>veladuras translúcidas al óleo</strong> sobre preparación blanca) refracta la luz como una gema. Cada objeto cotidiano (un perro, unos zuecos, un espejo convexo o un lirio) opera como metáfora teológica o moral en un interior burgués detallado.
                  </p>
                  <ul className="text-xs text-[#57534E] space-y-1 border-t border-[#D6CEBE] pt-3">
                    <li>Soporte habitual: Tabla de roble.</li>
                    <li>Texturas táctiles: pieles, metales, cristales y brocados.</li>
                    <li>Ventana abierta a un paisaje minucioso.</li>
                  </ul>
                </>
              ) : (
                <>
                  <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
                    Protocolo de Lectura Visual · Renacimiento Italiano
                  </p>
                  <h4 className="font-serif-display text-2xl font-bold text-[#1C1917]">
                    Contemplación Distanciada y Orden Geométrico
                  </h4>
                  <p className="text-sm leading-relaxed text-[#292524]">
                    Exige alejarse para abarcar la arquitectura espacial unitaria. La composición se subordina a la <strong>perspectiva lineal matemática</strong>, la simetría piramidal y las proporciones anatómicas clásicas. Se depura lo anecdótico para otorgar peso escultórico y dignidad humanista a la figura central.
                  </p>
                  <ul className="text-xs text-[#57534E] space-y-1 border-t border-[#D6CEBE] pt-3">
                    <li>Soporte habitual: Fresco mural, tabla o lienzo (Venecia).</li>
                    <li>Anatomía idealizada y escorzos monumentales.</li>
                    <li>Claridad estructural y unidad de acción.</li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
