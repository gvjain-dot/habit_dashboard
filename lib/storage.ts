import { DailyEntry, Habit, DEFAULT_HABITS } from '@/types/habits';

const HABITS_KEY = 'habit-tracker-habits';
const ENTRIES_KEY = 'habit-tracker-entries';

// Clean up old entries on load
function cleanOldEntries(): void {
  if (typeof window === 'undefined') return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Keep only entries from last 90 days for history
  const ninetyDaysAgo = new Date(today);
  ninetyDaysAgo.setDate(today.getDate() - 90);
  const cutoffStr = ninetyDaysAgo.toISOString().split('T')[0];

  const stored = localStorage.getItem(ENTRIES_KEY);
  if (stored) {
    try {
      const entries: DailyEntry[] = JSON.parse(stored);
      const filteredEntries = entries.filter(entry => entry.date >= cutoffStr);

      // Only update if we actually removed something
      if (filteredEntries.length !== entries.length) {
        localStorage.setItem(ENTRIES_KEY, JSON.stringify(filteredEntries));
      }
    } catch (e) {
      console.error('Error cleaning old entries:', e);
    }
  }
}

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
    cleanOldEntries(); // Clean up old entries before returning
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
