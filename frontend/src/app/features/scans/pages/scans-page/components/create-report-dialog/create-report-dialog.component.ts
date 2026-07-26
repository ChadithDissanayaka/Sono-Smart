import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Patient } from '../../../../../patients/models/patient.model';
import { ScanSectionData } from '../scan-card/scan-card.component';

@Component({
  selector: 'app-create-report-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-report-dialog.component.html',
  styleUrl: './create-report-dialog.component.css',
})
export class CreateReportDialogComponent {
  @Input() visible = false;
  @Input() patients: Patient[] = [];
  @Input() selectedPatientId = '';
  @Output() selectedPatientIdChange = new EventEmitter<string>();
  @Input() selectedPatient: Patient | null = null;
  @Input() activeSection: ScanSectionData | undefined;
  @Input() diagnosticName = '';
  @Output() diagnosticNameChange = new EventEmitter<string>();
  @Input() instructions = '';
  @Output() instructionsChange = new EventEmitter<string>();
  @Input() conditionDetails = '';
  @Output() conditionDetailsChange = new EventEmitter<string>();
  @Input() reportNotes = '';
  @Output() reportNotesChange = new EventEmitter<string>();
  @Input() isLoading = false;

  @Output() closeDialog = new EventEmitter<void>();
  @Output() patientSelected = new EventEmitter<void>();
  @Output() generate = new EventEmitter<void>();
  @Output() generateClaude = new EventEmitter<void>();
  @Output() generateGpt = new EventEmitter<void>();

  calculateAge(dateOfBirth: string): string {
    if (!dateOfBirth) return 'N/A';

    const birthDate = new Date(dateOfBirth);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age.toString();
  }

  close(event: Event): void {
    const target = event.target as HTMLElement;
    const isOverlay = target.classList.contains('modal-overlay');
    const isCloseBtn = target.classList.contains('close-btn') || !!target.closest('.close-btn');
    const isCancelBtn = target.classList.contains('btn-secondary');

    if (isOverlay || isCloseBtn || isCancelBtn) {
      this.closeDialog.emit();
    }
  }
}
