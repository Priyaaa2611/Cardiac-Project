
export enum RiskLevel {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface PatientData {
  [x: string]: string;
  age: number;
  gender: string;
  weight: number;
  smoker: boolean;
  diabetic: boolean;
}

export interface ECGData {
  heartRate: number;
  prInterval: number;
  qrsDuration: number;
  qtInterval: number;
  stSegment: string;
  tWave: string;
}

export interface TMTData {
  duration: number;
  mets: number;
  maxHeartRate: number;
  systolicBP: number;
  diastolicBP: number;
  chestPain: boolean;
  fatigue: string;
}

export interface AIExplanation {
  feature: string;
  contribution: number;
  reason: string;
}

export interface PredictionResult {
  riskScore: number;
  riskLevel: RiskLevel;
  likelyConditions: string[];
  recommendations: {
    diet: string[];
    lifestyle: string[];
    remedies: string[];
  };
  explanations: AIExplanation[];
}

export interface HeartReport {
  id: string;
  timestamp: string;
  patient: PatientData;
  ecg: ECGData;
  tmt: TMTData;
  prediction: PredictionResult;
}
