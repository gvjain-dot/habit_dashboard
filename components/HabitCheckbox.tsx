'use client';

import { Habit } from '@/types/habits';

interface HabitCheckboxProps {
  habit: Habit;
  checked: boolean;
  onChange: (habitId: string, checked: boolean) => void;
}

export default function HabitCheckbox({ habit, checked, onChange }: HabitCheckboxProps) {
  const categoryColors = {
    Discipline: 'border-purple-500',
    Productivity: 'border-blue-500',
    Health: 'border-green-500',
  };

  return (
    <label
      className={`flex items-center gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
        checked
          ? 'bg-green-900/20 border-green-500'
          : `bg-gray-800 ${categoryColors[habit.category]} hover:bg-gray-750`
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(habit.id, e.target.checked)}
        className="w-6 h-6 rounded border-gray-600 bg-gray-700 text-green-500 focus:ring-green-500 focus:ring-offset-gray-900 cursor-pointer"
      />
      <div className="flex-1">
        <div className="text-white font-medium">{habit.name}</div>
        <div className="text-gray-500 text-sm">{habit.category}</div>
      </div>
    </label>
  );
}
