import React from 'react';
import { FileText, X } from 'lucide-react';

interface DocumentPreviewProps {
  fileName: string;
  fileSize: number;
  onRemove: () => void;
}

const DocumentPreview = ({ fileName, fileSize, onRemove }: DocumentPreviewProps) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="flex items-center gap-4 p-4 bg-[#141414] border border-[#222222] rounded-2xl">
      <div className="flex items-center justify-center w-12 h-12 bg-red-500/10 rounded-xl">
        <FileText size={24} className="text-red-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-white truncate">{fileName}</p>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{formatFileSize(fileSize)}</p>
      </div>
      <button
        onClick={onRemove}
        className="p-2 rounded-lg hover:bg-white/5 transition-all"
        aria-label="Remove document"
      >
        <X size={20} className="text-gray-500" />
      </button>
    </div>
  );
};

export default DocumentPreview;
