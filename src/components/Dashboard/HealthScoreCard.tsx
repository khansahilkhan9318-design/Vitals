import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  Heart, 
  AlertTriangle, 
  AlertCircle, 
  HelpCircle,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3
} from 'lucide-react';

interface HealthScoreData {
  score: number;
  severity: 'excellent' | 'good' | 'fair' | 'poor';
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
  criticalAlerts: number;
  abnormalValues: number;
}

interface HealthScoreCardProps {
  data: HealthScoreData;
}

const HealthScoreCard = ({ data }: HealthScoreCardProps) => {
  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'excellent':
        return {
          color: 'text-emerald-600',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-100',
          icon: CheckCircle2,
          label: 'Excellent Health',
          description: 'All health metrics are within optimal ranges',
        };
      case 'good':
        return {
          color: 'text-[#0D7A6D]',
          bgColor: 'bg-[#E7F2F1]',
          borderColor: 'border-[#D1E5E3]',
          icon: Heart,
          label: 'Good Health',
          description: 'Most metrics are healthy with minor areas for improvement',
        };
      case 'fair':
        return {
          color: 'text-amber-600',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-100',
          icon: AlertTriangle,
          label: 'Fair Health',
          description: 'Several metrics need attention and lifestyle adjustments',
        };
      case 'poor':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-100',
          icon: AlertCircle,
          label: 'Needs Attention',
          description: 'Critical health values detected - consult healthcare provider',
        };
      default:
        return {
          color: 'text-gray-400',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-100',
          icon: HelpCircle,
          label: 'Unknown',
          description: 'Health data unavailable',
        };
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return { icon: TrendingUp, color: 'text-[#0D7A6D]' };
      case 'down':
        return { icon: TrendingDown, color: 'text-red-600' };
      default:
        return { icon: Minus, color: 'text-gray-400' };
    }
  };

  const config = getSeverityConfig(data.severity);
  const trendConfig = getTrendIcon(data.trend);
  const TrendIcon = trendConfig.icon;

  return (
    <div className="bg-white rounded-[24px] border border-[#E2E8F0] p-10 shadow-sm relative overflow-hidden">
      <div className="flex items-start justify-between mb-10">
        <div>
          <h2 className="text-2xl font-bold text-[#1F2937] tracking-tight mb-1">Your Health Score</h2>
          <p className="text-sm text-[#6B7280]">AI-powered comprehensive health analysis</p>
        </div>
        <Heart size={32} className="text-[#0D7A6D] fill-[#0D7A6D]" />
      </div>
      
      <div className="flex items-center gap-6 mb-10">
        <div className="text-8xl font-bold text-[#0D7A6D] tracking-tighter">{data.score}</div>
        <div className="flex items-center gap-2 mt-4">
          <TrendIcon size={24} className={trendConfig.color} />
          <span className={`text-lg font-semibold ${trendConfig.color}`}>
            {data.trend === 'up' ? 'Improving' : data.trend === 'down' ? 'Declining' : 'Stable'}
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-4 mb-12 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${data.score}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-4 rounded-full bg-[#0D7A6D]"
        />
      </div>

      <div className="mb-12">
        <h3 className="text-2xl font-bold text-[#0D7A6D] mb-2">{config.label}</h3>
        <p className="text-sm text-[#6B7280] font-medium">{config.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl border border-[#E2E8F0]">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
            <AlertCircle size={24} className="text-red-500" />
          </div>
          <div>
            <p className="text-3xl font-bold text-[#1F2937]">{data.criticalAlerts}</p>
            <p className="text-xs font-medium text-[#6B7280]">Critical Alerts</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl border border-[#E2E8F0]">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
            <BarChart3 size={24} className="text-amber-500" />
          </div>
          <div>
            <p className="text-3xl font-bold text-[#1F2937]">{data.abnormalValues}</p>
            <p className="text-xs font-medium text-[#6B7280]">Abnormal Values</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthScoreCard;
