import React, { useState } from 'react';
import { Utensils, Pencil, Check, Plus, X, Slash, Loader2 } from 'lucide-react';

interface DietaryPreferences {
  dietType: string[];
  customRestrictions: string[];
  culturalConsiderations: string[];
}

interface DietaryPreferencesSectionProps {
  data: DietaryPreferences;
  onUpdate: (data: DietaryPreferences) => void;
}

const DietaryPreferencesSection = ({ data, onUpdate }: DietaryPreferencesSectionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<DietaryPreferences>(data);
  const [newRestriction, setNewRestriction] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const dietTypes = ['Vegetarian', 'Vegan', 'Jain', 'Halal', 'Kosher', 'Pescatarian', 'Keto', 'Paleo'];
  const culturalOptions = ['No Beef', 'No Pork', 'No Alcohol', 'No Gelatin', 'No Eggs'];

  const handleToggleDietType = (type: string) => {
    setFormData({
      ...formData,
      dietType: formData.dietType.includes(type)
        ? formData.dietType.filter((t) => t !== type)
        : [...formData.dietType, type],
    });
  };

  const handleToggleCultural = (option: string) => {
    setFormData({
      ...formData,
      culturalConsiderations: formData.culturalConsiderations.includes(option)
        ? formData.culturalConsiderations.filter((o) => o !== option)
        : [...formData.culturalConsiderations, option],
    });
  };

  const handleAddRestriction = () => {
    if (newRestriction.trim()) {
      setFormData({
        ...formData,
        customRestrictions: [...formData.customRestrictions, newRestriction.trim()],
      });
      setNewRestriction('');
    }
  };

  const handleRemoveRestriction = (index: number) => {
    setFormData({
      ...formData,
      customRestrictions: formData.customRestrictions.filter((_, i) => i !== index),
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
          <div className="p-3 bg-[#F0FDF4] rounded-2xl">
            <Utensils size={24} className="text-[#22C55E]" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Dietary Preferences</h2>
            <p className="text-sm text-[#6B7280] font-medium">Manage your food preferences and restrictions</p>
          </div>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF] rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-[#E6F0FF] transition-all"
          >
            <Pencil size={14} />
            <span>Edit Preferences</span>
          </button>
        )}
      </div>

      <div className="space-y-10">
        {/* Diet Types */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Dietary Identity</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {dietTypes.map((type) => (
              <button
                key={type}
                onClick={() => isEditing && handleToggleDietType(type)}
                disabled={!isEditing}
                className={`flex items-center justify-center gap-2 px-4 py-4 rounded-2xl border font-black uppercase tracking-widest text-[10px] transition-all ${
                  formData.dietType.includes(type)
                    ? 'bg-[#2F6BFF] text-white border-[#2F6BFF]'
                    : 'bg-[#F5F9FF] text-[#6B7280] border-[#E6F0FF] hover:border-[#2F6BFF]/50'
                } ${!isEditing ? 'cursor-default' : 'cursor-pointer hover:scale-[0.98]'}`}
              >
                {formData.dietType.includes(type) && <Check size={14} />}
                <span>{type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Cultural Considerations */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Cultural & Religious Constraints</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {culturalOptions.map((option) => (
              <button
                key={option}
                onClick={() => isEditing && handleToggleCultural(option)}
                disabled={!isEditing}
                className={`flex items-center justify-center gap-2 px-4 py-4 rounded-2xl border font-black uppercase tracking-widest text-[10px] transition-all ${
                  formData.culturalConsiderations.includes(option)
                    ? 'bg-[#F0FDF4] text-[#22C55E] border-[#22C55E]/40'
                    : 'bg-[#F5F9FF] text-[#6B7280] border-[#E6F0FF] hover:border-[#22C55E]/30'
                } ${!isEditing ? 'cursor-default' : 'cursor-pointer hover:scale-[0.98]'}`}
              >
                {formData.culturalConsiderations.includes(option) && <Check size={14} />}
                <span>{option}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Restrictions */}
        <div className="space-y-4">
          <h3 className="text-lg font-black text-[#1F2937] tracking-tighter">Clinical & Custom Restrictions</h3>
          {isEditing && (
            <div className="flex gap-3">
              <input
                type="text"
                value={newRestriction}
                onChange={(e) => setNewRestriction(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddRestriction()}
                placeholder="Add custom restriction (e.g., No Spicy Food)"
                className="flex-1 px-4 py-3 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF] transition-all"
              />
              <button
                onClick={handleAddRestriction}
                className="p-3 bg-[#2F6BFF] text-white rounded-xl hover:scale-[0.95] transition-all"
              >
                <Plus size={24} />
              </button>
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {formData.customRestrictions.length > 0 ? (
              formData.customRestrictions.map((restriction, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-[#F5F9FF] border border-[#E6F0FF] rounded-xl"
                >
                  <Slash size={14} className="text-[#6B7280]" />
                  <span className="text-xs font-bold text-[#1F2937] tracking-tight">{restriction}</span>
                  {isEditing && (
                    <button
                      onClick={() => handleRemoveRestriction(index)}
                      className="ml-1 text-[#6B7280] hover:text-[#1F2937] transition-all"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              ))
            ) : (
              <p className="text-sm text-[#6B7280] font-medium">No custom restrictions added</p>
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

export default DietaryPreferencesSection;
