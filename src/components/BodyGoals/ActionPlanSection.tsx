import React from 'react';
import { 
  FlaskConical, 
  Flame, 
  Moon, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Lightbulb, 
  Bookmark 
} from 'lucide-react';

interface ActionItem {
  id: string;
  category: 'nutrition' | 'exercise' | 'lifestyle' | 'supplement';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  frequency: string;
}

interface ActionPlanSectionProps {
  actionPlan: ActionItem[];
  goalType: string;
}

const ActionPlanSection = ({ actionPlan, goalType }: ActionPlanSectionProps) => {
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case 'nutrition':
        return { icon: FlaskConical, color: 'text-[#22C55E]', bgColor: 'bg-[#F0FDF4]' };
      case 'exercise':
        return { icon: Flame, color: 'text-[#F59E0B]', bgColor: 'bg-[#FFFBEB]' };
      case 'lifestyle':
        return { icon: Moon, color: 'text-[#2F6BFF]', bgColor: 'bg-[#F5F9FF]' };
      case 'supplement':
        return { icon: Sparkles, color: 'text-[#F59E0B]', bgColor: 'bg-[#FFFBEB]' };
      default:
        return { icon: CheckCircle2, color: 'text-[#2F6BFF]', bgColor: 'bg-[#F5F9FF]' };
    }
  };

  const getPriorityConfig = (priority: string) => {
    switch (priority) {
      case 'high':
        return { label: 'High Priority', color: 'text-[#EF4444]', bgColor: 'bg-[#FEF2F2]' };
      case 'medium':
        return { label: 'Medium Priority', color: 'text-[#F59E0B]', bgColor: 'bg-[#FFFBEB]' };
      case 'low':
        return { label: 'Low Priority', color: 'text-[#22C55E]', bgColor: 'bg-[#F0FDF4]' };
      default:
        return { label: 'Priority', color: 'text-[#6B7280]', bgColor: 'bg-gray-50' };
    }
  };

  const groupedActions = actionPlan.reduce((acc, action) => {
    if (!acc[action.category]) {
      acc[action.category] = [];
    }
    acc[action.category].push(action);
    return acc;
  }, {} as Record<string, ActionItem[]>);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-[#1F2937] mb-2">Personalized Action Plan</h3>
        <p className="text-sm text-[#6B7280]">
          AI-generated recommendations based on your {goalType} goal and health profile
        </p>
      </div>
      <div className="space-y-4">
        {Object.entries(groupedActions).map(([category, actions]) => {
          const config = getCategoryConfig(category as any);
          const Icon = config.icon;
          return (
            <div key={category} className="bg-white border border-[#E6F0FF] rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className={`p-2 rounded-xl ${config.bgColor}`}>
                  <Icon size={20} className={config.color} />
                </div>
                <h4 className="font-semibold text-[#1F2937] capitalize">{category}</h4>
              </div>
              <div className="space-y-3">
                {actions.map((action) => {
                  const priorityConfig = getPriorityConfig(action.priority);
                  return (
                    <div key={action.id} className="bg-[#F5F9FF] rounded-xl p-3 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <h5 className="font-medium text-[#1F2937] flex-1">{action.title}</h5>
                        <span
                          className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-lg ${priorityConfig.bgColor} ${priorityConfig.color}`}
                        >
                          {priorityConfig.label}
                        </span>
                      </div>
                      <p className="text-sm text-[#6B7280] leading-relaxed">{action.description}</p>
                      <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                        <Clock size={14} />
                        <span>{action.frequency}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-[#F5F9FF] border border-[#E6F0FF] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-[#2F6BFF] flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-semibold text-[#2F6BFF] mb-1">Success Tips</h4>
            <ul className="text-sm text-[#6B7280] space-y-1">
              <li>• Start with high-priority actions for maximum impact</li>
              <li>• Track your progress weekly to stay motivated</li>
              <li>• Adjust plan based on your body's response</li>
              <li>• Consult healthcare professionals for medical guidance</li>
            </ul>
          </div>
        </div>
      </div>
      <button className="w-full px-4 py-4 bg-[#2F6BFF] text-white rounded-2xl font-bold hover:bg-[#1E56E0] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20">
        <Bookmark size={20} />
        <span>Save Action Plan to Profile</span>
      </button>
    </div>
  );
};

export default ActionPlanSection;
