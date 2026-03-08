'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from '../ui/Icon';

interface QuickAction {
  label: string;
  description: string;
  tab: string;
  icon: string;
  color: string;
}

interface QuickActionMenuProps {
  onNavigate: (tab: string) => void;
}

const QuickActionMenu = ({ onNavigate }: QuickActionMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const quickActions: QuickAction[] = [
    {
      label: 'Upload Report',
      description: 'Analyze medical documents',
      tab: 'report',
      icon: 'DocumentPlusIcon',
      color: 'text-[#2F6BFF]',
    },
    {
      label: 'Scan Ingredient',
      description: 'Check food safety',
      tab: 'scan',
      icon: 'QrCodeIcon',
      color: 'text-[#2F6BFF]',
    },
    {
      label: 'Analyze Meal',
      description: 'Get nutritional insights',
      tab: 'scan',
      icon: 'CameraIcon',
      color: 'text-[#2F6BFF]',
    },
    {
      label: 'Set Body Goal',
      description: 'Visualize your target',
      tab: 'goals',
      icon: 'TrophyIcon',
      color: 'text-[#2F6BFF]',
    },
  ];

  return (
    <div className="fixed bottom-24 right-6 z-[150]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-16 right-0 w-72 bg-white rounded-2xl shadow-xl border border-[#E6F0FF] p-5 mb-2"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-[#1F2937]">Quick Actions</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                aria-label="Close quick actions"
              >
                <Icon name="XMarkIcon" size={16} className="text-[#6B7280]" />
              </button>
            </div>
            <div className="space-y-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => {
                    onNavigate(action.tab);
                    setIsOpen(false);
                  }}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#F5F9FF] transition-all group w-full text-left"
                >
                  <div className={`p-2.5 rounded-xl bg-white border border-[#E6F0FF] shadow-sm group-hover:scale-105 transition-all ${action.color}`}>
                    <Icon name={action.icon} size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#1F2937]">{action.label}</p>
                    <p className="text-[10px] font-medium text-[#6B7280]">{action.description}</p>
                  </div>
                  <Icon name="ChevronRightIcon" size={14} className="text-[#D1D5DB] group-hover:text-[#2F6BFF]" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-center w-14 h-14 bg-[#2F6BFF] text-white rounded-full shadow-lg shadow-blue-500/30 hover:scale-110 transition-all ${isOpen ? 'rotate-45' : ''}`}
        aria-label="Toggle quick actions"
      >
        <Icon name="PlusIcon" size={24} variant="solid" />
      </button>
    </div>
  );
};

export default QuickActionMenu;
