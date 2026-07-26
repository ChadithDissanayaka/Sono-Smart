export interface GeneratedReportFields {
  instructions: string;
  conditionDetails: string;
  additionalNotes: string;
}

export interface AIGenerateResponse {
  success: boolean;
  source: 'claude' | 'gpt' | 'fallback';
  data: GeneratedReportFields;
}
