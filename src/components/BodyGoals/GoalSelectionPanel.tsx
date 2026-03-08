import React, { useState } from 'react';
import { 
  TrendingDown, 
  TrendingUp, 
  Repeat, 
  CheckCircle2, 
  Scale, 
  BarChart3, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';

interface Goal {
  id: string;
  type: 'weight_loss' | 'muscle_gain' | 'recomposition';
  label: string;
  description: string;
  icon: any;
  color: string;
  targetWeight?: number;
  targetBodyFat?: number;
  timeline: number;
}

interface GoalSelectionPanelProps {
  onGoalSelect: (goal: Goal) => void;
  selectedGoal: Goal | null;
  disabled: boolean;
}

const GoalSelectionPanel = ({ onGoalSelect, selectedGoal, disabled }: GoalSelectionPanelProps) => {
  const [customValues, setCustomValues] = useState({
    targetWeight: 70,
    targetBodyFat: 15,
    timeline: 12,
  });

  const goalTypes: Goal[] = [
    {
      id: 'weight_loss',
      type: 'weight_loss',
      label: 'Weight Loss',
      description: 'Reduce body fat while maintaining muscle mass',
      icon: TrendingDown,
      color: 'text-[#22C55E]',
      targetWeight: customValues.targetWeight,
      timeline: customValues.timeline,
    },
    {
      id: 'muscle_gain',
      type: 'muscle_gain',
      label: 'Muscle Gain',
      description: 'Build lean muscle mass with controlled weight gain',
      icon: TrendingUp,
      color: 'text-[#2F6BFF]',
      targetWeight: customValues.targetWeight,
      timeline: customValues.timeline,
    },
    {
      id: 'recomposition',
      type: 'recomposition',
      label: 'Body Recomposition',
      description: 'Lose fat and gain muscle simultaneously',
      icon: Repeat,
      color: 'text-[#2F6BFF]',
      targetBodyFat: customValues.targetBodyFat,
      timeline: customValues.timeline,
    },
  ];

  const handleGoalClick = (goal: Goal) => {
    if (disabled) return;
    onGoalSelect(goal);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[#1F2937] mb-2">Select Your Goal</h3>
        <p className="text-sm text-[#6B7280]">
          Choose a fitness goal to generate personalized action plans and visual previews
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {goalTypes.map((goal) => {
          const Icon = goal.icon;
          return (
            <button
              key={goal.id}
              onClick={() => handleGoalClick(goal)}
              disabled={disabled}
              className={`text-left p-4 rounded-2xl border transition-all ${
                disabled
                  ? 'opacity-50 cursor-not-allowed border-[#E6F0FF]'
                  : selectedGoal?.id === goal.id
                  ? 'border-[#2F6BFF] bg-[#F5F9FF] shadow-sm' 
                  : 'border-[#E6F0FF] bg-white hover:border-[#2F6BFF]/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-xl bg-[#F5F9FF] ${goal.color}`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-[#1F2937] mb-1">{goal.label}</h4>
                  <p className="text-sm text-[#6B7280] mb-3">{goal.description}</p>
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider font-bold text-[#9CA3AF]">
                    {goal.targetWeight && (
                      <span className="flex items-center gap-1">
                        <Scale size={12} />
                        Target: {goal.targetWeight}kg
                      </span>
                    )}
                    {goal.targetBodyFat && (
                      <span className="flex items-center gap-1">
                        <BarChart3 size={12} />
                        Body Fat: {goal.targetBodyFat}%
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {goal.timeline} weeks
                    </span>
                  </div>
                </div>
                {selectedGoal?.id === goal.id && (
                  <CheckCircle2 size={24} className="text-[#2F6BFF] flex-shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedGoal && (
        <div className="bg-white border border-[#E6F0FF] rounded-3xl p-6 space-y-4 shadow-sm">
          <h4 className="font-semibold text-[#1F2937]">Customize Your Target</h4>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2 block">
                Target Weight (kg)
              </label>
              <input
                type="number"
                value={customValues.targetWeight}
                onChange={(e) => setCustomValues({ ...customValues, targetWeight: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-[#F5F9FF] border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:border-[#2F6BFF] outline-none"
                min="40"
                max="150"
              />
            </div>
            {selectedGoal.type === 'recomposition' && (
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2 block">
                  Target Body Fat (%)
                </label>
                <input
                  type="number"
                  value={customValues.targetBodyFat}
                  onChange={(e) => setCustomValues({ ...customValues, targetBodyFat: Number(e.target.value) })}
                  className="w-full px-4 py-3 bg-[#F5F9FF] border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:border-[#2F6BFF] outline-none"
                  min="5"
                  max="40"
                />
              </div>
            )}
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2 block">
                Timeline (weeks)
              </label>
              <input
                type="number"
                value={customValues.timeline}
                onChange={(e) => setCustomValues({ ...customValues, timeline: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-[#F5F9FF] border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:border-[#2F6BFF] outline-none"
                min="4"
                max="52"
              />
            </div>
          </div>
          <button
            onClick={() => handleGoalClick({ ...selectedGoal, ...customValues })}
            className="w-full px-4 py-3 bg-white border border-[#E6F0FF] text-[#1F2937] rounded-xl font-medium hover:bg-gray-50 transition-colors shadow-sm"
          >
            Update Goal Parameters
          </button>
        </div>
      )}

      {disabled && (
        <div className="bg-[#FFFBEB] border border-[#FEF3C7] rounded-2xl p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#6B7280]">
              Please upload all three body images (front, side, back) to select a goal
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalSelectionPanel;
