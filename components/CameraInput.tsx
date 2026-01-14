import React, { useRef } from 'react';
import { Camera, Upload, ScanLine } from 'lucide-react';

interface CameraInputProps {
  onImageSelected: (base64: string) => void;
  isProcessing: boolean;
}

const CameraInput: React.FC<CameraInputProps> = ({ onImageSelected, isProcessing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageSelected(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerInput = () => {
    if (!isProcessing && fileInputRef.current) {
      // Reset value to allow selecting the same file again if needed
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto mt-8 animate-fade-in-up">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        capture="environment"
        className="hidden"
      />
      
      <div className="relative">
        {/* HUD Ring Animation */}
        <div className="absolute inset-0 -m-4 rounded-full border border-primary-500/30 animate-spin-slow"></div>
        <div className="absolute inset-0 -m-2 rounded-full border border-dashed border-primary-500/50 animate-spin-reverse-slow"></div>

        <button
          onClick={triggerInput}
          disabled={isProcessing}
          className={`group relative flex items-center justify-center w-24 h-24 rounded-full bg-slate-900 border-2 border-primary-500 shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-300 hover:scale-105 active:scale-95 ${
            isProcessing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
          }`}
        >
          {/* Internal Pulse */}
          <div className="absolute inset-0 rounded-full bg-primary-500/10 animate-pulse"></div>
          
          <div className="flex flex-col items-center gap-1">
            <Camera className="w-8 h-8 text-primary-400 drop-shadow-md" />
            <span className="text-[10px] font-mono text-primary-500 tracking-widest uppercase">SCAN</span>
          </div>
        </button>
      </div>

      <p className="mt-8 text-slate-400 text-sm font-mono tracking-wide flex items-center gap-2">
        <ScanLine size={14} className="text-primary-500" />
        INITIATE INGREDIENT SCAN
      </p>
      
      {/* Fallback/Secondary option text */}
      <button 
        onClick={triggerInput}
        className="mt-3 text-xs text-slate-600 hover:text-primary-500 transition-colors flex items-center gap-1"
      >
        <Upload size={12} /> or manual upload
      </button>
    </div>
  );
};

export default CameraInput;