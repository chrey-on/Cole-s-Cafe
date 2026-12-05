import React from 'react';
import type { AmbienceId } from '../audio/soundEngine';
import type { DogBarista } from '../data/dogs';
import type { HatId } from '../data/hats';
import type { MenuDish, ToppingZone } from '../data/menu';
import type { MoodId } from '../data/notes';
import { COLE_PHOTOS, type ColePhoto } from '../data/photos';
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
  mood: MoodId;
  dog: DogBarista;
  hatId: HatId;
  dish: MenuDish;
  step: 1 | 2 | 3;
  progress: number;
  selectedToppings: string[];
  stars: number;
  isHolding: boolean;
  petBounceKey: number;
  jiggleKey: number;
  speechText: string | null;
  vfxBurst: VfxBurstEvent | null;
  worryClouds: WorryCloud[];
  onPetDog: () => void;
  onPopWorryCloud: (cloud: WorryCloud, sceneX: number, sceneY: number) => void;
  onOpenPolaroid: (photo: ColePhoto) => void;
}

const TOPPING_SLOTS: Record<ToppingZone, { left: number; top: number; rot: number }[]> = {
  plate: [
    { left: 26, top: 24, rot: -10 },
    { left: 60, top: 20, rot: 12 },
    { left: 43, top: 34, rot: -4 },
    { left: 20, top: 44, rot: 8 },
    { left: 66, top: 42, rot: -12 },
    { left: 34, top: 14, rot: 6 },
    { left: 54, top: 50, rot: -6 }
  ],
  cup: [
    { left: 30, top: 14, rot: -8 },
    { left: 56, top: 12, rot: 10 },
    { left: 43, top: 24, rot: 0 },
    { left: 22, top: 28, rot: -12 },
    { left: 64, top: 26, rot: 12 },
    { left: 43, top: 6, rot: 4 },
    { left: 36, top: 34, rot: -6 }
  ],
  bowl: [
    { left: 26, top: 24, rot: -8 },
    { left: 58, top: 22, rot: 10 },
    { left: 42, top: 30, rot: 0 },
    { left: 18, top: 38, rot: -10 },
    { left: 66, top: 38, rot: 10 },
    { left: 34, top: 16, rot: 6 },
    { left: 52, top: 44, rot: -6 }
  ]
};

