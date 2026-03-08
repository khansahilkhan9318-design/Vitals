import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';

interface ExportHistoryButtonProps {
  onExport: () => Promise<void>;
}

const ExportHistoryButton = ({ onExport }: ExportHistoryButtonProps) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await onExport();
    } catch (error) {
      console.error('Export failed', error);
    } finally {
      setTimeout(() => setIsExporting(false), 1000);
    }
  };

  return (
    <button
      onClick={handleExport}
      disabled={isExporting}
      className="flex items-center gap-2 px-6 py-3 bg-[#2F6BFF] text-white rounded-2xl font-bold hover:scale-[0.97] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
    >
      {isExporting ? (
        <Loader2 size={20} className="animate-spin" />
      ) : (
        <Download size={20} />
      )}
      <span>{isExporting ? 'Exporting...' : 'Export Health Report'}</span>
    </button>
  );
};

export default ExportHistoryButton;
