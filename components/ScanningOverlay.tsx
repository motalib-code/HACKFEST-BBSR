import React, { useState, useEffect } from 'react';
import { Scan, Cpu, Zap, Activity, Aperture, Binary } from 'lucide-react';

interface ScanningOverlayProps {
  imageSrc?: string;
  stage: 'ANALYZING' | 'GENERATING';
}

const ScanningOverlay: React.FC<ScanningOverlayProps> = ({ imageSrc, stage }) => {
  const [currentLogIndex, setCurrentLogIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [progress, setProgress] = useState(0);

  // High-Tech Logs
  const logs = stage === 'ANALYZING' ? [
    "Initializing vision core...",
    "Scanning object geometry...",
    "Detecting: Fresh Vegetables (98%)...",
    "Detecting: Dairy Products (92%)...",
    "Analyzing expiration probability...",
    "Cross-referencing Indian culinary database...",
    "Extracting nutritional vectors..."
  ] : [
    "Connecting to Chef Intelligence Grid...",
    "Simulating flavor combinations...",
    "Optimizing for low waste...",
    "Personalizing: Desi Dadi Mode...",
    "Rendering plating suggestions...",
    "Finalizing recipes..."
  ];

  // Typing Effect Logic
  useEffect(() => {
    let charIndex = 0;
    const currentFullText = logs[currentLogIndex % logs.length];
    setDisplayedText(''); // Reset on new log

    const typingInterval = setInterval(() => {
      if (charIndex < currentFullText.length) {
        setDisplayedText(prev => prev + currentFullText.charAt(charIndex));
        charIndex++;
      } else {
        clearInterval(typingInterval);
        // Wait a bit before next log
        setTimeout(() => {
          setCurrentLogIndex(prev => prev + 1);
        }, 800);
      }
    }, 30); // Typing speed

    return () => clearInterval(typingInterval);
  }, [currentLogIndex, stage]);

  // Progress Bar Logic
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + (Math.random() * 5), 99));
    }, 200);
    return () => clearInterval(progressInterval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6">
      {/* Background Grid */}
      <div className="absolute inset-0 hud-grid opacity-20 pointer-events-none"></div>

      {/* Main HUD Container */}
      <div className={`relative w-full max-w-sm aspect-[3/4] rounded-2xl border-2 border-green-500/30 overflow-hidden backdrop-blur-md shadow-[0_0_50px_rgba(34,197,94,0.15)] ${imageSrc ? 'bg-black' : 'bg-slate-900/80'}`}>

        {/* The Image being scanned - UPDATED: object-contain to show FULL PHOTO */}
        {imageSrc && (
          <img
            src={imageSrc}
            alt="Scanning"
            className="absolute inset-0 w-full h-full object-contain z-0 brightness-110 opacity-80"
          />
        )}

        {/* Green Matrix Scanning Line Animation - z-10 to float above image */}
        <div className="absolute top-0 left-0 w-full h-2 bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.8)] animate-scan z-10 opacity-70"></div>

        {/* Subtle Gradient - z-10 to tint image but not hide it */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-green-500/5 to-slate-900/60 z-10 pointer-events-none"></div>

        {/* HUD Corners - z-20 */}
        <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-green-400 z-20"></div>
        <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-green-400 z-20"></div>
        <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-green-400 z-20"></div>
        <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-green-400 z-20"></div>

        {/* Dynamic Center Data - z-30 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-green-500 blur-2xl opacity-20 animate-pulse"></div>
            <Aperture className="text-green-400 w-16 h-16 animate-spin-slow relative z-10 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
          </div>

          <div className="bg-slate-950/90 border border-green-500/40 px-6 py-4 rounded-lg backdrop-blur-xl text-center shadow-2xl max-w-[90%] min-w-[280px]">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              <h3 className="text-green-400 font-mono font-bold tracking-widest text-sm uppercase">
                {stage === 'ANALYZING' ? 'VISUAL CORTEX' : 'GENERATIVE CORE'}
              </h3>
            </div>
            {/* UPDATED: Typing Text Effect */}
            <p className="text-green-200 font-mono text-xs h-8 flex items-center justify-start whitespace-nowrap overflow-hidden">
              <span className="mr-2 text-green-500">{'>'}</span>
              {displayedText}
              <span className="animate-pulse ml-1 inline-block w-2 h-4 bg-green-500 align-middle"></span>
            </p>
          </div>
        </div>

        {/* Bottom Stats - z-30 */}
        <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[10px] font-mono text-green-600/90 uppercase tracking-wider z-30">
          <div className="flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded border border-green-900/30">
            <Binary size={10} />
            <span>Data: {(Math.random() * 9999).toFixed(0)}kb</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded border border-green-900/30">
            <Activity size={10} />
            <span>Conf: {Math.floor(progress)}%</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-900/80 px-2 py-1 rounded border border-green-900/30">
            <Zap size={10} />
            <span>Model: GEMINI-NANO</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScanningOverlay;