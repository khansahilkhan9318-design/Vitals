import React, { useState } from 'react';
import { UserCircle, Pencil, Check, X, Loader2 } from 'lucide-react';

interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup: string;
  emergencyContact: string;
  emergencyPhone: string;
  language: string;
}

interface PersonalInfoSectionProps {
  data: PersonalInfo;
  onUpdate: (data: PersonalInfo) => void;
}

const PersonalInfoSection = ({ data, onUpdate }: PersonalInfoSectionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<PersonalInfo>(data);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdate(formData);
      setIsEditing(false);
      setIsSaving(false);
    }, 800);
  };

  const handleCancel = () => {
    setFormData(data);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#F5F9FF] rounded-2xl">
            <UserCircle size={24} className="text-[#2F6BFF]" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Personal Information</h2>
            <p className="text-sm text-[#6B7280] font-medium">Manage your basic profile details</p>
          </div>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF] rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-[#E6F0FF] transition-all"
          >
            <Pencil size={14} />
            <span>Edit Profile</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Full Name</label>
          {isEditing ? (
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.fullName}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Email Address</label>
          {isEditing ? (
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.email}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Phone Number</label>
          {isEditing ? (
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.phone}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Date of Birth</label>
          {isEditing ? (
            <input
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{new Date(data.dateOfBirth).toLocaleDateString()}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Gender</label>
          {isEditing ? (
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.gender}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Blood Group</label>
          {isEditing ? (
            <select
              value={formData.bloodGroup}
              onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            >
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.bloodGroup}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Emergency Contact Name</label>
          {isEditing ? (
            <input
              type="text"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.emergencyContact}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Emergency Contact Phone</label>
          {isEditing ? (
            <input
              type="tel"
              value={formData.emergencyPhone}
              onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            />
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.emergencyPhone}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">Preferred Language</label>
          {isEditing ? (
            <select
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
            </select>
          ) : (
            <p className="text-[#1F2937] font-bold tracking-tight">{data.language}</p>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="flex items-center gap-4 mt-10 pt-8 border-t border-[#E6F0FF]">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-4 bg-[#2F6BFF] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[0.98] transition-all disabled:opacity-50 shadow-md shadow-blue-500/20"
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check size={16} />
                <span>Save Changes</span>
              </>
            )}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-4 bg-[#F5F9FF] text-[#6B7280] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#E6F0FF] transition-all disabled:opacity-50"
          >
            <X size={16} />
            <span>Cancel</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default PersonalInfoSection;
