'use client';

import { Habit } from '@/types/habits';

interface HabitCardProps {
  habit: Habit;
  completed: boolean;
  onToggle: (habitId: string, completed: boolean) => void;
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

const colorMap: Record<string, { text: string }> = {
  Discipline: { text: 'primary' },
  Productivity: { text: 'blue-400' },
  Health: { text: 'success' },
};

export default function HabitCard({ habit, completed, onToggle }: HabitCardProps) {
  const colors = colorMap[habit.category];
  const icon = iconMap[habit.id] || 'check_circle';

  return (
    <label
      className={`group relative flex items-center gap-4 p-3 rounded-xl bg-card-dark border transition-all duration-300 cursor-pointer ${
        completed
          ? 'border-primary/50 bg-primary/5'
          : 'border-card-border hover:border-card-border/80'
      }`}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={(e) => onToggle(habit.id, e.target.checked)}
        className="size-5 rounded border-card-border bg-black/40 text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer transition-all"
      />
      <div
        className={`flex items-center justify-center size-10 rounded-lg bg-card-border text-${colors.text} border border-white/5 transition-all`}
      >
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <div className="flex flex-col gap-0 flex-1">
        <span className="font-display text-sm font-medium text-white">
          {habit.name}
        </span>
        <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
          {habit.category}
        </span>
      </div>
    </label>
  );
}
