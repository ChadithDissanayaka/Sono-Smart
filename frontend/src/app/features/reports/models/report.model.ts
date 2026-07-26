import { Patient } from '../../patients/models/patient.model';

export interface ScanImage {
  imageUrl: string;
  organ: string;
}

export interface PatientReport {
  _id?: string;
  friendlyId?: string;
  user?: string;
  patient: string;
  scanImages: ScanImage[];
  diagnosticName: string;
  instructions?: string;
  conditionDetails?: string;
  additionalNotes?: string;
  createdAt?: string;
}

export interface PatientReportWithPatient {
  _id?: string;
  friendlyId?: string;
  user?: string;
  patient: Patient;
  scanImages: ScanImage[];
  diagnosticName: string;
  instructions?: string;
  conditionDetails?: string;
  additionalNotes?: string;
  createdAt?: string;
}
