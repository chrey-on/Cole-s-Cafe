import React from 'react';
import { CATEGORIES, DISHES, type CategoryId, type MenuDish } from '../data/menu';
import type { MoodId } from '../data/notes';

interface GameTrayProps {
  step: 1 | 2 | 3;
  category: CategoryId;
  selectedDish: MenuDish;
  progress: number;
  selectedToppings: string[];
  finishedStep: boolean;
  mood: MoodId;
  onSelectCategory: (cat: CategoryId) => void;
  onSelectDish: (dishId: string) => void;
  onStartMaking: () => void;
  onStartHold: () => void;
  onStopHold: () => void;
  onTapProgress: () => void;
  onToggleTopping: (toppingId: string) => void;
  onSwirl: () => void;
  onServe: () => void;
}

export const GameTray: React.FC<GameTrayProps> = ({
  step,
  category,
  selectedDish,
  progress,
  selectedToppings,
  finishedStep,
  mood,
  onSelectCategory,
  onSelectDish,
  onStartMaking,
  onStartHold,
  onStopHold,
  onTapProgress,
  onToggleTopping,
  onSwirl,
  onServe
}) => {
  const categoryDishes = DISHES.filter((d) => d.category === category);

  return (
    <section
      data-testid="game-tray"
      className="h-[200px] bg-[#c89262] border-t-[3px] border-[#5c3d2e] p-2.5 flex flex-col justify-between shrink-0 z-20"
    >
      {step === 1 ? (
        <div className="flex flex-col justify-between h-full">
          {/* 4 Category Tabs */}
          <div className="grid grid-cols-4 gap-1">
            {CATEGORIES.map((c) => {
              const active = c.id === category;
              return (
                <button
                  key={c.id}
                  type="button"
                  data-testid={`tab-${c.id}`}
                  onClick={() => onSelectCategory(c.id)}
                  className={`py-1 rounded-lg border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer transition-all ${
                    active
                      ? 'bg-[#fde68a] text-[#4a3222] border-b-[3px] shadow-sm'
                      : 'bg-[#fffaf2] text-[#785134] hover:bg-[#fef3c7]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          {/* 2x2 Dish Grid */}
          <div className="grid grid-cols-2 gap-1.5 my-1">
            {categoryDishes.map((d) => {
              const selected = d.id === selectedDish.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`dish-btn-${d.id}`}
                  onClick={() => onSelectDish(d.id)}
                  className={`h-[44px] px-1.5 rounded-xl border-2 border-[#5c3d2e] flex items-center gap-1.5 text-left cursor-pointer transition-all ${
                    selected
                      ? 'bg-[#fef3c7] border-b-[3px] ring-1 ring-[#f59e0b]'
                      : 'bg-[#fffaf2] hover:bg-[#fff8ee]'
                  }`}
                >
                  <img
                    src={d.sprite}
                    alt=""
                    className="w-7 h-7 object-contain shrink-0"
                  />
                  <span className="text-[12px] font-bold text-[#4a3222] leading-tight line-clamp-2">
                    {d.name}
                  </span>
                </button>
              );
            })}

            {category === 'fruit' && (
              <div className="h-[44px] px-2 rounded-xl border-2 border-dashed border-[#5c3d2e] bg-[#fffaf2]/85 flex items-center justify-center text-[12px] font-semibold text-[#785134] text-center">
                All 7 favorite fruits!
              </div>
            )}
          </div>

          {/* Chunky 3D Start Button */}
          <button
            type="button"
            data-testid="btn-start-making"
            onClick={onStartMaking}
            className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[#4a3222] text-[14px] font-bold active:border-b-2 active:translate-y-[2px] cursor-pointer transition-all"
          >
            Start Making!
          </button>
        </div>
      ) : (
        <div className="flex flex-col justify-between h-full">
          {/* Hold Progress Card */}
          <div className="bg-[#fffaf2] border-2 border-[#5c3d2e] rounded-xl p-1.5 space-y-1">
            <div className="flex items-center justify-between text-[12px] px-0.5">
              <span className="font-bold text-[#4a3222]">{selectedDish.actionLabel}</span>
              <span data-testid="progress-readout" className="font-bold tabular-nums text-[#785134]">
                {progress}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#f3e5d0] border border-[#5c3d2e] overflow-hidden">
              <div
                className="h-full bg-[#f59e0b] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                data-testid="btn-hold-action"
                onPointerDown={(e) => {
                  e.preventDefault();
                  onStartHold();
                }}
                onPointerUp={onStopHold}
                onPointerLeave={onStopHold}
                onPointerCancel={onStopHold}
                className="flex-1 py-1 rounded-lg border-2 border-[#5c3d2e] border-b-[3px] bg-[#fde68a] text-[12px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[1px] cursor-pointer select-none"
              >
                {mood === 'overthinking' ? 'Hold · 4s Breath' : `Hold: ${selectedDish.actionLabel}`}
              </button>
              <button
                type="button"
                data-testid="btn-tap-25"
                onClick={onTapProgress}
                className="px-2.5 py-1 rounded-lg border-2 border-[#5c3d2e] border-b-[3px] bg-[#fef3c7] text-[12px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[1px] cursor-pointer"
              >
                +25%
              </button>
            </div>
          </div>

          {/* Toppings Pills */}
          <div
            className={
              selectedDish.toppings.length > 4
                ? 'flex flex-wrap justify-center gap-1 my-0.5'
                : 'grid grid-cols-2 gap-1 my-1'
            }
          >
            {selectedDish.toppings.map((t) => {
              const active = selectedToppings.includes(t.id);
              const isCompact = selectedDish.toppings.length > 4;
              return (
                <button
                  key={t.id}
                  type="button"
                  data-testid={`topping-${t.id}`}
                  onClick={() => onToggleTopping(t.id)}
                  className={`${
                    isCompact
                      ? 'px-1.5 py-0.5 rounded-lg border-2 border-[#5c3d2e] text-[11px] font-bold leading-tight whitespace-nowrap cursor-pointer transition-all'
                      : 'py-1 px-1.5 rounded-lg border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer truncate transition-all'
                  } ${
                    active
                      ? 'bg-[#fde68a] text-[#4a3222]'
                      : 'bg-[#fffaf2] text-[#785134] hover:bg-[#fef3c7]'
                  }`}
                >
                  {active ? `✓ ${t.label}` : `${t.emoji} ${t.label}`}
                </button>
              );
            })}
          </div>

          {/* Swirl & Serve Row */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-testid="btn-swirl"
              onClick={onSwirl}
              className="flex-1 py-1.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fffaf2] text-[12px] font-bold text-[#4a3222] active:border-b-2 active:translate-y-[2px] cursor-pointer"
            >
              {finishedStep ? `${selectedDish.finishLabel} ✓` : selectedDish.finishLabel}
            </button>
            <button
              type="button"
              data-testid="btn-serve"
              disabled={progress < 50}
              onClick={onServe}
              className="font-display flex-1 py-1.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#86efac] text-[13px] font-bold text-[#14532d] disabled:opacity-45 disabled:cursor-not-allowed active:border-b-2 active:translate-y-[2px] cursor-pointer"
            >
              Serve ★
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
