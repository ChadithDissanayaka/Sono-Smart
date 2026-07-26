import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { AIGenerateResponse } from '../../features/scans/models/ai-report.model';

@Injectable({ providedIn: 'root' })
export class ReportsAiApiService {
  private readonly base = `${API_BASE_URL}/reports/ai`;

  constructor(private http: HttpClient) {}

  generateWithClaude(diagnosticName: string, organName?: string): Observable<AIGenerateResponse> {
    return this.http.post<AIGenerateResponse>(`${this.base}/claude`, { diagnosticName, organName });
  }

  generateWithGPT(diagnosticName: string, organName?: string): Observable<AIGenerateResponse> {
    return this.http.post<AIGenerateResponse>(`${this.base}/gpt`, { diagnosticName, organName });
  }
}
