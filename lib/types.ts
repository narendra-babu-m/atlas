export type Layer = "foundation" | "capability" | "credential" | "career";

export interface VerifiedMentor {
  name: string;
  linkedin?: string;
  bio?: string;
  last_reviewed: string;
}

export interface Source {
  title: string;
  url: string;
  fetched_on: string;
}

export interface SalaryRange {
  country: string;
  level: "entry" | "mid" | "senior" | "top";
  currency: string;
  min: number;
  max: number;
  as_of: string;
}

export interface CareerDetails {
  day_in_life?: string;
  salary_ranges?: SalaryRange[];
  demand_trend?: "growing" | "stable" | "shrinking" | "unknown";
  mental_health_notes?: string;
  failure_fallbacks?: string[];
}

export interface AtlasNode {
  id: string;
  layer: Layer;
  name: string;
  description: string;
  tags?: string[];
  country?: string[];
  verified_mentor?: VerifiedMentor;
  sources?: Source[];
  career_details?: CareerDetails;
}

export type EdgeKind = "builds_on" | "requires" | "unlocks" | "alternative_to" | "pivots_to";

export interface AtlasEdge {
  from: string;
  to: string;
  kind: EdgeKind;
  weight: number;
  time_cost_months?: number;
  money_cost?: {
    currency: string;
    min: number;
    max: number;
    country?: string;
    as_of?: string;
  };
  age_window?: { min?: number; max?: number; country?: string };
  success_rate?: {
    rate: number;
    sample_size?: number;
    source?: string;
    as_of?: string;
  };
  notes?: string;
}
