export type AgeGroup = "6-8" | "9-11" | "12-14" | "15-17";

export type DrillSkill =
  | "dribbling"
  | "shooting"
  | "passing"
  | "defense"
  | "rebounding";

export type FocusSkill = DrillSkill | "conditioning";

export type Equipment =
  | "basketballs"
  | "cones"
  | "agility-ladder"
  | "pinnies"
  | "extra-hoops";

export interface PracticePlanRequest {
  numPlayers: number;
  ageGroup: AgeGroup;
  sessionLength: number;
  focusSkill: FocusSkill;
  equipment: Equipment[];
}

export interface Drill {
  name: string;
  duration: number;
  description: string;
  skills: DrillSkill[];
  coachingTips: string[];
}

export interface PracticePlan {
  warmup: Drill[];
  mainDrills: Drill[];
  cooldown: Drill[];
  notes: string;
}

export const AGE_GROUPS: { value: AgeGroup; label: string }[] = [
  { value: "6-8", label: "6–8 years" },
  { value: "9-11", label: "9–11 years" },
  { value: "12-14", label: "12–14 years" },
  { value: "15-17", label: "15–17 years" },
];

export const SESSION_LENGTHS = [30, 45, 60, 90] as const;

export const FUNDAMENTALS: DrillSkill[] = [
  "dribbling",
  "shooting",
  "passing",
  "defense",
  "rebounding",
];

export const DRILL_SKILLS: { value: DrillSkill; label: string }[] = [
  { value: "dribbling", label: "Dribbling" },
  { value: "shooting", label: "Shooting" },
  { value: "passing", label: "Passing" },
  { value: "defense", label: "Defense" },
  { value: "rebounding", label: "Rebounding" },
];

export const FOCUS_SKILLS: { value: FocusSkill; label: string }[] = [
  { value: "dribbling", label: "Dribbling" },
  { value: "shooting", label: "Shooting" },
  { value: "passing", label: "Passing" },
  { value: "defense", label: "Defense" },
  { value: "rebounding", label: "Rebounding" },
  { value: "conditioning", label: "Conditioning" },
];

export const EQUIPMENT_OPTIONS: { value: Equipment; label: string }[] = [
  { value: "basketballs", label: "Basketballs" },
  { value: "cones", label: "Cones" },
  { value: "agility-ladder", label: "Agility ladder" },
  { value: "pinnies", label: "Pinnies / vests" },
  { value: "extra-hoops", label: "Extra hoops" },
];
