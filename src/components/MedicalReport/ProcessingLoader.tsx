import React from 'react';
import { Search, Loader2 } from 'lucide-react';

const ProcessingLoader = () => {
  const steps = [
    'Extracting clinical bio-markers',
    'Classifying metabolic severity levels',
    'Calculating systemic health impact',
    'Mapping longitudinal trends'
  ];

  return (
    <div className="flex flex-col items-center justify-center py-24 gap-12">
      <div className="relative">
        <div className="w-32 h-32 border-4 border-[#F5F9FF] rounded-full"></div>
        <div className="absolute top-0 left-0 w-32 h-32 border-4 border-[#2F6BFF] border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Search size={48} className="text-[#2F6BFF] animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-4">
        <h3 className="text-3xl font-bold text-[#1F2937] tracking-tight">
          Deconstructing Medical Report
        </h3>
        <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">
          AI is extracting clinical values and calculating biological severity...
        </p>
      </div>
      <div className="flex flex-col gap-4 w-full max-w-md">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center gap-4 p-5 bg-white border border-[#E6F0FF] rounded-2xl animate-in fade-in slide-in-from-bottom-2 duration-500 shadow-sm" style={{ animationDelay: `${index * 200}ms` }}>
            <div className="w-2 h-2 bg-[#2F6BFF] rounded-full animate-pulse shadow-md shadow-blue-500/20"></div>
            <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProcessingLoader;
