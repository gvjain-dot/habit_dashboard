'use client';

import { Habit } from '@/types/habits';

interface HabitCardProps {
  habit: Habit;
  completed: boolean;
  onToggle: (habitId: string, completed: boolean) => void;
  consecutiveMissedDays?: number;
}

const iconMap: Record<string, string> = {
  'cold-shower': 'ac_unit',
  'meditation': 'self_improvement',
  'read': 'menu_book',
  'applied-jobs': 'work',
  'leetcode': 'code',
  'no-porn': 'block',
  'social-media': 'phone_android',
  'sleep': 'bedtime',
};

const colorMap: Record<string, { text: string; border: string; glow: string }> = {
  Discipline: { text: 'primary', border: 'primary/30', glow: 'primary' },
  Productivity: { text: 'orange', border: 'orange/30', glow: 'orange' },
  Health: { text: 'success', border: 'success/30', glow: 'success' },
};

export default function HabitCard({ habit, completed, onToggle, consecutiveMissedDays = 0 }: HabitCardProps) {
  const colors = colorMap[habit.category];
  const icon = iconMap[habit.id] || 'check_circle';
  const showWarning = !completed && consecutiveMissedDays >= 3;

  const getCategoryColor = () => {
    if (colors.text === 'primary') return '#00f0ff';
    if (colors.text === 'orange') return '#ff8c42';
    return '#00ff9d';
  };

  const categoryColor = getCategoryColor();

  return (
    <label
      className={`group relative flex items-center gap-4 p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
        completed
          ? `border-${colors.border} bg-${colors.text}/5 shadow-[0_0_15px_rgba(0,240,255,0.1)]`
          : 'bg-card-dark border-grey-dark/50 hover:border-grey/30'
      }`}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={(e) => onToggle(habit.id, e.target.checked)}
        className={`size-5 rounded border-grey-dark bg-black/40 cursor-pointer transition-all ${
          completed ? `text-${colors.text}` : 'text-grey'
        }`}
        style={completed ? { accentColor: categoryColor } : undefined}
      />
      <div
        className={`flex items-center justify-center size-10 rounded-lg transition-all ${
          completed
            ? `bg-${colors.text}/10 text-${colors.text} border border-${colors.border}`
            : 'bg-grey-dark/20 text-grey border border-grey-dark/30'
        }`}
      >
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <div className="flex flex-col gap-0 flex-1">
        <span className={`font-display text-sm font-medium transition-colors ${
          completed ? 'text-white' : 'text-grey'
        }`}>
          {habit.name}
        </span>
        <span className={`text-[10px] font-mono uppercase tracking-wider transition-colors ${
          completed ? `text-${colors.text}` : 'text-grey-dark'
        }`}>
          {habit.category}
        </span>
      </div>
      {!completed && (
        showWarning ? (
          <div className="flex items-center gap-1 text-[10px] font-mono text-red-400 bg-red-500/10 border border-red-500/30 px-2 py-0.5 rounded animate-pulse">
            <span className="material-symbols-outlined text-[14px]">warning</span>
            MISSED {consecutiveMissedDays}D
          </div>
        ) : (
          <div className="text-[10px] font-mono text-orange/60 bg-orange/5 border border-orange/20 px-2 py-0.5 rounded">
            PENDING
          </div>
        )
      )}
    </label>
  );
}
