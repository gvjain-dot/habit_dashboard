import { DailyEntry, Habit, DEFAULT_HABITS } from '@/types/habits';

const HABITS_KEY = 'habit-tracker-habits';
const ENTRIES_KEY = 'habit-tracker-entries';

export const storage = {
  // Habits
  getHabits(): Habit[] {
    if (typeof window === 'undefined') return DEFAULT_HABITS;
    const stored = localStorage.getItem(HABITS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_HABITS;
  },

  saveHabits(habits: Habit[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
  },

  // Daily Entries
  getEntries(): DailyEntry[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(ENTRIES_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  saveEntries(entries: DailyEntry[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  },

  getEntryByDate(date: string): DailyEntry | undefined {
    const entries = this.getEntries();
    return entries.find(e => e.date === date);
  },

  upsertEntry(entry: DailyEntry): void {
    const entries = this.getEntries();
    const index = entries.findIndex(e => e.date === entry.date);

    if (index >= 0) {
      entries[index] = entry;
    } else {
      entries.push(entry);
    }

    this.saveEntries(entries);
  },
};
