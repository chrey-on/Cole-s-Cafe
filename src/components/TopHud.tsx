import React from 'react';
import { Sun, Sunset, Moon, PawPrint, Volume2, VolumeX, BookHeart } from 'lucide-react';
import type { AmbienceId } from '../audio/soundEngine';

interface TopHudProps {
  stars: number;
  ambience: AmbienceId;
  soundMuted: boolean;
  onCycleAmbience: () => void;
  onOpenDogsDrawer: () => void;
  onOpenAudioDrawer: () => void;
  onOpenNotebook: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  stars,
  ambience,
  soundMuted,
  onCycleAmbience,
  onOpenDogsDrawer,
  onOpenAudioDrawer,
  onOpenNotebook
}) => {
  const AmbienceIcon = ambience === 'morning' ? Sun : ambience === 'golden' ? Sunset : Moon;
  const ambienceTitle =
    ambience === 'morning' ? 'Ambience: Morning' : ambience === 'golden' ? 'Ambience: Golden Hour' : 'Ambience: Rainy Night';

  return (
    <header
      data-testid="top-hud"
      className="h-[44px] px-2.5 flex items-center justify-between bg-[#f6e6cf] border-b-[2.5px] border-[#5c3d2e] shrink-0 z-30"
    >
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="font-display px-2.5 py-0.5 rounded-full bg-[#fffaf2] border-2 border-[#5c3d2e] text-[13px] font-bold text-[#4a3222] shadow-[0_2px_0_#d8be9e] truncate">
          Cole&apos;s Cafe
        </span>
        <span
          data-testid="hud-stars"
          className="font-display px-2 py-0.5 rounded-full bg-[#fde68a] border-2 border-[#5c3d2e] text-[12px] font-bold text-[#4a3222] shrink-0"
        >
          ★ {stars}
        </span>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          data-testid="btn-ambience"
          title={ambienceTitle}
          aria-label={ambienceTitle}
          onClick={onCycleAmbience}
          className="w-8 h-8 rounded-xl border-2 border-[#5c3d2e] border-b-[3px] bg-[#fffaf2] text-[#5c3d2e] flex items-center justify-center active:border-b-2 active:translate-y-[1px] cursor-pointer transition-transform"
        >
          <AmbienceIcon className="w-4 h-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          data-testid="btn-dogs-mood"
          title="Dogs, Hats & Mood"
          aria-label="Dogs, Hats & Mood"
          onClick={onOpenDogsDrawer}
          className="w-8 h-8 rounded-xl border-2 border-[#5c3d2e] border-b-[3px] bg-[#ffedd5] text-[#5c3d2e] flex items-center justify-center active:border-b-2 active:translate-y-[1px] cursor-pointer transition-transform"
        >
          <PawPrint className="w-4 h-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          data-testid="btn-audio"
          title="Sound & Music"
          aria-label="Sound & Music"
          onClick={onOpenAudioDrawer}
          className="w-8 h-8 rounded-xl border-2 border-[#5c3d2e] border-b-[3px] bg-[#e0f2fe] text-[#5c3d2e] flex items-center justify-center active:border-b-2 active:translate-y-[1px] cursor-pointer transition-transform"
        >
          {soundMuted ? (
            <VolumeX className="w-4 h-4 text-[#9a3412]" strokeWidth={2.4} />
          ) : (
            <Volume2 className="w-4 h-4" strokeWidth={2.4} />
          )}
        </button>

        <button
          type="button"
          data-testid="btn-notebook"
          title="Keepsake Notebook"
          aria-label="Keepsake Notebook"
          onClick={onOpenNotebook}
          className="w-8 h-8 rounded-xl border-2 border-[#5c3d2e] border-b-[3px] bg-[#fde68a] text-[#5c3d2e] flex items-center justify-center active:border-b-2 active:translate-y-[1px] cursor-pointer transition-transform"
        >
          <BookHeart className="w-4 h-4" strokeWidth={2.4} />
        </button>
      </div>
    </header>
  );
};
