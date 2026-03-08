import React, { useState, useRef } from 'react';
import { Camera, Image as ImageIcon, Loader2, Upload } from 'lucide-react';

interface MealUploadZoneProps {
  onImageUpload: (file: File, preview: string) => void;
  isAnalyzing: boolean;
}

const MealUploadZone = ({ onImageUpload, isAnalyzing }: MealUploadZoneProps) => {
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
    if (file && file.type.startsWith('image/')) {
      processFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const preview = e.target?.result as string;
      onImageUpload(file, preview);
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed rounded-3xl p-12 transition-all ${
        isDragging
          ? 'border-[#00FF88] bg-[#00FF88]/5' : 'border-[#222222] bg-black/30 hover:border-[#00FF88]/50'
      } ${isAnalyzing ? 'opacity-50 pointer-events-none' : ''}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isAnalyzing}
      />
      <div className="flex flex-col items-center justify-center gap-6 text-center">
        <div className="p-6 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/20">
          <Camera size={48} className="text-[#00FF88]" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-white tracking-tighter">
            Metabolic Vision: Meal Analysis
          </h3>
          <p className="text-gray-500 font-medium max-w-md mx-auto">
            Capture your meal for clinical-grade nutritional analysis and biological compatibility mapping.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <button
            onClick={handleCameraCapture}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-[#00FF88] text-black rounded-2xl font-bold hover:scale-[0.97] transition-all shadow-[0_0_20px_rgba(0,255,136,0.2)]"
          >
            <Camera size={20} />
            <span>Capture Meal</span>
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isAnalyzing}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all"
          >
            <ImageIcon size={20} />
            <span>Gallery Upload</span>
          </button>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-600 mt-4">
          <Upload size={12} />
          <span>Supports: JPG, PNG, WEBP • Max 10MB</span>
        </div>
      </div>
      {isAnalyzing && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm rounded-3xl z-10">
          <div className="flex flex-col items-center gap-4">
            <Loader2 size={48} className="text-[#00FF88] animate-spin" />
            <p className="text-lg font-black text-white tracking-tighter">Analyzing Bio-Markers...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealUploadZone;
