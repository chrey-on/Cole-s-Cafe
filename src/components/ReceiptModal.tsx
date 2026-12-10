import React, { useState } from 'react';
import { Download, RefreshCw, Sparkles } from 'lucide-react';
import type { DogBarista } from '../data/dogs';
import type { MenuDish } from '../data/menu';
import { exportReceiptPng } from '../utils/exportReceipt';

interface ReceiptModalProps {
  dish: MenuDish;
  dog: DogBarista;
  selectedToppings: string[];
  note: string;
  orderNumber: number;
  isGolden: boolean;
  cravingMatched: boolean;
  starsEarned: number;
  unlockedHatName: string | null;
  unlockedDecorName: string | null;
  onNewNote: () => void;
  onNewTreat: () => void;
  onSaveSound: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({
  dish,
  dog,
  selectedToppings,
  note,
  orderNumber,
  isGolden,
  cravingMatched,
  starsEarned,
  unlockedHatName,
  unlockedDecorName,
  onNewNote,
  onNewTreat,
  onSaveSound
}) => {
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'done'>('idle');

  const chosenLabels = dish.toppings
    .filter((t) => selectedToppings.includes(t.id))
    .map((t) => t.label);
  const toppingsText = chosenLabels.length > 0 ? chosenLabels.join(', ') : 'Simple & cozy';

  const handleSave = async () => {
    if (saveState === 'saving') return;
    setSaveState('saving');
    onSaveSound();
    try {
      await exportReceiptPng({
        dish,
        dog,
        toppingsText,
        note,
        orderNumber,
        isGolden
      });
      setSaveState('done');
    } catch {
      setSaveState('idle');
    }
  };

  return (
    <div
      data-testid="receipt-modal"
      className="absolute inset-0 z-40 bg-[#4a3222]/35 backdrop-blur-[1px] p-3 flex items-center justify-center"
    >
      <div
        className={`animate-slide-up w-full h-full max-h-[500px] rounded-2xl border-[3px] p-3.5 flex flex-col justify-between shadow-xl ${
          isGolden ? 'border-[#d97706] bg-[#fffbeb]' : 'border-[#5c3d2e] bg-[#fffaf2]'
        }`}
      >
        <div className="space-y-2.5 overflow-y-auto cozy-scroll pr-0.5">
          {/* Receipt Header */}
          <div className="flex items-center justify-between border-b-2 border-dashed border-[#d6bfa3] pb-2">
            <div>
              <div className="font-display text-[15px] font-bold text-[#4a3222]">Cole&apos;s Cafe</div>
              <div
                data-testid="receipt-badge"
                className={`text-[12px] font-bold ${isGolden ? 'text-[#b45309]' : 'text-[#785134]'}`}
              >
                {isGolden ? '★ GOLDEN TICKET ★' : `Comfort Receipt #${String(orderNumber).padStart(2, '0')}`}
              </div>
            </div>
            <span
              data-testid="receipt-stars-earned"
              className={`font-display px-2 py-0.5 rounded-full border-2 border-[#5c3d2e] text-[12px] font-bold text-[#4a3222] ${
                cravingMatched ? 'bg-[#fecdd3]' : 'bg-[#fde68a]'
              }`}
            >
              +{starsEarned} ★{cravingMatched ? ' Craving!' : ''}
            </span>
          </div>

          {/* Mini Polaroid Preview */}
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-[#f6e6cf]/60 border-2 border-[#e7d3b8]">
            <img src={dish.sprite} alt={dish.name} className="w-14 h-14 object-contain shrink-0" />
            <div className="min-w-0">
              <div className="font-display text-[14px] font-bold text-[#4a3222] truncate">{dish.name}</div>
              <div className="text-[12px] font-semibold text-[#785134] truncate">
                By {dog.name} ({dog.breed})
              </div>
              <div className="text-[12px] text-[#785134] truncate">{toppingsText}</div>
            </div>
          </div>

          {unlockedHatName && (
            <div
              data-testid="hat-unlock-banner"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#dcfce7] border-2 border-[#5c3d2e] text-[12px] font-bold text-[#166534]"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Unlocked Hat: {unlockedHatName}!</span>
            </div>
          )}

          {unlockedDecorName && (
            <div
              data-testid="decor-unlock-banner"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#fef3c7] border-2 border-[#5c3d2e] text-[12px] font-bold text-[#92400e]"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Unlocked Decor: {unlockedDecorName}!</span>
            </div>
          )}

          {/* Comfort Note */}
          <div
            data-testid="receipt-note"
            className={`p-3 rounded-xl border-2 text-[13px] leading-relaxed italic text-[#4a3222] ${
              isGolden ? 'bg-[#fef3c7] border-[#f59e0b]' : 'bg-[#fdf6ec] border-[#e7d3b8]'
            }`}
          >
            &ldquo;{note}&rdquo;
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-1.5 pt-2 shrink-0">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-testid="btn-save-png"
              onClick={handleSave}
              className="flex-1 py-2 px-2.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[12px] font-bold text-[#4a3222] flex items-center justify-center gap-1.5 active:border-b-2 active:translate-y-[2px] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span>{saveState === 'done' ? 'Saved PNG!' : saveState === 'saving' ? 'Saving...' : 'Save PNG'}</span>
            </button>
            <button
              type="button"
              data-testid="btn-new-note"
              onClick={onNewNote}
              className="py-2 px-2.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fffaf2] text-[12px] font-bold text-[#4a3222] flex items-center gap-1 active:border-b-2 active:translate-y-[2px] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.4} />
              <span>Note</span>
            </button>
          </div>
          <button
            type="button"
            data-testid="btn-new-treat"
            onClick={onNewTreat}
            className="font-display w-full py-2 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#86efac] text-[13px] font-bold text-[#14532d] active:border-b-2 active:translate-y-[2px] cursor-pointer"
          >
            Make Another Treat
          </button>
        </div>
      </div>
    </div>
  );
};
