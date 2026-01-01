'use client';

import { useState } from 'react';
import { Habit, HabitCategory } from '@/types/habits';
import Modal from './Modal';

interface HabitManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  habits: Habit[];
  onSave: (habits: Habit[]) => void;
}

const CATEGORY_COLORS: Record<HabitCategory, string> = {
  Discipline: 'primary',
  Productivity: 'blue-400',
  Health: 'success',
};

const ICON_OPTIONS = [
  { value: 'check_circle', label: 'Check Circle' },
  { value: 'menu_book', label: 'Book' },
  { value: 'fitness_center', label: 'Fitness' },
  { value: 'self_improvement', label: 'Meditation' },
  { value: 'work', label: 'Work' },
  { value: 'code', label: 'Code' },
  { value: 'water_drop', label: 'Water' },
  { value: 'bedtime', label: 'Sleep' },
  { value: 'restaurant', label: 'Food' },
  { value: 'directions_run', label: 'Run' },
  { value: 'psychology', label: 'Brain' },
  { value: 'favorite', label: 'Heart' },
  { value: 'bolt', label: 'Energy' },
  { value: 'ac_unit', label: 'Cold' },
  { value: 'block', label: 'Block' },
  { value: 'phone_android', label: 'Phone' },
];

export default function HabitManagementModal({
  isOpen,
  onClose,
  habits,
  onSave,
}: HabitManagementModalProps) {
  const [localHabits, setLocalHabits] = useState<Habit[]>(habits);
  const [newHabit, setNewHabit] = useState({
    name: '',
    category: 'Productivity' as HabitCategory,
    icon: 'check_circle',
  });

  const handleAddHabit = () => {
    if (!newHabit.name.trim()) return;

    const habit: Habit = {
      id: newHabit.name.toLowerCase().replace(/\s+/g, '-'),
      name: newHabit.name,
      category: newHabit.category,
      order: localHabits.length + 1,
    };

    setLocalHabits([...localHabits, habit]);
    setNewHabit({ name: '', category: 'Productivity', icon: 'check_circle' });
  };

  const handleDeleteHabit = (id: string) => {
    setLocalHabits(localHabits.filter(h => h.id !== id));
  };

  const handleSave = () => {
    onSave(localHabits);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Manage Habits">
      <div className="space-y-6">
        {/* Add New Habit */}
        <div className="p-4 rounded-xl bg-card-border/30 border border-card-border">
          <h3 className="font-display text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[18px]">add_circle</span>
            Add New Habit
          </h3>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Habit name (e.g., Exercise 30min)"
              value={newHabit.name}
              onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
              className="w-full px-4 py-2 rounded-lg bg-black/40 border border-card-border text-white placeholder-text-muted focus:outline-none focus:border-primary transition-all"
            />
            <div className="grid grid-cols-3 gap-3">
              <select
                value={newHabit.category}
                onChange={(e) =>
                  setNewHabit({ ...newHabit, category: e.target.value as HabitCategory })
                }
                className="px-4 py-2 rounded-lg bg-black/40 border border-card-border text-white focus:outline-none focus:border-primary transition-all"
              >
                <option value="Discipline">Discipline</option>
                <option value="Productivity">Productivity</option>
                <option value="Health">Health</option>
              </select>
              <button
                onClick={handleAddHabit}
                className="col-span-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/30 text-primary font-medium hover:bg-primary/20 transition-all"
              >
                Add Habit
              </button>
            </div>
          </div>
        </div>

        {/* Existing Habits */}
        <div>
          <h3 className="font-display text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-orange text-[18px]">list</span>
            Your Habits ({localHabits.length})
          </h3>
          <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
            {localHabits.map((habit) => (
              <div
                key={habit.id}
                className="flex items-center justify-between p-3 rounded-lg bg-card-border/30 border border-card-border group hover:border-card-border/80 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`size-8 rounded-lg bg-card-dark flex items-center justify-center text-${CATEGORY_COLORS[habit.category]}`}
                  >
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  </div>
                  <div>
                    <div className="font-display text-sm font-medium text-white">
                      {habit.name}
                    </div>
                    <div className="text-[10px] font-mono text-text-muted uppercase">
                      {habit.category}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteHabit(habit.id)}
                  className="flex items-center justify-center size-8 rounded-lg hover:bg-red-500/10 text-text-muted hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                >
                  <span className="material-symbols-outlined text-[18px]">delete</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 rounded-lg border border-card-border text-text-muted hover:text-white hover:bg-white/5 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-3 rounded-lg bg-primary/10 border border-primary/30 text-primary font-bold hover:bg-primary/20 transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </Modal>
  );
}
