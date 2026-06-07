import type { FocusSkill, PracticePlan } from "@/types/practice-plan";

export interface SavedPlanRow {
  id: string;
  created_at: string;
  name: string;
  number_of_players: number;
  age_group: string;
  session_length: number;
  focus_skill: FocusSkill;
  equipment_available: string[];
  plan_content: PracticePlan;
}

export interface SavedPlanSummary {
  id: string;
  created_at: string;
  name: string;
  number_of_players: number;
  age_group: string;
  session_length: number;
  focus_skill: FocusSkill;
}

export interface SavePlanPayload {
  name: string;
  number_of_players: number;
  age_group: string;
  session_length: number;
  focus_skill: FocusSkill;
  equipment_available: string[];
  plan_content: PracticePlan;
}
