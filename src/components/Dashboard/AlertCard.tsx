import React from 'react';
import { 
  AlertCircle, 
  AlertTriangle, 
  Info 
} from 'lucide-react';

interface Alert {
  id: number;
  severity: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  actionLabel: string;
  timestamp: string;
}

interface AlertCardProps {
  alert: Alert;
  key?: React.Key;
}

const AlertCard = ({ alert }: AlertCardProps) => {
  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-[#FEF2F2]',
          borderColor: 'border-[#FEE2E2]',
          textColor: 'text-[#EF4444]',
          icon: AlertCircle,
        };
      case 'warning':
        return {
          bgColor: 'bg-[#FFFBEB]',
          borderColor: 'border-[#FEF3C7]',
          textColor: 'text-[#F59E0B]',
          icon: AlertTriangle,
        };
      case 'info':
        return {
          bgColor: 'bg-[#F5F9FF]',
          borderColor: 'border-[#E6F0FF]',
          textColor: 'text-[#2F6BFF]',
          icon: Info,
        };
      default:
        return {
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-100',
          textColor: 'text-[#6B7280]',
          icon: Info,
        };
    }
  };

  const config = getSeverityConfig(alert.severity);
  const Icon = config.icon;

  return (
    <div className={`rounded-2xl border ${config.borderColor} ${config.bgColor} p-5 transition-all hover:shadow-sm`}>
      <div className="flex items-start gap-4">
        <div className={`p-2 rounded-xl bg-white shadow-sm`}>
          <Icon size={20} className={config.textColor} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold tracking-tight ${config.textColor} mb-1`}>{alert.title}</h3>
          <p className="text-sm text-[#4B5563] mb-4 leading-relaxed">{alert.message}</p>
          <div className="flex items-center justify-between pt-3 border-t border-current/10">
            <button className={`text-xs font-bold uppercase tracking-widest ${config.textColor} hover:opacity-80 transition-all`}>
              {alert.actionLabel}
            </button>
            <p className="text-[10px] uppercase font-bold tracking-widest text-[#9CA3AF]">
              {new Date(alert.timestamp).toLocaleString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertCard;
