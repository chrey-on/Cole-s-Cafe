import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { AmbienceId } from '../audio/soundEngine';
import type { DecorId } from '../data/decor';
import type { DogBarista } from '../data/dogs';
import type { HatId } from '../data/hats';
import type { MenuDish, ToppingZone } from '../data/menu';
import type { MoodId } from '../data/notes';
import type { ColePhoto } from '../data/photos';
import { CafeVfxCanvas, type VfxBurstEvent } from './CafeVfxCanvas';
import { DogHatSvg } from './DogHatSvg';
import { FoodToppingSvg } from './FoodToppingSvg';

export interface WorryCloud {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
}

interface CafeSceneProps {
  ambience: AmbienceId;
  showRain: boolean;
  fireplaceEnabled: boolean;
  mood: MoodId;
  dog: DogBarista;
  hatId: HatId;
  activeDecor: DecorId[];
  dish: MenuDish;
  photos: ColePhoto[];
  step: 1 | 2 | 3;
  progress: number;
  selectedToppings: string[];
  stars: number;
  isHolding: boolean;
  petBounceKey: number;
  ianActionClass: string | null;
  voicePlaying: boolean;
  jiggleKey: number;
  speechText: string | null;
  vfxBurst: VfxBurstEvent | null;
  worryClouds: WorryCloud[];
  showMeetIanPill: boolean;
  onMeetIan: () => void;
  onDismissMeetIan: () => void;
  onPetDog: () => void;
  onPopWorryCloud: (cloud: WorryCloud, sceneX: number, sceneY: number) => void;
  onAddCustomWorry: (label: string) => void;
  onOpenPolaroid: (photo: ColePhoto) => void;
}

const TOPPING_SLOTS: Record<ToppingZone, { left: number; top: number; rot: number }[]> = {
  plate: [
    { left: 24, top: 22, rot: -10 },
    { left: 57, top: 18, rot: 12 },
    { left: 41, top: 32, rot: -4 },
    { left: 19, top: 41, rot: 8 },
    { left: 62, top: 39, rot: -12 },
    { left: 32, top: 13, rot: 6 },
    { left: 51, top: 47, rot: -6 }
  ],
  cup: [
    { left: 28, top: 13, rot: -8 },
    { left: 53, top: 11, rot: 10 },
    { left: 41, top: 22, rot: 0 },
    { left: 21, top: 26, rot: -12 },
    { left: 60, top: 24, rot: 12 },
    { left: 41, top: 6, rot: 4 },
    { left: 34, top: 32, rot: -6 }
  ],
  bowl: [
    { left: 24, top: 22, rot: -8 },
    { left: 55, top: 20, rot: 10 },
    { left: 40, top: 28, rot: 0 },
    { left: 17, top: 35, rot: -10 },
    { left: 62, top: 35, rot: 10 },
    { left: 32, top: 15, rot: 6 },
    { left: 49, top: 41, rot: -6 }
  ]
};