export const CafeScene: React.FC<CafeSceneProps> = ({
  ambience,
  mood,
  dog,
  hatId,
  dish,
  step,
  progress,
  selectedToppings,
  stars,
  isHolding,
  petBounceKey,
  jiggleKey,
  speechText,
  vfxBurst,
  worryClouds,
  onPetDog,
  onPopWorryCloud,
  onOpenPolaroid
}) => {
  const toppingObjects = dish.toppings.filter((t) => selectedToppings.includes(t.id));
  const visibleStars = Math.min(6, stars);
  const extraStars = Math.max(0, stars - 6);
  const slots = TOPPING_SLOTS[dish.toppingZone];

  return (
    <section
      data-testid="cafe-scene"
      className="relative h-[306px] w-full overflow-hidden shrink-0 bg-[#fdf6ec]"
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

      {/* Overthinking Worry Pop Clouds (strictly inside window bounds: x=10..122, y=44..152) */}
      {mood === 'overthinking' && worryClouds.length > 0 && (
        <div
          data-testid="worry-clouds-zone"
          className="absolute left-[10px] top-[44px] w-[112px] h-[108px] z-30 pointer-events-none"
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
        </div>
      )}

      {/* Cole's 3 Mini Wall Polaroids (open cream wall column: x=128..176, y=44..170) */}
      <div
        data-testid="polaroid-wall"
        className="absolute left-[128px] top-[44px] w-[48px] h-[126px] z-20 flex flex-col items-center justify-between py-1"
      >
        {COLE_PHOTOS.map((photo) => (
          <button
            key={photo.id}
            type="button"
            data-testid={`wall-polaroid-${photo.id}`}
            onClick={() => onOpenPolaroid(photo)}
            title={`${photo.title} — tap to zoom`}
            style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
            className="relative w-[36px] h-[38px] p-[2.5px] pb-[7px] bg-[#fffaf2] border-[1.5px] border-[#5c3d2e] rounded-[3px] shadow-[0_2px_3px_rgba(74,50,34,0.28)] hover:scale-110 active:scale-95 transition-transform cursor-pointer"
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

      {/* Layer 1: Star Jar on Left Counter Ledge (x: 10..52, strictly bounded) */}
      <div
        data-testid="star-jar"
        className="absolute left-[10px] bottom-[20px] w-[42px] h-[54px] z-10 pointer-events-none flex flex-col items-center"
        title={`Star Jar: ${stars} stars`}
      >
        {/* Lid */}
        <div className="w-[26px] h-[7px] rounded-t-md bg-[#d97706] border-2 border-[#5c3d2e] shrink-0" />
        {/* Glass Jar (overflow-hidden so stars never touch the lid) */}
        <div
          data-testid="star-jar-glass"
          className="w-[38px] h-[44px] -mt-[2px] rounded-b-xl rounded-t-sm bg-[#fffaf2]/80 border-2 border-[#5c3d2e] px-0.5 py-1 overflow-hidden flex flex-col justify-end items-center shadow-sm"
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

      {/* Layer 2: Dog Barista + Calibrated Hat (Right Companion Zone: x: 198..312) */}
      <button
        type="button"
        data-testid="dog-barista"
        onClick={onPetDog}
        aria-label={`Pet ${dog.name}`}
        className="absolute right-[8px] bottom-[56px] w-[114px] h-[118px] z-10 cursor-pointer focus:outline-none bg-transparent border-0 p-0"
      >
        <div
          key={petBounceKey}
          className={`relative w-full h-full flex items-end justify-center ${
            petBounceKey > 0 ? 'animate-pet-bounce' : 'animate-float-idle'
          }`}
        >
          {/* Calibrated Hat */}
          <div
            data-testid="dog-hat"
            style={{
              top: `${dog.hatAnchor.topPercent}%`,
              left: `${dog.hatAnchor.leftPercent}%`,
              width: `${dog.hatAnchor.widthPx}px`,
              transform: `translateX(-50%) rotate(${dog.hatAnchor.rotateDeg}deg)`
            }}
            className="absolute z-20 pointer-events-none"
          >
            <DogHatSvg hatId={hatId} className="w-full h-auto drop-shadow-sm" />
          </div>

          <img
            src={dog.sprite}
            alt={`${dog.name} the ${dog.breed}`}
            draggable={false}
            className="w-[108px] h-[108px] object-contain drop-shadow-[0_3px_3px_rgba(74,50,34,0.22)] select-none"
          />
        </div>
      </button>

      {/* Bounded RPG Speech Bubble in Upper Right Wall (x: 178..312, clear of Polaroids) */}
      {speechText && (
        <div
          data-testid="dog-speech"
          className="animate-speech-pop absolute right-[8px] top-[8px] max-w-[134px] z-30 pointer-events-none"
        >
          <div className="px-2 py-1 rounded-xl bg-[#fffaf2] border-2 border-[#5c3d2e] shadow-[0_2px_0_#d8be9e] text-[11px] font-bold text-[#4a3222] leading-tight text-center">
            {speechText}
          </div>
          <div className="w-2.5 h-2.5 bg-[#fffaf2] border-r-2 border-b-2 border-[#5c3d2e] rotate-45 ml-auto mr-7 -mt-[6px]" />
        </div>
      )}

      {/* Layer 3: Dish & Wooden Coaster (Center-Left Hero Zone: x: 72..190) */}
      <div
        data-testid="dish-stage"
        className="absolute left-[72px] bottom-[14px] w-[118px] h-[118px] z-10 pointer-events-none flex items-end justify-center"
      >
        {/* Coaster shadow */}
        <div className="absolute bottom-[4px] w-[92px] h-[16px] rounded-full bg-[#6b4226]/35 blur-[1px]" />

        {/* Dish Sprite */}
        <div
          key={jiggleKey}
          className={`relative w-[108px] h-[108px] flex items-end justify-center ${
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
            className="w-[104px] h-[104px] object-contain drop-shadow-[0_4px_4px_rgba(74,50,34,0.28)] select-none"
          />

          {/* Real Illustrated On-Dish Food Toppings (no circular emoji badges!) */}
          {toppingObjects.slice(0, 7).map((topping, idx) => {
            const slot = slots[idx % slots.length];
            return (
              <div
                key={topping.id}
                data-testid={`on-dish-topping-${topping.id}`}
                style={{
                  left: `${slot.left}px`,
                  top: `${slot.top}px`,
                  transform: `rotate(${slot.rot}deg)`
                }}
                className="animate-topping-pop absolute w-6 h-6 pointer-events-none drop-shadow-[0_1.5px_1.5px_rgba(74,50,34,0.35)]"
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
