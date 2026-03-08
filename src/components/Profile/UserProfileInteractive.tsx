import React, { useState, useEffect } from 'react';
import { UserCircle, Heart, Utensils, Scale, FileText, Download, ShieldCheck, Loader2 } from 'lucide-react';
import PersonalInfoSection from './PersonalInfoSection';
import MedicalProfileSection from './MedicalProfileSection';
import DietaryPreferencesSection from './DietaryPreferencesSection';
import BodyMetricsSection from './BodyMetricsSection';
import MedicalValuesSection from './MedicalValuesSection';
import DataExportSection from './DataExportSection';
import PrivacyControlsSection from './PrivacyControlsSection';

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

interface MedicalCondition {
  id: string;
  name: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
  diagnosedDate: string;
}

interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
}

interface MedicalProfile {
  allergies: string[];
  chronicDiseases: MedicalCondition[];
  sensitivities: string[];
  currentMedications: Medication[];
}

interface DietaryPreferences {
  dietType: string[];
  customRestrictions: string[];
  culturalConsiderations: string[];
}

interface BodyMetrics {
  currentWeight: number;
  targetWeight: number;
  height: number;
  bmi: number;
  bodyFat: number;
  muscleMass: number;
  lastUpdated: string;
}

interface WeightHistory {
  date: string;
  weight: number;
}

interface MedicalValue {
  id: string;
  name: string;
  value: number;
  unit: string;
  normalRange: string;
  severity: 'Normal' | 'Borderline' | 'High' | 'Critical';
  lastTested: string;
}

interface PrivacySettings {
  shareDataWithAI: boolean;
  allowAnalytics: boolean;
  saveHistory: boolean;
  twoFactorAuth: boolean;
}

const UserProfileInteractive = () => {
  const [activeTab, setActiveTab] = useState('personal');

  const [personalInfo, setPersonalInfo] = useState<PersonalInfo>({
    fullName: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91 98765 43210',
    dateOfBirth: '1985-06-15',
    gender: 'Male',
    bloodGroup: 'O+',
    emergencyContact: 'Priya Kumar',
    emergencyPhone: '+91 98765 43211',
    language: 'English',
  });

  const [medicalProfile, setMedicalProfile] = useState<MedicalProfile>({
    allergies: ['Peanuts', 'Penicillin', 'Shellfish'],
    chronicDiseases: [
      {
        id: '1',
        name: 'Type 2 Diabetes',
        severity: 'Moderate',
        diagnosedDate: '2020-03-15',
      },
      {
        id: '2',
        name: 'Hypertension',
        severity: 'Mild',
        diagnosedDate: '2021-08-22',
      },
    ],
    sensitivities: ['Lactose', 'Gluten'],
    currentMedications: [
      {
        id: '1',
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
      },
      {
        id: '2',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Once daily',
      },
    ],
  });

  const [dietaryPreferences, setDietaryPreferences] = useState<DietaryPreferences>({
    dietType: ['Vegetarian'],
    customRestrictions: ['No Spicy Food', 'Low Sugar'],
    culturalConsiderations: ['No Beef', 'No Alcohol'],
  });

  const [bodyMetrics, setBodyMetrics] = useState<BodyMetrics>({
    currentWeight: 78.5,
    targetWeight: 72.0,
    height: 175,
    bmi: 25.6,
    bodyFat: 22.5,
    muscleMass: 32.8,
    lastUpdated: '2026-01-09T10:34:44',
  });

  const weightHistory: WeightHistory[] = [
    { date: '2025-11', weight: 82.0 },
    { date: '2025-12', weight: 80.5 },
    { date: '2026-01', weight: 78.5 },
  ];

  const medicalValues: MedicalValue[] = [
    {
      id: '1',
      name: 'Blood Glucose (Fasting)',
      value: 126,
      unit: 'mg/dL',
      normalRange: '70-100 mg/dL',
      severity: 'High',
      lastTested: '2026-01-05',
    },
    {
      id: '2',
      name: 'HbA1c',
      value: 6.8,
      unit: '%',
      normalRange: '< 5.7%',
      severity: 'Borderline',
      lastTested: '2026-01-05',
    },
    {
      id: '3',
      name: 'Total Cholesterol',
      value: 195,
      unit: 'mg/dL',
      normalRange: '< 200 mg/dL',
      severity: 'Normal',
      lastTested: '2026-01-05',
    },
    {
      id: '4',
      name: 'Blood Pressure (Systolic)',
      value: 138,
      unit: 'mmHg',
      normalRange: '< 120 mmHg',
      severity: 'High',
      lastTested: '2026-01-08',
    },
    {
      id: '5',
      name: 'Blood Pressure (Diastolic)',
      value: 88,
      unit: 'mmHg',
      normalRange: '< 80 mmHg',
      severity: 'Borderline',
      lastTested: '2026-01-08',
    },
  ];

  const [privacySettings, setPrivacySettings] = useState<PrivacySettings>({
    shareDataWithAI: true,
    allowAnalytics: true,
    saveHistory: true,
    twoFactorAuth: false,
  });

  const handleExport = (format: string) => {
    console.log(`Exporting data in ${format} format`);
    alert(`Health data exported successfully in ${format.toUpperCase()} format!`);
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: UserCircle },
    { id: 'medical', label: 'Medical Profile', icon: Heart },
    { id: 'dietary', label: 'Dietary Preferences', icon: Utensils },
    { id: 'metrics', label: 'Body Metrics', icon: Scale },
    { id: 'values', label: 'Medical Values', icon: FileText },
    { id: 'export', label: 'Data Export', icon: Download },
    { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck },
  ];

  return (
    <div className="space-y-10">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black text-[#1F2937] tracking-tighter">Biological Identity</h1>
        <p className="text-[#6B7280] font-medium max-w-2xl mx-auto leading-relaxed">
          Manage your clinical profile, metabolic markers, and dietary constraints to power your personalized AI intelligence.
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-3xl border border-[#E6F0FF] p-2 overflow-x-auto scrollbar-hide shadow-sm">
        <div className="flex gap-2 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#2F6BFF] text-white shadow-md'
                    : 'text-[#6B7280] hover:text-[#2F6BFF] hover:bg-[#F5F9FF]'
                }`}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        {activeTab === 'personal' && (
          <PersonalInfoSection data={personalInfo} onUpdate={setPersonalInfo} />
        )}
        {activeTab === 'medical' && (
          <MedicalProfileSection data={medicalProfile} onUpdate={setMedicalProfile} />
        )}
        {activeTab === 'dietary' && (
          <DietaryPreferencesSection data={dietaryPreferences} onUpdate={setDietaryPreferences} />
        )}
        {activeTab === 'metrics' && (
          <BodyMetricsSection data={bodyMetrics} weightHistory={weightHistory} onUpdate={setBodyMetrics} />
        )}
        {activeTab === 'values' && <MedicalValuesSection data={medicalValues} />}
        {activeTab === 'export' && <DataExportSection onExport={handleExport} />}
        {activeTab === 'privacy' && (
          <PrivacyControlsSection data={privacySettings} onUpdate={setPrivacySettings} />
        )}
      </div>
    </div>
  );
};

export default UserProfileInteractive;
