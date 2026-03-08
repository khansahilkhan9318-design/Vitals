import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, RotateCcw, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  onImageAnalyze: (imageUrl: string) => void;
}

const ImageUpload = ({ onImageAnalyze }: ImageUploadProps) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setSelectedImage(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleAnalyze = () => {
    if (selectedImage) {
      onImageAnalyze(selectedImage);
    }
  };

  const handleReset = () => {
    setSelectedImage('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      {!selectedImage ? (
        <div className="flex flex-col items-center gap-8">
          <div className="p-8 bg-[#00FF88]/10 rounded-full border border-[#00FF88]/20">
            <Camera size={64} className="text-[#00FF88]" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tighter">Visual Intelligence</h3>
            <p className="text-gray-500 font-medium">Upload a photo of the product label for OCR analysis</p>
          </div>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`w-full max-w-md border-2 border-dashed rounded-3xl p-12 transition-all ${
              isDragging ? 'border-[#00FF88] bg-[#00FF88]/5' : 'border-[#222222] bg-black/50'
            }`}
          >
            <div className="flex flex-col items-center gap-6">
              <Upload size={48} className="text-gray-600" />
              <div className="text-center">
                <p className="text-white font-bold tracking-tight mb-1">Drag and drop image here</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">or click to browse</p>
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-8 py-3 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all"
              >
                Browse Files
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 text-center max-w-md">
            Supported formats: JPG, PNG, WEBP. Max size: 5MB
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8">
          <div className="w-full max-w-md">
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-[#222222] bg-black shadow-2xl">
              <img
                src={selectedImage}
                alt="Uploaded product label"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-8 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all"
            >
              <RotateCcw size={20} />
              <span>Reset</span>
            </button>
            <button
              onClick={handleAnalyze}
              className="flex items-center gap-3 px-8 py-4 bg-[#00FF88] text-black rounded-2xl font-bold hover:scale-[0.97] transition-all shadow-[0_0_20px_rgba(0,255,136,0.2)]"
            >
              <Sparkles size={20} />
              <span>Analyze Label</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
