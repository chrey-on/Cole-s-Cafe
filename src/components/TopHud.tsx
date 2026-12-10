import React from 'react';
import { Sun, Sunset, Moon, PawPrint, Volume2, VolumeX, BookHeart, Wind } from 'lucide-react';
import type { AmbienceId } from '../audio/soundEngine';

interface TopHudProps {
  stars: number;
  ambience: AmbienceId;
  soundMuted: boolean;
  onCycleAmbience: () => void;
  onOpenBreathing: () => void;
  onOpenDogsDrawer: () => void;
  onOpenAudioDrawer: () => void;
  onOpenNotebook: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  stars,
  ambience,
  soundMuted,
  onCycleAmbience,
  onOpenBreathing,
  onOpenDogsDrawer,
  onOpenAudioDrawer,
  onOpenNotebook
}) => {
  const AmbienceIcon = ambience === 'morning' ? Sun : ambience === 'golden' ? Sunset : Moon;
  const ambienceTitle =
    ambience === 'morning'
      ? 'Ambience: Morning'
      : ambience === 'golden'
      ? 'Ambience: Golden Hour'
      : 'Ambience: Rainy Night';

  const btnCls =
    'w-7 h-7 sm:w-8 sm:h-8 rounded-xl border-2 border-[#5c3d2e] border-b-[3px] text-[#5c3d2e] flex items-center justify-center active:border-b-2 active:translate-y-[1px] cursor-pointer transition-transform shrink-0';

  return (
    <header
      data-testid="top-hud"
      className="h-[44px] px-2 flex items-center justify-between gap-1 bg-[#f6e6cf] border-b-[2.5px] border-[#5c3d2e] shrink-0 z-30"
    >
      <div className="flex items-center gap-1 min-w-0">
        <span className="font-display px-2 py-0.5 rounded-full bg-[#fffaf2] border-2 border-[#5c3d2e] text-[12px] font-bold text-[#4a3222] shadow-[0_2px_0_#d8be9e] truncate">
          Cole&apos;s Cafe
        </span>
        <span
          data-testid="hud-stars"
          className="font-display px-1.5 py-0.5 rounded-full bg-[#fde68a] border-2 border-[#5c3d2e] text-[11.5px] font-bold text-[#4a3222] shrink-0"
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
          className={`${btnCls} bg-[#fffaf2]`}
        >
          <AmbienceIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          data-testid="btn-breathing"
          title="Guided Breathing"
          aria-label="Guided Breathing"
          onClick={onOpenBreathing}
          className={`${btnCls} bg-[#dcfce7]`}
        >
          <Wind className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          data-testid="btn-dogs-mood"
          title="Baristas, Decor & Mood"
          aria-label="Baristas, Decor & Mood"
          onClick={onOpenDogsDrawer}
          className={`${btnCls} bg-[#ffedd5]`}
        >
          <PawPrint className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
        </button>

        <button
          type="button"
          data-testid="btn-audio"
          title="Sound & Ambience Mixer"
          aria-label="Sound & Ambience Mixer"
          onClick={onOpenAudioDrawer}
          className={`${btnCls} bg-[#e0f2fe]`}
        >
          {soundMuted ? (
            <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#9a3412]" strokeWidth={2.4} />
          ) : (
            <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
          )}
        </button>

        <button
          type="button"
          data-testid="btn-notebook"
          title="Keepsake Notebook & Ian Voice"
          aria-label="Keepsake Notebook & Ian Voice"
          onClick={onOpenNotebook}
          className={`${btnCls} bg-[#fde68a]`}
        >
          <BookHeart className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.4} />
        </button>
      </div>
    </header>
  );
};
