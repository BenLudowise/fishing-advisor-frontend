export interface AdviceRequest {
  location: string;
  targetSpecies: string;
  season: string;
  waterClarity: string;
  timeOfDay: string;
  waterTemp?: string;
  weatherNotes?: string;
  windCondition?: string[];
  skyCondition?: string;
}

export interface AdviceResponse {
  advice: string | null;
  remainingFreeQueries: number;
  paywalled: boolean;
}

export interface AdviceError {
  error: string;
}

export interface GearAdviceRequest {
  targetSpecies: string;
  technique: string;
  waterType: string;
  experienceLevel: string;
  budgetTier: string;
}

export interface GearAdviceResponse {
  advice: string | null;
  remainingFreeQueries: number;
  paywalled: boolean;
}
