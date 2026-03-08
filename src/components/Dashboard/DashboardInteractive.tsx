import React from 'react';
import { 
  Heart, 
  FlaskConical, 
  Scale, 
  Zap, 
  FilePlus, 
  QrCode, 
  Camera, 
  Flame, 
  FileText, 
  Lightbulb, 
  AlertTriangle 
} from 'lucide-react';
import HealthScoreCard from './HealthScoreCard';
import MetricCard from './MetricCard';
import QuickActionButton from './QuickActionButton';
import ActivityTimeline from './ActivityTimeline';
import AlertCard from './AlertCard';
import ProgressCard from './ProgressCard';

interface DashboardInteractiveProps {
  onNavigate: (tab: 'dashboard' | 'scan' | 'report' | 'history' | 'profile' | 'goals') => void;
}

const DashboardInteractive = ({ onNavigate }: DashboardInteractiveProps) => {
  const healthScoreData = {
    score: 78,
    severity: 'good' as const,
    trend: 'up' as const,
    lastUpdated: new Date().toISOString(),
    criticalAlerts: 2,
    abnormalValues: 5,
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-[#1F2937] tracking-tight mb-2">
          Welcome Back, John
        </h1>
        <p className="text-[#6B7280] text-lg">
          Here's your comprehensive health overview for today
        </p>
      </div>

      {/* Health Score Card */}
      <HealthScoreCard data={healthScoreData} />
    </div>
  );
};

export default DashboardInteractive;
