import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { PdfService } from './pdf.service';
import { Patient } from '../../patients/models/patient.model';
import { ScanImage, PatientReport, PatientReportWithPatient } from '../models/report.model';
import { ReportsApiService } from '../../../infrastructure/api/reports-api.service';
import { PatientsApiService } from '../../../infrastructure/api/patients-api.service';

export type { ScanImage, PatientReport, PatientReportWithPatient };

@Injectable({
  providedIn: 'root',
})
export class ReportService {
  private calculateAge(dateOfBirth: string): string {
    if (!dateOfBirth) return 'N/A';
    const dob = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    if (
      today.getMonth() < dob.getMonth() ||
      (today.getMonth() === dob.getMonth() && today.getDate() < dob.getDate())
    ) {
      age--;
    }
    return `${age} Years`;
  }

  constructor(
    private reportsApi: ReportsApiService,
    private patientsApi: PatientsApiService
  ) {}

  savePatientReport(
    report: Omit<PatientReport, '_id' | 'user' | 'createdAt'>
  ): Observable<PatientReport> {
    return this.reportsApi.create(report).pipe(
      map(async (response) => {
        const savedReport = response.data;
        // After saving, generate PDF
        if (savedReport) {
          const patientResponse = await this.patientsApi
            .getById(report.patient)
            .toPromise();
          const patient = patientResponse.data;

          // Open PDF in new window after generation
          const pdfService = new PdfService();
          await pdfService.generatePdfReport(savedReport, patient);
        }
        return savedReport;
      }),
      catchError((error) => {
        console.error('Error saving patient report:', error);
        return of(null as any);
      })
    );
  }

  getPatientReports(): Observable<PatientReportWithPatient[]> {
    return this.reportsApi.getAll().pipe(
      map((response) => response.data),
      catchError((error) => {
        console.error('Error fetching patient reports:', error);
        return of([]);
      })
    );
  }

  getPatientReport(id: string): Observable<PatientReportWithPatient> {
    return this.reportsApi.getById(id).pipe(
      map((response) => response.data),
      catchError((error) => {
        console.error('Error fetching patient report:', error);
        return of(null as any);
      })
    );
  }

  updatePatientReport(
    id: string,
    reportData: Partial<PatientReportWithPatient>
  ): Observable<PatientReportWithPatient> {
    return this.reportsApi.update(id, reportData).pipe(
      map((response) => response.data),
      catchError((error) => {
        console.error('Error updating patient report:', error);
        return of(null as any);
      })
    );
  }

  deletePatientReport(id: string): Observable<boolean> {
    return this.reportsApi.delete(id).pipe(
      map((response) => response.success),
      catchError((error) => {
        console.error('Error deleting patient report:', error);
        return of(false);
      })
    );
  }
}
