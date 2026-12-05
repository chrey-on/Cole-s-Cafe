import React from 'react';
import type { AmbienceId } from '../audio/soundEngine';
import type { DogBarista } from '../data/dogs';
import type { HatId } from '../data/hats';
import type { MenuDish } from '../data/menu';
import type { MoodId } from '../data/notes';
import { CafeVfxCanvas, type VfxBurstEvent } from './CafeVfxCanvas';
import { DogHatSvg } from './DogHatSvg';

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
  onPetDog: () => void;
}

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
  onPetDog
}) => {
  const toppingObjects = dish.toppings.filter((t) => selectedToppings.includes(t.id));
  const jarStars = Math.min(8, stars);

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

      {/* Overthinking 4s Breathing Halo (only during Step 2 in Overthinking mode) */}
      {step === 2 && mood === 'overthinking' && (
        <div
          data-testid="breathing-cue"
          className="absolute left-[72px] bottom-[22px] w-[122px] h-[122px] pointer-events-none z-10 flex items-center justify-center"
        >
          <div
            className={`w-full h-full rounded-full bg-amber-200/45 border-2 border-amber-300/70 ${
              isHolding ? 'animate-breath-pulse' : 'scale-90 opacity-40 transition-all duration-700'
            }`}
          />
          <span className="absolute -top-5 px-2 py-0.5 rounded-full bg-[#fffaf2]/95 border border-[#5c3d2e] text-[11px] font-bold text-[#5c3d2e] whitespace-nowrap">
            {isHolding ? 'Breathe in... (4s)' : progress > 0 ? 'Breathe out...' : 'Hold slowly'}
          </span>
        </div>
      )}

      {/* Layer 1: Star Jar on Left Counter Ledge (x: 10..56) */}
      <div
        data-testid="star-jar"
        className="absolute left-[10px] bottom-[22px] w-[42px] h-[54px] z-10 pointer-events-none flex flex-col items-center"
        title={`Star Jar: ${stars} stars`}
      >
        {/* Lid */}
        <div className="w-[26px] h-[7px] rounded-t-md bg-[#d97706] border-2 border-[#5c3d2e]" />
        {/* Glass Jar */}
        <div className="w-[36px] h-[42px] -mt-[2px] rounded-b-xl rounded-t-sm bg-[#fffaf2]/75 border-2 border-[#5c3d2e] p-1 flex flex-wrap-reverse content-start justify-center gap-[2px] shadow-sm">
          {Array.from({ length: jarStars }).map((_, i) => (
            <span key={i} className="text-[10px] leading-none text-amber-500 drop-shadow-[0_1px_0_#78350f]">
              ★
            </span>
          ))}
        </div>
      </div>

      {/* Layer 2: Dog Barista + Calibrated Hat (Right Companion Zone: x: 196..312) */}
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

      {/* Bounded RPG Speech Bubble in Upper Right Wall (never clips 320px) */}
      {speechText && (
        <div
          data-testid="dog-speech"
          className="animate-speech-pop absolute right-[10px] top-[10px] max-w-[172px] z-30 pointer-events-none"
        >
          <div className="px-2.5 py-1.5 rounded-xl bg-[#fffaf2] border-2 border-[#5c3d2e] shadow-[0_2px_0_#d8be9e] text-[12px] font-bold text-[#4a3222] leading-tight text-center">
            {speechText}
          </div>
          <div className="w-2.5 h-2.5 bg-[#fffaf2] border-r-2 border-b-2 border-[#5c3d2e] rotate-45 ml-auto mr-8 -mt-[6px]" />
        </div>
      )}

      {/* Layer 3: Dish & Wooden Coaster (Center-Left Hero Zone: x: 72..200) */}
      <div
        data-testid="dish-stage"
        className="absolute left-[74px] bottom-[14px] w-[118px] h-[118px] z-10 pointer-events-none flex items-end justify-center"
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
                ? `saturate(${0.7 + (progress / 100) * 0.35}) brightness(${0.92 + (progress / 100) * 0.08})`
                : undefined
          }}
        >
          <img
            src={dish.sprite}
            alt={dish.name}
            draggable={false}
            className="w-[104px] h-[104px] object-contain drop-shadow-[0_4px_4px_rgba(74,50,34,0.28)] select-none"
          />

          {/* Pop-in Topping Badges around the dish rim */}
          {toppingObjects.length > 0 && (
            <div className="absolute -top-1 inset-x-0 flex flex-wrap justify-center gap-0.5 pointer-events-none">
              {toppingObjects.slice(0, 7).map((t) => (
                <span
                  key={t.id}
                  className="animate-topping-pop inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#fffaf2]/95 border-[1.5px] border-[#5c3d2e] text-[12px] shadow-sm"
                >
                  {t.emoji}
                </span>
              ))}
            </div>
          )}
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
