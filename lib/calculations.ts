import { DailyEntry, Habit, HabitStats } from '@/types/habits';

export function getTodayString(): string {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  console.log('getTodayString called:', {
    date: today,
    dateStr,
    localDate: today.toLocaleDateString(),
    timestamp: today.getTime()
  });
  return dateStr;
}

export function getMonthDates(year: number, month: number): string[] {
  const dates: string[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month - 1, day);
    dates.push(date.toISOString().split('T')[0]);
  }

  return dates;
}

export function getCurrentMonthDates(): string[] {
  const now = new Date();
  return getMonthDates(now.getFullYear(), now.getMonth() + 1);
}

export function calculateStats(
  entries: DailyEntry[],
  habits: Habit[],
  todayDate: string = getTodayString()
): HabitStats {
  const totalHabits = habits.length;
  const monthDates = getCurrentMonthDates();

  // Today's stats
  const todayEntry = entries.find(e => e.date === todayDate);
  const todayCompleted = todayEntry
    ? Object.values(todayEntry.habits).filter(Boolean).length
    : 0;
  const todayPercentage = totalHabits > 0 ? todayCompleted / totalHabits : 0;

  // Monthly stats
  const completedDays = monthDates.filter(date => {
    const entry = entries.find(e => e.date === date);
    if (!entry) return false;
    const completed = Object.values(entry.habits).filter(Boolean).length;
    return completed >= 5; // Good day = 5+ habits
  });

  const totalDaysWithData = monthDates.filter(date => {
    const d = new Date(date);
    return d <= new Date(); // Only count days up to today
  }).length;

  const goodDays = completedDays.length;

  // Calculate monthly average
  const daysUpToToday = monthDates.filter(date => new Date(date) <= new Date());
  const totalCompletions = daysUpToToday.reduce((sum, date) => {
    const entry = entries.find(e => e.date === date);
    if (!entry) return sum;
    return sum + Object.values(entry.habits).filter(Boolean).length;
  }, 0);

  const monthlyAverage = daysUpToToday.length > 0
    ? totalCompletions / (daysUpToToday.length * totalHabits)
    : 0;

  // Calculate streaks
  const sortedDates = [...monthDates].sort();
  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;

  // Calculate streak going backwards from today
  const todayIndex = sortedDates.indexOf(todayDate);
  if (todayIndex >= 0) {
    for (let i = todayIndex; i >= 0; i--) {
      const date = sortedDates[i];
      const entry = entries.find(e => e.date === date);
      const completed = entry
        ? Object.values(entry.habits).filter(Boolean).length
        : 0;

      if (completed >= 5) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate best streak
  for (const date of sortedDates) {
    if (new Date(date) > new Date()) break;

    const entry = entries.find(e => e.date === date);
    const completed = entry
      ? Object.values(entry.habits).filter(Boolean).length
      : 0;

    if (completed >= 5) {
      tempStreak++;
      bestStreak = Math.max(bestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  }

  return {
    todayScore: todayCompleted,
    todayTotal: totalHabits,
    todayPercentage,
    monthlyAverage,
    goodDays,
    totalDays: totalDaysWithData,
    currentStreak,
    bestStreak,
  };
}

export function getWeeklyAverages(entries: DailyEntry[], habits: Habit[]): number[] {
  const monthDates = getCurrentMonthDates();
  const totalHabits = habits.length;
  const weeks: number[][] = [[], [], [], [], []]; // Up to 5 weeks

  monthDates.forEach((date, index) => {
    if (new Date(date) > new Date()) return; // Skip future dates

    const weekIndex = Math.floor(index / 7);
    const entry = entries.find(e => e.date === date);
    const completed = entry
      ? Object.values(entry.habits).filter(Boolean).length
      : 0;
    const percentage = totalHabits > 0 ? completed / totalHabits : 0;

    if (weekIndex < 5) {
      weeks[weekIndex].push(percentage);
    }
  });

  return weeks.map(week => {
    if (week.length === 0) return 0;
    return week.reduce((sum, val) => sum + val, 0) / week.length;
  });
}

export function getConsecutiveMissedDays(
  habitId: string,
  entries: DailyEntry[],
  todayDate: string = getTodayString()
): number {
  let missedDays = 0;
  const today = new Date(todayDate);

  // Check backwards from yesterday (not including today)
  for (let i = 1; i <= 7; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(today.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];

    const entry = entries.find(e => e.date === dateStr);
    const isCompleted = entry?.habits[habitId] || false;

    if (isCompleted) {
      // Found a completed day, stop counting
      break;
    } else {
      missedDays++;
    }
  }

  return missedDays;
}
