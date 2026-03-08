import React, { useState } from 'react';
import { 
  User, 
  ArrowRight, 
  ArrowLeft, 
  Image as ImageIcon, 
  Trash2, 
  ShieldCheck, 
  Lightbulb 
} from 'lucide-react';

interface UploadedImage {
  id: string;
  type: 'front' | 'side' | 'back';
  url: string;
  file: File;
}

interface ImageUploadZoneProps {
  onImagesChange: (images: UploadedImage[]) => void;
  uploadedImages: UploadedImage[];
}

const ImageUploadZone = ({ onImagesChange, uploadedImages }: ImageUploadZoneProps) => {
  const [dragActive, setDragActive] = useState<string | null>(null);

  const imageTypes: Array<{ type: 'front' | 'side' | 'back'; label: string; icon: any; description: string }> = [
    { type: 'front', label: 'Front View', icon: User, description: 'Face camera directly' },
    { type: 'side', label: 'Side View', icon: ArrowRight, description: 'Turn 90° to the right' },
    { type: 'back', label: 'Back View', icon: ArrowLeft, description: 'Face away from camera' },
  ];

  const handleDrag = (e: React.DragEvent, type: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(type);
    } else if (e.type === 'dragleave') {
      setDragActive(null);
    }
  };

  const handleDrop = (e: React.DragEvent, type: 'front' | 'side' | 'back') => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0], type);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'side' | 'back') => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0], type);
    }
  };

  const handleFile = (file: File, type: 'front' | 'side' | 'back') => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const newImage: UploadedImage = {
        id: `${type}-${Date.now()}`,
        type,
        url: e.target?.result as string,
        file,
      };
      const updatedImages = uploadedImages.filter((img) => img.type !== type);
      onImagesChange([...updatedImages, newImage]);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = (type: 'front' | 'side' | 'back') => {
    const updatedImages = uploadedImages.filter((img) => img.type !== type);
    onImagesChange(updatedImages);
  };

  const getUploadedImage = (type: 'front' | 'side' | 'back') => {
    return uploadedImages.find((img) => img.type === type);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#F5F9FF] border border-[#E6F0FF] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="text-[#2F6BFF] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-[#2F6BFF] mb-1">Privacy & Security</h3>
            <p className="text-sm text-[#6B7280]">
              Your body images are processed locally and never stored on our servers. All analysis happens in real-time.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {imageTypes.map((imageType) => {
          const uploadedImage = getUploadedImage(imageType.type);
          const isActive = dragActive === imageType.type;
          const Icon = imageType.icon;

          return (
            <div key={imageType.type} className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Icon size={20} className="text-[#2F6BFF]" />
                <h4 className="font-semibold text-[#1F2937]">{imageType.label}</h4>
              </div>
              {uploadedImage ? (
                <div className="relative group">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white border-2 border-[#2F6BFF] shadow-sm">
                    <img
                      src={uploadedImage.url}
                      alt={imageType.label}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <button
                    onClick={() => handleRemove(imageType.type)}
                    className="absolute top-2 right-2 p-2 bg-[#EF4444] text-white rounded-full opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-lg"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <div
                  onDragEnter={(e) => handleDrag(e, imageType.type)}
                  onDragLeave={(e) => handleDrag(e, imageType.type)}
                  onDragOver={(e) => handleDrag(e, imageType.type)}
                  onDrop={(e) => handleDrop(e, imageType.type)}
                  className={`aspect-[3/4] rounded-2xl border-2 border-dashed transition-all flex items-center justify-center ${
                    isActive
                      ? 'border-[#2F6BFF] bg-[#F5F9FF]' 
                      : 'border-[#E6F0FF] bg-white hover:border-[#2F6BFF]/50'
                  }`}
                >
                  <label className="flex flex-col items-center justify-center h-full w-full cursor-pointer p-4">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileInput(e, imageType.type)}
                      className="hidden"
                    />
                    <ImageIcon
                      size={40}
                      className={`mb-3 ${isActive ? 'text-[#2F6BFF]' : 'text-[#9CA3AF]'}`}
                    />
                    <p className="text-sm font-medium text-[#1F2937] text-center mb-1">
                      {isActive ? 'Drop here' : 'Upload'}
                    </p>
                    <p className="text-[10px] text-[#9CA3AF] text-center uppercase tracking-widest">{imageType.description}</p>
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-[#F5F9FF] border border-[#E6F0FF] rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <Lightbulb size={20} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-[#1F2937] mb-1">Photography Tips</h3>
            <ul className="text-sm text-[#6B7280] space-y-1">
              <li>• Wear form-fitting clothing for accurate analysis</li>
              <li>• Use good lighting with minimal shadows</li>
              <li>• Keep background simple and uncluttered</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageUploadZone;
