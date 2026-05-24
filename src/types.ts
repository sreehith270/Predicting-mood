export enum Mood {
  HAPPY = 'happy',
  SAD = 'sad',
  STRESSED = 'stressed',
  NEUTRAL = 'neutral',
  EXCITED = 'excited'
}

export interface TypingMetrics {
  wpm: number;
  kpm: number;
  backspaces: number;
  avgDelay: number;
  emojiCount: number;
  text: string;
}

export interface PredictionResult {
  mood: Mood;
  confidence: number;
  motivation: string;
  analysis: string;
}
