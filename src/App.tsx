import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { soundEngine, type AmbienceId } from './audio/soundEngine';
import { voicePlayer, type VoicePlaybackState } from './audio/voicePlayer';
import { BreathingModal } from './components/BreathingModal';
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
import { pickNextCraving, type IanCraving } from './data/cravings';
import { CAFE_DECOR, type DecorId } from './data/decor';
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
import { COLE_PHOTOS, type ColePhoto } from './data/photos';
import { IAN_ACTIONS, type IanActionId } from './data/voices';

const STATE_KEY = 'coles_cafe_save_v1';
const CUSTOM_PHOTOS_KEY = 'coles_cafe_custom_photos_v1';

interface SavedProgress {
  stars: number;
  orderCount: number;
  dog: DogId;
  hat: HatId;
  mood: MoodId;
  keepsakes: KeepsakeEntry[];
  cookedDishIds: string[];
  disabledDecor: DecorId[];
  seenIanPrompt: boolean;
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
      return {
        stars: 0,
        orderCount: 0,
        dog: 'ian',
        hat: 'chef',
        mood: 'longday',
        keepsakes: [],
        cookedDishIds: [],
        disabledDecor: [],
        seenIanPrompt: true
      };
    }
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const validDog = parsed.dog && DOGS[parsed.dog] ? parsed.dog : 'ian';
    const validDecor = Array.isArray(parsed.disabledDecor)
      ? parsed.disabledDecor.filter((id): id is DecorId => CAFE_DECOR.some((d) => d.id === id))
      : [];
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      orderCount: typeof parsed.orderCount === 'number' ? parsed.orderCount : 0,
      dog: validDog,
      hat: parsed.hat && HATS.some((h) => h.id === parsed.hat) ? parsed.hat : 'chef',
      mood: parsed.mood && MOOD_NOTES[parsed.mood] ? parsed.mood : 'longday',
      keepsakes: Array.isArray(parsed.keepsakes) ? parsed.keepsakes : [],
      cookedDishIds: Array.isArray(parsed.cookedDishIds) ? parsed.cookedDishIds : [],
      disabledDecor: validDecor,
      seenIanPrompt: typeof parsed.seenIanPrompt === 'boolean' ? parsed.seenIanPrompt : validDog === 'ian'
    };
  } catch {
    return {
      stars: 0,
      orderCount: 0,
      dog: 'ian',
      hat: 'chef',
      mood: 'longday',
      keepsakes: [],
      cookedDishIds: [],
      disabledDecor: [],
      seenIanPrompt: true
    };
  }
}

