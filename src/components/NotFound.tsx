import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

interface NotFoundProps {
  onGoHome?: () => void;
}

export default function NotFound({ onGoHome }: NotFoundProps) {
  const handleGoHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      window.location.href = '/';
    }
  };

  const handleGoBack = () => {
    if (typeof window !== 'undefined') {
      window.history?.back();
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0A0A] p-4 text-white">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <h1 className="text-9xl font-bold text-[#00FF88] opacity-20">404</h1>
          </div>
        </div>
        <h2 className="text-2xl font-medium mb-2">Page Not Found</h2>
        <p className="text-gray-400 mb-8">
          The page you're looking for doesn't exist. Let's get you back!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleGoBack}
            className="inline-flex items-center justify-center gap-2 bg-[#00FF88] text-black px-6 py-3 rounded-lg font-medium hover:bg-[#00FF88]/90 transition-colors duration-200"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
          <button
            onClick={handleGoHome}
            className="inline-flex items-center justify-center gap-2 border border-[#222222] bg-transparent text-white px-6 py-3 rounded-lg font-medium hover:bg-white/5 transition-colors duration-200"
          >
            <Home size={16} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
