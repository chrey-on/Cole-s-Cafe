import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
import { DOG_LIST, type DogId } from '../data/dogs';
import { HATS, type HatId } from '../data/hats';
import { MOODS, type MoodId } from '../data/notes';
import { COLE_PHOTOS, type ColePhoto } from '../data/photos';

export interface KeepsakeEntry {
  id: string;
  dishName: string;
  dogName: string;
  note: string;
  isGolden: boolean;
  starred: boolean;
  dateLabel: string;
}

interface DogsMoodDrawerProps {
  activeDog: DogId;
  activeHat: HatId;
  activeMood: MoodId;
  stars: number;
  onSelectDog: (id: DogId) => void;
  onSelectHat: (id: HatId) => void;
  onSelectMood: (id: MoodId) => void;
  onClose: () => void;
}

export const DogsMoodDrawer: React.FC<DogsMoodDrawerProps> = ({
  activeDog,
  activeHat,
  activeMood,
  stars,
  onSelectDog,
  onSelectHat,
  onSelectMood,
  onClose
}) => {
  return (
    <div
      data-testid="drawer-dogs-mood"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-end justify-center"
    >
      <div className="animate-slide-up w-full rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-3 shadow-xl max-h-[480px] overflow-y-auto cozy-scroll">
        <div className="flex items-center justify-between border-b-2 border-[#e7d3b8] pb-1.5">
          <span className="font-display text-[15px] font-bold text-[#4a3222]">Baristas &amp; Mood</span>
          <button
            type="button"
            data-testid="btn-close-dogs-drawer"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-lg border-2 border-[#5c3d2e] bg-[#fde68a] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dog Picker */}
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#785134]">Choose Dog Barista</div>
          <div className="grid grid-cols-3 gap-1.5">
            {DOG_LIST.map((d) => {
              const selected = d.id === activeDog;
              return (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`select-dog-${d.id}`}
                  onClick={() => onSelectDog(d.id)}
                  className={`p-1.5 rounded-xl border-2 border-[#5c3d2e] flex flex-col items-center gap-1 cursor-pointer ${
                    selected ? 'bg-[#fde68a] border-b-[3px]' : 'bg-[#fdf6ec] hover:bg-[#fef3c7]'
                  }`}
                >
                  <img src={d.sprite} alt={d.name} className="w-11 h-11 object-contain" />
                  <span className="text-[12px] font-bold text-[#4a3222] leading-none">{d.name}</span>
                  <span className="text-[12px] text-[#785134] leading-none scale-90">{d.breed.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hat Picker */}
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#785134]">Cozy Hats (Earn ★ to Unlock)</div>
          <div className="grid grid-cols-2 gap-1.5">
            {HATS.map((h) => {
              const unlocked = stars >= h.reqStars;
              const selected = activeHat === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  disabled={!unlocked}
                  data-testid={`select-hat-${h.id}`}
                  onClick={() => onSelectHat(h.id)}
                  className={`py-1.5 px-2 rounded-xl border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                    selected ? 'bg-[#e0f2fe] border-b-[3px]' : 'bg-[#fdf6ec]'
                  }`}
                >
                  {unlocked ? `${selected ? '✓ ' : ''}${h.name}` : `🔒 ${h.name} (★${h.reqStars})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mood Picker */}
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#785134]">How&apos;s Today Feeling?</div>
          <div className="grid grid-cols-2 gap-1.5">
            {MOODS.map((m) => {
              const selected = activeMood === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`select-mood-${m.id}`}
                  onClick={() => onSelectMood(m.id)}
                  className={`p-1.5 rounded-xl border-2 border-[#5c3d2e] text-left cursor-pointer ${
                    selected ? 'bg-[#fde68a] border-b-[3px]' : 'bg-[#fdf6ec]'
                  }`}
                >
                  <div className="text-[12px] font-bold text-[#4a3222]">
                    {m.emoji} {m.label}
                  </div>
                  <div className="text-[12px] text-[#785134] leading-tight">{m.description}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

interface AudioDrawerProps {
  bgmEnabled: boolean;
  sfxEnabled: boolean;
  bgmVolume: number;
  sfxVolume: number;
  onToggleBgm: () => void;
  onToggleSfx: () => void;
  onChangeBgmVol: (val: number) => void;
  onChangeSfxVol: (val: number) => void;
  onClose: () => void;
}

export const AudioDrawer: React.FC<AudioDrawerProps> = ({
  bgmEnabled,
  sfxEnabled,
  bgmVolume,
  sfxVolume,
  onToggleBgm,
  onToggleSfx,
  onChangeBgmVol,
  onChangeSfxVol,
  onClose
}) => {
  return (
    <div
      data-testid="drawer-audio"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-end justify-center"
    >
      <div className="animate-slide-up w-full rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-3 shadow-xl">
        <div className="flex items-center justify-between border-b-2 border-[#e7d3b8] pb-1.5">
          <span className="font-display text-[15px] font-bold text-[#4a3222]">Cafe Sound &amp; Music</span>
          <button
            type="button"
            data-testid="btn-close-audio-drawer"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-lg border-2 border-[#5c3d2e] bg-[#fde68a] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 text-[12px]">
          <div className="p-2.5 rounded-xl border-2 border-[#e7d3b8] bg-[#fdf6ec] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#4a3222]">Cozy Lo-Fi Music</span>
              <button
                type="button"
                data-testid="btn-toggle-bgm"
                onClick={onToggleBgm}
                className={`px-2.5 py-0.5 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer ${
                  bgmEnabled ? 'bg-[#86efac] text-[#14532d]' : 'bg-[#fffaf2] text-[#785134]'
                }`}
              >
                {bgmEnabled ? 'On' : 'Off'}
              </button>
            </div>
            <input
              type="range"
              aria-label="Music Volume"
              min={0}
              max={1}
              step={0.05}
              value={bgmVolume}
              onChange={(e) => onChangeBgmVol(Number(e.target.value))}
              className="w-full accent-[#d97706] cursor-pointer"
            />
          </div>

          <div className="p-2.5 rounded-xl border-2 border-[#e7d3b8] bg-[#fdf6ec] space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#4a3222]">Cute Cafe SFX</span>
              <button
                type="button"
                data-testid="btn-toggle-sfx"
                onClick={onToggleSfx}
                className={`px-2.5 py-0.5 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer ${
                  sfxEnabled ? 'bg-[#86efac] text-[#14532d]' : 'bg-[#fffaf2] text-[#785134]'
                }`}
              >
                {sfxEnabled ? 'On' : 'Off'}
              </button>
            </div>
            <input
              type="range"
              aria-label="SFX Volume"
              min={0}
              max={1}
              step={0.05}
              value={sfxVolume}
              onChange={(e) => onChangeSfxVol(Number(e.target.value))}
              className="w-full accent-[#d97706] cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

interface NotebookDrawerProps {
  entries: KeepsakeEntry[];
  onToggleStar: (id: string) => void;
  onClose: () => void;
}

export const NotebookDrawer: React.FC<NotebookDrawerProps> = ({ entries, onToggleStar, onClose }) => {
  const [tab, setTab] = useState<'notes' | 'photos'>('notes');

  return (
    <div
      data-testid="drawer-notebook"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-center justify-center"
    >
      <div className="animate-slide-up w-full h-full max-h-[480px] rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 flex flex-col justify-between shadow-xl">
        <div className="space-y-2 border-b-2 border-[#e7d3b8] pb-2 shrink-0">
          <div className="flex items-center justify-between">
            <span className="font-display text-[15px] font-bold text-[#4a3222]">
              Keepsake Notebook
            </span>
            <button
              type="button"
              data-testid="btn-close-notebook"
              onClick={onClose}
              aria-label="Close"
              className="w-7 h-7 rounded-lg border-2 border-[#5c3d2e] bg-[#fde68a] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-[12px]">
            <button
              type="button"
              data-testid="notebook-tab-notes"
              onClick={() => setTab('notes')}
              className={`py-1 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer ${
                tab === 'notes' ? 'bg-[#fde68a] text-[#4a3222]' : 'bg-[#fdf6ec] text-[#785134]'
              }`}
            >
              Notes ({entries.length})
            </button>
            <button
              type="button"
              data-testid="notebook-tab-photos"
              onClick={() => setTab('photos')}
              className={`py-1 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer ${
                tab === 'photos' ? 'bg-[#fde68a] text-[#4a3222]' : 'bg-[#fdf6ec] text-[#785134]'
              }`}
            >
              Cole&apos;s Polaroids ({COLE_PHOTOS.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto cozy-scroll space-y-2 py-2 pr-0.5">
          {tab === 'notes' ? (
            entries.length === 0 ? (
              <div className="p-4 rounded-xl border-2 border-dashed border-[#d6bfa3] bg-[#fdf6ec] text-[12px] text-[#785134] text-center">
                Serve a treat to collect your first comfort note or Golden Ticket!
              </div>
            ) : (
              entries
                .slice()
                .reverse()
                .map((entry) => (
                  <div
                    key={entry.id}
                    className={`p-2.5 rounded-xl border-2 space-y-1 ${
                      entry.isGolden
                        ? 'border-[#f59e0b] bg-[#fffbeb]'
                        : 'border-[#e7d3b8] bg-[#fdf6ec]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-bold text-[#4a3222] truncate">
                        {entry.isGolden ? '★ ' : ''}
                        {entry.dishName} · {entry.dogName}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleStar(entry.id)}
                        aria-label="Star favorite"
                        className="cursor-pointer shrink-0"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            entry.starred ? 'fill-amber-400 text-amber-500' : 'text-[#b49b7e]'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-[12px] text-[#4a3222] italic leading-snug">&ldquo;{entry.note}&rdquo;</p>
                  </div>
                ))
            )
          ) : (
            <div className="space-y-2.5">
              {COLE_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className="p-2.5 rounded-xl border-2 border-[#5c3d2e] bg-[#fdf6ec] space-y-1.5 shadow-sm"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-[170px] object-cover rounded-lg border border-[#d6bfa3]"
                  />
                  <div className="font-display text-[13px] font-bold text-[#4a3222]">{photo.title}</div>
                  <p className="text-[12px] text-[#785134] italic leading-snug">&ldquo;{photo.caption}&rdquo;</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[13px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[2px] cursor-pointer shrink-0"
        >
          Back to Cafe
        </button>
      </div>
    </div>
  );
};

interface PolaroidModalProps {
  photo: ColePhoto;
  onClose: () => void;
}

export const PolaroidModal: React.FC<PolaroidModalProps> = ({ photo, onClose }) => {
  return (
    <div
      data-testid="polaroid-modal"
      className="absolute inset-0 z-50 bg-[#4a3222]/45 backdrop-blur-[1px] p-4 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-up w-full rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-2.5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-[14px] font-bold text-[#4a3222]">{photo.title}</span>
          <button
            type="button"
            data-testid="btn-close-polaroid"
            onClick={onClose}
            aria-label="Close"
            className="w-7 h-7 rounded-lg border-2 border-[#5c3d2e] bg-[#fde68a] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 pb-3 rounded-xl bg-white border-2 border-[#e7d3b8] shadow-inner space-y-2">
          <img
            src={photo.src}
            alt={photo.title}
            className="w-full h-[220px] object-cover rounded-lg border border-[#d6bfa3]"
          />
          <p className="text-[12px] text-[#4a3222] italic text-center leading-snug px-1">
            &ldquo;{photo.caption}&rdquo;
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[13px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[2px] cursor-pointer"
        >
          Close Polaroid
        </button>
      </div>
    </div>
  );
};
