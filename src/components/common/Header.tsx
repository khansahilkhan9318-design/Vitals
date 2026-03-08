'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Icon from '../ui/Icon';
import HealthScoreIndicator from './HealthScoreIndicator';
import ProfileStatusIndicator from './ProfileStatusIndicator';

interface NavigationItem {
  label: string;
  tab: string;
  icon: string;
}

interface HeaderProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
}

const Header = ({ activeTab, onNavigate }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems: NavigationItem[] = [
    { label: 'Dashboard', tab: 'dashboard', icon: 'HomeIcon' },
    { label: 'Medical Reports', tab: 'report', icon: 'DocumentTextIcon' },
    { label: 'Body Goals', tab: 'goals', icon: 'TrophyIcon' },
    { label: 'Nutrition', tab: 'scan', icon: 'SparklesIcon' },
    { label: 'More', tab: 'history', icon: 'EllipsisHorizontalIcon' },
  ];

  const isActive = (tab: string) => activeTab === tab;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-white border-b border-[#E2E8F0]">
      <div className="flex items-center justify-between h-16 px-6 max-w-7xl mx-auto">
        {/* Logo */}
        <button 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-2.5 transition-all hover:opacity-80"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#0D7A6D]">
            <Icon name="HeartIcon" size={20} className="text-white" variant="solid" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1F2937]">HealthAI Pro</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          {navigationItems.map((item) => (
            <button
              key={item.tab}
              onClick={() => onNavigate(item.tab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                isActive(item.tab)
                  ? 'bg-[#0D7A6D] text-white'
                  : 'text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <Icon name={item.icon} size={18} variant={isActive(item.tab) ? 'solid' : 'outline'} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 pr-4 border-r border-[#E2E8F0]">
            <HealthScoreIndicator />
          </div>
          
          <button 
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-gray-100 border border-[#E2E8F0] flex items-center justify-center overflow-hidden transition-all group-hover:border-[#0D7A6D]/30 relative">
              <Icon name="UserIcon" size={20} className="text-[#6B7280] group-hover:text-[#0D7A6D]" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-orange-500 border-2 border-white rounded-full flex items-center justify-center">
                <span className="text-[6px] text-white font-bold">65</span>
              </div>
            </div>
            <Icon name="ChevronDownIcon" size={14} className="text-[#6B7280]" />
          </button>
          
          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50 transition-all text-[#6B7280]"
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white border-t border-[#E6F0FF] shadow-xl"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navigationItems.map((item) => (
                <button
                  key={item.tab}
                  onClick={() => {
                    onNavigate(item.tab);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive(item.tab)
                      ? 'bg-[#F5F9FF] text-[#2F6BFF]'
                      : 'text-[#6B7280] hover:bg-gray-50'
                  }`}
                >
                  <Icon name={item.icon} size={20} variant={isActive(item.tab) ? 'solid' : 'outline'} />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
