'use client';

import { useState, useEffect } from 'react';
import { storage } from '@/lib/storage';
import { calculateStats, getTodayString, getConsecutiveMissedDays } from '@/lib/calculations';
import { getQuoteOfTheDay } from '@/lib/quotes';
import { Habit, DailyEntry } from '@/types/habits';
import CircularGauge from '@/components/CircularGauge';
import HabitCard from '@/components/HabitCard';
import StreakCounter from '@/components/StreakCounter';
import WeeklyLog from '@/components/WeeklyLog';
import HabitManagementModal from '@/components/HabitManagementModal';
import MonthlyCalendar from '@/components/MonthlyCalendar';
import YearlyOverview from '@/components/YearlyOverview';

type View = 'daily' | 'monthly' | 'yearly';

export default function Home() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [entries, setEntries] = useState<DailyEntry[]>([]);
  const [todayDate] = useState(getTodayString());
  const [mounted, setMounted] = useState(false);
  const [view, setView] = useState<View>('daily');
  const [showHabitModal, setShowHabitModal] = useState(false);

  useEffect(() => {
    setHabits(storage.getHabits());
    setEntries(storage.getEntries());
    setMounted(true);
  }, []);

  const handleSaveHabits = (newHabits: Habit[]) => {
    storage.saveHabits(newHabits);
    setHabits(newHabits);
  };

  const handleHabitToggle = (habitId: string, completed: boolean) => {
    // Always get the latest entry from storage to avoid stale state
    const currentEntry = storage.getEntryByDate(todayDate) || {
      date: todayDate,
      habits: {},
    };

    const newEntry: DailyEntry = {
      ...currentEntry,
      habits: {
        ...currentEntry.habits,
        [habitId]: completed,
      },
    };

    storage.upsertEntry(newEntry);

    // Update state immediately with the new entries
    setEntries(prevEntries => {
      const index = prevEntries.findIndex(e => e.date === todayDate);
      if (index >= 0) {
        const updated = [...prevEntries];
        updated[index] = newEntry;
        return updated;
      } else {
        return [...prevEntries, newEntry];
      }
    });
  };

  const todayEntry = entries.find(e => e.date === todayDate) || {
    date: todayDate,
    habits: {},
  };

  const stats = calculateStats(entries, habits, todayDate);

  // Get week data for weekly log
  const weekData = [];
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const today = new Date();
  const dayOfWeek = today.getDay();
  const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + mondayOffset + i);
    const dateStr = date.toISOString().split('T')[0];
    const entry = entries.find(e => e.date === dateStr);
    const completed = entry ? Object.values(entry.habits).filter(Boolean).length >= 5 : false;
    const isToday = dateStr === todayDate;
    const isFuture = date > today;

    weekData.push({
      day: days[i],
      completed,
      percentage: isToday ? Math.round(stats.todayPercentage * 100) : undefined,
      isToday,
      isFuture,
    });
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-bg-dark flex items-center justify-center">
        <div className="text-primary">Loading...</div>
      </div>
    );
  }

  const tasksRemaining = stats.todayTotal - stats.todayScore;
  const todayPercentage = Math.round(stats.todayPercentage * 100);
  const quote = getQuoteOfTheDay(todayDate);
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1;

  return (
    <>
      {/* Habit Management Modal */}
      <HabitManagementModal
        isOpen={showHabitModal}
        onClose={() => setShowHabitModal(false)}
        habits={habits}
        onSave={handleSaveHabits}
      />

      <div className="bg-bg-dark text-text-main h-screen flex flex-col antialiased selection:bg-primary selection:text-black overflow-hidden">
      {/* Header */}
      <header className="w-full border-b border-card-border bg-bg-dark/80 backdrop-blur-xl">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center size-9 rounded-xl bg-card-border/50 text-primary overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-primary/20 blur-lg"></div>
                <span className="material-symbols-outlined relative z-10 text-[20px]">pentagon</span>
              </div>
              <div>
                <h1 className="font-display text-lg font-bold tracking-tight text-white leading-none">
                  HABIT <span className="text-primary">TRACKER</span>
                </h1>
                <span className="text-[9px] uppercase tracking-widest text-text-muted font-medium">
                  Daily Dashboard
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="flex items-center gap-1 p-1 rounded-lg bg-card-dark border border-card-border">
                <button
                  onClick={() => setView('daily')}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                    view === 'daily'
                      ? 'bg-primary/10 text-primary border border-primary/30'
                      : 'text-text-muted hover:text-white'
                  }`}
                >
                  Daily
                </button>
                <button
                  onClick={() => setView('monthly')}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                    view === 'monthly'
                      ? 'bg-orange/10 text-orange border border-orange/30'
                      : 'text-text-muted hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setView('yearly')}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                    view === 'yearly'
                      ? 'bg-grey/10 text-grey border border-grey/30'
                      : 'text-text-muted hover:text-white'
                  }`}
                >
                  Yearly
                </button>
              </div>

              {/* Manage Habits Button */}
              <button
                onClick={() => setShowHabitModal(true)}
                className="flex items-center justify-center size-9 rounded-full hover:bg-white/5 text-text-muted hover:text-primary transition-all duration-300 group"
              >
                <span className="material-symbols-outlined text-[20px]">
                  edit_note
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1400px] mx-auto px-6 py-6 overflow-auto">
        {view === 'monthly' ? (
          <MonthlyCalendar
            entries={entries}
            year={currentYear}
            month={currentMonth}
            totalHabits={habits.length}
          />
        ) : view === 'yearly' ? (
          <YearlyOverview
            entries={entries}
            year={currentYear}
            totalHabits={habits.length}
          />
        ) : (
          <div className="h-full grid grid-cols-12 gap-6">
            {/* Left Column - Habits */}
            <div className="col-span-5 flex flex-col gap-4 overflow-hidden">
            {/* Date & Quote */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 px-2 py-1 rounded-md bg-white/5 text-[10px] font-mono text-primary border border-primary/20">
                  <span className="block w-1 h-1 rounded-full bg-primary animate-pulse"></span>
                  SYSTEM ONLINE
                </div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  {new Date(todayDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                  })}
                  <span className="text-white/20">, 2026</span>
                </h2>
              </div>
              <p className="text-xs font-mono text-text-muted border-l-2 border-primary/30 pl-3 py-1 italic">
                // &quot;{quote}&quot;
              </p>
            </div>

            {/* Active Protocols */}
            <div className="flex-1 flex flex-col min-h-0">
              <h3 className="font-display text-sm font-semibold text-white tracking-wide uppercase flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  list_alt
                </span>
                Active Protocols
              </h3>

              {/* Habit Cards - Scrollable if needed */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-2">
                {habits.map(habit => {
                  const consecutiveMissed = getConsecutiveMissedDays(habit.id, entries, todayDate);
                  return (
                    <HabitCard
                      key={habit.id}
                      habit={habit}
                      completed={todayEntry.habits[habit.id] || false}
                      onToggle={handleHabitToggle}
                      consecutiveMissedDays={consecutiveMissed}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Middle Column - Gauge & Streak */}
          <div className="col-span-3 flex flex-col gap-4">
            <CircularGauge percentage={todayPercentage} tasksRemaining={tasksRemaining} />
            <StreakCounter currentStreak={stats.currentStreak} bestStreak={stats.bestStreak} />
          </div>

          {/* Right Column - Stats Grid */}
          <div className="col-span-4 flex flex-col gap-4">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col p-4 rounded-2xl bg-card-dark border border-card-border">
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">
                  Monthly Avg
                </span>
                <span className="font-display text-3xl font-bold text-white">
                  {Math.round(stats.monthlyAverage * 100)}
                  <span className="text-lg text-primary">%</span>
                </span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-card-dark border border-card-border">
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">
                  Good Days
                </span>
                <span className="font-display text-3xl font-bold text-white">
                  {stats.goodDays}
                  <span className="text-lg text-text-muted">/{stats.totalDays}</span>
                </span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-card-dark border border-card-border">
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">
                  Today Score
                </span>
                <span className="font-display text-3xl font-bold text-white">
                  {stats.todayScore}
                  <span className="text-lg text-text-muted">/{stats.todayTotal}</span>
                </span>
              </div>
              <div className="flex flex-col p-4 rounded-2xl bg-card-dark border border-card-border">
                <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-1">
                  Completion
                </span>
                <span className="font-display text-3xl font-bold text-primary">
                  {todayPercentage}%
                </span>
              </div>
            </div>

            {/* Weekly Log */}
            <WeeklyLog weekData={weekData} />

            {/* System Status */}
            <div className="mt-auto p-4 rounded-2xl bg-card-dark border border-card-border">
              <p className="text-[10px] font-mono text-text-muted text-center">
                <span className="opacity-50">SYSTEM STATUS:</span>{' '}
                <span className="text-primary">OPTIMAL</span> // FOCUS ON CONSISTENCY
              </p>
            </div>
          </div>
          </div>
        )}
      </main>
      </div>
    </>
  );
}
