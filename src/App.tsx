import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine, type AmbienceId } from './audio/soundEngine';
import { CafeScene, type WorryCloud } from './components/CafeScene';
import type { VfxBurstEvent } from './components/CafeVfxCanvas';
import {
  AudioDrawer,
  DogsMoodDrawer,
  NotebookDrawer,
  PolaroidModal,
  type KeepsakeEntry
} from './components/Drawers';
import { GameTray } from './components/GameTray';
import { ReceiptModal } from './components/ReceiptModal';
import { TopHud } from './components/TopHud';
import { WelcomeIntro } from './components/WelcomeIntro';
import { DOGS, type DogId } from './data/dogs';
import { HATS, type HatId } from './data/hats';
import { DISHES, type CategoryId } from './data/menu';
import {
  GOLDEN_VOUCHERS,
  MOOD_NOTES,
  WORRY_CLOUD_LABELS,
  WORRY_POP_REASSURANCES,
  type MoodId
} from './data/notes';
import type { ColePhoto } from './data/photos';

const STATE_KEY = 'coles_cafe_save_v1';

interface SavedProgress {
  stars: number;
  orderCount: number;
  dog: DogId;
  hat: HatId;
  mood: MoodId;
  keepsakes: KeepsakeEntry[];
}

function getInitialAmbience(): AmbienceId {
  const hr = new Date().getHours();
  if (hr >= 6 && hr < 16) return 'morning';
  if (hr >= 16 && hr < 19) return 'golden';
  return 'night';
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) {
      return { stars: 0, orderCount: 0, dog: 'golden', hat: 'chef', mood: 'longday', keepsakes: [] };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      orderCount: typeof parsed.orderCount === 'number' ? parsed.orderCount : 0,
      dog: parsed.dog && DOGS[parsed.dog] ? parsed.dog : 'golden',
      hat: parsed.hat && HATS.some((h) => h.id === parsed.hat) ? parsed.hat : 'chef',
      mood: parsed.mood && MOOD_NOTES[parsed.mood] ? parsed.mood : 'longday',
      keepsakes: Array.isArray(parsed.keepsakes) ? parsed.keepsakes : []
    };
  } catch {
    return { stars: 0, orderCount: 0, dog: 'golden', hat: 'chef', mood: 'longday', keepsakes: [] };
  }
}

const CLOUD_POSITIONS: { xPct: number; yPct: number }[] = [
  { xPct: 34, yPct: 24 },
  { xPct: 68, yPct: 50 },
  { xPct: 38, yPct: 78 }
];

function createWorryBatch(seedOffset = 0): WorryCloud[] {
  return CLOUD_POSITIONS.map((pos, idx) => {
    const label = WORRY_CLOUD_LABELS[(seedOffset + idx * 3) % WORRY_CLOUD_LABELS.length];
    return {
      id: `${Date.now()}-${seedOffset}-${idx}`,
      label,
      xPct: pos.xPct,
      yPct: pos.yPct
    };
  });
}

