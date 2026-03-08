import React from 'react';
import { QrCode, PencilLine, Camera, Utensils, FileText } from 'lucide-react';

interface ScanMethod {
  id: 'barcode' | 'manual' | 'image' | 'meal' | 'report';
  label: string;
  description: string;
  icon: any;
}

interface ScanMethodSelectorProps {
  selectedMethod: 'barcode' | 'manual' | 'image' | 'meal' | 'report';
  onMethodChange: (method: 'barcode' | 'manual' | 'image' | 'meal' | 'report') => void;
}

const ScanMethodSelector = ({ selectedMethod, onMethodChange }: ScanMethodSelectorProps) => {
  const scanMethods: ScanMethod[] = [
    {
      id: 'meal',
      label: 'Meal Analysis',
      description: 'Analyze meal photo',
      icon: Utensils,
    },
    {
      id: 'report',
      label: 'Medical Report',
      description: 'Upload clinical PDF',
      icon: FileText,
    },
    {
      id: 'barcode',
      label: 'Barcode Scan',
      description: 'Scan product barcode',
      icon: QrCode,
    },
    {
      id: 'manual',
      label: 'Manual Entry',
      description: 'Type ingredient name',
      icon: PencilLine,
    },
    {
      id: 'image',
      label: 'Label Image',
      description: 'Upload product label',
      icon: Camera,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
      {scanMethods.map((method) => {
        const Icon = method.icon;
        const active = selectedMethod === method.id;
        return (
          <button
            key={method.id}
            onClick={() => onMethodChange(method.id)}
            className={`flex flex-col items-center gap-4 p-5 rounded-2xl border transition-all ${
              active
                ? 'border-[#2F6BFF] bg-[#F5F9FF] shadow-sm'
                : 'border-[#E6F0FF] bg-white hover:border-[#2F6BFF]/50 hover:bg-gray-50'
            }`}
          >
            <div
              className={`p-3 rounded-xl transition-all ${
                active ? 'bg-[#2F6BFF] text-white shadow-md shadow-blue-500/20' : 'bg-gray-50 text-[#9CA3AF]'
              }`}
            >
              <Icon size={24} />
            </div>
            <div className="text-center">
              <h3 className={`text-sm font-bold tracking-tight ${active ? 'text-[#1F2937]' : 'text-[#6B7280]'}`}>
                {method.label}
              </h3>
              <p className="text-[10px] text-[#9CA3AF] mt-1 font-bold uppercase tracking-widest leading-none">
                {method.id}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default ScanMethodSelector;
