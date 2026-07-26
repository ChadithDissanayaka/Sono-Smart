import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { ScanResult } from '../../features/scans/models/scan.model';

@Injectable({ providedIn: 'root' })
export class ScansApiService {
  private readonly base = `${API_BASE_URL}/scan`;

  constructor(private http: HttpClient) {}

  saveResult(scanResult: Omit<ScanResult, '_id' | 'user' | 'createdAt'>): Observable<any> {
    return this.http.post<any>(`${this.base}/results`, scanResult);
  }

  getResults(): Observable<any> {
    return this.http.get<any>(`${this.base}/results`);
  }

  getResult(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/results/${id}`);
  }

  detectOrgans(imageData: string): Observable<any> {
    return this.http.post<any>(`${this.base}/detect-organs`, { imageData });
  }
}
