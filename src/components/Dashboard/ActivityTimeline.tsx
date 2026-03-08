import React from 'react';
import { 
  FileText, 
  Camera, 
  QrCode, 
  Flame, 
  Lightbulb, 
  CheckCircle2 
} from 'lucide-react';

interface Activity {
  id: number;
  type: 'report' | 'meal' | 'ingredient' | 'goal' | 'recommendation';
  title: string;
  description: string;
  timestamp: string;
  icon: any;
  color: string;
}

interface ActivityTimelineProps {
  activities: Activity[];
}

const ActivityTimeline = ({ activities }: ActivityTimelineProps) => {
  const getActivityConfig = (type: string) => {
    switch (type) {
      case 'report':
        return { bgColor: 'bg-[#F5F9FF]', borderColor: 'border-[#E6F0FF]' };
      case 'meal':
        return { bgColor: 'bg-[#F5F9FF]', borderColor: 'border-[#E6F0FF]' };
      case 'ingredient':
        return { bgColor: 'bg-[#F5F9FF]', borderColor: 'border-[#E6F0FF]' };
      case 'goal':
        return { bgColor: 'bg-[#FFFBEB]', borderColor: 'border-[#FEF3C7]' };
      case 'recommendation':
        return { bgColor: 'bg-[#F0FDF4]', borderColor: 'border-[#DCFCE7]' };
      default:
        return { bgColor: 'bg-gray-50', borderColor: 'border-gray-200' };
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-bold text-[#1F2937]">Recent Activity</h2>
        <button className="text-xs font-bold uppercase tracking-widest text-[#2F6BFF] hover:text-[#1E56E0] transition-colors">
          View All History
        </button>
      </div>
      <div className="space-y-6">
        {activities.map((activity, index) => {
          const config = getActivityConfig(activity.type);
          const Icon = activity.icon;
          return (
            <div key={activity.id} className="relative">
              {index !== activities.length - 1 && (
                <div className="absolute left-[19px] top-10 bottom-[-24px] w-px bg-[#E6F0FF]" />
              )}
              <div className="flex gap-5">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full ${config.bgColor} border border-white shadow-sm flex items-center justify-center z-10`}>
                  <Icon size={18} className={activity.color} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-[#1F2937]">{activity.title}</h3>
                    <p className="text-[10px] uppercase tracking-widest font-bold text-[#9CA3AF]">
                      {new Date(activity.timestamp).toLocaleString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <p className="text-sm text-[#6B7280] mb-2 leading-relaxed">{activity.description}</p>
                  <p className="text-[10px] uppercase tracking-widest font-bold text-[#D1D5DB]">
                    {new Date(activity.timestamp).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivityTimeline;