export const App: React.FC = () => {
  const initial = useRef(loadSavedProgress()).current;

  const [ambience, setAmbience] = useState<AmbienceId>(getInitialAmbience);
  const [stars, setStars] = useState<number>(initial.stars);
  const [orderCount, setOrderCount] = useState<number>(initial.orderCount);
  const [activeDogId, setActiveDogId] = useState<DogId>(initial.dog);
  const [activeHatId, setActiveHatId] = useState<HatId>(initial.hat);
  const [activeMood, setActiveMood] = useState<MoodId>(initial.mood);
  const [keepsakes, setKeepsakes] = useState<KeepsakeEntry[]>(initial.keepsakes);

  const [category, setCategory] = useState<CategoryId>('bakery');
  const [selectedDishId, setSelectedDishId] = useState<string>('cinnamon');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState<number>(0);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [finishedStep, setFinishedStep] = useState<boolean>(false);
  const [isHolding, setIsHolding] = useState<boolean>(false);

  const [noteIdx, setNoteIdx] = useState<number>(0);
  const [isGolden, setIsGolden] = useState<boolean>(false);
  const [unlockedHatName, setUnlockedHatName] = useState<string | null>(null);

  const [petBounceKey, setPetBounceKey] = useState<number>(0);
  const [jiggleKey, setJiggleKey] = useState<number>(0);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const [vfxBurst, setVfxBurst] = useState<VfxBurstEvent | null>(null);

  const [worryClouds, setWorryClouds] = useState<WorryCloud[]>(() => createWorryBatch(0));
  const [worryPopCount, setWorryPopCount] = useState<number>(0);
  const [zoomedPolaroid, setZoomedPolaroid] = useState<ColePhoto | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const [drawer, setDrawer] = useState<'none' | 'dogs' | 'audio' | 'notebook'>('none');
  const [audioPrefs, setAudioPrefs] = useState(() => soundEngine.getPrefs());

  const holdTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const burstIdRef = useRef<number>(0);

  const selectedDish = DISHES.find((d) => d.id === selectedDishId) || DISHES[0];
  const activeDog = DOGS[activeDogId];

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        stars,
        orderCount,
        dog: activeDogId,
        hat: activeHatId,
        mood: activeMood,
        keepsakes
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
    } catch {}
  }, [stars, orderCount, activeDogId, activeHatId, activeMood, keepsakes]);

  useEffect(() => {
    soundEngine.tryAutoStart();
  }, []);

  useEffect(() => {
    soundEngine.setAmbience(ambience);
  }, [ambience]);

  useEffect(() => {
    (window as unknown as Record<string, unknown>).__COLES_CAFE_DIAG__ = () => ({
      audio: soundEngine.getState(),
      prefs: soundEngine.getPrefs(),
      stars,
      orderCount,
      step
    });
  }, [stars, orderCount, step, audioPrefs]);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current !== null) clearInterval(holdTimerRef.current);
      if (speechTimerRef.current !== null) clearTimeout(speechTimerRef.current);
    };
  }, []);

  const triggerBurst = useCallback(
    (type: VfxBurstEvent['type'], color?: string, x?: number, y?: number) => {
      burstIdRef.current += 1;
      setVfxBurst({ id: burstIdRef.current, type, color, x, y });
    },
    []
  );

  const showDogSpeech = useCallback((line: string) => {
    setSpeechText(line);
    if (speechTimerRef.current !== null) clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => {
      setSpeechText(null);
    }, 2400);
  }, []);

  const stopHold = useCallback(() => {
    if (holdTimerRef.current !== null) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsHolding(false);
  }, []);

  const startHold = useCallback(() => {
    soundEngine.unlock();
    stopHold();
    setIsHolding(true);

    const stepAmount = 6;
    const applyStep = () => {
      setProgress((prev) => {
        const next = Math.min(100, prev + stepAmount);
        if (next !== prev) {
          soundEngine.playSfx(selectedDish.prepStyle === 'warm' ? 'warm' : 'pour', next);
        }
        if (next >= 100) {
          stopHold();
        }
        return next;
      });
    };

    applyStep();
    holdTimerRef.current = window.setInterval(applyStep, 100);
  }, [selectedDish.prepStyle, stopHold]);

  const handleEnterCafe = () => {
    soundEngine.unlockAndEnter();
    setShowIntro(false);
    if (activeMood === 'overthinking') {
      setWorryClouds(createWorryBatch(worryPopCount));
    }
    setPetBounceKey((k) => k + 1);
    showDogSpeech('Welcome back, Cole!');
  };

  const handleCycleAmbience = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setAmbience((prev) => (prev === 'morning' ? 'golden' : prev === 'golden' ? 'night' : 'morning'));
  };

  const handlePetDog = () => {
    soundEngine.unlock();
    soundEngine.playSfx('pet');
    setPetBounceKey((k) => k + 1);
    triggerBurst('pet');
    const line = activeDog.lines[Math.floor(Math.random() * activeDog.lines.length)];
    showDogSpeech(line);
  };

  const handlePopWorryCloud = (cloud: WorryCloud, sceneX: number, sceneY: number) => {
    soundEngine.unlock();
    soundEngine.playSfx('topping');
    triggerBurst('worryPop', '#fde047', sceneX, sceneY);
    setPetBounceKey((k) => k + 1);

    const nextCount = worryPopCount + 1;
    setWorryPopCount(nextCount);
    const reassurance = WORRY_POP_REASSURANCES[(nextCount - 1) % WORRY_POP_REASSURANCES.length];
    showDogSpeech(reassurance);

    setWorryClouds((prev) => {
      const remaining = prev.filter((c) => c.id !== cloud.id);
      return remaining.length > 0 ? remaining : createWorryBatch(nextCount);
    });
  };

  const handleSelectCategory = (cat: CategoryId) => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setCategory(cat);
    const first = DISHES.find((d) => d.category === cat);
    if (first) setSelectedDishId(first.id);
  };

  const handleSelectDish = (dishId: string) => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setSelectedDishId(dishId);
  };

  const handleStartMaking = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setProgress(0);
    setSelectedToppings([]);
    setFinishedStep(false);
    setStep(2);
    setPetBounceKey((k) => k + 1);
  };

  const handleTapProgress = () => {
    soundEngine.unlock();
    stopHold();
    setProgress((prev) => {
      const next = Math.min(100, prev + 25);
      soundEngine.playSfx(selectedDish.prepStyle === 'warm' ? 'warm' : 'pour', next);
      return next;
    });
  };

  const handleToggleTopping = (toppingId: string) => {
    soundEngine.unlock();
    soundEngine.playSfx('topping');
    const toppingObj = selectedDish.toppings.find((t) => t.id === toppingId);
    setSelectedToppings((prev) => {
      const exists = prev.includes(toppingId);
      if (!exists) {
        triggerBurst('topping', toppingObj?.color);
        setPetBounceKey((k) => k + 1);
      }
      return exists ? prev.filter((id) => id !== toppingId) : [...prev, toppingId];
    });
  };

  const handleSwirl = () => {
    soundEngine.unlock();
    soundEngine.playSfx('swirl');
    setFinishedStep(true);
    setJiggleKey((k) => k + 1);
    triggerBurst('swirl');
  };

  const getActiveNote = (goldenFlag: boolean, count: number, idx: number, mood: MoodId): string => {
    if (goldenFlag) {
      return GOLDEN_VOUCHERS[(count - 1) % GOLDEN_VOUCHERS.length];
    }
    const pool = MOOD_NOTES[mood];
    return pool[idx % pool.length];
  };

  const addKeepsakeIfNew = (noteText: string, goldenFlag: boolean) => {
    setKeepsakes((prev) => {
      if (prev.some((k) => k.note === noteText)) return prev;
      const entry: KeepsakeEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        dishName: selectedDish.name,
        dogName: activeDog.name,
        note: noteText,
        isGolden: goldenFlag,
        starred: goldenFlag,
        dateLabel: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
      };
      return [...prev, entry];
    });
  };

  const handleServe = () => {
    soundEngine.unlock();
    stopHold();

    const nextOrder = orderCount + 1;
    const nextStars = stars + 1;
    const golden = nextOrder === 1 || nextOrder % 5 === 0;
    const nextIdx = (nextOrder - 1) % MOOD_NOTES[activeMood].length;

    const prevUnlocked = HATS.filter((h) => stars >= h.reqStars).length;
    const nowUnlockedList = HATS.filter((h) => nextStars >= h.reqStars);
    const newlyUnlocked =
      nowUnlockedList.length > prevUnlocked ? nowUnlockedList[nowUnlockedList.length - 1].name : null;

    const noteText = getActiveNote(golden, nextOrder, nextIdx, activeMood);

    setOrderCount(nextOrder);
    setStars(nextStars);
    setIsGolden(golden);
    setNoteIdx(nextIdx);
    setUnlockedHatName(newlyUnlocked);
    setStep(3);

    addKeepsakeIfNew(noteText, golden);
    soundEngine.playSfx(golden ? 'golden' : 'serve');
    triggerBurst(golden ? 'golden' : 'serve');
    setPetBounceKey((k) => k + 1);
    showDogSpeech(golden ? 'A Golden Ticket!' : 'Enjoy, Cole!');
  };

  const handleNewNote = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    const nextIdx = (noteIdx + 1) % MOOD_NOTES[activeMood].length;
    setIsGolden(false);
    setNoteIdx(nextIdx);
    const noteText = getActiveNote(false, orderCount, nextIdx, activeMood);
    addKeepsakeIfNew(noteText, false);
  };

  const handleNewTreat = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    stopHold();
    setStep(1);
    setProgress(0);
    setSelectedToppings([]);
    setFinishedStep(false);
    setUnlockedHatName(null);
  };

  const currentNote = getActiveNote(isGolden, orderCount, noteIdx, activeMood);
  const soundMuted = !audioPrefs.bgmEnabled && !audioPrefs.sfxEnabled;

  return (
    <main className="min-h-full w-full flex items-center justify-center bg-[#f3e5d0] sm:p-4">
      {/* 320 x 550 Cozy Handheld Frame */}
      <div
        data-testid="app-frame"
        className="w-[320px] h-[550px] bg-[#fdf6ec] sm:rounded-[26px] sm:border-[3px] sm:border-[#5c3d2e] sm:shadow-[0_14px_34px_rgba(74,50,34,0.2)] overflow-hidden flex flex-col relative"
      >
        <TopHud
          stars={stars}
          ambience={ambience}
          soundMuted={soundMuted}
          onCycleAmbience={handleCycleAmbience}
          onOpenDogsDrawer={() => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setDrawer('dogs');
          }}
          onOpenAudioDrawer={() => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setDrawer('audio');
          }}
          onOpenNotebook={() => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setDrawer('notebook');
          }}
        />

        <CafeScene
          ambience={ambience}
          mood={activeMood}
          dog={activeDog}
          hatId={activeHatId}
          dish={selectedDish}
          step={step}
          progress={progress}
          selectedToppings={selectedToppings}
          stars={stars}
          isHolding={isHolding}
          petBounceKey={petBounceKey}
          jiggleKey={jiggleKey}
          speechText={speechText}
          vfxBurst={vfxBurst}
          worryClouds={worryClouds}
          onPetDog={handlePetDog}
          onPopWorryCloud={handlePopWorryCloud}
          onOpenPolaroid={(photo) => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setZoomedPolaroid(photo);
          }}
        />

        <GameTray
          step={step}
          category={category}
          selectedDish={selectedDish}
          progress={progress}
          selectedToppings={selectedToppings}
          finishedStep={finishedStep}
          onSelectCategory={handleSelectCategory}
          onSelectDish={handleSelectDish}
          onStartMaking={handleStartMaking}
          onStartHold={startHold}
          onStopHold={stopHold}
          onTapProgress={handleTapProgress}
          onToggleTopping={handleToggleTopping}
          onSwirl={handleSwirl}
          onServe={handleServe}
        />

        {step === 3 && (
          <ReceiptModal
            dish={selectedDish}
            dog={activeDog}
            selectedToppings={selectedToppings}
            note={currentNote}
            orderNumber={orderCount}
            isGolden={isGolden}
            unlockedHatName={unlockedHatName}
            onNewNote={handleNewNote}
            onNewTreat={handleNewTreat}
            onSaveSound={() => soundEngine.playSfx('shutter')}
          />
        )}

        {drawer === 'dogs' && (
          <DogsMoodDrawer
            activeDog={activeDogId}
            activeHat={activeHatId}
            activeMood={activeMood}
            stars={stars}
            onSelectDog={(id) => {
              soundEngine.playSfx('pet');
              setActiveDogId(id);
              setPetBounceKey((k) => k + 1);
            }}
            onSelectHat={(id) => {
              soundEngine.playSfx('topping');
              setActiveHatId(id);
            }}
            onSelectMood={(id) => {
              soundEngine.playSfx('tap');
              setActiveMood(id);
              if (id === 'overthinking') {
                setWorryClouds(createWorryBatch(worryPopCount));
              }
            }}
            onClose={() => {
              soundEngine.playSfx('tap');
              setDrawer('none');
            }}
          />
        )}

        {drawer === 'audio' && (
          <AudioDrawer
            bgmEnabled={audioPrefs.bgmEnabled}
            sfxEnabled={audioPrefs.sfxEnabled}
            bgmVolume={audioPrefs.bgmVolume}
            sfxVolume={audioPrefs.sfxVolume}
            onToggleBgm={() => {
              const next = soundEngine.updatePrefs({ bgmEnabled: !audioPrefs.bgmEnabled });
              setAudioPrefs(next);
            }}
            onToggleSfx={() => {
              const next = soundEngine.updatePrefs({ sfxEnabled: !audioPrefs.sfxEnabled });
              setAudioPrefs(next);
              if (next.sfxEnabled) soundEngine.playSfx('tap');
            }}
            onChangeBgmVol={(v) => setAudioPrefs(soundEngine.updatePrefs({ bgmVolume: v }))}
            onChangeSfxVol={(v) => setAudioPrefs(soundEngine.updatePrefs({ sfxVolume: v }))}
            onClose={() => {
              soundEngine.playSfx('tap');
              setDrawer('none');
            }}
          />
        )}

        {drawer === 'notebook' && (
          <NotebookDrawer
            entries={keepsakes}
            onToggleStar={(id) => {
              soundEngine.playSfx('tap');
              setKeepsakes((prev) => prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e)));
            }}
            onClose={() => {
              soundEngine.playSfx('tap');
              setDrawer('none');
            }}
          />
        )}

        {zoomedPolaroid && (
          <PolaroidModal
            photo={zoomedPolaroid}
            onClose={() => {
              soundEngine.playSfx('tap');
              setZoomedPolaroid(null);
            }}
          />
        )}

        {showIntro && (
          <WelcomeIntro
            activeMood={activeMood}
            onSelectMood={(id) => {
              soundEngine.unlock();
              soundEngine.playSfx('tap');
              setActiveMood(id);
            }}
            onEnter={handleEnterCafe}
          />
        )}
      </div>
    </main>
  );
};
