import React, { useState } from 'react';
import { LayoutGrid, ArrowLeftRight, Calendar, Sparkles, AlertTriangle } from 'lucide-react';

interface PreviewImage {
  type: 'front' | 'side' | 'back';
  before: string;
  after: string;
}

interface VisualPreviewDisplayProps {
  previews: PreviewImage[];
  confidenceScore: number;
}

const VisualPreviewDisplay = ({ previews, confidenceScore }: VisualPreviewDisplayProps) => {
  const [activeView, setActiveView] = useState<'front' | 'side' | 'back'>('front');
  const [comparisonMode, setComparisonMode] = useState<'split' | 'slider'>('split');

  const activePreview = previews.find((p) => p.type === activeView);

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return 'text-[#22C55E]';
    if (score >= 60) return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  const getConfidenceBg = (score: number) => {
    if (score >= 80) return 'bg-[#22C55E]';
    if (score >= 60) return 'bg-[#F59E0B]';
    return 'bg-[#EF4444]';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#1F2937] mb-1">Visual Preview</h3>
          <p className="text-sm text-[#6B7280]">AI-generated transformation prediction</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">Confidence:</span>
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-[#F5F9FF] rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${getConfidenceBg(confidenceScore)}`}
                style={{ width: `${confidenceScore}%` }}
              />
            </div>
            <span className={`text-xs font-bold ${getConfidenceColor(confidenceScore)}`}>
              {confidenceScore}%
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 p-1 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
        {(['front', 'side', 'back'] as const).map((view) => (
          <button
            key={view}
            onClick={() => setActiveView(view)}
            className={`flex-1 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
              activeView === view
                ? 'bg-[#2F6BFF] text-white shadow-sm'
                : 'text-[#6B7280] hover:text-[#2F6BFF]'
            }`}
          >
            {view}
          </button>
        ))}
      </div>

      {activePreview && (
        <div className="space-y-4">
          <div className="flex items-center justify-end gap-2">
            <button
              onClick={() => setComparisonMode('split')}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                comparisonMode === 'split' ? 'bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF]' : 'text-[#6B7280] hover:text-[#2F6BFF]'
              }`}
            >
              <LayoutGrid size={14} className="inline mr-1" />
              Split
            </button>
            <button
              onClick={() => setComparisonMode('slider')}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${
                comparisonMode === 'slider' ? 'bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF]' : 'text-[#6B7280] hover:text-[#2F6BFF]'
              }`}
            >
              <ArrowLeftRight size={14} className="inline mr-1" />
              Slider
            </button>
          </div>

          {comparisonMode === 'split' ? (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Current</span>
                  <Calendar size={12} className="text-[#9CA3AF]" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-[#E6F0FF] shadow-sm">
                  <img
                    src={activePreview.before}
                    alt="Current"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#2F6BFF]">Predicted</span>
                  <Sparkles size={12} className="text-[#2F6BFF]" />
                </div>
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-[#2F6BFF]/30 shadow-sm">
                  <img
                    src={activePreview.after}
                    alt="Predicted"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-[#E6F0FF] shadow-sm">
              <div className="absolute inset-0">
                <img
                  src={activePreview.before}
                  alt="Before"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 w-1/2 overflow-hidden border-r-2 border-[#2F6BFF]">
                <img
                  src={activePreview.after}
                  alt="After"
                  className="w-full h-full object-cover max-w-none"
                  style={{ width: '200%' }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#2F6BFF] rounded-full flex items-center justify-center shadow-lg pointer-events-none">
                <ArrowLeftRight size={16} className="text-white" />
              </div>
            </div>
          )}
        </div>
      )}

      <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-[#EF4444] mb-1">Medical Disclaimer</h4>
            <p className="text-sm text-[#6B7280]">
              These are AI-generated predictions and may not represent your actual results. 
              Individual outcomes vary based on genetics and adherence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualPreviewDisplay;
