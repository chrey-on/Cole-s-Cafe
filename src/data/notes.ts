export type MoodId = 'longday' | 'overthinking' | 'cozy' | 'sweet';

export interface MoodOption {
  id: MoodId;
  label: string;
  emoji: string;
  description: string;
}

export const MOODS: MoodOption[] = [
  { id: 'longday', label: 'Long Day', emoji: '🌙', description: 'Permission to clock out & rest' },
  { id: 'overthinking', label: 'Overthinking', emoji: '🫧', description: '4s slow breathing pace' },
  { id: 'cozy', label: 'Need Cozy', emoji: '🧸', description: 'Extra gentle warmth & care' },
  { id: 'sweet', label: 'Sweet Tooth', emoji: '🍓', description: 'Playful little pick-me-ups' }
];

export const MOOD_NOTES: Record<MoodId, string[]> = {
  longday: [
    "You did enough today, Cole. Clock out mentally and let yourself rest.",
    "Drop your shoulders and unclench your jaw—you're safe to unwind now.",
    "No chores or productivity needed tonight. Just warm treats and peace.",
    "Even on the longest days, I'm so proud of how hard you try.",
    "Leave today's stress at the cafe door. Tonight is just for recharging.",
    "You've carried a lot today. Let this little treat carry some of it for you.",
    "Rest isn't something you have to earn—you deserve it right now.",
    "Closing time for worries. Take a deep breath and be gentle with yourself."
  ],
  overthinking: [
    "You don't have to solve everything tonight. One slow breath at a time.",
    "Your mind is loud right now, but you are completely safe right here.",
    "Let the noise fade for a minute. I'm always in your corner, Cole.",
    "Thoughts aren't facts—let them drift past like rain on the window.",
    "Right now, in this exact moment, all you need to do is breathe.",
    "You don't have to figure out tomorrow before you've rested tonight.",
    "If your head feels crowded, let Sunny, Mochi, and Bruno keep watch.",
    "Take it hour by hour. You're doing much better than your brain says."
  ],
  cozy: [
    "Wrapped in a soft blanket with your favorite snacks—this is your safe space.",
    "Sending you the biggest hug and zero expectations for the rest of the day.",
    "Take it extra gentle today, Cole. You deserve every ounce of comfort.",
    "Warm treats, soft lighting, and someone who adores you endlessly.",
    "Curl up, stay warm, and don't apologize for needing a slow day.",
    "If I could teleport a real plate of this to you right now, I would.",
    "Consider this receipt an official forehead kiss and a cozy blanket wrap.",
    "Gentle reminder: you are deeply cared for, especially on tired days."
  ],
  sweet: [
    "A sweet treat for my favorite person—just because you're you.",
    "Save the best bite for yourself! Always cheering for you, Cole.",
    "Hope this puts a tiny smile on your face today.",
    "Life's sweeter with you around (and with extra mango graham).",
    "Official cafe rule: Cole always gets extra toppings at zero charge.",
    "Just a little reminder that you're my favorite part of every day.",
    "Sweetness level: 100%, just like your smile when good food arrives.",
    "Serving you happiness one cozy bite at a time!"
  ]
};

export const GOLDEN_VOUCHERS: string[] = [
  "GOLDEN TICKET: Redeem for 1 real Mango Graham or Matcha Latte run — my treat!",
  "GOLDEN TICKET: Good for warm Cinnamon Rolls or Fudge Brownies on our next date.",
  "GOLDEN TICKET: 1 guilt-free cozy night — movie pick + your favorite snacks on me.",
  "GOLDEN TICKET: Emergency dessert delivery! Show me this card anytime you're craving.",
  "GOLDEN TICKET: 1 fresh Fruit Bowl or Buko Pandan + unlimited hugs, redeemable anytime.",
  "GOLDEN TICKET: Chef's special — I'll bring your favorite warm bread & hot chocolate!"
];
