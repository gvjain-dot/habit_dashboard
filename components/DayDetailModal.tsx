'use client';

import { DailyEntry, Habit } from '@/types/habits';

interface DayDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  date: string;
  entry: DailyEntry | undefined;
  habits: Habit[];
}

export default function DayDetailModal({ isOpen, onClose, date, entry, habits }: DayDetailModalProps) {
  if (!isOpen) return null;

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const completedHabits = habits.filter(h => entry?.habits[h.id]);
  const missedHabits = habits.filter(h => !entry?.habits[h.id]);
  const completionRate = habits.length > 0
    ? Math.round((completedHabits.length / habits.length) * 100)
    : 0;

  const getStatusColor = () => {
    if (completionRate >= 80) return 'text-primary border-primary/30 bg-primary/10';
    if (completionRate >= 50) return 'text-orange border-orange/30 bg-orange/10';
    return 'text-red-400 border-red-500/30 bg-red-500/10';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-gradient-to-b from-bg-dark to-bg-dark/95 border border-card-border rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-orange/10 pointer-events-none"></div>

        {/* Header */}
        <div className="relative flex items-center justify-between p-6 border-b border-card-border bg-gradient-to-r from-card-dark/50 to-transparent">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center size-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="material-symbols-outlined text-primary text-[28px]">calendar_today</span>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-white uppercase tracking-tight">
                Day Review
              </h2>
              <p className="text-sm font-mono text-text-muted mt-1 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-primary"></span>
                {formattedDate}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex items-center justify-center size-10 rounded-lg hover:bg-red-500/10 border border-transparent hover:border-red-500/30 text-text-muted hover:text-red-400 transition-all group"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Stats */}
        <div className="relative p-6 border-b border-card-border bg-gradient-to-b from-card-dark/40 to-transparent">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 rounded-xl bg-card-dark/50 border border-card-border">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-2">Completion Rate</div>
              <div className={`font-display text-4xl font-bold ${getStatusColor()} px-4 py-2 rounded-lg inline-block border shadow-lg`}>
                {completionRate}%
              </div>
            </div>
            <div className="text-center p-4 rounded-xl bg-card-dark/50 border border-card-border">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-2">Completed</div>
              <div className="font-display text-4xl font-bold text-primary">
                {completedHabits.length}
                <span className="text-2xl text-text-muted">/{habits.length}</span>
              </div>
            </div>
            <div className="text-center p-4 rounded-xl bg-card-dark/50 border border-card-border">
              <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-2">Missed</div>
              <div className="font-display text-4xl font-bold text-red-400">
                {missedHabits.length}
              </div>
            </div>
          </div>
        </div>

        {/* Habit Lists */}
        <div className="p-6 flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 gap-6">
            {/* Completed Habits */}
            <div>
              <h3 className="font-display text-sm font-bold text-primary uppercase mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                Completed ({completedHabits.length})
              </h3>
              <div className="space-y-2">
                {completedHabits.length > 0 ? (
                  completedHabits.map(habit => (
                    <div
                      key={habit.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-primary/5 border border-primary/20"
                    >
                      <span className="material-symbols-outlined text-[16px] text-primary">check</span>
                      <span className="text-sm text-white">{habit.name}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-text-muted italic">No habits completed</p>
                )}
              </div>
            </div>

            {/* Missed Habits */}
            <div>
              <h3 className="font-display text-sm font-bold text-red-400 uppercase mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">cancel</span>
                Missed ({missedHabits.length})
              </h3>
              <div className="space-y-2">
                {missedHabits.length > 0 ? (
                  missedHabits.map(habit => (
                    <div
                      key={habit.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-red-500/5 border border-red-500/20"
                    >
                      <span className="material-symbols-outlined text-[16px] text-red-400">close</span>
                      <span className="text-sm text-grey">{habit.name}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-text-muted italic">All habits completed!</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative p-6 border-t border-card-border bg-gradient-to-r from-card-dark/50 to-transparent">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs font-mono text-text-muted">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary">insights</span>
                <span>Daily Insights</span>
              </div>
              <span>•</span>
              <span className="uppercase tracking-wider">
                {completionRate >= 80 ? '🔥 Excellent' : completionRate >= 50 ? '⚡ Good' : '💪 Keep Going'}
              </span>
            </div>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary/15 to-primary/5 border border-primary/40 text-primary font-bold uppercase text-sm tracking-wider hover:from-primary/25 hover:to-primary/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
