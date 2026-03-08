'use client';

import React, { useState } from 'react';
import Icon from '../ui/Icon';
import AppImage from '../ui/AppImage';

interface ProfileStatus {
  completionPercentage: number;
  missingFields: string[];
  userName: string;
  userAvatar: string;
}

interface ProfileStatusIndicatorProps {
  onNavigate: (tab: string) => void;
}

const ProfileStatusIndicator = ({ onNavigate }: ProfileStatusIndicatorProps) => {
  const [profileStatus] = useState<ProfileStatus>({
    completionPercentage: 65,
    missingFields: ['Medical History', 'Dietary Restrictions', 'Fitness Goals'],
    userName: 'John Doe',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  });
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (percentage: number) => {
    if (percentage >= 80) return 'text-emerald-500';
    if (percentage >= 50) return 'text-amber-500';
    return 'text-red-500';
  };

  const getStatusBgColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-emerald-500';
    if (percentage >= 50) return 'bg-amber-500';
    return 'bg-red-500';
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="relative flex items-center gap-2 p-1 rounded-full hover:bg-white/5 transition-all"
        aria-label="Profile status"
      >
        <div className="relative">
          <AppImage
            src={profileStatus.userAvatar}
            alt={profileStatus.userName}
            width={40}
            height={40}
            className="rounded-full object-cover border border-[#222222]"
          />
          <div
            className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-[#0A0A0A] flex items-center justify-center ${getStatusBgColor(
              profileStatus.completionPercentage
            )}`}
          >
            <span className="text-[10px] font-bold text-black font-mono">
              {profileStatus.completionPercentage}
            </span>
          </div>
        </div>
        <Icon name="ChevronDownIcon" size={16} className="text-gray-400 hidden sm:block" />
      </button>
      {isExpanded && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-[#141414] rounded-md shadow-2xl border border-[#222222] p-4 z-[150]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <AppImage
                src={profileStatus.userAvatar}
                alt={profileStatus.userName}
                width={48}
                height={48}
                className="rounded-full object-cover border border-[#222222]"
              />
              <div>
                <h3 className="font-semibold text-white">{profileStatus.userName}</h3>
                <p className="text-xs text-gray-400">Profile Status</p>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded hover:bg-white/5 transition-colors"
              aria-label="Close"
            >
              <Icon name="XMarkIcon" size={16} className="text-gray-400" />
            </button>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Profile Completion</span>
                <span className={`text-sm font-semibold font-mono ${getStatusColor(profileStatus.completionPercentage)}`}>
                  {profileStatus.completionPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${getStatusBgColor(profileStatus.completionPercentage)}`}
                  style={{ width: `${profileStatus.completionPercentage}%` }}
                />
              </div>
            </div>
            {profileStatus.missingFields.length > 0 && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-md p-3">
                <div className="flex items-start gap-2 mb-2">
                  <Icon name="ExclamationTriangleIcon" size={16} className="text-amber-500 mt-0.5" variant="solid" />
                  <div>
                    <p className="text-sm font-medium text-amber-500">Incomplete Profile</p>
                    <p className="text-[10px] text-gray-400 mt-1">
                      Complete your profile for more accurate AI health analysis
                    </p>
                  </div>
                </div>
                <ul className="space-y-1 mt-2">
                  {profileStatus.missingFields.map((field, index) => (
                    <li key={index} className="flex items-center gap-2 text-[10px] text-gray-500">
                      <Icon name="MinusIcon" size={12} />
                      <span>{field}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button
              onClick={() => {
                onNavigate('profile');
                setIsExpanded(false);
              }}
              className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-[#00FF88] text-black rounded-md font-medium hover:scale-[0.97] transition-all"
            >
              <Icon name="UserCircleIcon" size={20} />
              <span>Complete Profile</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileStatusIndicator;
