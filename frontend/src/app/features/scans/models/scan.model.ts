export interface ScanSection {
  imageUrl: string;
  userPrediction: string;
  correctOrgan: string;
  isCorrect: boolean;
}

export interface ScanResult {
  _id?: string;
  user?: string;
  scanSections: ScanSection[];
  totalScans: number;
  correctScans: number;
  accuracy?: number;
  startTime?: Date | null;
  endTime?: Date | null;
  sessionDuration?: number;
  createdAt?: string;
}
