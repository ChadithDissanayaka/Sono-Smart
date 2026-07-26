import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientReportWithPatient } from '../../../../models/report.model';

@Component({
  selector: 'app-report-detail-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report-detail-dialog.component.html',
  styleUrl: './report-detail-dialog.component.css',
})
export class ReportDetailDialogComponent {
  @Input() visible = false;
  @Input() report: PatientReportWithPatient | null = null;

  @Output() closeDialog = new EventEmitter<void>();
  @Output() edit = new EventEmitter<PatientReportWithPatient>();

  close(event: Event): void {
    const target = event.target as HTMLElement;
    if (
      target.classList.contains('modal-overlay') ||
      target.classList.contains('close-btn') ||
      target.closest('.close-btn') ||
      target.classList.contains('btn-secondary')
    ) {
      this.closeDialog.emit();
    }
  }
}
