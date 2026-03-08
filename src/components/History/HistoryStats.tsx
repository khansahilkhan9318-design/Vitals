import React from 'react';

interface StatItem {
  label: string;
  value: string;
  icon: any;
  color: string;
  bgColor: string;
}

interface HistoryStatsProps {
  stats: StatItem[];
}

const HistoryStats = ({ stats }: HistoryStatsProps) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="bg-white border border-[#E6F0FF] rounded-3xl p-5 shadow-lg hover:border-[#2F6BFF]/30 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${stat.bgColor} ${stat.color}`}>
                <Icon size={24} />
              </div>
              <div>
                <p className="text-2xl font-black text-[#1F2937] tracking-tighter">{stat.value}</p>
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#6B7280]">{stat.label}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HistoryStats;
