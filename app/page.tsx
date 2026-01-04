'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('habit-tracker-visited');
    console.log('Home page routing check:', {
      hasVisited,
      allLocalStorageKeys: Object.keys(localStorage)
    });

    if (hasVisited) {
      // Go directly to dashboard
      console.log('Redirecting to /dashboard');
      router.push('/dashboard');
    } else {
      // First time visitor, show intro
      console.log('Redirecting to /intro');
      router.push('/intro');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center">
      <div className="text-primary">Loading...</div>
    </div>
  );
}
