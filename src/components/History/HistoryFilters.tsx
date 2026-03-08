import React from 'react';
import { 
  LayoutGrid, 
  FileText, 
  Flame, 
  QrCode, 
  Camera, 
  Heart,
  Filter,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  XCircle,
  Calendar,
  Clock
} from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
  icon: any;
}

interface HistoryFiltersProps {
  selectedType: string;
  selectedSeverity: string;
  dateRange: string;
  onTypeChange: (type: string) => void;
  onSeverityChange: (severity: string) => void;
  onDateRangeChange: (range: string) => void;
}

const HistoryFilters = ({
  selectedType,
  selectedSeverity,
  dateRange,
  onTypeChange,
  onSeverityChange,
  onDateRangeChange,
}: HistoryFiltersProps) => {
  const typeOptions: FilterOption[] = [
    { value: 'all', label: 'All', icon: LayoutGrid },
    { value: 'medical_report', label: 'Reports', icon: FileText },
    { value: 'body_goal', label: 'Goals', icon: Flame },
    { value: 'ingredient_scan', label: 'Scans', icon: QrCode },
    { value: 'meal_analysis', label: 'Meals', icon: Camera },
    { value: 'health_score', label: 'Score', icon: Heart },
  ];

  const severityOptions: FilterOption[] = [
    { value: 'all', label: 'All', icon: Filter },
    { value: 'normal', label: 'Normal', icon: CheckCircle2 },
    { value: 'borderline', label: 'Borderline', icon: AlertTriangle },
    { value: 'high', label: 'High', icon: AlertCircle },
    { value: 'critical', label: 'Critical', icon: XCircle },
  ];

  const dateRangeOptions: FilterOption[] = [
    { value: 'all', label: 'All Time', icon: Calendar },
    { value: 'today', label: 'Today', icon: Clock },
    { value: 'week', label: 'Week', icon: Clock },
    { value: 'month', label: 'Month', icon: Clock },
    { value: 'year', label: 'Year', icon: Clock },
  ];

  return (
    <div className="bg-white border border-[#E6F0FF] rounded-3xl p-6 shadow-lg space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Filter size={20} className="text-[#2F6BFF]" />
        <h3 className="font-bold text-[#1F2937] tracking-tight">Refine History</h3>
      </div>
      
      <div className="space-y-6">
        {/* Activity Type Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-3 block">Activity Type</label>
          <div className="flex flex-wrap gap-2">
            {typeOptions.map((option) => {
              const Icon = option.icon;
              const active = selectedType === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onTypeChange(option.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#2F6BFF] text-white shadow-md'
                      : 'bg-[#F5F9FF] text-[#6B7280] hover:bg-[#E6F0FF] hover:text-[#2F6BFF] border border-[#E6F0FF]'
                  }`}
                >
                  <Icon size={14} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Severity Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-3 block">Severity Level</label>
          <div className="flex flex-wrap gap-2">
            {severityOptions.map((option) => {
              const Icon = option.icon;
              const active = selectedSeverity === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onSeverityChange(option.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#2F6BFF] text-white shadow-md'
                      : 'bg-[#F5F9FF] text-[#6B7280] hover:bg-[#E6F0FF] hover:text-[#2F6BFF] border border-[#E6F0FF]'
                  }`}
                >
                  <Icon size={14} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date Range Filter */}
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-3 block">Time Period</label>
          <div className="flex flex-wrap gap-2">
            {dateRangeOptions.map((option) => {
              const Icon = option.icon;
              const active = dateRange === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => onDateRangeChange(option.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#2F6BFF] text-white shadow-md'
                      : 'bg-[#F5F9FF] text-[#6B7280] hover:bg-[#E6F0FF] hover:text-[#2F6BFF] border border-[#E6F0FF]'
                  }`}
                >
                  <Icon size={14} />
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HistoryFilters;
