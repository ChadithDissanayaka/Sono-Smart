import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ScanSection, ScanResult } from '../models/scan.model';
import { ScansApiService } from '../../../infrastructure/api/scans-api.service';

export type { ScanSection, ScanResult };

@Injectable({
  providedIn: 'root'
})
export class ScanService {
  constructor(private scansApi: ScansApiService) {}

  saveScanResult(scanResult: Omit<ScanResult, '_id' | 'user' | 'createdAt'>): Observable<ScanResult> {
    return this.scansApi.saveResult(scanResult).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error saving scan result:', error);
        return of(null as any);
      })
    );
  }

  getScanResults(): Observable<ScanResult[]> {
    return this.scansApi.getResults().pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error fetching scan results:', error);
        return of([]);
      })
    );
  }

  getScanResult(id: string): Observable<ScanResult> {
    return this.scansApi.getResult(id).pipe(
      map(response => response.data),
      catchError(error => {
        console.error(`Error fetching scan result ${id}:`, error);
        return of(null as any);
      })
    );
  }

  detectOrgans(imageData: string): Observable<{detectedOrgan: string}> {
    return this.scansApi.detectOrgans(imageData).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error detecting organs:', error);
        return of({ detectedOrgan: 'No Detection' });
      })
    );
  }
}
