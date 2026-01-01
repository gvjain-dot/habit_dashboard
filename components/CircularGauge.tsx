'use client';

interface CircularGaugeProps {
  percentage: number;
  tasksRemaining: number;
}

export default function CircularGauge({ percentage, tasksRemaining }: CircularGaugeProps) {
  // Calculate stroke offset (220 is the path length, invert for clockwise)
  const strokeOffset = 220 - (percentage / 100) * 220;

  return (
    <div className="flex flex-col items-center justify-center p-8 rounded-3xl bg-card-dark border border-card-border shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
      <h3 className="font-display text-sm font-bold tracking-widest uppercase text-text-muted mb-6 z-10">
        Daily Sync Rate
      </h3>
      <div className="relative w-48 h-28 mb-2 z-10">
        <svg className="w-full h-full transform translate-y-2" viewBox="0 0 100 55">
          <path className="gauge-bg" d="M 10 50 A 40 40 0 0 1 90 50"></path>
          <path
            className="gauge-progress"
            d="M 10 50 A 40 40 0 0 1 90 50"
            style={{ strokeDashoffset: strokeOffset }}
          ></path>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <span className="font-display text-5xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
            {percentage}
            <span className="text-xl text-primary">%</span>
          </span>
        </div>
      </div>
      <p className="text-xs font-mono text-primary text-center bg-primary/10 border border-primary/20 px-3 py-1 rounded-full z-10">
        {tasksRemaining} TASKS REMAINING
      </p>
      <div className="absolute -bottom-10 inset-x-0 h-32 bg-primary/5 blur-3xl rounded-full pointer-events-none"></div>
    </div>
  );
}
