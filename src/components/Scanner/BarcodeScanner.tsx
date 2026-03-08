import React, { useState, useEffect } from 'react';
import { QrCode, Camera, X, AlertCircle } from 'lucide-react';

interface BarcodeScannerProps {
  onScanComplete: (barcode: string) => void;
}

const BarcodeScanner = ({ onScanComplete }: BarcodeScannerProps) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string>('');

  const startScanning = () => {
    setIsScanning(true);
    setScanError('');
    // Simulate barcode scanning with mock data
    setTimeout(() => {
      const mockBarcodes = ['8901030895326', '8901396316404', '8906010140014', '8901063114425'];
      const randomBarcode = mockBarcodes[Math.floor(Math.random() * mockBarcodes.length)];
      onScanComplete(randomBarcode);
      setIsScanning(false);
    }, 2000);
  };

  const stopScanning = () => {
    setIsScanning(false);
    setScanError('');
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      {!isScanning ? (
        <div className="flex flex-col items-center gap-8">
          <div className="p-8 bg-[#00FF88]/10 rounded-full border border-[#00FF88]/20">
            <QrCode size={64} className="text-[#00FF88]" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tighter">Barcode Intelligence</h3>
            <p className="text-gray-500 font-medium">Position the product barcode within the clinical frame</p>
          </div>
          <button
            onClick={startScanning}
            className="flex items-center gap-3 px-8 py-4 bg-[#00FF88] text-black rounded-2xl font-bold hover:scale-[0.97] transition-all shadow-[0_0_20px_rgba(0,255,136,0.2)]"
          >
            <Camera size={20} />
            <span>Launch Scanner</span>
          </button>
          {scanError && (
            <div className="flex items-center gap-2 text-red-400 text-sm font-bold bg-red-400/10 px-4 py-2 rounded-xl border border-red-400/20">
              <AlertCircle size={16} />
              <span>{scanError}</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8">
          <div className="relative w-full max-w-md aspect-square bg-black rounded-3xl overflow-hidden border border-[#222222]">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3/4 h-1/2 border-2 border-[#00FF88] rounded-2xl animate-pulse relative">
                <div className="absolute inset-0 bg-[#00FF88]/5"></div>
                {/* Scanner Line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#00FF88] shadow-[0_0_15px_#00FF88] animate-[scan_2s_ease-in-out_infinite]"></div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00FF88]/5 to-transparent opacity-50"></div>
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tighter animate-pulse">Scanning Bio-Data...</h3>
            <p className="text-gray-500 font-medium">Hold steady and align the barcode</p>
          </div>
          <button
            onClick={stopScanning}
            className="flex items-center gap-2 px-8 py-4 bg-white/5 text-white border border-white/10 rounded-2xl font-bold hover:bg-white/10 transition-all"
          >
            <X size={20} />
            <span>Abort Scan</span>
          </button>
        </div>
      )}
      
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0%, 100% { top: 0%; }
          50% { top: 100%; }
        }
      `}} />
    </div>
  );
};

export default BarcodeScanner;
