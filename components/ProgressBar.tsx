interface ProgressBarProps {
  percentage: number;
  label?: string;
}

export default function ProgressBar({ percentage, label }: ProgressBarProps) {
  const percentDisplay = Math.round(percentage * 100);

  return (
    <div className="w-full">
      {label && <div className="text-gray-400 text-sm mb-2">{label}</div>}
      <div className="relative h-12 bg-gray-800 border border-gray-700 rounded-lg overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-600 to-green-500 transition-all duration-500 ease-out"
          style={{ width: `${percentDisplay}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-lg z-10">{percentDisplay}%</span>
        </div>
      </div>
    </div>
  );
}
