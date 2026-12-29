/**
 * Offline-safe Exercise Media Renderer
 * Uses local static JPG thumbnails in catalog grids and animated GIFs in detail views,
 * with automatic fallback chain: GIF -> JPG -> placeholder icon.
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
      <div className={`flex items-center justify-center bg-black/40 text-white/30 ${className}`}>
        <Dumbbell className="h-10 w-10" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center bg-white ${className}`}>
      <img
        src={currentSrc}
        alt={`Demostración de ${exercise.name}`}
        loading={mode === 'thumbnail' ? 'lazy' : 'eager'}
        decoding="async"
        onError={() => setCandidateIndex((prev) => prev + 1)}
        className={`h-full w-full object-contain ${imgClassName}`}
      />
    </div>
  );
};
