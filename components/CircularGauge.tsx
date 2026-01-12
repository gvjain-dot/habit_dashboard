'use client';

interface CircularGaugeProps {
  percentage: number;
  tasksRemaining: number;
}

const getStatusLevel = (percentage: number) => {
  if (percentage >= 80) return 'complete';
  if (percentage >= 50) return 'partial';
  return 'low';
};

const getStatusClasses = (level: string) => {
  const statusMap = {
    complete: {
      color: 'primary',
      border: 'border-primary/30',
      gradient: 'via-primary/50',
      stroke: 'stroke-primary',
      glow: 'bg-primary/5',
      shadowSize: '6px',
      shadowColor: '#00f0ff',
      textShadow: 'rgba(255,255,255,0.3)',
      textColor: 'text-white'
    },
    partial: {
      color: 'orange',
      border: 'border-orange/30',
      gradient: 'via-orange/50',
      stroke: 'stroke-orange',
      glow: 'bg-orange/5',
      shadowSize: '4px',
      shadowColor: '#ff8c42',
      textShadow: 'rgba(255,255,255,0.1)',
      textColor: 'text-white'
    },
    low: {
      color: 'grey',
      border: 'border-grey-dark/50',
      gradient: 'via-grey/30',
      stroke: 'stroke-grey',
      glow: 'bg-grey/5',
      shadowSize: '2px',
      shadowColor: '#a0a0a0',
      textShadow: 'rgba(255,255,255,0.1)',
      textColor: 'text-grey'
    }
  };
  return statusMap[level as keyof typeof statusMap];
};

const getTaskStatusClass = (tasksRemaining: number) => {
  if (tasksRemaining === 0) return 'text-primary bg-primary/10 border border-primary/20';
  if (tasksRemaining <= 2) return 'text-orange bg-orange/10 border border-orange/20';
  return 'text-grey bg-grey/5 border border-grey-dark/30';
};

export default function CircularGauge({ percentage, tasksRemaining }: CircularGaugeProps) {
  const strokeOffset = 220 - (percentage / 100) * 220;
  const statusLevel = getStatusLevel(percentage);
  const classes = getStatusClasses(statusLevel);
  const taskStatusMessage = tasksRemaining === 0 ? 'ALL TASKS COMPLETE' : `${tasksRemaining} TASKS REMAINING`;

  return (
    <div className={`flex flex-col items-center justify-center p-8 rounded-3xl bg-card-dark border shadow-2xl relative overflow-hidden group transition-all duration-300 ${classes.border}`}>
      <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent to-transparent ${classes.gradient}`}></div>

      <h3 className="font-display text-sm font-bold tracking-widest uppercase text-text-muted mb-6 z-10">
        Daily Sync Rate
      </h3>

      <div className="relative w-48 h-28 mb-2 z-10">
        <svg className="w-full h-full transform translate-y-2" viewBox="0 0 100 55">
          <path
            className="fill-none stroke-grey-dark/30"
            strokeWidth="8"
            strokeLinecap="round"
            d="M 10 50 A 40 40 0 0 1 90 50"
          />
          <path
            className={`fill-none ${classes.stroke} transition-all duration-500`}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="220"
            strokeDashoffset={strokeOffset}
            style={{ filter: `drop-shadow(0 0 ${classes.shadowSize} ${classes.shadowColor})` }}
            d="M 10 50 A 40 40 0 0 1 90 50"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <span
            className={`font-display text-5xl font-bold transition-colors duration-300 ${classes.textColor}`}
            style={{ filter: `drop-shadow(0 0 10px ${classes.textShadow})` }}
          >
            {percentage}
            <span className={`text-xl text-${classes.color}`}>%</span>
          </span>
        </div>
      </div>

      <p className={`text-xs font-mono text-center px-3 py-1 rounded-full z-10 transition-all duration-300 ${getTaskStatusClass(tasksRemaining)}`}>
        {taskStatusMessage}
      </p>

      <div className={`absolute -bottom-10 inset-x-0 h-32 blur-3xl rounded-full pointer-events-none transition-all duration-500 ${classes.glow}`}></div>
    </div>
  );
}
