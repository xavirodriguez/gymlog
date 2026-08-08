/**
 * Exercise Card Component
 */
import { Dumbbell, Star } from 'lucide-react';
import React from 'react';
import { Exercise } from '../../types/exercise';
import { Badge } from '../common/Badge';

interface ExerciseCardProps {
  exercise: Exercise;
  isFavorite: boolean;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onClick: (exercise: Exercise) => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  isFavorite,
  onToggleFavorite,
  onClick
}) => {
  return (
    <div
      onClick={() => onClick(exercise)}
      className="bg-[#121212] border border-white/10 hover:border-emerald-500/50 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 hover:scale-[1.01] shadow-xl cursor-pointer group"
    >
      <div>
        <div className="relative mb-4 aspect-video overflow-hidden rounded-xl bg-black/40 border border-white/10">
          {exercise.gifUrl || exercise.image ? (
            <img
              src={exercise.gifUrl || exercise.image}
              alt={`Demostración de ${exercise.name}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-white/30">
              <Dumbbell className="h-10 w-10" aria-hidden="true" />
            </div>
          )}
        </div>
        {/* Top Header Row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-black text-white uppercase tracking-tight group-hover:text-emerald-400 transition text-base line-clamp-1">
                {exercise.name}
              </h4>
              <p className="text-xs text-white/50 font-medium">{exercise.target}</p>
            </div>
          </div>

          {/* Favorite Star Button */}
          <button
            onClick={(e) => onToggleFavorite(exercise.id, e)}
            className={`p-2 rounded-xl transition cursor-pointer ${
              isFavorite
                ? 'text-emerald-400 bg-emerald-500/20 border border-emerald-500/40'
                : 'text-white/30 hover:text-white bg-white/5'
            }`}
            title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-emerald-400' : ''}`} />
          </button>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          <Badge variant="amber">{exercise.muscleGroup}</Badge>
          <Badge variant="zinc">{exercise.equipment}</Badge>
          <Badge variant="blue">{exercise.category}</Badge>
        </div>
      </div>
    </div>
  );
};
