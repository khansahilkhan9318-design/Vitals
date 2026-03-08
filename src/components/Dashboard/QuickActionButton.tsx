import React from 'react';
import { ChevronRight } from 'lucide-react';

interface QuickAction {
  label: string;
  description: string;
  path: string;
  icon: any;
  color: string;
  bgColor: string;
}

interface QuickActionButtonProps {
  action: QuickAction;
  onClick: (path: any) => void;
  key?: React.Key;
}

const QuickActionButton = ({ action, onClick }: QuickActionButtonProps) => {
  const Icon = action.icon;
  return (
    <button
      onClick={() => onClick(action.path)}
      className="group text-left bg-white rounded-2xl border border-[#E6F0FF] p-6 shadow-sm transition-all hover:shadow-md hover:border-[#2F6BFF]/30 hover:scale-[0.99]"
    >
      <div className="flex items-center gap-5">
        <div className={`p-3.5 rounded-xl ${action.bgColor} group-hover:scale-105 transition-all`}>
          <Icon size={24} className={action.color} />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-[#1F2937] mb-1 group-hover:text-[#2F6BFF] transition-all">
            {action.label}
          </h3>
          <p className="text-sm text-[#6B7280] leading-snug">{action.description}</p>
        </div>
        <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#F5F9FF] transition-all">
          <ChevronRight size={18} className="text-[#9CA3AF] group-hover:text-[#2F6BFF] transition-all" />
        </div>
      </div>
    </button>
  );
};

export default QuickActionButton;
