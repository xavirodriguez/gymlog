/**
 * Header Component - Navigation & Offline Gym Toolbar
 */
import { Activity, Dumbbell, History, Layers, Settings, ShieldCheck } from 'lucide-react';
import React from 'react';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  hasActiveWorkout: boolean;
  onOpenActiveWorkout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  hasActiveWorkout,
  onOpenActiveWorkout
}) => {
  const tabs = [
    { id: 'dashboard', label: 'Inicio', icon: Layers },
    { id: 'routines', label: 'Rutinas', icon: Dumbbell },
    { id: 'exercises', label: 'Catálogo', icon: Activity },
    { id: 'history', label: 'Historial', icon: History },
    { id: 'stats', label: 'Métricas', icon: Activity },
    { id: 'settings', label: 'Ajustes', icon: Settings }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#121212] backdrop-blur border-b border-white/10 text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Offline Status Indicator */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Dumbbell className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-lg tracking-tight uppercase text-white">
                  EXERCISES <span className="text-emerald-500">OFFLINE</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <ShieldCheck className="w-3 h-3 mr-1" /> Offline 100%
                </span>
              </div>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">Diario de fuerza local</p>
            </div>
          </div>

          {/* Active Workout Floating Bar Button if active */}
          {hasActiveWorkout && (
            <button
              onClick={onOpenActiveWorkout}
              className="animate-pulse bg-emerald-500 hover:bg-emerald-400 text-black font-black uppercase text-xs tracking-wider px-4 py-2 rounded-xl flex items-center space-x-2 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-black animate-ping"></span>
              <span>ENTRENAMIENTO EN CURSO</span>
            </button>
          )}

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs uppercase font-bold tracking-wider transition cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121212] border-t border-white/10 px-2 py-1.5 flex justify-around backdrop-blur">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                isActive ? 'text-emerald-400' : 'text-white/40 hover:text-white/70'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-emerald-400' : 'text-white/40'}`} />
              <span className="text-[10px] uppercase font-black">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
