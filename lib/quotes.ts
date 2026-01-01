export const MOTIVATIONAL_QUOTES = [
  "Motivation is temporary, discipline is the real key.",
  "What's gone is gone. Focus on what you can control now.",
  "Showing up matters. Not 100% each day, just do it.",
  "Small steps every day lead to massive results.",
  "Discipline is choosing between what you want now and what you want most.",
  "You don't have to be perfect. You just have to be consistent.",
  "The only bad workout is the one you didn't do.",
  "Success is the sum of small efforts repeated day in and day out.",
  "Don't break the chain. Keep your streak alive.",
  "Your future self will thank you for the work you do today.",
  "Consistency beats intensity. Every. Single. Time.",
  "The pain of discipline is far less than the pain of regret.",
  "It's not about having time. It's about making time.",
  "Your habits define your future. Choose wisely.",
  "Excellence is not an act, but a habit.",
  "The best time to start was yesterday. The next best time is now.",
  "Progress over perfection. Always.",
  "You are one habit away from a completely different life.",
];

export function getQuoteOfTheDay(date: string): string {
  // Use date to deterministically pick a quote
  const dateNum = new Date(date).getDate();
  const index = dateNum % MOTIVATIONAL_QUOTES.length;
  return MOTIVATIONAL_QUOTES[index];
}
