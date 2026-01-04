'use client';

import { useState } from 'react';
import { DailyEntry, Habit } from '@/types/habits';
import DayDetailModal from './DayDetailModal';

interface MonthlyCalendarProps {
  entries: DailyEntry[];
  year: number;
  month: number; // 1-12
  totalHabits: number;
  habits: Habit[];
}

interface DayData {
  day: number;
  completion: number;
  completedCount: number;
  dateStr: string;
  isPassed: boolean;
}

export default function MonthlyCalendar({
  entries,
  year,
  month,
  totalHabits,
  habits,
}: MonthlyCalendarProps) {
  const [hoveredDay, setHoveredDay] = useState<DayData | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDay = new Date(year, month - 1, 1).getDay();
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const monthName = new Date(year, month - 1).toLocaleDateString('en-US', { month: 'long' });

  const getDataForDate = (day: number): DayData => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const entry = entries.find(e => e.date === dateStr);
    const completedCount = entry ? Object.values(entry.habits).filter(Boolean).length : 0;
    const completion = totalHabits > 0 ? (completedCount / totalHabits) * 100 : 0;
    const isPassed = completion >= 50; // 50% or more = passed
    return { day, completion, completedCount, dateStr, isPassed };
  };

  const getDayColor = (dayData: DayData, isFuture: boolean, isToday: boolean) => {
    if (isFuture) {
      return 'bg-card-dark border-grey-dark/30';
    }

    // Passed (50%+) = Cyan, Failed (<50% or no data) = Red/Orange
    if (dayData.isPassed) {
      return 'bg-primary/20 border-primary/40 hover:border-primary hover:shadow-[0_0_15px_rgba(0,240,255,0.3)]';
    }

    return 'bg-red-500/10 border-red-500/30 hover:border-red-500/60 hover:shadow-[0_0_12px_rgba(239,68,68,0.3)]';
  };

  // Calculate stats
  let passedDays = 0;
  let failedDays = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const data = getDataForDate(day);
    const dayDate = new Date(year, month - 1, day);
    if (dayDate <= new Date()) {
      if (data.isPassed) {
        passedDays++;
      } else {
        failedDays++;
      }
    }
  }

  // Create calendar grid
  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const today = new Date();
  const currentDay = today.getDate();
  const currentMonth = today.getMonth() + 1;
  const currentYear = today.getFullYear();

  const selectedEntry = selectedDate ? entries.find(e => e.date === selectedDate) : undefined;

  return (
    <>
      <DayDetailModal
        isOpen={selectedDate !== null}
        onClose={() => setSelectedDate(null)}
        date={selectedDate || ''}
        entry={selectedEntry}
        habits={habits}
      />

      <div className="h-full flex flex-col">
      {/* Compact Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display text-xl font-bold text-white">
            {monthName} {year}
          </h3>
          <div className="flex items-center gap-4 mt-2 text-xs font-mono">
            <span className="text-primary">{passedDays} passed</span>
            <span className="text-text-muted">•</span>
            <span className="text-red-400">{failedDays} failed</span>
          </div>
        </div>
      </div>

      {/* Compact Calendar Grid */}
      <div className="flex-1 flex flex-col">
        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {days.map((day, idx) => (
            <div key={idx} className="text-center text-[10px] font-mono text-text-muted">
              {day.substring(0, 1)}
            </div>
          ))}
        </div>

        {/* Calendar */}
        <div className="grid grid-cols-7 gap-2 flex-1">
          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} />;
            }

            const dayData = getDataForDate(day);
            const isToday = day === currentDay && month === currentMonth && year === currentYear;
            const isFuture = new Date(year, month - 1, day) > today;

            let bgColor = 'bg-card-dark';
            let borderColor = 'border-card-border';
            let textColor = 'text-text-muted';

            if (!isFuture) {
              if (dayData.isPassed) {
                bgColor = 'bg-primary/10';
                borderColor = 'border-primary/30';
                textColor = 'text-primary';
              } else {
                bgColor = 'bg-red-500/10';
                borderColor = 'border-red-500/30';
                textColor = 'text-red-400';
              }
            }

            return (
              <div
                key={day}
                onMouseEnter={() => setHoveredDay(dayData)}
                onMouseLeave={() => setHoveredDay(null)}
                onClick={() => !isFuture && setSelectedDate(dayData.dateStr)}
                className={`relative flex items-center justify-center rounded-lg border transition-all duration-200 min-h-[60px] ${bgColor} ${borderColor} hover:scale-105 ${
                  isToday ? 'ring-2 ring-primary ring-offset-1 ring-offset-bg-dark' : ''
                } ${!isFuture ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <span className={`text-sm font-bold ${textColor}`}>{day}</span>

                {/* Tooltip */}
                {hoveredDay?.day === day && !isFuture && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
                    <div className="bg-card-dark border border-card-border rounded px-2 py-1 shadow-xl whitespace-nowrap text-xs">
                      <span className={dayData.isPassed ? 'text-primary' : 'text-red-400'}>
                        {dayData.completedCount}/{totalHabits} ({Math.round(dayData.completion)}%)
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
    </>
  );
}
