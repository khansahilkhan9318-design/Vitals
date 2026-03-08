import React, { useState } from 'react';
import { 
  FileText, 
  Flame, 
  QrCode, 
  Camera, 
  Heart, 
  Clock, 
  ChevronUp, 
  ChevronDown, 
  ArrowUp, 
  ArrowDown 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HistoryEntry {
  id: string;
  type: 'medical_report' | 'body_goal' | 'ingredient_scan' | 'meal_analysis' | 'health_score';
  title: string;
  timestamp: string;
  severity?: 'normal' | 'borderline' | 'high' | 'critical';
  summary: string;
  details: {
    label: string;
    value: string;
  }[];
  impact?: {
    scoreChange: number;
    description: string;
  };
  images?: {
    url: string;
    alt: string;
  }[];
}

interface HistoryTimelineItemProps {
  entry: HistoryEntry;
  key?: React.Key;
}

const HistoryTimelineItem = ({ entry }: HistoryTimelineItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'medical_report':
        return {
          icon: FileText,
          color: 'text-[#2F6BFF]',
          bgColor: 'bg-[#F5F9FF]',
          label: 'Medical Report',
        };
      case 'body_goal':
        return {
          icon: Flame,
          color: 'text-[#F59E0B]',
          bgColor: 'bg-[#FFFBEB]',
          label: 'Body Goal',
        };
      case 'ingredient_scan':
        return {
          icon: QrCode,
          color: 'text-[#2F6BFF]',
          bgColor: 'bg-[#F5F9FF]',
          label: 'Ingredient Scan',
        };
      case 'meal_analysis':
        return {
          icon: Camera,
          color: 'text-[#2F6BFF]',
          bgColor: 'bg-[#F5F9FF]',
          label: 'Meal Analysis',
        };
      case 'health_score':
        return {
          icon: Heart,
          color: 'text-[#22C55E]',
          bgColor: 'bg-[#F0FDF4]',
          label: 'Health Score Update',
        };
      default:
        return {
          icon: Clock,
          color: 'text-[#6B7280]',
          bgColor: 'bg-gray-50',
          label: 'Activity',
        };
    }
  };

  const getSeverityConfig = (severity?: string) => {
    if (!severity) return null;
    switch (severity) {
      case 'normal':
        return { color: 'text-[#22C55E]', bgColor: 'bg-[#F0FDF4]', label: 'Normal' };
      case 'borderline':
        return { color: 'text-[#F59E0B]', bgColor: 'bg-[#FFFBEB]', label: 'Borderline' };
      case 'high':
        return { color: 'text-[#EF4444]', bgColor: 'bg-[#FEF2F2]', label: 'High' };
      case 'critical':
        return { color: 'text-[#EF4444]', bgColor: 'bg-[#FEF2F2]', label: 'Critical' };
      default:
        return null;
    }
  };

  const typeConfig = getTypeConfig(entry.type);
  const severityConfig = getSeverityConfig(entry.severity);
  const Icon = typeConfig.icon;

  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Timeline Line */}
      <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-[#E6F0FF] last:hidden" />
      
      {/* Timeline Dot */}
      <div className={`absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center ${typeConfig.bgColor} z-10 shadow-sm`}>
        <Icon size={12} className={typeConfig.color} />
      </div>

      {/* Content Card */}
      <div className="bg-white border border-[#E6F0FF] rounded-3xl shadow-lg hover:border-[#2F6BFF]/20 transition-all overflow-hidden">
        <div className="p-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg ${typeConfig.bgColor} ${typeConfig.color}`}>
                  {typeConfig.label}
                </span>
                {severityConfig && (
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-lg ${severityConfig.bgColor} ${severityConfig.color}`}>
                    {severityConfig.label}
                  </span>
                )}
              </div>
              <h3 className="font-bold text-[#1F2937] text-lg tracking-tight leading-tight">{entry.title}</h3>
              <p className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF] mt-1">{entry.timestamp}</p>
            </div>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-xl hover:bg-[#F5F9FF] transition-all flex-shrink-0 border border-[#E6F0FF]"
              aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
            >
              {isExpanded ? <ChevronUp size={20} className="#6B7280" /> : <ChevronDown size={20} className="#6B7280" />}
            </button>
          </div>

          {/* Summary */}
          <p className="text-sm text-[#6B7280] mb-4 leading-relaxed">{entry.summary}</p>

          {/* Impact Badge */}
          {entry.impact && (
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${entry.impact.scoreChange >= 0 ? 'bg-[#F0FDF4] text-[#22C55E]' : 'bg-[#FEF2F2] text-[#EF4444]'}`}>
              {entry.impact.scoreChange >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
              <span className="text-xs font-bold uppercase tracking-widest">
                {entry.impact.scoreChange >= 0 ? '+' : ''}{entry.impact.scoreChange} Health Score
              </span>
            </div>
          )}

          {/* Expanded Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-6 pt-6 border-t border-[#E6F0FF] space-y-6">
                  {/* Details Grid */}
                  {entry.details.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {entry.details.map((detail, index) => (
                        <div key={index} className="bg-[#F5F9FF] rounded-2xl p-4 border border-[#E6F0FF]">
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-1">{detail.label}</p>
                          <p className="text-sm font-bold text-[#1F2937] tracking-tight">{detail.value}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Images */}
                  {entry.images && entry.images.length > 0 && (
                    <div className="grid grid-cols-2 gap-3">
                      {entry.images.map((image, index) => (
                        <div key={index} className="relative aspect-video rounded-2xl overflow-hidden bg-[#F5F9FF] border border-[#E6F0FF]">
                          <img
                            src={image.url}
                            alt={image.alt}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Impact Description */}
                  {entry.impact && (
                    <div className="bg-[#F5F9FF] rounded-2xl p-4 border border-[#E6F0FF]">
                      <p className="text-sm text-[#6B7280] leading-relaxed italic">"{entry.impact.description}"</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default HistoryTimelineItem;
