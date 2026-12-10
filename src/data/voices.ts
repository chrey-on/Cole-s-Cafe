export interface IanVoiceClip {
  id: string;
  title: string;
  quote: string;
  src: string;
  moodHint: string;
}

export type IanActionId = 'blowKiss' | 'happyHop' | 'musicSway' | 'warmGlow';

export interface IanActionMeta {
  id: IanActionId;
  label: string;
  cssClass: string;
  vfxType: 'ianKiss' | 'ianSparkle' | 'ianNotes' | 'ianGlow';
}

export const IAN_VOICE_CLIPS: IanVoiceClip[] = [
  {
    id: '01-miss-you',
    title: 'Miss You',
    quote: 'Hi baby, I miss you.',
    src: './assets/voice/01-miss-you.mp3',
    moodHint: 'Anytime'
  },
  {
    id: '02-love-you',
    title: 'Love You',
    quote: 'I love you baby.',
    src: './assets/voice/02-love-you.mp3',
    moodHint: 'Warmth'
  },
  {
    id: '03-kain-ka-na',
    title: 'Kain Ka Na',
    quote: 'Baby, kain ka na.',
    src: './assets/voice/03-kain-ka-na.mp3',
    moodHint: 'Mealtime'
  },
  {
    id: '04-wag-papalipas',
    title: 'Wag Papalipas',
    quote: 'Baby, wag ka papalipas ng gutom ha.',
    src: './assets/voice/04-wag-papalipas.mp3',
    moodHint: 'Care'
  },
  {
    id: '05-love-you-so-much',
    title: 'Love You So Much',
    quote: 'I love you baby, so much.',
    src: './assets/voice/05-love-you-so-much.mp3',
    moodHint: 'Cozy'
  },
  {
    id: '06-kiss-mo-ako',
    title: 'Kiss Mo Ako',
    quote: 'Baby, kiss mo ako.',
    src: './assets/voice/06-kiss-mo-ako.mp3',
    moodHint: 'Sweet'
  },
  {
    id: '07-tulog-ka-na',
    title: 'Tulog Ka Na',
    quote: 'Baby, tulog ka na, may pasok ka pa bukas.',
    src: './assets/voice/07-tulog-ka-na.mp3',
    moodHint: 'Bedtime'
  },
  {
    id: '08-good-luck-quiz',
    title: 'Good Luck Quiz',
    quote: 'Good luck sa quiz mo baby, or sa exam.',
    src: './assets/voice/08-good-luck-quiz.mp3',
    moodHint: 'Study'
  }
];

export const IAN_ACTIONS: IanActionMeta[] = [
  { id: 'blowKiss', label: 'Blow Kiss', cssClass: 'animate-ian-kiss', vfxType: 'ianKiss' },
  { id: 'happyHop', label: 'Happy Hop', cssClass: 'animate-ian-hop', vfxType: 'ianSparkle' },
  { id: 'musicSway', label: 'Cozy Sway', cssClass: 'animate-ian-sway', vfxType: 'ianNotes' },
  { id: 'warmGlow', label: 'Golden Glow', cssClass: 'animate-ian-glow', vfxType: 'ianGlow' }
];
