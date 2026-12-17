import type { MuscleGender, MuscleMode, MuscleView } from "./muscle-map.types";

export const MUSCLE_LABELS = {
  // Basic muscles
  traps: "Trapezius",
  "traps-middle": "Middle Trapezius",
  chest: "Chest",
  "front-shoulders": "Front Shoulders",
  "rear-shoulders": "Rear Shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  abdominals: "Abdominals",
  obliques: "Obliques",
  quadriceps: "Quadriceps",
  calves: "Calves",
  hamstrings: "Hamstrings",
  glutes: "Glutes",
  lats: "Latissimus Dorsi",
  lowerback: "Lower Back",

  // Advanced muscles
  neck: "Neck",
  "upper-trapezius": "Upper Trapezius",
  "lower-trapezius": "Lower Trapezius",

  "anterior-deltoid": "Anterior Deltoid",
  "lateral-deltoid": "Lateral Deltoid",
  "posterior-deltoid": "Posterior Deltoid",

  "upper-pectoralis": "Upper Pectoralis",
  "mid-lower-pectoralis": "Mid / Lower Pectoralis",

  "long-head-bicep": "Biceps Long Head",
  "short-head-bicep": "Biceps Short Head",

  "long-head-triceps": "Triceps Long Head",
  "lateral-head-triceps": "Triceps Lateral Head",
  "medial-head-triceps": "Triceps Medial Head",

  "wrist-flexors": "Wrist Flexors",
  "wrist-extensors": "Wrist Extensors",

  "upper-abdominals": "Upper Abdominals",
  "lower-abdominals": "Lower Abdominals",

  "outer-quadricep": "Outer Quadriceps",
  "inner-quadricep": "Inner Quadriceps",
  "rectus-femoris": "Rectus Femoris",
  "inner-thigh": "Inner Thigh",

  "medial-hamstrings": "Medial Hamstrings",
  "lateral-hamstrings": "Lateral Hamstrings",

  "gluteus-maximus": "Gluteus Maximus",
  "gluteus-medius": "Gluteus Medius",

  gastrocnemius: "Gastrocnemius",
  tibialis: "Tibialis",
  soleus: "Soleus", // Additional muscle groups
  shoulders: "Shoulders",
  adductors: "Adductors",
  abductors: "Hip Abductors",
  "hip-flexors": "Hip Flexors",
  "rotator-cuff": "Rotator Cuff",
  "pelvic-floor": "Pelvic Floor",

  // Additional advanced muscles
  "serratus-anterior": "Serratus Anterior",
  rhomboids: "Rhomboids",
  "erector-spinae": "Erector Spinae",
  "gluteus-minimus": "Gluteus Minimus",
  "transverse-abdominis": "Transverse Abdominis",
  brachialis: "Brachialis",
  brachioradialis: "Brachioradialis",
  "vastus-intermedius": "Vastus Intermedius",
  diaphragm: "Diaphragm",
  "tensor-fasciae-latae": "Tensor Fasciae Latae",
} as const;

export const MUSCLE_ID_ALIASES: Record<string, string> = {
  "upper-trapzeius": "upper-trapezius",
  "later-head-triceps": "lateral-head-triceps",
};

export const GENDER_OPTIONS: {
  label: string;
  value: MuscleGender;
}[] = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
];

export const MODE_OPTIONS: {
  label: string;
  value: MuscleMode;
}[] = [
  { label: "Basic", value: "basic" },
  { label: "Advanced", value: "advanced" },
];

export const VIEW_OPTIONS: {
  label: string;
  value: MuscleView;
}[] = [
  { label: "Front", value: "front" },
  { label: "Back", value: "back" },
];
