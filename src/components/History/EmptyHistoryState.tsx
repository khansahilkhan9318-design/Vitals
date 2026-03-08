import React from 'react';
import { 
  Clock, 
  FilePlus, 
  QrCode, 
  Camera 
} from 'lucide-react';

interface EmptyHistoryStateProps {
  onNavigate: (tab: 'dashboard' | 'scan' | 'report' | 'history' | 'profile' | 'goals') => void;
}

const EmptyHistoryState = ({ onNavigate }: EmptyHistoryStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-[#F5F9FF] rounded-full flex items-center justify-center mb-6 border border-[#E6F0FF]">
        <Clock size={48} className="text-[#9CA3AF]" />
      </div>
      <h3 className="text-xl font-bold text-[#1F2937] mb-2">No History Found</h3>
      <p className="text-[#6B7280] max-w-md mb-8 leading-relaxed">
        Your health activity history will appear here. Start by uploading a medical report, scanning ingredients, or analyzing meals.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => onNavigate('report')}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#2F6BFF] text-white rounded-xl font-bold hover:scale-[0.97] transition-all shadow-md shadow-blue-500/10"
        >
          <FilePlus size={18} />
          <span>Upload Report</span>
        </button>
        <button
          onClick={() => onNavigate('scan')}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF] rounded-xl font-bold hover:scale-[0.97] transition-all"
        >
          <QrCode size={18} />
          <span>Scan Ingredient</span>
        </button>
        <button
          onClick={() => onNavigate('scan')}
          className="flex items-center gap-2 px-5 py-2.5 bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF] rounded-xl font-bold hover:scale-[0.97] transition-all"
        >
          <Camera size={18} />
          <span>Analyze Meal</span>
        </button>
      </div>
    </div>
  );
};

export default EmptyHistoryState;
