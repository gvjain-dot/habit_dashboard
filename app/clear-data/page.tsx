'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ClearDataPage() {
  const router = useRouter();
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    // Clear all habit tracker data
    const entries = localStorage.getItem('habit-tracker-entries');
    if (entries) {
      const parsedEntries = JSON.parse(entries);
      // Keep only entries from Jan 4, 2026 onwards
      const filteredEntries = parsedEntries.filter((entry: any) => {
        const entryDate = new Date(entry.date);
        const cutoffDate = new Date('2026-01-04');
        return entryDate >= cutoffDate;
      });
      localStorage.setItem('habit-tracker-entries', JSON.stringify(filteredEntries));
    }
    setCleared(true);
  }, []);

  const handleGoToDashboard = () => {
    router.push('/dashboard');
  };

  if (!cleared) {
    return (
      <div className="min-h-screen bg-bg-dark flex items-center justify-center">
        <div className="text-primary">Clearing old data...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center">
      <div className="text-center">
        <div className="text-primary text-2xl mb-4">✓ Data cleared successfully!</div>
        <p className="text-text-muted mb-6">All entries before January 4, 2026 have been removed.</p>
        <button
          onClick={handleGoToDashboard}
          className="px-6 py-3 rounded-lg bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-all"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}
