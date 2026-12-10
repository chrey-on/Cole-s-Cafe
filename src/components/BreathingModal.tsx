import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface BreathingModalProps {
  onClose: () => void;
}

const PHASES: { label: string; seconds: number; hint: string; scale: number }[] = [
  { label: 'Breathe In', seconds: 4, hint: 'Slowly fill your lungs with calm...', scale: 1.25 },
  { label: 'Hold Gently', seconds: 4, hint: 'Drop your shoulders, baby. Safe ka dito.', scale: 1.25 },
  { label: 'Breathe Out', seconds: 6, hint: 'Let today’s tension melt away...', scale: 0.85 }
];

export const BreathingModal: React.FC<BreathingModalProps> = ({ onClose }) => {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secLeft, setSecLeft] = useState(PHASES[0].seconds);

  useEffect(() => {
    let idx = 0;
    let remaining = PHASES[0].seconds;

    const timer = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        idx = (idx + 1) % PHASES.length;
        remaining = PHASES[idx].seconds;
        setPhaseIdx(idx);
      }
      setSecLeft(remaining);
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const phase = PHASES[phaseIdx];

  return (
    <div
      data-testid="breathing-modal"
      className="absolute inset-0 z-50 bg-[#4a3222]/45 backdrop-blur-[1.5px] p-4 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-up w-full max-w-[320px] rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-4 space-y-4 shadow-2xl text-center"
      >
        <div className="flex items-center justify-between border-b-2 border-[#e7d3b8] pb-2">
          <span className="font-display text-[15px] font-bold text-[#4a3222]">
            Cozy Steam Breathing
          </span>
          <button
            type="button"
            data-testid="btn-close-breathing"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-lg border-2 border-[#5c3d2e] bg-[#fde68a] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-4 flex flex-col items-center justify-center">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <div
              style={{
                transform: `scale(${phase.scale})`,
                transitionDuration: `${phase.seconds}s`
              }}
              className="absolute inset-3 rounded-full bg-gradient-to-br from-[#dcfce7] to-[#fde68a] border-[3px] border-[#5c3d2e] opacity-85 transition-transform ease-in-out"
            />
            <div className="relative z-10 flex flex-col items-center">
              <span className="font-display text-[16px] font-bold text-[#4a3222]">
                {phase.label}
              </span>
              <span className="font-display text-[22px] font-bold tabular-nums text-[#785134]">
                {secLeft}s
              </span>
            </div>
          </div>
        </div>

        <p className="text-[12.5px] font-semibold text-[#785134] leading-snug px-2">
          {phase.hint}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[13px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[2px] cursor-pointer"
        >
          Back to Cafe
        </button>
      </div>
    </div>
  );
};
