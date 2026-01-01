'use client';

interface DayData {
  day: string;
  completed: boolean;
  percentage?: number;
  isToday?: boolean;
  isFuture?: boolean;
}

interface WeeklyLogProps {
  weekData: DayData[];
}

export default function WeeklyLog({ weekData }: WeeklyLogProps) {
  return (
    <div className="flex flex-col p-6 rounded-3xl bg-card-dark border border-card-border">
      <h3 className="font-display text-sm font-bold tracking-widest uppercase text-text-muted mb-5 flex justify-between items-center">
        Weekly Log
        <span className="material-symbols-outlined text-sm">history</span>
      </h3>
      <div className="grid grid-cols-7 gap-2">
        {weekData.map((dayData, index) => (
          <div
            key={index}
            className={`flex flex-col items-center gap-2 ${dayData.isFuture ? 'opacity-50' : 'group cursor-default'}`}
          >
            <div
              className={`size-8 rounded flex items-center justify-center ${
                dayData.isFuture
                  ? 'bg-white/5 border border-dashed border-white/20'
                  : dayData.isToday
                  ? 'border border-primary text-primary shadow-[0_0_10px_rgba(0,240,255,0.3)] animate-pulse'
                  : dayData.completed
                  ? 'bg-primary/20 border border-primary/40 text-primary shadow-[0_0_5px_rgba(0,240,255,0.2)]'
                  : 'bg-red-500/10 border border-red-500/30 text-red-500'
              }`}
            >
              {dayData.isFuture ? null : dayData.isToday ? (
                <span className="text-[8px] font-bold">{dayData.percentage}%</span>
              ) : dayData.completed ? (
                <span className="material-symbols-outlined text-[16px]">check_small</span>
              ) : (
                <span className="material-symbols-outlined text-[14px]">close</span>
              )}
            </div>
            <span
              className={`text-[10px] font-mono ${
                dayData.isToday
                  ? 'text-primary font-bold'
                  : 'text-text-muted group-hover:text-white transition-colors'
              }`}
            >
              {dayData.day}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
