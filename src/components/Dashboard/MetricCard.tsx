import React from 'react';
import { 
  ArrowUp, 
  ArrowDown, 
  Minus 
} from 'lucide-react';

interface MetricData {
  title: string;
  value: string;
  unit: string;
  icon: any;
  color: string;
  bgColor: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  lastUpdated: string;
}

interface MetricCardProps {
  metric: MetricData;
  key?: React.Key;
}

const MetricCard = ({ metric }: MetricCardProps) => {
  const getChangeIcon = (type: string) => {
    switch (type) {
      case 'positive':
        return { icon: ArrowUp, color: 'text-[#22C55E]' };
      case 'negative':
        return { icon: ArrowDown, color: 'text-[#EF4444]' };
      default:
        return { icon: Minus, color: 'text-[#9CA3AF]' };
    }
  };

  const changeConfig = getChangeIcon(metric.changeType);
  const ChangeIcon = changeConfig.icon;
  const MetricIcon = metric.icon;

  return (
    <div className="bg-white rounded-2xl border border-[#E6F0FF] p-6 shadow-sm transition-all hover:shadow-md hover:border-[#2F6BFF]/30">
      <div className="flex items-start justify-between mb-5">
        <div className={`p-2.5 rounded-xl ${metric.bgColor}`}>
          <MetricIcon size={20} className={metric.color} />
        </div>
        <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-full">
          <ChangeIcon size={14} className={changeConfig.color} />
          <span className={`text-xs font-bold ${changeConfig.color}`}>{metric.change}</span>
        </div>
      </div>
      
      <h3 className="text-xs font-bold uppercase tracking-widest text-[#6B7280] mb-2">{metric.title}</h3>
      
      <div className="flex items-baseline gap-1.5 mb-4">
        <span className="text-2xl font-bold text-[#1F2937]">{metric.value}</span>
        <span className="text-xs font-medium text-[#6B7280]">{metric.unit}</span>
      </div>
      
      <div className="flex items-center gap-1.5 pt-4 border-t border-[#F5F9FF]">
        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
        <p className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">
          {new Date(metric.lastUpdated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
};

export default MetricCard;
