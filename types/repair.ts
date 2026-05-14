export type RepairSeverity = 'safe' | 'caution' | 'danger';

export interface RepairStep {
  id: string;
  title: string;
  description: string;
  image?: string | null;
}

export interface RepairIssue {
  id: string;
  title: string;
  description: string;
  severity: RepairSeverity;
  confidence: number; // 0 to 1
  estimatedTime: string; // e.g., "15-30 mins"
  toolsNeeded: string[];
  repairSteps: RepairStep[];
  warningMessage?: string;
}

export interface DiagnosisResult {
  overallSeverity: RepairSeverity;
  confidenceScore: number; // 0 to 1
  summary: string;
  issues: RepairIssue[];
  timestamp: number;
}

export interface StoredRepair {
  id: string;
  imageUri: string;
  result: DiagnosisResult;
  createdAt: number;
}
