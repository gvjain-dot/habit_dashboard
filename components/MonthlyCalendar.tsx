'use client';

import { DailyEntry } from '@/types/habits';

interface MonthlyCalendarProps {
  entries: DailyEntry[];
  year: number;
  month: number; // 1-12
  totalHabits: number;
}

export default function MonthlyCalendar({
  entries,
  year,
  month,
  totalHabits,
}: MonthlyCalendarProps) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const monthName = new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long' });

  const getCompletionForDate = (day: number) => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const entry = entries.find(e => e.date === dateStr);
    if (!entry) return 0;
    const completed = Object.values(entry.habits).filter(Boolean).length;
    return totalHabits > 0 ? (completed / totalHabits) * 100 : 0;
  };

  const getColorClass = (percentage: number) => {
    if (percentage === 0) return 'bg-card-border text-text-subtle';
    if (percentage < 25) return 'bg-red-500/20 text-red-400 border-red-500/30';
    if (percentage < 50) return 'bg-orange/20 text-orange border-orange/30';
    if (percentage < 75) return 'bg-blue-400/20 text-blue-400 border-blue-400/30';
    return 'bg-primary/20 text-primary border-primary/30';
  };

  // Create calendar grid
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-display text-xl font-bold text-white">
        {monthName} {year}
      </h3>

      {/* Day Labels */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => (
          <div key={day} className="text-center text-xs font-mono text-text-muted py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const completion = getCompletionForDate(day);
          const colorClass = getColorClass(completion);
          const today = new Date();
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() + 1 &&
            year === today.getFullYear();

          return (
            <div
              key={day}
              className={`aspect-square flex flex-col items-center justify-center rounded-lg border transition-all ${colorClass} ${
                isToday ? 'ring-2 ring-primary' : ''
              }`}
            >
              <div className="text-sm font-bold">{day}</div>
              {completion > 0 && (
                <div className="text-[9px] font-mono">{Math.round(completion)}%</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-xs font-mono text-text-muted pt-2">
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-red-500/20 border border-red-500/30" />
          &lt;25%
        </div>
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-orange/20 border border-orange/30" />
          25-50%
        </div>
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-blue-400/20 border border-blue-400/30" />
          50-75%
        </div>
        <div className="flex items-center gap-2">
          <div className="size-4 rounded bg-primary/20 border border-primary/30" />
          &gt;75%
        </div>
      </div>
    </div>
  );
}