export const CafeScene: React.FC<CafeSceneProps> = ({
  ambience,
  showRain,
  fireplaceEnabled,
  mood,
  dog,
  hatId,
  activeDecor,
  dish,
  photos,
  step,
  progress,
  selectedToppings,
  stars,
  isHolding,
  petBounceKey,
  ianActionClass,
  voicePlaying,
  jiggleKey,
  speechText,
  vfxBurst,
  worryClouds,
  showMeetIanPill,
  onMeetIan,
  onDismissMeetIan,
  onPetDog,
  onPopWorryCloud,
  onAddCustomWorry,
  onOpenPolaroid
}) => {
  const [addingWorry, setAddingWorry] = useState(false);
  const [customWorryInput, setCustomWorryInput] = useState('');

  const toppingObjects = dish.toppings.filter((t) => selectedToppings.includes(t.id));
  const visibleStars = Math.min(6, stars);
  const extraStars = Math.max(0, stars - 6);
  const slots = TOPPING_SLOTS[dish.toppingZone];

  const hasDecor = (id: DecorId) => activeDecor.includes(id);

  const submitCustomWorry = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customWorryInput.trim().slice(0, 24);
    if (!trimmed) return;
    onAddCustomWorry(trimmed);
    setCustomWorryInput('');
    setAddingWorry(false);
  };

  const baristaAnimClass =
    petBounceKey > 0 ? ianActionClass || 'animate-pet-bounce' : 'animate-float-idle';

  return (
    <section
      data-testid="cafe-scene"
      className="relative w-full aspect-[320/306] max-h-[55%] shrink-0 overflow-hidden bg-[#fdf6ec]"
    >
      {/* Layer 0: Illustrated Cafe Backdrop */}
      <img
        src="./assets/cafe-bg.png"
        alt="Cole's Cafe Interior"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />

      {/* Time-of-Day Atmospheric Lighting Tint */}
      {ambience === 'golden' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-amber-400/20 via-orange-300/15 to-amber-900/10 mix-blend-multiply"
        />
      )}
      {ambience === 'night' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-indigo-950/55 via-indigo-900/35 to-amber-950/30"
        />
      )}

      {/* Unlockable Decor 1: Warm Fairy Lights */}
      {hasDecor('fairyLights') && (
        <svg
          data-testid="decor-fairyLights"
          viewBox="0 0 320 26"
          className="absolute top-0 inset-x-0 w-full h-auto z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M 0 4 Q 80 18 160 6 Q 240 18 320 4" fill="none" stroke="#5c3d2e" strokeWidth="1.6" />
          {[28, 72, 118, 160, 204, 248, 292].map((cx, i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={i % 2 === 0 ? 11 : 14}
                r="4.2"
                fill="#fde047"
                stroke="#5c3d2e"
                strokeWidth="1.2"
                className="animate-twinkle"
                style={{ animationDelay: `${i * 0.25}s` }}
              />
            </g>
          ))}
        </svg>
      )}

      {/* Unlockable Decor 2: Hanging Pothos Plant (top-left beam corner) */}
      {hasDecor('hangingPlant') && (
        <svg
          data-testid="decor-hangingPlant"
          viewBox="0 0 44 48"
          className="absolute left-[1%] top-[2%] w-[11%] h-auto z-10 pointer-events-none"
          aria-hidden="true"
        >
          <line x1="22" y1="0" x2="22" y2="12" stroke="#5c3d2e" strokeWidth="2" />
          <path d="M 10 12 L 34 12 L 30 26 L 14 26 Z" fill="#d97706" stroke="#5c3d2e" strokeWidth="2" />
          <ellipse cx="14" cy="24" rx="6" ry="4" fill="#22c55e" stroke="#5c3d2e" strokeWidth="1.6" />
          <ellipse cx="24" cy="28" rx="6" ry="4" fill="#4ade80" stroke="#5c3d2e" strokeWidth="1.6" />
          <ellipse cx="32" cy="22" rx="5" ry="3.5" fill="#16a34a" stroke="#5c3d2e" strokeWidth="1.6" />
          <ellipse cx="18" cy="36" rx="4.5" ry="3.5" fill="#22c55e" stroke="#5c3d2e" strokeWidth="1.5" />
        </svg>
      )}

      {/* Unlockable Decor 4: Cozy Neon Heart Sign (upper-center wall above Polaroids/window gap) */}
      {hasDecor('neonHeart') && (
        <svg
          data-testid="decor-neonHeart"
          viewBox="0 0 36 32"
          className="animate-neon-pulse absolute left-[42%] top-[3%] w-[9%] h-auto z-10 pointer-events-none"
          aria-hidden="true"
        >
          <path
            d="M 18 27 C 18 27 4 18 4 10 A 7 7 0 0 1 18 8 A 7 7 0 0 1 32 10 C 32 18 18 27 18 27 Z"
            fill="#fb7185"
            stroke="#fffaf2"
            strokeWidth="2.4"
          />
        </svg>
      )}

      {/* Overthinking Worry Pop Clouds (window bounds: left 3.1%, top 14.4%, width 35%, height 35.3%) */}
      {mood === 'overthinking' && (
        <div
          data-testid="worry-clouds-zone"
          className="absolute left-[3.1%] top-[14.4%] w-[35%] h-[35.3%] z-30 pointer-events-none"
        >
          {worryClouds.slice(0, 3).map((cloud) => (
            <button
              key={cloud.id}
              type="button"
              data-testid={`worry-cloud-${cloud.id}`}
              onClick={() => {
                const sx = 10 + (cloud.xPct / 100) * 112;
                const sy = 44 + (cloud.yPct / 100) * 108;
                onPopWorryCloud(cloud, sx, sy);
              }}
              style={{ left: `${cloud.xPct}%`, top: `${cloud.yPct}%` }}
              className="animate-float-idle pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 px-2 py-0.5 rounded-full bg-[#fffaf2]/95 border-[1.5px] border-[#5c3d2e] shadow-[0_2px_0_#d8be9e] text-[10px] font-bold text-[#5c3d2e] whitespace-nowrap cursor-pointer active:scale-90 transition-transform"
              title="Tap to dissolve worry"
            >
              ☁ {cloud.label}
            </button>
          ))}

          {/* Tiny + Worry button inside bottom-left of window */}
          <button
            type="button"
            data-testid="btn-add-worry"
            onClick={() => setAddingWorry(true)}
            className="pointer-events-auto absolute left-0 -bottom-2 px-1.5 py-0.5 rounded-full bg-[#fffaf2]/95 border border-[#5c3d2e] text-[10px] font-bold text-[#5c3d2e] flex items-center gap-0.5 shadow-sm cursor-pointer hover:bg-[#fde68a]"
            title="Write your own worry to pop"
          >
            <Plus className="w-2.5 h-2.5" strokeWidth={2.8} />
            <span>Worry</span>
          </button>
        </div>
      )}

      {/* Custom Worry Mini Input Popover */}
      {addingWorry && (
        <form
          onSubmit={submitCustomWorry}
          data-testid="custom-worry-form"
          className="absolute left-[3%] top-[18%] z-40 w-[56%] p-2 rounded-xl bg-[#fffaf2] border-2 border-[#5c3d2e] shadow-lg space-y-1.5"
        >
          <div className="flex items-center justify-between text-[11px] font-bold text-[#4a3222]">
            <span>Let a worry go:</span>
            <button
              type="button"
              onClick={() => setAddingWorry(false)}
              aria-label="Cancel"
              className="cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex gap-1">
            <input
              type="text"
              data-testid="input-custom-worry"
              maxLength={24}
              value={customWorryInput}
              onChange={(e) => setCustomWorryInput(e.target.value)}
              placeholder="What’s on your mind?"
              className="flex-1 min-w-0 px-2 py-1 rounded-lg border border-[#5c3d2e] bg-white text-[11px] text-[#4a3222] focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              data-testid="btn-submit-worry"
              className="px-2 py-1 rounded-lg border border-[#5c3d2e] bg-[#fde68a] text-[11px] font-bold text-[#4a3222] cursor-pointer"
            >
              Float
            </button>
          </div>
        </form>
      )}

      {/* Cole's 3 Mini Wall Polaroids (open cream wall column: left 40%, top 14.4%, width 15%, height 41.2%) */}
      <div
        data-testid="polaroid-wall"
        className="absolute left-[40%] top-[14.4%] w-[15%] h-[41.2%] z-20 flex flex-col items-center justify-between py-1"
      >
        {photos.map((photo) => (
          <button
            key={photo.id}
            type="button"
            data-testid={`wall-polaroid-${photo.id}`}
            onClick={() => onOpenPolaroid(photo)}
            title={`${photo.title} — tap to zoom or swap`}
            style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
            className="relative w-[75%] aspect-[36/38] p-[2.5px] pb-[6px] bg-[#fffaf2] border-[1.5px] border-[#5c3d2e] rounded-[3px] shadow-[0_2px_3px_rgba(74,50,34,0.28)] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
          >
            <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-[#fb7185] border border-[#5c3d2e]" />
            <img
              src={photo.src}
              alt={photo.title}
              draggable={false}
              className="w-full h-full object-cover rounded-[1px]"
            />
          </button>
        ))}
      </div>

      {/* Layer 1: Star Jar on Left Counter Ledge (left 3.1%, bottom 6.5%, width 13.1%, height 17.6%) */}
      <div
        data-testid="star-jar"
        className="absolute left-[3.1%] bottom-[6.5%] w-[13.1%] h-[17.6%] z-10 pointer-events-none flex flex-col items-center"
        title={`Star Jar: ${stars} stars`}
      >
        <div className="w-[62%] h-[13%] rounded-t-md bg-[#d97706] border-2 border-[#5c3d2e] shrink-0" />
        <div
          data-testid="star-jar-glass"
          className="w-[90%] h-[82%] -mt-[2px] rounded-b-xl rounded-t-sm bg-[#fffaf2]/80 border-2 border-[#5c3d2e] px-0.5 py-0.5 overflow-hidden flex flex-col justify-end items-center shadow-sm"
        >
          <div className="grid grid-cols-3 place-items-center gap-x-[1px] gap-y-[1px] w-full">
            {Array.from({ length: visibleStars }).map((_, i) => (
              <span
                key={i}
                data-testid="jar-star-item"
                className="text-[9px] leading-none text-amber-500 drop-shadow-[0_1px_0_#78350f]"
              >
                ★
              </span>
            ))}
          </div>
          {extraStars > 0 && (
            <span
              data-testid="jar-star-extra"
              className="mt-0.5 px-1 rounded bg-[#fde68a] text-[8px] font-extrabold leading-tight text-[#5c3d2e]"
            >
              +{extraStars}
            </span>
          )}
        </div>
      </div>

      {/* Unlockable Decor 3: Mini Nailong Plushie tucked at back-right counter edge behind/left of barista */}
      {hasDecor('plushie') && dog.id !== 'nailong' && (
        <img
          data-testid="decor-plushie"
          src="./assets/barista-nailong.png"
          alt="Mini Nailong Plush"
          draggable={false}
          className="animate-float-idle absolute left-[60%] bottom-[39%] w-[8.5%] aspect-square object-contain z-10 pointer-events-none drop-shadow-[0_2px_2px_rgba(74,50,34,0.28)]"
        />
      )}

      {/* Returning-User Pill to Meet Ian */}
      {showMeetIanPill && dog.id !== 'ian' && (
        <div
          data-testid="meet-ian-banner"
          className="absolute right-[2.5%] bottom-[4%] z-30 flex items-center gap-1 rounded-full bg-[#ffe4e6] border-2 border-[#5c3d2e] px-2 py-0.5 shadow-md"
        >
          <button
            type="button"
            data-testid="btn-meet-ian-pill"
            onClick={onMeetIan}
            className="text-[11px] font-bold text-[#4a3222] cursor-pointer whitespace-nowrap"
          >
            🎙️ Say hi to Ian!
          </button>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={onDismissMeetIan}
            className="text-[#785134] cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Layer 2: Active Barista (Ian, Nailong, or Dog) + Calibrated Hat */}
      <button
        type="button"
        data-testid="dog-barista"
        onClick={onPetDog}
        aria-label={dog.isVoiceBarista ? `Tap ${dog.name} to hear voice note` : `Pet ${dog.name}`}
        className="absolute right-[2.5%] bottom-[18.3%] w-[35.6%] aspect-[114/118] z-10 cursor-pointer focus:outline-none bg-transparent border-0 p-0"
      >
        <div
          key={petBounceKey}
          className={`relative w-full h-full flex items-end justify-center ${baristaAnimClass}`}
        >
          {/* Calibrated Hat */}
          <div
            data-testid="dog-hat"
            style={{
              top: `${dog.hatAnchor.topPercent}%`,
              left: `${dog.hatAnchor.leftPercent}%`,
              width: `${Math.round((dog.hatAnchor.widthPx / 114) * 100)}%`,
              transform: `translateX(-50%) rotate(${dog.hatAnchor.rotateDeg}deg)`
            }}
            className="absolute z-20 pointer-events-none"
          >
            <DogHatSvg hatId={hatId} className="w-full h-auto drop-shadow-sm" />
          </div>

          <img
            src={dog.sprite}
            alt={`${dog.name} (${dog.breed})`}
            draggable={false}
            className="w-[94%] h-[92%] object-contain drop-shadow-[0_3px_3px_rgba(74,50,34,0.22)] select-none"
          />

          {/* Subtle Voice Playing Badge on Ian */}
          {voicePlaying && dog.isVoiceBarista && (
            <span
              data-testid="ian-voice-badge"
              className="absolute bottom-[4%] right-[4%] px-1.5 py-0.5 rounded-full bg-[#fb7185] border-[1.5px] border-[#5c3d2e] text-[9px] font-bold text-white flex items-center gap-0.5 shadow-sm"
            >
              <span className="inline-block w-1 h-2 bg-white rounded-full animate-voice-bar" />
              <span className="inline-block w-1 h-2.5 bg-white rounded-full animate-voice-bar" style={{ animationDelay: '0.15s' }} />
              <span className="inline-block w-1 h-2 bg-white rounded-full animate-voice-bar" style={{ animationDelay: '0.3s' }} />
            </span>
          )}
        </div>
      </button>

      {/* Bounded RPG Speech Bubble in Upper Right Wall (clear of Polaroids) */}
      {speechText && (
        <div
          data-testid="dog-speech"
          className="animate-speech-pop absolute right-[2.5%] top-[2.6%] max-w-[42%] z-30 pointer-events-none"
        >
          <div className="px-2 py-1 rounded-xl bg-[#fffaf2] border-2 border-[#5c3d2e] shadow-[0_2px_0_#d8be9e] text-[11px] font-bold text-[#4a3222] leading-tight text-center">
            {speechText}
          </div>
          <div className="w-2.5 h-2.5 bg-[#fffaf2] border-r-2 border-b-2 border-[#5c3d2e] rotate-45 ml-auto mr-7 -mt-[6px]" />
        </div>
      )}

      {/* Layer 3: Dish & Wooden Coaster (Center-Left Hero Zone) */}
      <div
        data-testid="dish-stage"
        className="absolute left-[22.5%] bottom-[4.6%] w-[36.8%] aspect-square z-10 pointer-events-none flex items-end justify-center"
      >
        <div className="absolute bottom-[3%] w-[78%] h-[14%] rounded-full bg-[#6b4226]/35 blur-[1px]" />

        <div
          key={jiggleKey}
          className={`relative w-[91%] h-[91%] flex items-end justify-center ${
            jiggleKey > 0 ? 'animate-dish-jiggle' : ''
          }`}
          style={{
            filter:
              step === 2 && progress < 100
                ? `saturate(${0.72 + (progress / 100) * 0.32}) brightness(${0.92 + (progress / 100) * 0.08})`
                : undefined
          }}
        >
          <img
            src={dish.sprite}
            alt={dish.name}
            draggable={false}
            className="w-[96%] h-[96%] object-contain drop-shadow-[0_4px_4px_rgba(74,50,34,0.28)] select-none"
          />

          {toppingObjects.slice(0, 7).map((topping, idx) => {
            const slot = slots[idx % slots.length];
            return (
              <div
                key={topping.id}
                data-testid={`on-dish-topping-${topping.id}`}
                style={{
                  left: `${slot.left}%`,
                  top: `${slot.top}%`,
                  transform: `rotate(${slot.rot}deg)`
                }}
                className="animate-topping-pop absolute w-[22%] aspect-square pointer-events-none drop-shadow-[0_1.5px_1.5px_rgba(74,50,34,0.35)]"
              >
                <FoodToppingSvg kind={topping.visualKind} className="w-full h-full" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Layer 4: High-DPI Canvas 2D VFX Overlay */}
      <CafeVfxCanvas
        ambience={ambience}
        showRain={showRain}
        fireplaceEnabled={fireplaceEnabled}
        isHolding={isHolding}
        isWarmDish={dish.isWarm}
        prepStyle={dish.prepStyle}
        pourColor={dish.pourColor}
        progress={step === 1 ? 0 : progress}
        burst={vfxBurst}
      />
    </section>
  );
};
