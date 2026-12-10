import React from 'react';
import { DOG_LIST } from '../data/dogs';
import { MOODS, type MoodId } from '../data/notes';

interface WelcomeIntroProps {
  activeMood: MoodId;
  onSelectMood: (id: MoodId) => void;
  onEnter: () => void;
}

function getGreeting(): { title: string; sub: string } {
  const hr = new Date().getHours();
  if (hr >= 5 && hr < 12) {
    return {
      title: 'Good morning, baby — kain ka na!',
      sub: 'Ian, Nailong & the pups saved you a warm spot.'
    };
  }
  if (hr >= 12 && hr < 18) {
    return {
      title: 'Good afternoon, Cole!',
      sub: 'Ian & Nailong are ready whenever you need a pause.'
    };
  }
  if (hr >= 18 && hr < 23) {
    return {
      title: 'Good evening, baby — pahinga ka na.',
      sub: 'Warm treats, street snacks & gentle notes await.'
    };
  }
  return {
    title: 'Late-night comfort is open, baby.',
    sub: 'Quiet lights, cozy treats, zero stress.'
  };
}

export const WelcomeIntro: React.FC<WelcomeIntroProps> = ({
  activeMood,
  onSelectMood,
  onEnter
}) => {
  const greeting = getGreeting();

  return (
    <div
      data-testid="welcome-intro"
      className="absolute inset-0 z-50 flex flex-col justify-between bg-[#fdf6ec] overflow-hidden select-none"
    >
      {/* Subtle Cafe Backdrop Wash */}
      <img
        src="./assets/cafe-bg.png"
        alt=""
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover opacity-20 blur-[1px] pointer-events-none"
      />

      {/* Striped Cafe Awning */}
      <div className="relative z-10 h-[16px] w-full flex border-b-2 border-[#5c3d2e] shrink-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 ${i % 2 === 0 ? 'bg-[#f87171]' : 'bg-[#fffaf2]'}`}
          />
        ))}
      </div>

      {/* Center Welcome Content */}
      <div className="relative z-10 flex-1 px-4 py-2.5 flex flex-col items-center justify-between">
        {/* Crest & Greeting */}
        <div className="text-center space-y-1">
          <span className="font-display inline-block px-3 py-0.5 rounded-full bg-[#fffaf2] border-2 border-[#5c3d2e] shadow-[0_2px_0_#d8be9e] text-[15px] font-bold text-[#4a3222]">
            Cole&apos;s Cafe
          </span>
          <h1 className="font-display text-[15px] font-bold text-[#4a3222] leading-snug pt-0.5">
            {greeting.title}
          </h1>
          <p className="text-[12px] text-[#785134] leading-tight">{greeting.sub}</p>
        </div>

        {/* Framed Polaroid + 3 Waving Dog Baristas */}
        <div className="flex flex-col items-center gap-1.5 w-full">
          <div
            style={{ transform: 'rotate(-3deg)' }}
            className="relative w-[84px] h-[90px] p-1.5 pb-3.5 bg-[#fffaf2] border-2 border-[#5c3d2e] rounded-md shadow-[0_3px_8px_rgba(74,50,34,0.22)]"
          >
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#fb7185] border border-[#5c3d2e]" />
            <img
              src="./assets/cole-3.jpg"
              alt="Cole"
              className="w-full h-full object-cover rounded-[2px]"
            />
          </div>

          <div className="flex items-end justify-center gap-1.5">
            {DOG_LIST.map((dog, idx) => (
              <img
                key={dog.id}
                src={dog.sprite}
                alt={dog.name}
                style={{ animationDelay: `${idx * 0.2}s` }}
                className="animate-float-idle w-[52px] h-[52px] object-contain drop-shadow-[0_2px_3px_rgba(74,50,34,0.22)]"
              />
            ))}
          </div>
        </div>

        {/* Optional 1-Tap Mood Selector */}
        <div className="w-full space-y-1">
          <div className="text-[11.5px] font-bold text-[#785134] text-center">
            How are you feeling right now?
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {MOODS.map((m) => {
              const selected = m.id === activeMood;
              return (
                <button
                  key={m.id}
                  type="button"
                  data-testid={`intro-mood-${m.id}`}
                  onClick={() => onSelectMood(m.id)}
                  className={`py-1.5 px-2 rounded-xl border-2 border-[#5c3d2e] text-[12px] font-bold cursor-pointer transition-all truncate ${
                    selected
                      ? 'bg-[#fde68a] text-[#4a3222] border-b-[3px]'
                      : 'bg-[#fffaf2] text-[#785134] hover:bg-[#fef3c7]'
                  }`}
                >
                  {m.emoji} {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Enter Button */}
        <div className="w-full space-y-1 pt-0.5">
          <button
            type="button"
            data-testid="btn-enter-cafe"
            onClick={onEnter}
            className="font-display w-full py-2.5 rounded-xl border-2 border-[#5c3d2e] border-b-[4px] bg-[#fde68a] text-[#4a3222] text-[15px] font-bold active:border-b-2 active:translate-y-[2px] cursor-pointer transition-all shadow-sm"
          >
            Open Cole&apos;s Cafe
          </button>
          <div className="text-[11px] font-semibold text-[#785134] text-center">
            Turn up your volume for cozy cafe music
          </div>
        </div>
      </div>
    </div>
  );
};
