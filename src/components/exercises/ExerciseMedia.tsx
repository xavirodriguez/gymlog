/**
 * Offline-safe Exercise Media Renderer
 * Uses local static WebP thumbnails in catalog grids and animated WebPs in detail views,
 * rendered over a dark graphite radial stage with automatic fallback chain.
 */
import { Dumbbell } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { Exercise } from '../../types/exercise';
import { resolveAssetUrl } from '../../utils/assetUrl';

interface ExerciseMediaProps {
  exercise: Exercise;
  mode?: 'thumbnail' | 'animation';
  className?: string;
  imgClassName?: string;
}

export const ExerciseMedia: React.FC<ExerciseMediaProps> = ({
  exercise,
  mode = 'thumbnail',
  className = '',
  imgClassName = ''
}) => {
  const candidates = useMemo(() => {
    const rawList =
      mode === 'animation'
        ? [exercise.gifUrl, exercise.image]
        : [exercise.image, exercise.gifUrl];
    const resolved = rawList
      .map((item) => resolveAssetUrl(item))
      .filter((item): item is string => Boolean(item));
    return [...new Set(resolved)];
  }, [exercise.gifUrl, exercise.image, mode]);

  const [candidateIndex, setCandidateIndex] = useState(0);

  useEffect(() => {
    setCandidateIndex(0);
  }, [exercise.id, mode]);

  const currentSrc = candidates[candidateIndex];

  if (!currentSrc) {
    return (
      <div
        className={`flex items-center justify-center bg-[#18181c] text-white/30 ${className}`}
      >
        <Dumbbell className="h-10 w-10" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_#2e2e36_0%,_#1a1a20_65%,_#111115_100%)] ${className}`}
    >
      <img
        src={currentSrc}
        alt={`Demostración de ${exercise.name}`}
        loading={mode === 'thumbnail' ? 'lazy' : 'eager'}
        decoding="async"
        onError={() => setCandidateIndex((prev) => prev + 1)}
        className={`h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)] ${imgClassName}`}
      />
    </div>
  );
};
