
export interface HistoricalEvent {
  year: number;
  date?: string;
  title: string;
  description: string;
  category: 'Politics' | 'Conflict' | 'Economics' | 'Social';
  impactScale: number; // 1-10
}

export interface EconomicData {
  date: string;
  rialValue: number; // Against 1 USD
  inflationRate: number;
  unemploymentRate: number;
}

export interface SecurityStatus {
  region: string;
  defectedUnits: number;
  loyalistStrength: number;
  conflictIntensity: number;
}
