'use client';

import { DailyEntry } from '@/types/habits';

interface YearlyOverviewProps {
  entries: DailyEntry[];
  year: number;
  totalHabits: number;
}

export default function YearlyOverview({ entries, year, totalHabits }: YearlyOverviewProps) {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];

  const getMonthCompletion = (month: number) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    let totalCompletion = 0;
    let daysPassed = 0;

    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayDate = new Date(year, month, day);

      // Only count days that have already passed
      if (dayDate > today) break;

      daysPassed++;
      const entry = entries.find(e => e.date === dateStr);

      if (entry) {
        const completed = Object.values(entry.habits).filter(Boolean).length;
        totalCompletion += totalHabits > 0 ? (completed / totalHabits) * 100 : 0;
      }
      // If no entry, count as 0% (failed day)
    }

    return daysPassed > 0 ? totalCompletion / daysPassed : 0;
  };

  const getColorClass = (percentage: number) => {
    if (percentage === 0) return 'bg-card-border';
    if (percentage < 25) return 'bg-red-500/40';
    if (percentage < 50) return 'bg-orange/40';
    if (percentage < 75) return 'bg-blue-400/40';
    return 'bg-primary/40';
  };

  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-display text-xl font-bold text-white">
        {year} Overview
      </h3>

      {/* Year Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {months.map((monthName, index) => {
          const completion = getMonthCompletion(index);
          const colorClass = getColorClass(completion);
          const currentMonth = new Date().getMonth();
          const currentYear = new Date().getFullYear();
          const isCurrentMonth = index === currentMonth && year === currentYear;

          return (
            <div
              key={monthName}
              className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                isCurrentMonth
                  ? 'border-primary ring-2 ring-primary/30'
                  : 'border-card-border'
              } ${colorClass}`}
            >
              <div className="font-display text-sm font-bold text-white">{monthName}</div>
              <div className="text-2xl font-display font-bold text-white mt-1">
                {Math.round(completion)}
                <span className="text-sm text-text-muted">%</span>
              </div>
              {isCurrentMonth && (
                <div className="text-[9px] font-mono text-primary uppercase mt-1">Current</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Yearly Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
        <div className="p-4 rounded-xl bg-card-dark border border-card-border">
          <div className="text-[10px] font-mono text-text-muted uppercase mb-1">Yearly Avg</div>
          <div className="font-display text-2xl font-bold text-white">
            {Math.round(
              months.reduce((sum, _, i) => sum + getMonthCompletion(i), 0) / 12
            )}%
          </div>
        </div>
        <div className="p-4 rounded-xl bg-card-dark border border-card-border">
          <div className="text-[10px] font-mono text-text-muted uppercase mb-1">Best Month</div>
          <div className="font-display text-sm font-bold text-primary">
            {months[months.reduce((best, _, i, arr) =>
              getMonthCompletion(i) > getMonthCompletion(best) ? i : best
            , 0)]}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-card-dark border border-card-border">
          <div className="text-[10px] font-mono text-text-muted uppercase mb-1">Total Days</div>
          <div className="font-display text-2xl font-bold text-white">
            {entries.filter(e => {
              const entryYear = new Date(e.date).getFullYear();
              return entryYear === year;
            }).length}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-card-dark border border-card-border">
          <div className="text-[10px] font-mono text-text-muted uppercase mb-1">Consistency</div>
          <div className="font-display text-sm font-bold text-orange">
            {entries.filter(e => {
              const entryYear = new Date(e.date).getFullYear();
              if (entryYear !== year) return false;
              const completed = Object.values(e.habits).filter(Boolean).length;
              return completed >= 5;
            }).length} good days
          </div>
        </div>
      </div>
    </div>
  );
}
