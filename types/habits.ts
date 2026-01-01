export type HabitCategory = 'Discipline' | 'Productivity' | 'Health';

export interface Habit {
  id: string;
  name: string;
  category: HabitCategory;
  order: number;
}

export interface DailyEntry {
  date: string; // YYYY-MM-DD format
  habits: Record<string, boolean>; // habitId -> completed
}

export interface HabitStats {
  todayScore: number;
  todayTotal: number;
  todayPercentage: number;
  monthlyAverage: number;
  goodDays: number;
  totalDays: number;
  currentStreak: number;
  bestStreak: number;
}

export const DEFAULT_HABITS: Habit[] = [
  { id: 'cold-shower', name: 'Cold Shower', category: 'Discipline', order: 1 },
  { id: 'meditation', name: 'Meditation', category: 'Discipline', order: 2 },
  { id: 'read', name: 'Read', category: 'Productivity', order: 3 },
  { id: 'applied-jobs', name: 'Applied Jobs', category: 'Productivity', order: 4 },
  { id: 'leetcode', name: 'LeetCode', category: 'Productivity', order: 5 },
  { id: 'no-porn', name: 'No Porn', category: 'Health', order: 6 },
  { id: 'social-media', name: 'Social Media <15min', category: 'Health', order: 7 },
  { id: 'sleep', name: 'Sleep 7-9hrs', category: 'Health', order: 8 },
];
