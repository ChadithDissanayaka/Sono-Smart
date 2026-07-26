import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { Patient } from '../../features/patients/models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientsApiService {
  private readonly base = `${API_BASE_URL}/patients`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<any> {
    return this.http.get<any>(this.base);
  }

  getById(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/${id}`);
  }

  create(patient: Omit<Patient, '_id' | 'createdAt' | 'updatedAt' | '__v'>): Observable<any> {
    return this.http.post<any>(this.base, patient);
  }

  update(id: string, patientData: Partial<Patient>): Observable<any> {
    return this.http.put<any>(`${this.base}/${id}`, patientData);
  }

  delete(id: string): Observable<any> {
    return this.http.delete<any>(`${this.base}/${id}`);
  }
}
