import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientReportWithPatient } from '../../../../models/report.model';

@Component({
  selector: 'app-professional-reports-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './professional-reports-table.component.html',
  styleUrl: './professional-reports-table.component.css',
})
export class ProfessionalReportsTableComponent {
  @Input() reports: PatientReportWithPatient[] = [];

  @Output() view = new EventEmitter<PatientReportWithPatient>();
  @Output() edit = new EventEmitter<PatientReportWithPatient>();
  @Output() delete = new EventEmitter<PatientReportWithPatient>();
  @Output() generatePdf = new EventEmitter<PatientReportWithPatient>();
}
