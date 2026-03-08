import React, { useState } from 'react';
import { Heart, Pencil, AlertTriangle, Plus, X, FileText, FlaskConical, Check, Loader2, AlertCircle } from 'lucide-react';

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

interface MedicalProfileSectionProps {
  data: MedicalProfile;
  onUpdate: (data: MedicalProfile) => void;
}

const MedicalProfileSection = ({ data, onUpdate }: MedicalProfileSectionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<MedicalProfile>(data);
  const [newAllergy, setNewAllergy] = useState('');
  const [newSensitivity, setNewSensitivity] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Mild':
        return 'text-[#22C55E] bg-[#F0FDF4] border-[#22C55E]/20';
      case 'Moderate':
        return 'text-[#F59E0B] bg-[#FFFBEB] border-[#F59E0B]/20';
      case 'Severe':
        return 'text-[#EF4444] bg-[#FEF2F2] border-[#EF4444]/20';
      default:
        return 'text-[#6B7280] bg-[#F5F9FF] border-[#E6F0FF]';
    }
  };

  const handleAddAllergy = () => {
    if (newAllergy.trim()) {
      setFormData({
        ...formData,
        allergies: [...formData.allergies, newAllergy.trim()],
      });
      setNewAllergy('');
    }
  };

  const handleRemoveAllergy = (index: number) => {
    setFormData({
      ...formData,
      allergies: formData.allergies.filter((_, i) => i !== index),
    });
  };

  const handleAddSensitivity = () => {
    if (newSensitivity.trim()) {
      setFormData({
        ...formData,
        sensitivities: [...formData.sensitivities, newSensitivity.trim()],
      });
      setNewSensitivity('');
    }
  };

  const handleRemoveSensitivity = (index: number) => {
    setFormData({
      ...formData,
      sensitivities: formData.sensitivities.filter((_, i) => i !== index),
    });
  };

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
          <div className="p-3 bg-[#FEF2F2] rounded-2xl">
            <Heart size={24} className="text-[#EF4444]" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Medical Profile</h2>
            <p className="text-sm text-[#6B7280] font-medium">Manage your health conditions and medications</p>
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

      <div className="bg-[#FFFBEB] border border-[#F59E0B]/20 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <AlertTriangle size={20} className="text-[#F59E0B] flex-shrink-0 mt-1" />
          <div>
            <p className="text-sm font-black text-[#F59E0B] tracking-tighter uppercase mb-1">Medical Disclaimer</p>
            <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
              This information is for AI analysis purposes only. Always consult healthcare professionals for medical advice. ZYVAA AI uses these markers to personalize your biological compatibility engine.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-10">
        {/* Allergies */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Clinical Allergies</h3>
          {isEditing && (
            <div className="flex gap-3">
              <input
                type="text"
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddAllergy()}
                placeholder="Add allergy (e.g., Peanuts, Penicillin)"
                className="flex-1 px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
              />
              <button
                onClick={handleAddAllergy}
                className="p-3 bg-[#2F6BFF] text-white rounded-xl hover:scale-[0.95] transition-all"
              >
                <Plus size={24} />
              </button>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {formData.allergies.length > 0 ? (
              formData.allergies.map((allergy, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FEF2F2] border border-[#EF4444]/20 rounded-xl"
                >
                  <AlertCircle size={14} className="text-[#EF4444]" />
                  <span className="text-xs font-bold text-[#1F2937] tracking-tight">{allergy}</span>
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveAllergy(index)}
                      className="ml-1 text-[#EF4444] hover:text-[#1F2937] transition-all"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6B7280] font-medium">No allergies recorded</p>
            )}
          </div>
        </div>

        {/* Chronic Diseases */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Chronic Conditions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.chronicDiseases.length > 0 ? (
              formData.chronicDiseases.map((disease) => (
                <div
                  key={disease.id}
                  className="flex items-center justify-between p-5 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]"
                >
                  <div className="flex items-center gap-4">
                    <FileText size={20} className="text-[#6B7280]" />
                    <div>
                      <p className="font-bold text-[#1F2937] tracking-tight">{disease.name}</p>
                      <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">
                        Diagnosed: {new Date(disease.diagnosedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getSeverityColor(
                      disease.severity
                    )}`}
                  >
                    {disease.severity}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6B7280] font-medium">No chronic diseases recorded</p>
            )}
          </div>
        </div>

        {/* Sensitivities */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Biological Sensitivities</h3>
          {isEditing && (
            <div className="flex gap-3">
              <input
                type="text"
                value={newSensitivity}
                onChange={(e) => setNewSensitivity(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSensitivity()}
                placeholder="Add sensitivity (e.g., Lactose, Gluten)"
                className="flex-1 px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
              />
              <button
                onClick={handleAddSensitivity}
                className="p-3 bg-[#2F6BFF] text-white rounded-xl hover:scale-[0.95] transition-all"
              >
                <Plus size={24} />
              </button>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {formData.sensitivities.length > 0 ? (
              formData.sensitivities.map((sensitivity, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-[#FFFBEB] border border-[#F59E0B]/20 rounded-xl"
                >
                  <AlertTriangle size={14} className="text-[#F59E0B]" />
                  <span className="text-xs font-bold text-[#1F2937] tracking-tight">{sensitivity}</span>
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveSensitivity(index)}
                      className="ml-1 text-[#F59E0B] hover:text-[#1F2937] transition-all"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6B7280] font-medium">No sensitivities recorded</p>
            )}
          </div>
        </div>

        {/* Current Medications */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Active Medications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formData.currentMedications.length > 0 ? (
              formData.currentMedications.map((medication) => (
                <div
                  key={medication.id}
                  className="flex items-center justify-between p-5 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]"
                >
                  <div className="flex items-center gap-4">
                    <FlaskConical size={20} className="text-[#2F6BFF]" />
                    <div>
                      <p className="font-bold text-[#1F2937] tracking-tight">{medication.name}</p>
                      <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest">
                        {medication.dosage} • {medication.frequency}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6B7280] font-medium">No current medications recorded</p>
            )}
          </div>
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

export default MedicalProfileSection;
