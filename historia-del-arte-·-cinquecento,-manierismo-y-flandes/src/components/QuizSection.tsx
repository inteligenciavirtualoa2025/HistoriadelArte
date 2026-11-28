import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/artHistoryData';
import { ArtworkImage } from './ArtworkImage';

interface QuizSectionProps {
  onInspectImage: (imageKey: string) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({ onInspectImage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(
    () => new Array(QUIZ_QUESTIONS.length).fill(null)
  );

  const score = answers.reduce<number>((acc, ans, idx) => {
    if (ans !== null && QUIZ_QUESTIONS[idx].options[ans].correct) return acc + 1;
    return acc;
  }, 0);

  const answeredCount = answers.filter((a) => a !== null).length;
  const activeQuestion = QUIZ_QUESTIONS[currentSlide];
  const selectedOptIdx = answers[currentSlide];

  const handleSelectOption = (optIdx: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[currentSlide] = optIdx;
      return next;
    });
  };

  const handleReset = () => {
    setAnswers(new Array(QUIZ_QUESTIONS.length).fill(null));
    setCurrentSlide(0);
  };

  return (
    <section
      id="sec-evaluacion"
      className="border-t border-[#D6CEBE] pt-12 pb-16 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#D6CEBE] pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs uppercase tracking-widest text-[#9A3412] font-semibold">
            05. Evaluación Diagnóstica
          </p>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917]">
            Seminario de Comprobación Crítica
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Cinco cuestiones de nivel universitario. Cada distractor contiene premisas parcialmente válidas: contrasta técnica, soporte y cronología antes de decidir.
          </p>
        </div>

        <div className="flex items-center gap-6 border border-[#D6CEBE] bg-[#F4EFE6] px-5 py-3.5 shrink-0">
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#57534E] font-semibold">
              Puntuación
            </p>
            <p className="text-xl font-bold tabular-nums text-[#1C1917]">
              {score} / {QUIZ_QUESTIONS.length}
            </p>
          </div>
          <div className="h-8 w-px bg-[#D6CEBE]" />
          <div>
            <p className="text-[11px] uppercase tracking-widest text-[#57534E] font-semibold">
              Progreso
            </p>
            <div className="flex items-center gap-2.5 mt-1">
              <div className="w-24 h-2 bg-[#EBE4D8] border border-[#D6CEBE] overflow-hidden">
                <div
                  className="h-full bg-[#9A3412] transition-all duration-300"
                  style={{ width: `${((currentSlide + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>
              <span className="text-xs font-semibold tabular-nums text-[#1C1917]">
                {currentSlide + 1}/{QUIZ_QUESTIONS.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Question Card with Reference Artwork Plate */}
      <div className="border border-[#1C1917] bg-[#F4EFE6] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#D6CEBE] p-5 bg-[#EBE4D8]/60 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#57534E] font-semibold">
              Referencia Visual · Cuestión {currentSlide + 1}
            </p>
            <ArtworkImage
              imageKey={activeQuestion.imageKey}
              aspectClass="aspect-[4/3]"
              onInspect={onInspectImage}
              showCaption
            />
          </div>
          <p className="text-xs text-[#57534E] leading-relaxed">
            Haz clic en «Ver lámina» para ampliar la obra de referencia y revisar su datación y técnica.
          </p>
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-4 text-xs text-[#57534E]">
              <span className="uppercase tracking-widest font-semibold text-[#9A3412] tabular-nums">
                Cuestión {currentSlide + 1} de {QUIZ_QUESTIONS.length}
              </span>
              <span className="font-medium">
                {selectedOptIdx === null
                  ? 'Sin responder'
                  : activeQuestion.options[selectedOptIdx].correct
                    ? 'Respuesta correcta'
                    : 'Revisada'}
              </span>
            </div>

            <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#1C1917] leading-snug">
              {activeQuestion.q}
            </h3>

            <div className="space-y-3">
              {activeQuestion.options.map((opt, oIdx) => {
                const isSelected = selectedOptIdx === oIdx;
                let stateClasses =
                  'bg-[#FBF9F5] border-[#D6CEBE] hover:border-[#1C1917] text-[#1C1917]';
                if (isSelected) {
                  stateClasses = opt.correct
                    ? 'bg-[#E6ECE5] border-[#14532D] text-[#1C1917]'
                    : 'bg-[#F5E6E1] border-[#9A3412] text-[#1C1917]';
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full text-left p-4 border transition-colors flex items-start gap-3.5 cursor-pointer ${stateClasses}`}
                  >
                    <span className="w-6 h-6 border border-[#1C1917] bg-[#FBF9F5] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 tabular-nums">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="text-sm leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {selectedOptIdx !== null && (
              <div
                className={`p-4 border text-sm leading-relaxed ${
                  activeQuestion.options[selectedOptIdx].correct
                    ? 'bg-[#E6ECE5] border-[#14532D]'
                    : 'bg-[#F5E6E1] border-[#9A3412]'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold text-xs uppercase tracking-wider mb-1.5">
                  {activeQuestion.options[selectedOptIdx].correct ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#14532D]" />
                      <span className="text-[#14532D]">Análisis Correcto</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-4 h-4 text-[#9A3412]" />
                      <span className="text-[#9A3412]">Distractor Parcialmente Válido</span>
                    </>
                  )}
                </div>
                <p className="text-[#1C1917]">
                  {activeQuestion.options[selectedOptIdx].feedback}
                </p>
              </div>
            )}
          </div>

          {/* Slide Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D6CEBE] pt-5">
            <button
              type="button"
              disabled={currentSlide === 0}
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              className="py-2 px-4 border border-[#D6CEBE] bg-[#FBF9F5] hover:border-[#1C1917] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Anterior</span>
            </button>

            <div className="flex items-center gap-2">
              {QUIZ_QUESTIONS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Ir a cuestión ${idx + 1}`}
                  className={`w-3 h-3 border border-[#1C1917] transition-colors cursor-pointer ${
                    idx === currentSlide
                      ? 'bg-[#9A3412]'
                      : answers[idx] !== null
                        ? 'bg-[#1C1917]'
                        : 'bg-[#FBF9F5]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={currentSlide === QUIZ_QUESTIONS.length - 1}
              onClick={() =>
                setCurrentSlide((s) => Math.min(QUIZ_QUESTIONS.length - 1, s + 1))
              }
              className="py-2 px-4 bg-[#1C1917] text-[#FBF9F5] hover:bg-[#9A3412] disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Completion Summary */}
      {answeredCount === QUIZ_QUESTIONS.length && (
        <div className="border border-[#1C1917] bg-[#E6ECE5] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-widest text-[#14532D] font-semibold">
              Evaluación Completada
            </p>
            <h4 className="font-serif-display text-2xl font-bold text-[#1C1917] tabular-nums">
              Resultado final: {score} de {QUIZ_QUESTIONS.length} aciertos
            </h4>
            <p className="text-sm text-[#292524]">
              {score === 5
                ? 'Dominio sobresaliente de las distinciones técnicas e historiográficas entre el Cinquecento, el Manierismo y la Escuela Flamenca.'
                : score >= 3
                  ? 'Buen dominio conceptual. Revisa las retroalimentaciones de los distractores parciales para afinar las precisiones técnicas.'
                  : 'Te recomendamos repasar los módulos comparativos de técnicas (fresco frente a óleo, disegno frente a colorito) y volver a intentarlo.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="py-2.5 px-4 bg-[#1C1917] text-[#FBF9F5] hover:bg-[#9A3412] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar cuestionario</span>
          </button>
        </div>
      )}
    </section>
  );
};
