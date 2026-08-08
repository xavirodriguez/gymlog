/**
 * Dashboard Screen Component - Gym Control Center
 */
import { Activity, Dumbbell, Flame, History, Play, Plus, TrendingUp, Trophy } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { StatWidget } from '../components/dashboard/StatWidget';
import { WeeklyVolumeChart } from '../components/dashboard/WeeklyVolumeChart';
import { RoutineCard } from '../components/routines/RoutineCard';
import { StatisticsService } from '../domain/statistics/statisticsService';
import { Exercise } from '../types/exercise';
import { Routine } from '../types/routine';
import { OverallStats } from '../types/statistics';
import { Workout } from '../types/workout';

interface DashboardScreenProps {
  routines: Routine[];
  allExercises: Exercise[];
  recentWorkouts: Workout[];
  onStartRoutine: (routineId: string) => void;
  onStartFreestyle: () => void;
  onSelectTab: (tab: string) => void;
  onSelectWorkout: (workoutId: string) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  routines,
  allExercises,
  recentWorkouts,
  onStartRoutine,
  onStartFreestyle,
  onSelectTab,
  onSelectWorkout
}) => {
  const [stats, setStats] = useState<OverallStats | null>(null);

  useEffect(() => {
    StatisticsService.getOverallStats().then(setStats);
  }, [recentWorkouts]);

  return (
    <div className="space-y-8 pb-20 md:pb-8">
      {/* Quick Hero Banner / Today Section */}
      <div className="bg-[#121212] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest">
            <Flame className="w-3.5 h-3.5" />
            <span>SESIÓN DE HOY</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
            ¿Listo para entrenar hoy?
          </h1>
          <p className="text-xs text-white/60 font-medium leading-relaxed">
            Registra tu serie en pocos segundos. Historial, carga progresiva y temporizador 100% offline.
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <button
              onClick={onStartFreestyle}
              className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider rounded-xl flex items-center space-x-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>INICIAR ENTRENAMIENTO LIBRE</span>
            </button>
            <button
              onClick={() => onSelectTab('routines')}
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold uppercase text-xs tracking-wider border border-white/10 rounded-xl transition cursor-pointer"
            >
              Ver Mis Rutinas ({routines.length})
            </button>
          </div>
        </div>
      </div>

      {/* Numerical Stats Widgets Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatWidget
          label="Entrenamientos"
          value={stats?.totalWorkouts || 0}
          subValue="Sesiones registradas"
          icon={Dumbbell}
          accentColor="emerald"
        />
        <StatWidget
          label="Volumen Total"
          value={`${(stats?.totalVolumeKg || 0).toLocaleString()} kg`}
          subValue="Masa total levantada"
          icon={TrendingUp}
          accentColor="emerald"
        />
        <StatWidget
          label="Series Completadas"
          value={stats?.totalSetsLogged || 0}
          subValue="Series de trabajo"
          icon={Activity}
          accentColor="blue"
        />
        <StatWidget
          label="Racha Actual"
          value={`${stats?.currentStreakDays || 0} días`}
          subValue="Constancia semanal"
          icon={Trophy}
          accentColor="purple"
        />
      </div>

      {/* Quick Launch Starter Routines */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black uppercase tracking-tight text-white">Plantillas de Rutina</h2>
          <button
            onClick={() => onSelectTab('routines')}
            className="text-xs font-bold uppercase tracking-wider text-emerald-400 hover:underline cursor-pointer"
          >
            Ver todas →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {routines.slice(0, 3).map((routine) => (
            <RoutineCard
              key={routine.id}
              routine={routine}
              allExercises={allExercises}
              onStartWorkout={onStartRoutine}
              onEdit={() => onSelectTab('routines')}
              onDuplicate={() => {}}
              onDelete={() => {}}
            />
          ))}
        </div>
      </div>

      {/* Weekly Volume & Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Volume Progress Bars */}
        {stats && <WeeklyVolumeChart distribution={stats.muscleDistribution} />}

        {/* Recent Activity List */}
        <div className="bg-[#121212] border border-white/10 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-black text-white text-base uppercase tracking-tight flex items-center space-x-2">
              <History className="w-5 h-5 text-emerald-400" />
              <span>Actividad Reciente</span>
            </h3>
            <button
              onClick={() => onSelectTab('history')}
              className="text-xs font-bold uppercase tracking-wider text-emerald-400 hover:underline cursor-pointer"
            >
              Ver Historial
            </button>
          </div>

          <div className="space-y-3">
            {recentWorkouts.length === 0 ? (
              <div className="text-center py-8 text-white/40 text-xs uppercase tracking-wider font-bold">
                Aún no has completado entrenamientos. ¡Inicia tu primera sesión hoy!
              </div>
            ) : (
              recentWorkouts.slice(0, 4).map((w) => (
                <div
                  key={w.id}
                  onClick={() => onSelectWorkout(w.id)}
                  className="p-3.5 bg-[#0a0a0a] hover:bg-white/5 border border-white/10 rounded-xl flex items-center justify-between transition cursor-pointer"
                >
                  <div>
                    <h4 className="font-bold text-white text-sm uppercase">{w.name}</h4>
                    <p className="text-xs text-white/50 font-mono mt-0.5">
                      {new Date(w.startedAt).toLocaleDateString('es-ES', {
                        day: 'numeric',
                        month: 'short'
                      })}{' '}
                      • {w.completedSetsCount || 0} series • {w.totalVolumeKg || 0} kg
                    </p>
                  </div>
                  <span className="text-emerald-400 text-xs font-bold">Ver →</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
