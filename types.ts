
export enum Mood {
  NORMAL = 'Normal',
  ANGRY = 'Angry',
  HAPPY = 'Happy',
  SAD = 'Sad',
  EXHAUSTED = 'Exhausted',
  ANXIOUS = 'Anxious',
  DEPRESSED = 'Depressed',
  IN_LOVE = 'In Love',
  BORED = 'Bored',
  CONFIDENT = 'Confident',
  EXCITED = 'Excited',
  RELAXED = 'Relaxed'
}

export enum Symptom {
  HEADACHES = 'Headaches',
  INSOMNIA = 'Insomnia',
  WEIGHT_GAIN = 'Weight Gain',
  MOOD_CHANGES = 'Mood Changes',
  IRREGULAR_PERIOD = 'Irregular Period',
  MEMORY_PROBLEMS = 'Memory Problems',
  NIGHT_SWEATS = 'Night Sweats',
  THINNING_HAIR = 'Thinning Hair',
  BREAST_TENDERNESS = 'Breast Tenderness',
  VAGINAL_DRYNESS = 'Vaginal Dryness',
  HOT_FLASHES = 'Hot Flashes',
  JOINT_PAIN = 'Joint Pain'
}

export enum Flow {
  LIGHT = 'Light',
  MEDIUM = 'Medium',
  HEAVY = 'Heavy',
  DISASTER = 'Disaster'
}

export enum Medicine {
  CONDOM = 'Condom',
  PILL = 'Pill',
  SPERMICIDE = 'Spermicide',
  RING = 'Ring',
  IUD = 'IUD',
  SHOT = 'Shot',
  IMPLANT = 'Implant',
  PATCH = 'Patch'
}

export interface DayLog {
  date: string;
  flow?: Flow;
  moods: Mood[];
  symptoms: Symptom[];
  medicines: Medicine[];
  weight?: number;
  temperature?: number;
  waterIntake?: number;
  notes?: string;
  isPeriod: boolean;
}

export interface UserSettings {
  name: string;
  birthday: string;
  weight: number;
  height: number;
  averageCycleLength: number;
  averagePeriodLength: number;
  lastPeriodStart: string;
  onboarded: boolean;
  isPregnancyMode: boolean;
}

export type ViewState = 'dashboard' | 'calendar' | 'tracker' | 'articles' | 'account' | 'onboarding';
