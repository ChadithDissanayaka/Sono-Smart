import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient } from '../../../../models/patient.model';

@Component({
  selector: 'app-patient-detail-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-detail-dialog.component.html',
  styleUrl: './patient-detail-dialog.component.css',
})
export class PatientDetailDialogComponent {
  @Input() visible = false;
  @Input() patient: Patient | null = null;

  @Output() closeDialog = new EventEmitter<void>();
  @Output() edit = new EventEmitter<Patient>();

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  }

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
