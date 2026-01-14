
import { HistoricalEvent, SecurityStatus } from '../types';

export const HISTORY_DATA: HistoricalEvent[] = [
  {
    year: 1953,
    title: "Operation Ajax",
    description: "The CIA and MI6 orchestrate a coup to overthrow Prime Minister Mohammad Mossadegh after he nationalizes the oil industry, reinstating the Shah.",
    category: "Politics",
    impactScale: 9
  },
  {
    year: 1979,
    title: "The Islamic Revolution",
    description: "The Shah is overthrown. Ayatollah Khomeini returns from exile, transforming Iran into a theocratic republic. The US Embassy in Tehran is seized.",
    category: "Politics",
    impactScale: 10
  },
  {
    year: 1980,
    title: "The Eight-Year War Begins",
    description: "Iraq invades Iran, triggering one of the bloodiest conflicts of the 20th century, cementing the new regime's grip on power through national mobilization.",
    category: "Conflict",
    impactScale: 8
  },
  {
    year: 2009,
    title: "Green Movement",
    description: "Massive protests erupt after the disputed reelection of Mahmoud Ahmadinejad. The 'Where is my vote?' movement is violently suppressed.",
    category: "Social",
    impactScale: 7
  },
  {
    year: 2022,
    title: "Woman, Life, Freedom",
    description: "The death of Mahsa Amini in morality police custody sparks nationwide protests, marking a fundamental shift in civil disobedience.",
    category: "Social",
    impactScale: 9
  },
  {
    year: 2025,
    date: "July 12",
    title: "The 12-Day War",
    description: "A catastrophic escalation with regional powers results in the precision destruction of major IRGC infrastructure, shattering the myth of military invincibility.",
    category: "Conflict",
    impactScale: 10
  },
  {
    year: 2026,
    date: "January 14",
    title: "The Grand Defection",
    description: "Major military units in Mashhad and Shiraz declare neutrality. The central government's control over the periphery begins to evaporate.",
    category: "Politics",
    impactScale: 10
  }
];

export interface DetailedEcon {
  date: string;
  rialValue: number;
  cpi: number;
  label?: string;
}

export const DETAILED_ECON_DATA: DetailedEcon[] = [
  { date: "2021-01", rialValue: 250000, cpi: 100 },
  { date: "2021-07", rialValue: 270000, cpi: 112 },
  { date: "2022-01", rialValue: 300000, cpi: 125 },
  { date: "2022-09", rialValue: 350000, cpi: 140, label: "Mahsa Amini Shock" },
  { date: "2023-01", rialValue: 450000, cpi: 165 },
  { date: "2023-07", rialValue: 520000, cpi: 190 },
  { date: "2024-01", rialValue: 600000, cpi: 220, label: "Total Sanction Lock" },
  { date: "2024-10", rialValue: 750000, cpi: 280 },
  { date: "2025-03", rialValue: 900000, cpi: 350, label: "Ayandeh Bank Bankruptcy" },
  { date: "2025-08", rialValue: 1100000, cpi: 480, label: "Post-War Hyperinflation" },
  { date: "2026-01", rialValue: 1450000, cpi: 620, label: "Currency Terminal Phase" }
];

export const SECURITY_DATA: SecurityStatus[] = [
  { region: "Tehran (Central)", defectedUnits: 15, loyalistStrength: 85, conflictIntensity: 9 },
  { region: "Mashhad (East)", defectedUnits: 65, loyalistStrength: 35, conflictIntensity: 6 },
  { region: "Shiraz (South)", defectedUnits: 80, loyalistStrength: 20, conflictIntensity: 4 },
  { region: "Tabriz (Northwest)", defectedUnits: 90, loyalistStrength: 10, conflictIntensity: 8 },
  { region: "Ahvaz (Southwest)", defectedUnits: 75, loyalistStrength: 25, conflictIntensity: 7 }
];

export const VALUE_SHIFT_DATA = [
  { year: 2010, religious: 82, secular: 18 },
  { year: 2015, religious: 75, secular: 25 },
  { year: 2020, religious: 60, secular: 40 },
  { year: 2023, religious: 40, secular: 60 },
  { year: 2026, religious: 15, secular: 85 }
];

// Note: Generational values and quotes data moved to /constants/valueShift.ts (Korean localized)
