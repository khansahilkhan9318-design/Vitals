import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, ShieldAlert, Info } from 'lucide-react';

interface MedicalValue {
  id: string;
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  severity: 'Normal' | 'Borderline' | 'High' | 'Critical';
  explanation: string;
  isAbnormal: boolean;
}

interface MedicalValueCardProps {
  value: MedicalValue;
  onApprove: (id: string, approved: boolean) => void;
}

const MedicalValueCard: React.FC<MedicalValueCardProps> = ({ value, onApprove }) => {
  const [isApproved, setIsApproved] = useState(false);

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'Normal':
        return {
          bgColor: 'bg-[#F0FDF4]',
          borderColor: 'border-[#DCFCE7]',
          textColor: 'text-[#22C55E]',
          icon: CheckCircle2,
        };
      case 'Borderline':
        return {
          bgColor: 'bg-[#FFFBEB]',
          borderColor: 'border-[#FEF3C7]',
          textColor: 'text-[#F59E0B]',
          icon: AlertTriangle,
        };
      case 'High':
        return {
          bgColor: 'bg-[#FEF2F2]',
          borderColor: 'border-[#FEE2E2]',
          textColor: 'text-[#EF4444]',
          icon: AlertCircle,
        };
      case 'Critical':
        return {
          bgColor: 'bg-[#FEF2F2]',
          borderColor: 'border-[#EF4444]',
          textColor: 'text-[#EF4444]',
          icon: ShieldAlert,
        };
      default:
        return {
          bgColor: 'bg-white',
          borderColor: 'border-[#E6F0FF]',
          textColor: 'text-[#6B7280]',
          icon: Info,
        };
    }
  };

  const config = getSeverityConfig(value.severity);
  const Icon = config.icon;

  const handleApprovalChange = (checked: boolean) => {
    setIsApproved(checked);
    onApprove(value.id, checked);
  };

  return (
    <div className={`p-6 border rounded-3xl transition-all shadow-sm ${config.borderColor} ${config.bgColor}`}>
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <Icon size={24} className={config.textColor} />
          <h4 className="text-lg font-bold text-[#1F2937] tracking-tight">{value.name}</h4>
        </div>
        <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${config.borderColor} ${config.textColor}`}>
          {value.severity}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-8 mb-6">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">Current Value</p>
          <p className="text-2xl font-bold text-[#1F2937] tracking-tight">
            {value.value} <span className="text-sm text-[#6B7280] font-bold uppercase tracking-widest">{value.unit}</span>
          </p>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">Reference Range</p>
          <p className="text-sm font-bold text-[#1F2937] tracking-tight">{value.referenceRange}</p>
        </div>
      </div>
      <div className="p-4 bg-white/50 rounded-2xl mb-6 border border-white/20">
        <p className="text-xs font-medium text-[#6B7280] leading-relaxed">{value.explanation}</p>
      </div>
      {value.isAbnormal && (
        <label className="flex items-center gap-3 cursor-pointer group">
          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${
            isApproved ? 'bg-[#2F6BFF] border-[#2F6BFF]' : 'border-[#E6F0FF] bg-white group-hover:border-[#2F6BFF]/50'
          }`}>
            {isApproved && <CheckCircle2 size={16} className="text-white" />}
          </div>
          <input
            type="checkbox"
            checked={isApproved}
            onChange={(e) => handleApprovalChange(e.target.checked)}
            className="hidden"
          />
          <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest group-hover:text-[#2F6BFF] transition-all">
            Commit to Bio-Profile Abnormalities
          </span>
        </label>
      )}
    </div>
  );
};

export default MedicalValueCard;
