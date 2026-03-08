import React from 'react';

interface Progress {
  title: string;
  current: number;
  target: number;
  unit: string;
  icon: any;
  color: string;
  bgColor: string;
  description: string;
}

interface ProgressCardProps {
  progress: Progress;
  key?: React.Key;
}

const ProgressCard = ({ progress }: ProgressCardProps) => {
  const percentage = Math.min((progress.current / progress.target) * 100, 100);
  const Icon = progress.icon;

  return (
    <div className="bg-white rounded-2xl border border-[#E6F0FF] p-6 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start justify-between mb-5">
        <div className={`p-2.5 rounded-xl ${progress.bgColor}`}>
          <Icon size={20} className={progress.color} />
        </div>
        <div className="bg-[#F5F9FF] px-2.5 py-1 rounded-full">
          <span className={`text-xs font-bold ${progress.color}`}>
            {percentage.toFixed(0)}%
          </span>
        </div>
      </div>
      <h3 className="font-bold text-[#1F2937] mb-1">{progress.title}</h3>
      <p className="text-sm text-[#6B7280] mb-5 leading-relaxed">{progress.description}</p>
      
      <div className="w-full bg-[#F5F9FF] rounded-full h-2 mb-4 overflow-hidden">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ${progress.color.replace('text-', 'bg-')}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      <div className="flex items-center justify-between pt-2">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF] mb-0.5">Current</span>
          <span className="text-sm font-bold text-[#1F2937]">
            {progress.current} {progress.unit}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF] mb-0.5">Target</span>
          <span className="text-sm font-bold text-[#2F6BFF]">
            {progress.target} {progress.unit}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProgressCard;
