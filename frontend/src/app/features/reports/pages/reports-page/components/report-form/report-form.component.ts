import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientReportWithPatient } from '../../../../models/report.model';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report-form.component.html',
  styleUrl: './report-form.component.css',
})
export class ReportFormComponent {
  @Input() report: Partial<PatientReportWithPatient> = {};
  @Input() isEditing = false;

  @Output() save = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
