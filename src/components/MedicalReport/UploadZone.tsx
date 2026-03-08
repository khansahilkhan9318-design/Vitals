import React, { useState, useRef } from 'react';
import { FilePlus, Upload, FileText } from 'lucide-react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

const UploadZone = ({ onFileSelect, isProcessing }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`relative border-2 border-dashed rounded-3xl p-16 text-center transition-all cursor-pointer group ${
        isDragging
          ? 'border-[#2F6BFF] bg-[#F5F9FF]' : 'border-[#E6F0FF] bg-white hover:border-[#2F6BFF]/50 hover:bg-gray-50'
      } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileInput}
        className="hidden"
        disabled={isProcessing}
      />
      <div className="flex flex-col items-center gap-8">
        <div className={`p-8 rounded-full transition-all ${isDragging ? 'bg-[#2F6BFF]/10' : 'bg-gray-50 border border-[#E6F0FF] group-hover:border-[#2F6BFF]/50'}`}>
          <FilePlus
            size={64}
            className={isDragging ? 'text-[#2F6BFF]' : 'text-[#9CA3AF] group-hover:text-[#2F6BFF] transition-all'}
          />
        </div>
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-[#1F2937] tracking-tight">
            {isProcessing ? 'Analyzing Bio-Report...' : 'Upload Clinical Report'}
          </h3>
          <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest leading-relaxed">
            Drag and drop your clinical PDF here,<br />or click to browse local bio-vault
          </p>
          <div className="flex items-center justify-center gap-6 pt-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              <FileText size={14} />
              <span>PDF Only</span>
            </div>
            <div className="w-1 h-1 bg-[#E6F0FF] rounded-full"></div>
            <div className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">
              <span>Max 10MB</span>
            </div>
          </div>
        </div>
        {!isProcessing && (
          <button
            type="button"
            className="px-10 py-4 bg-[#2F6BFF] text-white rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-[#1E56E0] transition-all shadow-lg shadow-blue-500/20"
          >
            Select Clinical File
          </button>
        )}
      </div>
    </div>
  );
};

export default UploadZone;
