import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';

interface Step {
  target: string;
  title: string;
  desc: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const STEPS: Step[] = [
  { target: 'ticker-tape', title: 'Live Market Ticker', desc: 'Real-time price updates for all DSE listed companies scroll here.', position: 'bottom' },
  { target: 'signal-feed-preview', title: 'AI Signals', desc: 'Our AI scans the market 24/7 to find profitable opportunities for you.', position: 'right' },
  { target: 'trade-btn-global', title: 'Paper Trading', desc: 'Practice buying and selling with virtual money before risking real capital.', position: 'left' },
  { target: 'mode-toggle', title: 'Beginner Mode', desc: 'Too complex? Switch to Beginner Mode for a simplified experience.', position: 'bottom' },
];

export const Onboarding: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [coords, setCoords] = useState<{top: number, left: number, width: number, height: number} | null>(null);

  const currentStep = STEPS[stepIndex];

  useEffect(() => {
    const updateHighlight = () => {
      // Find element by ID or data-attribute
      const el = document.getElementById(currentStep.target);
      if (el) {
        const rect = el.getBoundingClientRect();
        setCoords({
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height
        });
        // Scroll into view
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        // Element not found, just clear coords to avoid misplaced box
        setCoords(null);
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(updateHighlight, 500);
    window.addEventListener('resize', updateHighlight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateHighlight);
    };
  }, [stepIndex]);

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) {
      setStepIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      {/* Dark Overlay with cutout using clip-path could be complex, simple dimming here */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px] transition-all duration-500"></div>

      {/* Always Visible Skip Button */}
      <button 
        onClick={onComplete}
        className="absolute top-6 right-6 z-[105] bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-xs font-bold border border-white/20 transition-all backdrop-blur-md"
      >
        Skip Tutorial
      </button>

      {/* Highlight Box */}
      {coords && (
        <div 
          className="absolute border-2 border-[#ff6633] rounded-lg shadow-[0_0_100px_rgba(255,102,51,0.3)] transition-all duration-500 ease-in-out z-[101] pointer-events-none"
          style={{
            top: coords.top - 4,
            left: coords.left - 4,
            width: coords.width + 8,
            height: coords.height + 8,
          }}
        >
          <div className="absolute -top-3 -right-3 w-6 h-6 bg-[#ff6633] rounded-full animate-ping opacity-75"></div>
        </div>
      )}

      {/* Tooltip Card */}
      <div 
        className="absolute z-[102] bg-[#1f2937] border border-white/10 p-5 rounded-xl shadow-2xl max-w-xs transition-all duration-500"
        style={{
          top: coords ? coords.top + coords.height + 20 : '50%', 
          left: coords ? Math.min(window.innerWidth - 340, Math.max(20, coords.left)) : '50%',
          transform: coords ? 'none' : 'translate(-50%, -50%)'
        }}
      >
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white">{currentStep.title}</h3>
          <span className="text-xs font-mono text-[#64748b]">{stepIndex + 1}/{STEPS.length}</span>
        </div>
        <p className="text-sm text-[#94a3b8] mb-4 leading-relaxed">{currentStep.desc}</p>
        
        <div className="flex justify-end items-center">
          <button 
            onClick={handleNext}
            className="px-4 py-2 bg-[#ff6633] text-white text-sm font-bold rounded-lg shadow-lg hover:bg-[#e65c2e] transition flex items-center gap-2"
          >
            {stepIndex === STEPS.length - 1 ? 'Finish' : 'Next'} <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