function loadCustomPhotos(): Record<string, string> {
  try {
    const raw = localStorage.getItem(CUSTOM_PHOTOS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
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
  const [cookedDishIds, setCookedDishIds] = useState<string[]>(initial.cookedDishIds);
  const [disabledDecor, setDisabledDecor] = useState<DecorId[]>(initial.disabledDecor);
  const [seenIanPrompt, setSeenIanPrompt] = useState<boolean>(initial.seenIanPrompt);
  const [customPhotos, setCustomPhotos] = useState<Record<string, string>>(() => loadCustomPhotos());

  const [category, setCategory] = useState<CategoryId>('bakery');
  const [selectedDishId, setSelectedDishId] = useState<string>('cinnamon');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [progress, setProgress] = useState<number>(0);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [finishedStep, setFinishedStep] = useState<boolean>(false);
  const [isHolding, setIsHolding] = useState<boolean>(false);

  const [craving, setCraving] = useState<IanCraving>(() => pickNextCraving());
  const [cravingMatched, setCravingMatched] = useState<boolean>(false);
  const [starsEarned, setStarsEarned] = useState<number>(1);
  const [noteIdx, setNoteIdx] = useState<number>(0);
  const [isGolden, setIsGolden] = useState<boolean>(false);
  const [unlockedHatName, setUnlockedHatName] = useState<string | null>(null);
  const [unlockedDecorName, setUnlockedDecorName] = useState<string | null>(null);

  const [petBounceKey, setPetBounceKey] = useState<number>(0);
  const [ianActionId, setIanActionId] = useState<IanActionId | null>(null);
  const [ianActionClass, setIanActionClass] = useState<string | null>(null);
  const [voiceState, setVoiceState] = useState<VoicePlaybackState>(() => voicePlayer.getDiag());

  const [jiggleKey, setJiggleKey] = useState<number>(0);
  const [speechText, setSpeechText] = useState<string | null>(null);
  const [vfxBurst, setVfxBurst] = useState<VfxBurstEvent | null>(null);

  const [worryClouds, setWorryClouds] = useState<WorryCloud[]>(() => createWorryBatch(0));
  const [worryPopCount, setWorryPopCount] = useState<number>(0);
  const [zoomedPolaroidId, setZoomedPolaroidId] = useState<string | null>(null);
  const [showBreathing, setShowBreathing] = useState<boolean>(false);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const [drawer, setDrawer] = useState<'none' | 'dogs' | 'audio' | 'notebook'>('none');
  const [audioPrefs, setAudioPrefs] = useState(() => soundEngine.getPrefs());

  const holdTimerRef = useRef<number | null>(null);
  const speechTimerRef = useRef<number | null>(null);
  const burstIdRef = useRef<number>(0);
  const lastIanActionRef = useRef<IanActionId | null>(null);

  const selectedDish = DISHES.find((d) => d.id === selectedDishId) || DISHES[0];
  const activeDog = DOGS[activeDogId];

  const mergedPhotos: ColePhoto[] = useMemo(
    () =>
      COLE_PHOTOS.map((p) => ({
        ...p,
        src: customPhotos[p.id] || p.src
      })),
    [customPhotos]
  );

  const zoomedPolaroid = zoomedPolaroidId
    ? mergedPhotos.find((p) => p.id === zoomedPolaroidId) || null
    : null;

  const activeDecor = useMemo<DecorId[]>(
    () =>
      CAFE_DECOR.filter((d) => stars >= d.reqStars && !disabledDecor.includes(d.id)).map(
        (d) => d.id
      ),
    [stars, disabledDecor]
  );

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        stars,
        orderCount,
        dog: activeDogId,
        hat: activeHatId,
        mood: activeMood,
        keepsakes,
        cookedDishIds,
        disabledDecor,
        seenIanPrompt
      };
      localStorage.setItem(STATE_KEY, JSON.stringify(payload));
    } catch {}
  }, [
    stars,
    orderCount,
    activeDogId,
    activeHatId,
    activeMood,
    keepsakes,
    cookedDishIds,
    disabledDecor,
    seenIanPrompt
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_PHOTOS_KEY, JSON.stringify(customPhotos));
    } catch {}
  }, [customPhotos]);

  useEffect(() => {
    soundEngine.tryAutoStart();
    const unsub = voicePlayer.subscribe(setVoiceState);
    return () => {
      unsub();
      voicePlayer.stop();
    };
  }, []);

  useEffect(() => {
    soundEngine.setAmbience(ambience);
  }, [ambience]);

  useEffect(() => {
    (window as unknown as Record<string, unknown>).__COLES_CAFE_DIAG__ = () => ({
      audio: soundEngine.getState(),
      voice: voicePlayer.getDiag(),
      prefs: soundEngine.getPrefs(),
      stars,
      orderCount,
      step,
      cookedCount: cookedDishIds.length,
      totalDishes: DISHES.length,
      activeDogId,
      craving,
      unlockedDecor: activeDecor,
      ianAction: ianActionId
    });
  }, [
    stars,
    orderCount,
    step,
    audioPrefs,
    cookedDishIds.length,
    activeDogId,
    craving,
    activeDecor,
    ianActionId
  ]);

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

  const showDogSpeech = useCallback((line: string, durationMs = 2600) => {
    setSpeechText(line);
    if (speechTimerRef.current !== null) clearTimeout(speechTimerRef.current);
    speechTimerRef.current = window.setTimeout(() => {
      setSpeechText(null);
    }, durationMs);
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
    showDogSpeech(
      activeDogId === 'ian' ? 'Tap me for a voice note, baby!' : 'Welcome back, Cole!'
    );
  };

  const handleCycleAmbience = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setAmbience((prev) => (prev === 'morning' ? 'golden' : prev === 'golden' ? 'night' : 'morning'));
  };

  const handlePetDog = () => {
    soundEngine.unlock();
    if (activeDogId === 'ian') {
      const clip = voicePlayer.playNextShuffled();
      const pool = IAN_ACTIONS.filter((a) => a.id !== lastIanActionRef.current);
      const action = pool[Math.floor(Math.random() * pool.length)] || IAN_ACTIONS[0];
      lastIanActionRef.current = action.id;
      setIanActionId(action.id);
      setIanActionClass(action.cssClass);
      setPetBounceKey((k) => k + 1);
      triggerBurst(action.vfxType);
      showDogSpeech(clip.quote, 5200);
      return;
    }

    setIanActionId(null);
    setIanActionClass(null);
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

  const handleAddCustomWorry = (label: string) => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setWorryClouds((prev) => [
      {
        id: `custom-${Date.now()}`,
        label,
        xPct: 50,
        yPct: 48
      },
      ...prev.slice(0, 2)
    ]);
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

  const handleSurpriseMe = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    const pool = DISHES.filter((d) => d.id !== selectedDishId);
    const pick = pool[Math.floor(Math.random() * pool.length)] || DISHES[0];
    setCategory(pick.category);
    setSelectedDishId(pick.id);
    showDogSpeech(`How about ${pick.name}?`);
  };

  const handleJumpToCraving = () => {
    soundEngine.unlock();
    soundEngine.playSfx('tap');
    setCategory(craving.category);
    setSelectedDishId(craving.dishId);
    showDogSpeech(craving.line);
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

    const matched = selectedDish.id === craving.dishId;
    const earned = matched ? 2 : 1;
    const nextOrder = orderCount + 1;
    const nextStars = stars + earned;
    const golden = nextOrder === 1 || nextOrder % 5 === 0;
    const nextIdx = (nextOrder - 1) % MOOD_NOTES[activeMood].length;

    const prevHatCount = HATS.filter((h) => stars >= h.reqStars).length;
    const nowHatList = HATS.filter((h) => nextStars >= h.reqStars);
    const newlyUnlockedHat =
      nowHatList.length > prevHatCount ? nowHatList[nowHatList.length - 1].name : null;

    const prevDecorCount = CAFE_DECOR.filter((d) => stars >= d.reqStars).length;
    const nowDecorList = CAFE_DECOR.filter((d) => nextStars >= d.reqStars);
    const newlyUnlockedDecor =
      nowDecorList.length > prevDecorCount ? nowDecorList[nowDecorList.length - 1].name : null;

    const noteText = getActiveNote(golden, nextOrder, nextIdx, activeMood);

    setOrderCount(nextOrder);
    setStars(nextStars);
    setCravingMatched(matched);
    setStarsEarned(earned);
    setIsGolden(golden);
    setNoteIdx(nextIdx);
    setUnlockedHatName(newlyUnlockedHat);
    setUnlockedDecorName(newlyUnlockedDecor);
    setCookedDishIds((prev) => (prev.includes(selectedDish.id) ? prev : [...prev, selectedDish.id]));
    if (matched) {
      setCraving(pickNextCraving(selectedDish.id));
    }
    setStep(3);

    addKeepsakeIfNew(noteText, golden);
    soundEngine.playSfx(golden ? 'golden' : 'serve');
    triggerBurst(golden ? 'golden' : 'serve');
    setPetBounceKey((k) => k + 1);
    showDogSpeech(
      golden ? 'A Golden Ticket!' : matched ? 'Craving satisfied, baby!' : 'Enjoy, Cole!'
    );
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
    setUnlockedDecorName(null);
    setCravingMatched(false);
  };

  const currentNote = getActiveNote(isGolden, orderCount, noteIdx, activeMood);
  const soundMuted = !audioPrefs.bgmEnabled && !audioPrefs.sfxEnabled && !audioPrefs.fireplaceEnabled;
  const showRain =
    audioPrefs.rainMode === 'on' || (audioPrefs.rainMode === 'auto' && ambience === 'night');

  return (
    <main className="h-[100dvh] w-full flex items-center justify-center bg-[#f3e5d0] sm:p-4 overflow-hidden">
      {/* Full-Screen on Mobile; 390x740 Cozy Handheld Frame on Desktop */}
      <div
        data-testid="app-frame"
        className="w-full h-full sm:w-[390px] sm:h-[740px] sm:max-h-[94dvh] bg-[#fdf6ec] sm:rounded-[28px] sm:border-[3px] sm:border-[#5c3d2e] sm:shadow-[0_14px_34px_rgba(74,50,34,0.2)] overflow-hidden flex flex-col relative"
      >
        <TopHud
          stars={stars}
          ambience={ambience}
          soundMuted={soundMuted}
          onCycleAmbience={handleCycleAmbience}
          onOpenBreathing={() => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setShowBreathing(true);
          }}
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
          showRain={showRain}
          fireplaceEnabled={audioPrefs.fireplaceEnabled}
          mood={activeMood}
          dog={activeDog}
          hatId={activeHatId}
          activeDecor={activeDecor}
          dish={selectedDish}
          photos={mergedPhotos}
          step={step}
          progress={progress}
          selectedToppings={selectedToppings}
          stars={stars}
          isHolding={isHolding}
          petBounceKey={petBounceKey}
          ianActionClass={ianActionClass}
          voicePlaying={voiceState.playingClipId !== null}
          jiggleKey={jiggleKey}
          speechText={speechText}
          vfxBurst={vfxBurst}
          worryClouds={worryClouds}
          showMeetIanPill={!seenIanPrompt && !showIntro}
          onMeetIan={() => {
            soundEngine.unlock();
            setActiveDogId('ian');
            setSeenIanPrompt(true);
            const clip = voicePlayer.playNextShuffled();
            setIanActionId('blowKiss');
            setIanActionClass('animate-ian-kiss');
            setPetBounceKey((k) => k + 1);
            triggerBurst('ianKiss');
            showDogSpeech(clip.quote, 5200);
          }}
          onDismissMeetIan={() => setSeenIanPrompt(true)}
          onPetDog={handlePetDog}
          onPopWorryCloud={handlePopWorryCloud}
          onAddCustomWorry={handleAddCustomWorry}
          onOpenPolaroid={(photo) => {
            soundEngine.unlock();
            soundEngine.playSfx('tap');
            setZoomedPolaroidId(photo.id);
          }}
        />

        <GameTray
          step={step}
          category={category}
          selectedDish={selectedDish}
          progress={progress}
          selectedToppings={selectedToppings}
          finishedStep={finishedStep}
          cookedDishIds={cookedDishIds}
          orderCount={orderCount}
          craving={craving}
          onSelectCategory={handleSelectCategory}
          onSelectDish={handleSelectDish}
          onSurpriseMe={handleSurpriseMe}
          onJumpToCraving={handleJumpToCraving}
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
            cravingMatched={cravingMatched}
            starsEarned={starsEarned}
            unlockedHatName={unlockedHatName}
            unlockedDecorName={unlockedDecorName}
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
            disabledDecor={disabledDecor}
            stars={stars}
            onSelectDog={(id) => {
              soundEngine.playSfx('pet');
              setActiveDogId(id);
              if (id === 'ian') setSeenIanPrompt(true);
              setIanActionClass(null);
              setPetBounceKey((k) => k + 1);
            }}
            onSelectHat={(id) => {
              soundEngine.playSfx('topping');
              setActiveHatId(id);
            }}
            onToggleDecor={(id) => {
              soundEngine.playSfx('tap');
              setDisabledDecor((prev) =>
                prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
              );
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
            rainMode={audioPrefs.rainMode}
            fireplaceEnabled={audioPrefs.fireplaceEnabled}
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
            onCycleRainMode={() => {
              const nextMode =
                audioPrefs.rainMode === 'auto'
                  ? 'on'
                  : audioPrefs.rainMode === 'on'
                  ? 'off'
                  : 'auto';
              setAudioPrefs(soundEngine.updatePrefs({ rainMode: nextMode }));
              soundEngine.playSfx('tap');
            }}
            onToggleFireplace={() => {
              const next = soundEngine.updatePrefs({
                fireplaceEnabled: !audioPrefs.fireplaceEnabled
              });
              setAudioPrefs(next);
              soundEngine.playSfx('tap');
            }}
            onClose={() => {
              soundEngine.playSfx('tap');
              setDrawer('none');
            }}
          />
        )}

        {drawer === 'notebook' && (
          <NotebookDrawer
            entries={keepsakes}
            photos={mergedPhotos}
            playingVoiceId={voiceState.playingClipId}
            onPlayVoiceClip={(clipId) => {
              soundEngine.unlock();
              const played = voicePlayer.playClipById(clipId);
              if (played) {
                showDogSpeech(played.quote, 5200);
              }
            }}
            onToggleStar={(id) => {
              soundEngine.playSfx('tap');
              setKeepsakes((prev) =>
                prev.map((e) => (e.id === id ? { ...e, starred: !e.starred } : e))
              );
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
            isCustomized={Boolean(customPhotos[zoomedPolaroid.id])}
            onSwapPhoto={(photoId, dataUrl) => {
              soundEngine.playSfx('shutter');
              setCustomPhotos((prev) => ({ ...prev, [photoId]: dataUrl }));
            }}
            onResetPhoto={(photoId) => {
              soundEngine.playSfx('tap');
              setCustomPhotos((prev) => {
                const copy = { ...prev };
                delete copy[photoId];
                return copy;
              });
            }}
            onClose={() => {
              soundEngine.playSfx('tap');
              setZoomedPolaroidId(null);
            }}
          />
        )}

        {showBreathing && <BreathingModal onClose={() => setShowBreathing(false)} />}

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
