import React from 'react';
import { CATEGORIES, DISHES, type CategoryId, type MenuDish } from '../data/menu';
import { FoodToppingSvg } from './FoodToppingSvg';

interface GameTrayProps {
  step: 1 | 2 | 3;
  category: CategoryId;
  selectedDish: MenuDish;
  progress: number;
  selectedToppings: string[];
  finishedStep: boolean;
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
          {/* 6 Scrollable Category Tabs */}
          <div className="flex gap-1 overflow-x-auto pb-0.5 cozy-scroll shrink-0">
            {CATEGORIES.map((c) => {
              const active = c.id === category;
              return (
                <button
                  key={c.id}
                  type="button"
                  data-testid={`tab-${c.id}`}
                  onClick={() => onSelectCategory(c.id)}
                  className={`px-2 py-1 rounded-lg border-2 border-[#5c3d2e] text-[11.5px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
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

          {/* Scrollable 2-Column Dish Grid */}
          <div className="grid grid-cols-2 gap-1.5 my-1 max-h-[94px] overflow-y-auto cozy-scroll pr-0.5">
            {categoryDishes.map((d) => {
              const selected = d.id === selectedDish.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  data-testid={`dish-btn-${d.id}`}
                  onClick={() => onSelectDish(d.id)}
                  className={`h-[43px] px-1.5 rounded-xl border-2 border-[#5c3d2e] flex items-center gap-1.5 text-left cursor-pointer transition-all ${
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
                  <span className="text-[11.5px] font-bold text-[#4a3222] leading-tight line-clamp-2">
                    {d.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Chunky 3D Start Button */}
          <button
            type="button"
            data-testid="btn-start-making"
            onClick={onStartMaking}
            className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[#4a3222] text-[14px] font-bold active:border-b-2 active:translate-y-[2px] cursor-pointer transition-all shrink-0"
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
                {`Hold: ${selectedDish.actionLabel}`}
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

          {/* Toppings Pills with Real Illustrated Mini Food Icons */}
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
                  className={`inline-flex items-center gap-1 ${
                    isCompact
                      ? 'px-1.5 py-0.5 rounded-lg border-2 border-[#5c3d2e] text-[11px] font-bold leading-tight whitespace-nowrap cursor-pointer transition-all'
                      : 'py-0.5 px-1.5 rounded-lg border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer truncate transition-all'
                  } ${
                    active
                      ? 'bg-[#fde68a] text-[#4a3222]'
                      : 'bg-[#fffaf2] text-[#785134] hover:bg-[#fef3c7]'
                  }`}
                >
                  <FoodToppingSvg kind={t.visualKind} className="w-4 h-4 shrink-0" />
                  <span className="truncate">{active ? `✓ ${t.label}` : t.label}</span>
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
