import React, { useState } from 'react';
import { Check, ChevronUp, ChevronDown, Scale, BarChart3, Maximize, Trophy } from 'lucide-react';

interface Milestone {
  id: string;
  week: number;
  title: string;
  description: string;
  completed: boolean;
  metrics: {
    weight?: number;
    bodyFat?: number;
    measurements?: string;
  };
}

interface ProgressTrackerProps {
  milestones: Milestone[];
  currentWeek: number;
  totalWeeks: number;
}

const ProgressTracker = ({ milestones, currentWeek, totalWeeks }: ProgressTrackerProps) => {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const progressPercentage = (currentWeek / totalWeeks) * 100;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-[#1F2937]">Progress Tracker</h3>
          <span className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF]">
            Week {currentWeek} of {totalWeeks}
          </span>
        </div>
        <div className="w-full h-2 bg-[#F5F9FF] rounded-full overflow-hidden border border-[#E6F0FF]">
          <div
            className="h-full bg-[#2F6BFF] transition-all duration-1000"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {milestones.map((milestone) => {
          const isExpanded = expandedMilestone === milestone.id;
          const isCurrent = milestone.week === currentWeek;
          const isPast = milestone.week < currentWeek;

          return (
            <div
              key={milestone.id}
              className={`bg-white border rounded-2xl transition-all shadow-sm ${
                isCurrent
                  ? 'border-[#2F6BFF] bg-[#F5F9FF]'
                  : isPast
                  ? 'border-[#DCFCE7] bg-[#F0FDF4]' 
                  : 'border-[#E6F0FF]'
              }`}
            >
              <button
                onClick={() => setExpandedMilestone(isExpanded ? null : milestone.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                      milestone.completed
                        ? 'bg-[#22C55E] text-white'
                        : isCurrent
                        ? 'bg-[#2F6BFF] text-white'
                        : 'bg-[#F5F9FF] text-[#9CA3AF]'
                    }`}
                  >
                    {milestone.completed ? (
                      <Check size={20} />
                    ) : (
                      <span className="font-bold">{milestone.week}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-[#1F2937]">{milestone.title}</h4>
                      {isCurrent && (
                        <span className="text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 bg-[#2F6BFF]/10 text-[#2F6BFF] rounded-lg">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#6B7280]">{milestone.description}</p>
                  </div>
                  {isExpanded ? <ChevronUp size={20} className="text-[#9CA3AF]" /> : <ChevronDown size={20} className="text-[#9CA3AF]" />}
                </div>
              </button>
              {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-[#E6F0FF] mt-2 pt-4">
                  <div className="grid grid-cols-2 gap-3">
                    {milestone.metrics.weight && (
                      <div className="bg-[#F5F9FF] rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Scale size={14} className="text-[#2F6BFF]" />
                          <span className="text-[10px] uppercase font-bold text-[#9CA3AF]">Target Weight</span>
                        </div>
                        <p className="text-lg font-bold text-[#1F2937]">
                          {milestone.metrics.weight}kg
                        </p>
                      </div>
                    )}
                    {milestone.metrics.bodyFat && (
                      <div className="bg-[#F5F9FF] rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <BarChart3 size={14} className="text-[#2F6BFF]" />
                          <span className="text-[10px] uppercase font-bold text-[#9CA3AF]">Body Fat</span>
                        </div>
                        <p className="text-lg font-bold text-[#1F2937]">
                          {milestone.metrics.bodyFat}%
                        </p>
                      </div>
                    )}
                  </div>
                  {milestone.metrics.measurements && (
                    <div className="bg-[#F5F9FF] rounded-xl p-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Maximize size={14} className="text-[#2F6BFF]" />
                        <span className="text-[10px] uppercase font-bold text-[#9CA3AF]">Measurements</span>
                      </div>
                      <p className="text-sm text-[#6B7280]">{milestone.metrics.measurements}</p>
                    </div>
                  )}
                  {!milestone.completed && isCurrent && (
                    <button className="w-full px-4 py-3 bg-[#2F6BFF] text-white rounded-xl font-bold hover:bg-[#1E56E0] transition-colors shadow-md">
                      Mark as Completed
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#F5F9FF] border border-[#E6F0FF] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Trophy size={20} className="text-[#2F6BFF] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-[#2F6BFF] mb-1">Stay Motivated!</h4>
            <p className="text-sm text-[#6B7280]">
              You've completed {milestones.filter((m) => m.completed).length} of {milestones.length} milestones. Keep
              pushing towards your goal!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
