import React, { useState } from 'react';
import { ShieldCheck, Cpu, BarChart3, Clock, Lock, Trash2, Check, X, AlertTriangle, Loader2 } from 'lucide-react';

interface PrivacySettings {
  shareDataWithAI: boolean;
  allowAnalytics: boolean;
  saveHistory: boolean;
  twoFactorAuth: boolean;
}

interface PrivacyControlsSectionProps {
  data: PrivacySettings;
  onUpdate: (data: PrivacySettings) => void;
}

const PrivacyControlsSection = ({ data, onUpdate }: PrivacyControlsSectionProps) => {
  const [formData, setFormData] = useState<PrivacySettings>(data);
  const [isSaving, setIsSaving] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleToggle = (key: keyof PrivacySettings) => {
    const newData = { ...formData, [key]: !formData[key] };
    setFormData(newData);
    setIsSaving(true);
    setTimeout(() => {
      onUpdate(newData);
      setIsSaving(false);
    }, 500);
  };

  const handleDeleteAccount = () => {
    alert('Account deletion requested. This is a demo action.');
    setShowDeleteConfirm(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-[#F0FDF4] rounded-2xl">
          <ShieldCheck size={24} className="text-[#22C55E]" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Privacy & Security</h2>
          <p className="text-sm text-[#6B7280] font-medium">Manage your data privacy and account security</p>
        </div>
      </div>

      <div className="space-y-4 mb-10">
        <div className="flex items-center justify-between p-6 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
          <div className="flex items-start gap-4 flex-1">
            <Cpu size={20} className="text-[#2F6BFF] mt-1" />
            <div>
              <p className="font-bold text-[#1F2937] tracking-tight">Share Data with AI</p>
              <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mt-1 leading-relaxed">
                Allow AI to analyze your health data for personalized insights
              </p>
            </div>
          </div>
          <button
            onClick={() => handleToggle('shareDataWithAI')}
            className={`relative w-14 h-7 rounded-full transition-all ${
              formData.shareDataWithAI ? 'bg-[#2F6BFF]' : 'bg-[#E6F0FF]'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all ${
                formData.shareDataWithAI ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-6 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
          <div className="flex items-start gap-4 flex-1">
            <BarChart3 size={20} className="text-[#2F6BFF] mt-1" />
            <div>
              <p className="font-bold text-[#1F2937] tracking-tight">Allow Analytics</p>
              <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mt-1 leading-relaxed">
                Help improve the app by sharing anonymous usage data
              </p>
            </div>
          </div>
          <button
            onClick={() => handleToggle('allowAnalytics')}
            className={`relative w-14 h-7 rounded-full transition-all ${
              formData.allowAnalytics ? 'bg-[#2F6BFF]' : 'bg-[#E6F0FF]'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all ${
                formData.allowAnalytics ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-6 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
          <div className="flex items-start gap-4 flex-1">
            <Clock size={20} className="text-[#2F6BFF] mt-1" />
            <div>
              <p className="font-bold text-[#1F2937] tracking-tight">Save Activity History</p>
              <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mt-1 leading-relaxed">
                Keep a record of your scans, analyses, and interactions
              </p>
            </div>
          </div>
          <button
            onClick={() => handleToggle('saveHistory')}
            className={`relative w-14 h-7 rounded-full transition-all ${
              formData.saveHistory ? 'bg-[#2F6BFF]' : 'bg-[#E6F0FF]'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all ${
                formData.saveHistory ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-6 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
          <div className="flex items-start gap-4 flex-1">
            <Lock size={20} className="text-[#22C55E] mt-1" />
            <div>
              <p className="font-bold text-[#1F2937] tracking-tight">Two-Factor Authentication</p>
              <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mt-1 leading-relaxed">
                Add an extra layer of security to your account
              </p>
            </div>
          </div>
          <button
            onClick={() => handleToggle('twoFactorAuth')}
            className={`relative w-14 h-7 rounded-full transition-all ${
              formData.twoFactorAuth ? 'bg-[#2F6BFF]' : 'bg-[#E6F0FF]'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-all ${
                formData.twoFactorAuth ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      <div className="bg-[#FEF2F2] border border-[#EF4444]/20 rounded-3xl p-8">
        <div className="flex items-start gap-4 mb-6">
          <AlertTriangle size={24} className="text-[#EF4444] flex-shrink-0 mt-1" />
          <div>
            <p className="text-sm font-black text-[#EF4444] tracking-tighter uppercase mb-2">Danger Zone</p>
            <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
              Permanently delete your account and all associated biological data. This action is irreversible and will purge your clinical profile from our servers.
            </p>
          </div>
        </div>

        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="flex items-center gap-3 px-8 py-4 bg-[#EF4444] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[0.98] transition-all"
          >
            <Trash2 size={18} />
            <span>Delete Account</span>
          </button>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-sm font-black text-[#1F2937] tracking-tighter">Are you absolutely sure?</p>
            <div className="flex gap-4">
              <button
                onClick={handleDeleteAccount}
                className="flex items-center gap-2 px-8 py-4 bg-[#EF4444] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[0.98] transition-all"
              >
                <Check size={18} />
                <span>Yes, Delete</span>
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex items-center gap-2 px-8 py-4 bg-[#F5F9FF] text-[#6B7280] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#E6F0FF] transition-all"
              >
                <X size={18} />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {isSaving && (
        <div className="mt-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">
          <Loader2 size={16} className="animate-spin text-[#2F6BFF]" />
          <span>Synchronizing privacy settings...</span>
        </div>
      )}
    </div>
  );
};

export default PrivacyControlsSection;
