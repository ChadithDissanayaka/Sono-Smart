import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { GeneratedReportFields, AIGenerateResponse } from '../models/ai-report.model';
import { ReportsAiApiService } from '../../../infrastructure/api/reports-ai-api.service';

export type { GeneratedReportFields, AIGenerateResponse };

@Injectable({ providedIn: 'root' })
export class AiReportService {
  constructor(private reportsAiApi: ReportsAiApiService) {}

  generateWithClaude(
    diagnosticName: string,
    organName?: string
  ): Observable<AIGenerateResponse> {
    return this.reportsAiApi.generateWithClaude(diagnosticName, organName)
      .pipe(
        catchError(() =>
          of({ success: false, source: 'fallback' as const, data: this.getEmptyFields() })
        )
      );
  }

  generateWithGPT(
    diagnosticName: string,
    organName?: string
  ): Observable<AIGenerateResponse> {
    return this.reportsAiApi.generateWithGPT(diagnosticName, organName)
      .pipe(
        catchError(() =>
          of({ success: false, source: 'fallback' as const, data: this.getEmptyFields() })
        )
      );
  }

  private getEmptyFields(): GeneratedReportFields {
    return { instructions: '', conditionDetails: '', additionalNotes: '' };
  }
}
