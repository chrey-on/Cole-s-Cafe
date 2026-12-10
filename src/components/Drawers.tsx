import React, { useRef, useState } from 'react';
import { X, Star, Play, Square, ImagePlus, RotateCcw } from 'lucide-react';
import type { RainMode } from '../audio/soundEngine';
import { CAFE_DECOR, type DecorId } from '../data/decor';
import { DOG_LIST, type DogId } from '../data/dogs';
import { HATS, type HatId } from '../data/hats';
import { MOODS, type MoodId } from '../data/notes';
import type { ColePhoto } from '../data/photos';
import { IAN_VOICE_CLIPS } from '../data/voices';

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
  disabledDecor: DecorId[];
  stars: number;
  onSelectDog: (id: DogId) => void;
  onSelectHat: (id: HatId) => void;
  onToggleDecor: (id: DecorId) => void;
  onSelectMood: (id: MoodId) => void;
  onClose: () => void;
}

export const DogsMoodDrawer: React.FC<DogsMoodDrawerProps> = ({
  activeDog,
  activeHat,
  activeMood,
  disabledDecor,
  stars,
  onSelectDog,
  onSelectHat,
  onToggleDecor,
  onSelectMood,
  onClose
}) => {
  return (
    <div
      data-testid="drawer-dogs-mood"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-end justify-center"
    >
      <div className="animate-slide-up w-full rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-3 shadow-xl max-h-[88%] overflow-y-auto cozy-scroll">
        <div className="flex items-center justify-between border-b-2 border-[#e7d3b8] pb-1.5">
          <span className="font-display text-[15px] font-bold text-[#4a3222]">
            Baristas, Decor &amp; Mood
          </span>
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

        {/* 5-Barista Picker */}
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#785134]">Choose Cafe Barista</div>
          <div className="grid grid-cols-3 gap-1.5">
            {DOG_LIST.map((d) => {
              const selected = d.id === activeDog;
              return (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`select-dog-${d.id}`}
                  onClick={() => onSelectDog(d.id)}
                  className={`relative p-1.5 rounded-xl border-2 border-[#5c3d2e] flex flex-col items-center gap-0.5 cursor-pointer ${
                    selected ? 'bg-[#fde68a] border-b-[3px]' : 'bg-[#fdf6ec] hover:bg-[#fef3c7]'
                  }`}
                >
                  {d.isVoiceBarista && (
                    <span className="absolute top-1 right-1 text-[10px]" title="Tap for voice!">
                      🎙️
                    </span>
                  )}
                  <img src={d.sprite} alt={d.name} className="w-11 h-11 object-contain" />
                  <span className="text-[12px] font-bold text-[#4a3222] leading-none">{d.name}</span>
                  <span className="text-[10.5px] text-[#785134] leading-tight truncate max-w-full">
                    {d.isVoiceBarista ? 'Tap for Voice' : d.breed.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Hat Picker */}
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
                  className={`py-1.5 px-2 rounded-xl border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed truncate ${
                    selected ? 'bg-[#e0f2fe] border-b-[3px]' : 'bg-[#fdf6ec]'
                  }`}
                >
                  {unlocked ? `${selected ? '✓ ' : ''}${h.name}` : `🔒 ${h.name} (★${h.reqStars})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cafe Decor Picker */}
        <div className="space-y-1">
          <div className="text-[12px] font-bold text-[#785134]">Cafe Decor (Earn ★ to Unlock)</div>
          <div className="grid grid-cols-2 gap-1.5">
            {CAFE_DECOR.map((item) => {
              const unlocked = stars >= item.reqStars;
              const enabled = unlocked && !disabledDecor.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={!unlocked}
                  data-testid={`toggle-decor-${item.id}`}
                  onClick={() => onToggleDecor(item.id)}
                  className={`py-1.5 px-2 rounded-xl border-2 border-[#5c3d2e] text-[11.5px] font-bold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed truncate ${
                    enabled ? 'bg-[#dcfce7] border-b-[3px] text-[#14532d]' : 'bg-[#fdf6ec] text-[#4a3222]'
                  }`}
                >
                  {unlocked ? `${enabled ? '✓ ' : ''}${item.name}` : `🔒 ${item.name} (★${item.reqStars})`}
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
                  <div className="text-[11px] text-[#785134] leading-tight">{m.description}</div>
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
  rainMode: RainMode;
  fireplaceEnabled: boolean;
  onToggleBgm: () => void;
  onToggleSfx: () => void;
  onChangeBgmVol: (val: number) => void;
  onChangeSfxVol: (val: number) => void;
  onCycleRainMode: () => void;
  onToggleFireplace: () => void;
  onClose: () => void;
}

export const AudioDrawer: React.FC<AudioDrawerProps> = ({
  bgmEnabled,
  sfxEnabled,
  bgmVolume,
  sfxVolume,
  rainMode,
  fireplaceEnabled,
  onToggleBgm,
  onToggleSfx,
  onChangeBgmVol,
  onChangeSfxVol,
  onCycleRainMode,
  onToggleFireplace,
  onClose
}) => {
  return (
    <div
      data-testid="drawer-audio"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-end justify-center"
    >
      <div className="animate-slide-up w-full rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-2.5 shadow-xl">
        <div className="flex items-center justify-between border-b-2 border-[#e7d3b8] pb-1.5">
          <span className="font-display text-[15px] font-bold text-[#4a3222]">
            Cafe Sound &amp; Ambience
          </span>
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

        <div className="space-y-2 text-[12px]">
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

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              data-testid="btn-rain-mode"
              onClick={onCycleRainMode}
              className={`p-2 rounded-xl border-2 border-[#5c3d2e] flex flex-col items-start cursor-pointer ${
                rainMode === 'on'
                  ? 'bg-[#e0f2fe] text-[#0c4a6e]'
                  : rainMode === 'auto'
                  ? 'bg-[#fdf6ec] text-[#4a3222]'
                  : 'bg-[#f3e5d0] text-[#785134]'
              }`}
            >
              <span className="font-bold">🌧 Rain Window</span>
              <span className="text-[11px]">
                {rainMode === 'auto' ? 'Auto (Night)' : rainMode === 'on' ? 'Always On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              data-testid="btn-toggle-fireplace"
              onClick={onToggleFireplace}
              className={`p-2 rounded-xl border-2 border-[#5c3d2e] flex flex-col items-start cursor-pointer ${
                fireplaceEnabled ? 'bg-[#ffedd5] text-[#9a3412]' : 'bg-[#fdf6ec] text-[#4a3222]'
              }`}
            >
              <span className="font-bold">🔥 Fireplace</span>
              <span className="text-[11px]">{fireplaceEnabled ? 'Crackling On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface NotebookDrawerProps {
  entries: KeepsakeEntry[];
  photos: ColePhoto[];
  playingVoiceId: string | null;
  onPlayVoiceClip: (clipId: string) => void;
  onToggleStar: (id: string) => void;
  onClose: () => void;
}

export const NotebookDrawer: React.FC<NotebookDrawerProps> = ({
  entries,
  photos,
  playingVoiceId,
  onPlayVoiceClip,
  onToggleStar,
  onClose
}) => {
  const [tab, setTab] = useState<'notes' | 'voice' | 'photos'>('notes');
  const [starredOnly, setStarredOnly] = useState(false);

  const displayedNotes = starredOnly ? entries.filter((e) => e.starred) : entries;

  return (
    <div
      data-testid="drawer-notebook"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 p-3 flex items-center justify-center"
    >
      <div className="animate-slide-up w-full h-full max-h-[90%] rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 flex flex-col justify-between shadow-xl">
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

          <div className="grid grid-cols-3 gap-1 text-[11px]">
            <button
              type="button"
              data-testid="notebook-tab-notes"
              onClick={() => setTab('notes')}
              className={`py-1 px-1 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer truncate ${
                tab === 'notes' ? 'bg-[#fde68a] text-[#4a3222]' : 'bg-[#fdf6ec] text-[#785134]'
              }`}
            >
              Notes ({entries.length})
            </button>
            <button
              type="button"
              data-testid="notebook-tab-voice"
              onClick={() => setTab('voice')}
              className={`py-1 px-1 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer truncate ${
                tab === 'voice' ? 'bg-[#ffe4e6] text-[#9f1239]' : 'bg-[#fdf6ec] text-[#785134]'
              }`}
            >
              🎙️ Voice ({IAN_VOICE_CLIPS.length})
            </button>
            <button
              type="button"
              data-testid="notebook-tab-photos"
              onClick={() => setTab('photos')}
              className={`py-1 px-1 rounded-lg border-2 border-[#5c3d2e] font-bold cursor-pointer truncate ${
                tab === 'photos' ? 'bg-[#fde68a] text-[#4a3222]' : 'bg-[#fdf6ec] text-[#785134]'
              }`}
            >
              Polaroids ({photos.length})
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto cozy-scroll space-y-2 py-2 pr-0.5">
          {tab === 'notes' ? (
            <>
              {entries.length > 0 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    data-testid="btn-filter-starred"
                    onClick={() => setStarredOnly((v) => !v)}
                    className={`px-2 py-0.5 rounded-full border border-[#5c3d2e] text-[11px] font-bold cursor-pointer ${
                      starredOnly ? 'bg-[#fde68a] text-[#4a3222]' : 'bg-[#fdf6ec] text-[#785134]'
                    }`}
                  >
                    {starredOnly ? '★ Starred Only' : '☆ All Notes'}
                  </button>
                </div>
              )}
              {displayedNotes.length === 0 ? (
                <div className="p-4 rounded-xl border-2 border-dashed border-[#d6bfa3] bg-[#fdf6ec] text-[12px] text-[#785134] text-center">
                  {starredOnly
                    ? 'Tap ☆ on any note to save your favorites here!'
                    : 'Serve a treat to collect your first comfort note or Golden Ticket!'}
                </div>
              ) : (
                displayedNotes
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
              )}
            </>
          ) : tab === 'voice' ? (
            <div className="space-y-2">
              <div className="text-[11.5px] font-semibold text-[#785134] px-0.5">
                Tap Ian in the cafe for a random message, or replay any clip here:
              </div>
              {IAN_VOICE_CLIPS.map((clip) => {
                const isPlaying = playingVoiceId === clip.id;
                return (
                  <div
                    key={clip.id}
                    className={`p-2.5 rounded-xl border-2 flex items-center justify-between gap-2 ${
                      isPlaying
                        ? 'border-[#fb7185] bg-[#fff1f2]'
                        : 'border-[#e7d3b8] bg-[#fdf6ec]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[12px] font-bold text-[#4a3222] flex items-center gap-1.5">
                        <span>{clip.title}</span>
                        <span className="px-1.5 py-0.2 rounded-full bg-[#ffe4e6] text-[10px] font-semibold text-[#9f1239]">
                          {clip.moodHint}
                        </span>
                      </div>
                      <p className="text-[11.5px] text-[#785134] italic truncate">
                        &ldquo;{clip.quote}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      data-testid={`play-voice-${clip.id}`}
                      onClick={() => onPlayVoiceClip(clip.id)}
                      aria-label={isPlaying ? `Stop ${clip.title}` : `Play ${clip.title}`}
                      className={`w-8 h-8 rounded-full border-2 border-[#5c3d2e] flex items-center justify-center shrink-0 cursor-pointer ${
                        isPlaying ? 'bg-[#fb7185] text-white' : 'bg-[#fde68a] text-[#4a3222]'
                      }`}
                    >
                      {isPlaying ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2.5">
              {photos.map((photo) => (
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
  isCustomized: boolean;
  onSwapPhoto: (photoId: string, dataUrl: string) => void;
  onResetPhoto: (photoId: string) => void;
  onClose: () => void;
}

function compressPhotoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image'));
      img.onload = () => {
        const maxSide = 600;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas unsupported'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const PolaroidModal: React.FC<PolaroidModalProps> = ({
  photo,
  isCustomized,
  onSwapPhoto,
  onResetPhoto,
  onClose
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressPhotoFile(file);
      onSwapPhoto(photo.id, dataUrl);
    } catch {}
    e.target.value = '';
  };

  return (
    <div
      data-testid="polaroid-modal"
      className="absolute inset-0 z-50 bg-[#4a3222]/45 backdrop-blur-[1px] p-4 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-slide-up w-full max-w-[330px] rounded-2xl border-[3px] border-[#5c3d2e] bg-[#fffaf2] p-3.5 space-y-2.5 shadow-2xl"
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
            className="w-full h-[210px] object-cover rounded-lg border border-[#d6bfa3]"
          />
          <p className="text-[12px] text-[#4a3222] italic text-center leading-snug px-1">
            &ldquo;{photo.caption}&rdquo;
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          data-testid="input-swap-polaroid"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-testid="btn-swap-polaroid"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 py-2 px-2.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#e0f2fe] text-[12px] font-bold text-[#0c4a6e] flex items-center justify-center gap-1.5 active:border-b-2 active:translate-y-[2px] cursor-pointer"
          >
            <ImagePlus className="w-3.5 h-3.5" strokeWidth={2.4} />
            <span>Swap Photo</span>
          </button>

          {isCustomized && (
            <button
              type="button"
              data-testid="btn-reset-polaroid"
              onClick={() => onResetPhoto(photo.id)}
              className="py-2 px-2.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fffaf2] text-[12px] font-bold text-[#4a3222] flex items-center gap-1 active:border-b-2 active:translate-y-[2px] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Reset</span>
            </button>
          )}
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
