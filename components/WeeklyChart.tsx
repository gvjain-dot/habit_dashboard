'use client';

interface WeeklyChartProps {
  weeklyAverages: number[];
}

export default function WeeklyChart({ weeklyAverages }: WeeklyChartProps) {
  const maxHeight = 200;
  const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <h3 className="text-white text-lg font-semibold mb-6">Weekly Average</h3>
      <div className="flex items-end justify-around h-64 gap-4">
        {weeklyAverages.map((avg, index) => {
          const height = avg * maxHeight;
          const percentage = Math.round(avg * 100);

          return (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="text-white text-sm font-medium">{percentage}%</div>
              <div
                className="w-full bg-gradient-to-t from-green-600 to-green-500 rounded-t transition-all duration-500"
                style={{ height: `${height}px`, minHeight: avg > 0 ? '4px' : '0' }}
              />
              <div className="text-gray-400 text-xs mt-2">{weeks[index]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
