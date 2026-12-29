/**
 * Exercise Detail Screen - Technique Instructions & PR Analytics
 */
import { ArrowLeft, Dumbbell, Flame, Pause, Play, Plus, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Badge } from '../components/common/Badge';
import { ExerciseMedia } from '../components/exercises/ExerciseMedia';
import { ExerciseMuscleDiagram } from '../components/exercises/ExerciseMuscleDiagram';
import { StatisticsService } from '../domain/statistics/statisticsService';
import { FavoriteRepository } from '../repositories/FavoriteRepository';
import { Exercise } from '../types/exercise';
import { ExerciseStats } from '../types/statistics';

interface ExerciseDetailScreenProps {
  exercise: Exercise;
  onBack: () => void;
  onAddToWorkout: (exercise: Exercise) => void;
  hasActiveWorkout: boolean;
}

export const ExerciseDetailScreen: React.FC<ExerciseDetailScreenProps> = ({
  exercise,
  onBack,
  onAddToWorkout,
  hasActiveWorkout
}) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [stats, setStats] = useState<ExerciseStats | null>(null);
  const [isAnimated, setIsAnimated] = useState<boolean>(true);

  useEffect(() => {
    FavoriteRepository.isFavorite(exercise.id).then(setIsFavorite);
    StatisticsService.getExerciseStats(exercise.id).then(setStats);
  }, [exercise]);

  const toggleFav = async () => {
    const res = await FavoriteRepository.toggleFavorite(exercise.id);
    setIsFavorite(res);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20 md:pb-8">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-white/50 hover:text-white transition cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-bold text-xs uppercase tracking-wider">Volver al Catálogo</span>
        </button>

        <button
          onClick={toggleFav}
          className={`p-2.5 rounded-xl border transition cursor-pointer ${
            isFavorite
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
              : 'bg-[#121212] text-white/40 border-white/10 hover:text-white'
          }`}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'fill-emerald-400' : ''}`} />
        </button>
      </div>

      {/* Main Header & Muscle Diagram Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <div>
            <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/10 bg-[#141418] p-3 flex justify-center">
              <ExerciseMedia
                exercise={exercise}
                mode={isAnimated ? 'animation' : 'thumbnail'}
                className="aspect-square w-full max-w-[288px] rounded-xl border border-white/5"
                imgClassName="p-2"
              />
              {exercise.gifUrl && exercise.image && (
                <button
                  type="button"
                  onClick={() => setIsAnimated((prev) => !prev)}
                  className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-black/75 text-white text-[10px] font-bold uppercase tracking-wider flex items-center space-x-1.5 border border-white/15 hover:bg-black transition cursor-pointer backdrop-blur-sm"
                >
                  {isAnimated ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isAnimated ? 'Pausar' : 'Animar'}</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mb-2">
              <Badge variant="amber">{exercise.muscleGroup}</Badge>
              <Badge variant="zinc">{exercise.equipment}</Badge>
              <Badge variant="blue">{exercise.category}</Badge>
            </div>

            <h1 className="text-3xl font-black uppercase tracking-tight text-white">{exercise.name}</h1>
            <p className="text-xs text-white/50 mt-1 font-medium">Objetivo: {exercise.target}</p>
          </div>

          {/* Action Button */}
          {hasActiveWorkout && (
            <button
              onClick={() => onAddToWorkout(exercise)}
              className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
              <span>AÑADIR AL ENTRENAMIENTO ACTUAL</span>
            </button>
          )}

          {/* Secondary Muscle Targets */}
          {exercise.secondaryMuscles.length > 0 && (
            <div className="bg-[#121212] border border-white/10 rounded-2xl p-4">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">
                Músculos Secundarios Involucrados
              </h4>
              <div className="flex flex-wrap gap-2">
                {exercise.secondaryMuscles.map((sm) => (
                  <Badge key={sm} variant="zinc">
                    {sm}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Anatomical Muscle Vector Diagram */}
        <div>
          <ExerciseMuscleDiagram
            muscleGroup={exercise.muscleGroup}
            secondaryMuscles={exercise.secondaryMuscles}
          />
        </div>
      </div>

      {/* Technique Execution Instructions */}
      <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 space-y-3 shadow-xl">
        <h3 className="text-base font-black uppercase tracking-tight text-white flex items-center space-x-2">
          <Dumbbell className="w-5 h-5 text-emerald-400" />
          <span>Técnica de Ejecución Paso a Paso</span>
        </h3>
        <p className="text-xs text-white/70 whitespace-pre-line leading-relaxed font-medium">
          {exercise.instructions.es || exercise.instructions.en}
        </p>
      </div>

      {/* Personal Records & Analytics for this Exercise */}
      {stats?.personalRecord && (
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-emerald-400 font-black uppercase tracking-tight text-base">
            <Flame className="w-5 h-5 stroke-[2.5]" />
            <span>Tus Récords Personales (PR)</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-center">
            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-3">
              <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">Peso Máximo</span>
              <span className="text-2xl font-black text-emerald-400">
                {stats.personalRecord.maxWeight} kg
              </span>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-3">
              <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">
                1RM Estimado
              </span>
              <span className="text-2xl font-black text-emerald-400">
                {stats.personalRecord.bestEstimated1RM} kg
              </span>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-3">
              <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">Max Reps</span>
              <span className="text-2xl font-black text-emerald-400">
                {stats.personalRecord.maxReps} reps
              </span>
            </div>

            <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-3">
              <span className="text-[10px] text-white/40 font-bold block uppercase tracking-wider">Volumen Serie</span>
              <span className="text-2xl font-black text-emerald-400">
                {stats.personalRecord.bestVolumeSet} kg
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
