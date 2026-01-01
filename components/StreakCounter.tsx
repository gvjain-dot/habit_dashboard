interface StreakCounterProps {
  currentStreak: number;
  bestStreak: number;
}

export default function StreakCounter({ currentStreak, bestStreak }: StreakCounterProps) {
  const progress = bestStreak > 0 ? (currentStreak / bestStreak) * 100 : 0;

  return (
    <div className="flex flex-col p-6 rounded-3xl bg-card-dark border border-card-border relative overflow-hidden group hover:border-card-border/80 transition-all duration-300">
      <div className="absolute right-0 top-0 p-8 opacity-[0.05] group-hover:opacity-[0.1] transition-opacity duration-500 pointer-events-none text-white">
        <span className="material-symbols-outlined text-[120px]">bolt</span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="material-symbols-outlined text-orange-400">local_fire_department</span>
        <span className="font-display text-xs font-bold uppercase tracking-widest text-text-muted">
          Consistency Streak
        </span>
      </div>
      <div className="flex items-baseline gap-2 mt-2">
        <span className="font-display text-5xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
          {currentStreak}
        </span>
        <span className="text-sm font-medium text-text-muted">Cycles</span>
      </div>
      <div className="w-full bg-white/5 h-1.5 rounded-full mt-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-orange-600 to-orange-400 h-full rounded-full shadow-[0_0_8px_rgba(251,146,60,0.6)] transition-all duration-500"
          style={{ width: `${Math.min(progress, 100)}%` }}
        ></div>
      </div>
      <p className="text-[10px] font-mono text-text-muted mt-2 text-right">
        RECORD: {bestStreak} CYCLES
      </p>
    </div>
  );
}
