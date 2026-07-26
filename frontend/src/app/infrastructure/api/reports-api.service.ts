import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { PatientReport, PatientReportWithPatient } from '../../features/reports/models/report.model';

@Injectable({ providedIn: 'root' })
export class ReportsApiService {
  private readonly base = `${API_BASE_URL}/reports`;

  constructor(private http: HttpClient) {}

  create(report: Omit<PatientReport, '_id' | 'user' | 'createdAt'>): Observable<any> {
    return this.http.post<any>(this.base, report);
  }

  getAll(): Observable<any> {
    return this.http.get<any>(this.base);
  }

  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  update(id: string, reportData: Partial<PatientReportWithPatient>): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, reportData);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }
}
