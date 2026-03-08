import React, { useState } from 'react';
import { FileText, AlertTriangle, Search, CheckCircle2, AlertCircle, ShieldAlert, HelpCircle } from 'lucide-react';

interface MedicalValue {
  id: string;
  name: string;
  value: number;
  unit: string;
  normalRange: string;
  severity: 'Normal' | 'Borderline' | 'High' | 'Critical';
  lastTested: string;
}

interface MedicalValuesSectionProps {
  data: MedicalValue[];
}

const MedicalValuesSection = ({ data }: MedicalValuesSectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('All');

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'Normal':
        return {
          color: 'text-[#00FF88]',
          bgColor: 'bg-[#00FF88]/5',
          borderColor: 'border-[#00FF88]/20',
          icon: CheckCircle2,
        };
      case 'Borderline':
        return {
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-500/5',
          borderColor: 'border-yellow-500/20',
          icon: AlertTriangle,
        };
      case 'High':
        return {
          color: 'text-red-500',
          bgColor: 'bg-red-500/5',
          borderColor: 'border-red-500/20',
          icon: AlertCircle,
        };
      case 'Critical':
        return {
          color: 'text-red-500',
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500',
          icon: ShieldAlert,
        };
      default:
        return {
          color: 'text-gray-500',
          bgColor: 'bg-white/5',
          borderColor: 'border-white/10',
          icon: HelpCircle,
        };
    }
  };

  const filteredData = data.filter((value) => {
    const matchesSearch = value.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeverity = filterSeverity === 'All' || value.severity === filterSeverity;
    return matchesSearch && matchesSeverity;
  });

  return (
    <div className="bg-white rounded-3xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-[#F0FDF4] rounded-2xl">
          <FileText size={24} className="text-[#22C55E]" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Medical Values</h2>
          <p className="text-sm text-[#6B7280] font-medium">View extracted values from medical reports</p>
        </div>
      </div>

      <div className="bg-[#FFFBEB] border border-[#F59E0B]/20 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <AlertTriangle size={20} className="text-[#F59E0B] flex-shrink-0 mt-1" />
          <div>
            <p className="text-sm font-black text-[#F59E0B] tracking-tighter uppercase mb-1">Clinical Disclaimer</p>
            <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
              These values are extracted from uploaded reports. Always consult healthcare professionals for interpretation. ZYVAA AI uses these values to build your biological context.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search medical values..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
          />
        </div>
        <select
          value={filterSeverity}
          onChange={(e) => setFilterSeverity(e.target.value)}
          className="px-6 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all font-bold uppercase tracking-widest text-[10px]"
        >
          <option value="All">All Severities</option>
          <option value="Normal">Normal</option>
          <option value="Borderline">Borderline</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredData.length > 0 ? (
          filteredData.map((value) => {
            const config = getSeverityConfig(value.severity);
            const Icon = config.icon;
            return (
              <div
                key={value.id}
                className={`flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl border transition-all ${config.bgColor} ${config.borderColor}`}
              >
                <div className="flex items-center gap-4 flex-1 mb-4 md:mb-0">
                  <Icon size={24} className={config.color} />
                  <div className="flex-1">
                    <p className="font-bold text-[#1F2937] tracking-tight">{value.name}</p>
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">Normal Range: {value.normalRange}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-8">
                  <div className="text-right">
                    <p className="text-xl font-black text-[#1F2937] tracking-tighter">
                      {value.value} <span className="text-xs text-[#6B7280] font-bold uppercase tracking-widest">{value.unit}</span>
                    </p>
                    <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">
                      Tested: {new Date(value.lastTested).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${config.color} ${config.bgColor} ${config.borderColor}`}>
                    {value.severity}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-[#F5F9FF] rounded-3xl border border-dashed border-[#E6F0FF]">
            <FileText size={48} className="text-[#9CA3AF] mx-auto mb-4" />
            <p className="text-lg font-black text-[#1F2937] tracking-tighter mb-2">No Medical Values Found</p>
            <p className="text-xs font-medium text-[#6B7280] max-w-xs mx-auto">
              {searchTerm || filterSeverity !== 'All' 
                ? 'Try adjusting your search or filter criteria to find specific bio-markers.' 
                : 'Upload medical reports in the Vault to see extracted clinical values here.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalValuesSection;
