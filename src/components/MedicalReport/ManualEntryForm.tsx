import React, { useState } from 'react';
import { PlusCircle, ChevronUp, ChevronDown, CheckCircle2, X } from 'lucide-react';

interface ManualValue {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
}

interface ManualEntryFormProps {
  onAdd: (value: ManualValue) => void;
}

const ManualEntryForm = ({ onAdd }: ManualEntryFormProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<ManualValue>({
    name: '',
    value: '',
    unit: '',
    referenceRange: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.value && formData.unit) {
      onAdd(formData);
      setFormData({ name: '', value: '', unit: '', referenceRange: '' });
      setIsOpen(false);
    }
  };

  const handleChange = (field: keyof ManualValue, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white border border-[#E6F0FF] rounded-3xl p-6 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full group"
      >
        <div className="flex items-center gap-3">
          <PlusCircle size={24} className="text-[#2F6BFF] group-hover:scale-110 transition-all" />
          <span className="text-sm font-bold text-[#1F2937] uppercase tracking-widest">Add Manual Bio-Marker</span>
        </div>
        {isOpen ? <ChevronUp size={20} className="text-[#9CA3AF]" /> : <ChevronDown size={20} className="text-[#9CA3AF]" />}
      </button>
      {isOpen && (
        <form onSubmit={handleSubmit} className="mt-8 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
              Marker Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g., Blood Glucose"
              className="w-full px-6 py-4 bg-white border border-[#E6F0FF] rounded-2xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/10 focus:border-[#2F6BFF] transition-all font-medium"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                Value *
              </label>
              <input
                type="text"
                value={formData.value}
                onChange={(e) => handleChange('value', e.target.value)}
                placeholder="e.g., 120"
                className="w-full px-6 py-4 bg-white border border-[#E6F0FF] rounded-2xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/10 focus:border-[#2F6BFF] transition-all font-medium"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
                Unit *
              </label>
              <input
                type="text"
                value={formData.unit}
                onChange={(e) => handleChange('unit', e.target.value)}
                placeholder="e.g., mg/dL"
                className="w-full px-6 py-4 bg-white border border-[#E6F0FF] rounded-2xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/10 focus:border-[#2F6BFF] transition-all font-medium"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
              Clinical Reference Range
            </label>
            <input
              type="text"
              value={formData.referenceRange}
              onChange={(e) => handleChange('referenceRange', e.target.value)}
              placeholder="e.g., 70-100 mg/dL"
              className="w-full px-6 py-4 bg-white border border-[#E6F0FF] rounded-2xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/10 focus:border-[#2F6BFF] transition-all font-medium"
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-[#2F6BFF] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#1E56E0] transition-all shadow-lg shadow-blue-500/20"
            >
              <CheckCircle2 size={20} />
              <span>Commit Marker</span>
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-3 px-8 py-5 bg-white text-[#1F2937] border border-[#E6F0FF] rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-gray-50 transition-all shadow-sm"
            >
              <X size={20} />
              <span>Cancel</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ManualEntryForm;
