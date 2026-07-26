import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Patient } from '../models/patient.model';
import { PatientsApiService } from '../../../infrastructure/api/patients-api.service';

export type { Patient };

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  constructor(private patientsApi: PatientsApiService) {}

  getPatients(): Observable<Patient[]> {
    return this.patientsApi.getAll().pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error fetching patients:', error);
        return of([]);
      })
    );
  }

  getPatient(id: string): Observable<Patient> {
    return this.patientsApi.getById(id).pipe(
      map(response => response.data),
      catchError(error => {
        console.error(`Error fetching patient ${id}:`, error);
        return of(null as any);
      })
    );
  }

  createPatient(patient: Omit<Patient, '_id' | 'createdAt' | 'updatedAt' | '__v'>): Observable<Patient> {
    return this.patientsApi.create(patient).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error creating patient:', error);
        return of(null as any);
      })
    );
  }

  updatePatient(id: string, patient: Partial<Patient>): Observable<Patient> {
    // Create a copy of patient data without MongoDB specific fields
    const patientData = { ...patient };
    delete patientData._id;
    delete patientData.__v;
    delete patientData.createdAt;
    delete patientData.updatedAt;

    return this.patientsApi.update(id, patientData).pipe(
      map(response => response.data),
      catchError(error => {
        console.error(`Error updating patient ${id}:`, error);
        return of(null as any);
      })
    );
  }

  deletePatient(id: string): Observable<boolean> {
    return this.patientsApi.delete(id).pipe(
      map(response => response.success),
      catchError(error => {
        console.error(`Error deleting patient ${id}:`, error);
        return of(false);
      })
    );
  }
}
