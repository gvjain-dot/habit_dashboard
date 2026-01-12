'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function IntroPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleEnter = () => {
    localStorage.setItem('habit-tracker-visited', 'true');
    router.push('/dashboard');
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-bg-dark flex items-center justify-center relative overflow-hidden">
      {/* Animated background effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-orange/5 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-12 px-6">
        {/* Logo/Icon */}
        <div className="relative flex items-center justify-center size-24 rounded-2xl bg-card-border/50 text-primary overflow-hidden border border-white/5 shadow-2xl">
          <div className="absolute inset-0 bg-primary/20 blur-2xl"></div>
          <span className="material-symbols-outlined relative z-10 text-[48px]">pentagon</span>
        </div>

        {/* Main Message */}
        <div className="flex flex-col items-center gap-4">
          <h1 className="font-display text-6xl md:text-7xl font-bold text-white text-center tracking-tight uppercase">
            THE END IS <span className="text-primary">UNKNOWN</span>
          </h1>
          <p className="text-text-muted font-mono text-sm tracking-wider uppercase">
            BUT THE JOURNEY IS YOURS TO TRACK
          </p>
        </div>

        {/* Enter Button */}
        <button
          onClick={handleEnter}
          className="group relative px-8 py-4 rounded-xl bg-primary/10 border border-primary/30 text-primary font-display font-bold text-lg tracking-wide uppercase hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]"
        >
          <span className="relative z-10">ENTER DASHBOARD</span>
          <div className="absolute inset-0 bg-primary/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
}
