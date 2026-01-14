import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Recipe } from '../types';
import { Mic, MicOff, Volume2, ChevronRight, ChevronLeft, X } from 'lucide-react';

interface CookingModeProps {
  recipe: Recipe;
  onClose: () => void;
}

const CookingMode: React.FC<CookingModeProps> = ({ recipe, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('');
  const recognitionRef = useRef<any>(null);

  // Check if Speech Recognition is supported
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setVoiceSupported(true);
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';
    }
  }, []);

  // Simple Speech Synthesis Wrapper
  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Stop previous
      const utterance = new SpeechSynthesisUtterance(text);
      // Try to find a good English/Indian voice
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => v.lang.includes('IN') || v.name.includes('India'));
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  // Voice command handlers
  const handleNext = useCallback(() => {
    if (currentStep < recipe.steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsCompleted(true);
      speak("Recipe complete! Here is what your dish should look like. Enjoy your meal!");
    }
  }, [currentStep, recipe.steps.length, speak]);

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    } else {
      speak("You're already at the first step.");
    }
  }, [currentStep, speak]);

  const handleRepeat = useCallback(() => {
    if (isCompleted) {
      speak("Recipe complete! Enjoy your meal.");
    } else {
      speak(recipe.steps[currentStep].instruction);
    }
  }, [isCompleted, recipe.steps, currentStep, speak]);

  // Process voice commands
  const processVoiceCommand = useCallback((command: string) => {
    const lowerCommand = command.toLowerCase().trim();
    setLastCommand(lowerCommand);

    // Command matching with multiple variations
    if (lowerCommand.includes('next') || lowerCommand.includes('forward') || lowerCommand.includes('continue')) {
      handleNext();
      return;
    }
    if (lowerCommand.includes('previous') || lowerCommand.includes('back') || lowerCommand.includes('before')) {
      handlePrev();
      return;
    }
    if (lowerCommand.includes('repeat') || lowerCommand.includes('again') || lowerCommand.includes('what')) {
      handleRepeat();
      return;
    }
    if (lowerCommand.includes('done') || lowerCommand.includes('finish') || lowerCommand.includes('complete')) {
      setIsCompleted(true);
      speak("Great job! Recipe complete. Enjoy your meal!");
      return;
    }
    if (lowerCommand.includes('stop') || lowerCommand.includes('pause')) {
      window.speechSynthesis.cancel();
      return;
    }
  }, [handleNext, handlePrev, handleRepeat, speak]);

  // Setup voice recognition
  useEffect(() => {
    if (!voiceSupported || !recognitionRef.current) return;

    const recognition = recognitionRef.current;

    recognition.onresult = (event: any) => {
      const last = event.results.length - 1;
      const command = event.results[last][0].transcript;
      console.log('Voice command detected:', command);
      processVoiceCommand(command);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      if (event.error !== 'no-speech') {
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      // Auto-restart if still in listening mode
      if (isListening && !isCompleted) {
        try {
          recognition.start();
        } catch (e) {
          console.log('Recognition restart failed:', e);
        }
      }
    };

    // Auto-start voice recognition
    if (!isCompleted) {
      try {
        recognition.start();
        setIsListening(true);
      } catch (e) {
        console.log('Recognition start failed:', e);
      }
    }

    return () => {
      try {
        recognition.stop();
      } catch (e) {
        // Ignore errors on cleanup
      }
    };
  }, [voiceSupported, isCompleted, isListening, processVoiceCommand]);

  // Toggle voice listening
  const toggleListening = () => {
    if (!voiceSupported || !recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.log('Failed to start recognition:', e);
      }
    }
  };

  useEffect(() => {
    // Auto-read the step when it changes
    if (!isCompleted) {
      speak(`Step ${currentStep + 1}. ${recipe.steps[currentStep].instruction}`);
    }
  }, [currentStep, recipe, isCompleted, speak]);

  // Image for final view
  const finalImageQuery = recipe.imageQuery || `delicious indian food dish ${recipe.title}`;
  const finalImageUrl = `https://pollinations.ai/p/${encodeURIComponent(finalImageQuery + " professional food photography 4k cinematic lighting")}?width=800&height=600&seed=${recipe.id}&nologo=true`;

  if (isCompleted) {
    return (
      <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col animate-fade-in">
        {/* Header */}
        <div className="p-6 flex justify-between items-center bg-transparent absolute top-0 w-full z-20">
          <h2 className="text-xl font-serif font-bold text-white drop-shadow-md">Bon Appétit!</h2>
          <button onClick={onClose} className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-black/70 transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex flex-col relative">
          {/* Full screen image */}
          <div className="absolute inset-0 z-0">
            <img src={finalImageUrl} alt={recipe.title} className="w-full h-full object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
          </div>

          <div className="flex-1 flex flex-col justify-end p-8 z-10 pb-20">
            <div className="bg-slate-900/60 backdrop-blur-xl p-6 rounded-3xl border border-white/10 text-center shadow-2xl">
              <h1 className="text-3xl font-serif font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-amber-200">
                {recipe.title}
              </h1>
              <p className="text-slate-300 mb-6">
                You've successfully cooked this meal.
                <br />
                <span className="text-xs text-slate-500 font-mono mt-2 block">
                  Dish visualized by Google Gemini & Pollinations AI
                </span>
              </p>

              <div className="flex gap-4 justify-center">
                <button
                  onClick={onClose}
                  className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-xl shadow-lg shadow-primary-900/50 transition-all active:scale-95 w-full"
                >
                  Finish & Collect Rewards
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-slate-950 z-50 flex flex-col">
      {/* Header */}
      <div className="p-6 flex justify-between items-center border-b border-slate-800">
        <h2 className="text-xl font-serif font-bold text-white truncate max-w-[70%]">{recipe.title}</h2>
        <button onClick={onClose} className="p-2 bg-slate-800 rounded-full text-slate-400 hover:text-white">
          <X size={20} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <span className="text-primary-500 font-bold tracking-widest uppercase mb-4 text-sm">
          Step {currentStep + 1} of {recipe.steps.length}
        </span>

        <p className="text-2xl md:text-3xl font-medium text-white leading-relaxed animate-fade-in-up">
          {recipe.steps[currentStep].instruction}
        </p>

        {/* Hands-Free Visual Indicator */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            onClick={toggleListening}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all border-2 ${isListening
                ? 'bg-primary-500/30 border-primary-500 animate-pulse shadow-lg shadow-primary-500/30'
                : 'bg-slate-800 border-slate-600 hover:border-slate-500'
              }`}
          >
            {isListening ? (
              <Mic className="text-primary-400 w-10 h-10" />
            ) : (
              <MicOff className="text-slate-400 w-9 h-9" />
            )}
          </button>
          <div className="text-center">
            <p className={`text-sm font-medium ${isListening ? 'text-primary-400' : 'text-slate-500'}`}>
              {isListening ? '🎤 Listening for commands...' : 'Voice commands paused'}
            </p>
            {lastCommand && (
              <p className="text-xs text-slate-600 mt-1">
                Last heard: "<span className="text-slate-400">{lastCommand}</span>"
              </p>
            )}
          </div>

          {/* Voice Command Help */}
          <div className="mt-2 px-4 py-2 bg-slate-800/50 rounded-xl border border-slate-700/50">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold mb-1">Voice Commands</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['Next', 'Previous', 'Repeat', 'Done'].map((cmd) => (
                <span key={cmd} className="text-xs px-2 py-0.5 bg-slate-700/50 text-slate-300 rounded-md">
                  "{cmd}"
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 pb-12 bg-slate-900 border-t border-slate-800">
        <div className="flex justify-between items-center max-w-md mx-auto gap-4">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="p-4 rounded-full bg-slate-800 text-slate-300 disabled:opacity-30 hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={handleRepeat}
            className="flex-1 py-4 rounded-xl bg-slate-800 text-white font-medium flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
          >
            <Volume2 size={20} /> {isSpeaking ? 'Speaking...' : 'Repeat Step'}
          </button>

          <button
            onClick={handleNext}
            className="p-4 rounded-full bg-primary-600 text-white hover:bg-primary-500 shadow-lg shadow-primary-900/50 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        <p className="text-center text-slate-600 text-xs mt-4">
          {voiceSupported
            ? '🎙️ Say "Next", "Previous", "Repeat", or "Done" for hands-free control'
            : 'Tip: Keep your hands clean. The app reads instructions automatically.'
          }
        </p>
      </div>
    </div>
  );
};

export default CookingMode;