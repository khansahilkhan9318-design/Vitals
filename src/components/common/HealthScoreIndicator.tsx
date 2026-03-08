'use client';

import React, { useState } from 'react';
import Icon from '../ui/Icon';

interface HealthScore {
  score: number;
  severity: 'excellent' | 'good' | 'fair' | 'poor';
  lastUpdated: string;
}

const HealthScoreIndicator = () => {
  const [healthScore] = useState<HealthScore>({
    score: 78,
    severity: 'good',
    lastUpdated: '2026-01-09',
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'excellent':
        return {
          color: 'text-emerald-600',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-100',
          icon: 'CheckCircleIcon',
          label: 'Excellent',
        };
      case 'good':
        return {
          color: 'text-[#0D7A6D]',
          bgColor: 'bg-[#E7F2F1]',
          borderColor: 'border-[#D1E5E3]',
          icon: 'HeartIcon',
          label: 'Good',
        };
      case 'fair':
        return {
          color: 'text-amber-600',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-100',
          icon: 'ExclamationTriangleIcon',
          label: 'Fair',
        };
      case 'poor':
        return {
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-100',
          icon: 'ExclamationCircleIcon',
          label: 'Needs Attention',
        };
      default:
        return {
          color: 'text-gray-400',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-100',
          icon: 'QuestionMarkCircleIcon',
          label: 'Unknown',
        };
    }
  };

  const config = getSeverityConfig(healthScore.severity);

  return (
    <div className="relative">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex items-center gap-3 px-4 py-1.5 rounded-xl border transition-all hover:bg-gray-50 ${config.borderColor} bg-white`}
        aria-label="Health score indicator"
      >
        <Icon name={config.icon} size={20} className={config.color} variant="solid" />
        <div className="flex flex-col items-start leading-tight">
          <span className="text-lg font-bold text-[#1F2937]">{healthScore.score}</span>
          <span className="text-[10px] text-[#6B7280] font-semibold uppercase tracking-wider">Health Score</span>
        </div>
      </button>
      {isExpanded && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-4 z-[150]">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#1F2937]">Health Score</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded hover:bg-gray-50 transition-colors"
              aria-label="Close"
            >
              <Icon name="XMarkIcon" size={16} className="text-[#6B7280]" />
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#6B7280]">Current Score</span>
              <span className={`text-2xl font-bold ${config.color}`}>{healthScore.score}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name={config.icon} size={16} className={config.color} variant="solid" />
              <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  healthScore.severity === 'excellent' ? 'bg-emerald-500'
                    : healthScore.severity === 'good' ? 'bg-[#0D7A6D]'
                    : healthScore.severity === 'fair' ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${healthScore.score}%` }}
              />
            </div>
            <div className="pt-2 border-t border-[#E2E8F0]">
              <p className="text-[10px] text-[#9CA3AF]">
                Last updated: {new Date(healthScore.lastUpdated).toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthScoreIndicator;
