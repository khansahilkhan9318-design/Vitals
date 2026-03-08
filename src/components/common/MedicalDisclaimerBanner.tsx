'use client';

import React, { useState } from 'react';
import Icon from '../ui/Icon';

interface DisclaimerContent {
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
}

const MedicalDisclaimerBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  const disclaimer: DisclaimerContent = {
    title: 'Medical Disclaimer',
    message:
      'ZYVAA AI provides biological insights for informational purposes only. This application is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of information provided by this application. In case of emergency, call your local emergency services immediately.',
    severity: 'warning',
  };

  const getSeverityConfig = (severity: string) => {
    switch (severity) {
      case 'info':
        return {
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-100',
          textColor: 'text-blue-600',
          icon: 'InformationCircleIcon',
        };
      case 'warning':
        return {
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-100',
          textColor: 'text-amber-600',
          icon: 'ExclamationTriangleIcon',
        };
      case 'critical':
        return {
          bgColor: 'bg-red-50',
          borderColor: 'border-red-100',
          textColor: 'text-red-600',
          icon: 'ExclamationCircleIcon',
        };
      default:
        return {
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-100',
          textColor: 'text-gray-500',
          icon: 'InformationCircleIcon',
        };
    }
  };

  const config = getSeverityConfig(disclaimer.severity);

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-[200] border-t ${config.borderColor} ${config.bgColor} backdrop-blur-lg`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-start gap-4">
          <div className="p-1.5 rounded-lg bg-white shadow-sm flex-shrink-0">
            <Icon name={config.icon} size={20} className={`${config.textColor}`} variant="solid" />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className={`font-bold text-sm ${config.textColor}`}>{disclaimer.title}</h3>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`text-[10px] font-bold uppercase tracking-widest ${config.textColor} hover:opacity-80 transition-all`}
              >
                {isExpanded ? 'Show Less' : 'Read Full Disclaimer'}
              </button>
            </div>
            
            <p className={`text-xs ${isExpanded ? '' : 'line-clamp-1'} text-[#6B7280] leading-relaxed font-medium`}>
              {disclaimer.message}
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1.5 rounded-lg hover:bg-white/50 transition-colors flex-shrink-0"
            aria-label="Dismiss disclaimer"
          >
            <Icon name="XMarkIcon" size={18} className="text-[#9CA3AF]" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicalDisclaimerBanner;
