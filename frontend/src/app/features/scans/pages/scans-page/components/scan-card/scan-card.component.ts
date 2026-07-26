import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface ScanSectionData {
  id: number;
  selectedFile: File | null;
  imagePreview: string | null;
  predictionResult: string | null;
  predictionSuccess: boolean | null;
  detectedOrgans: { name: string; confidence: number }[];
  userPrediction: string;
  reportOrgan: string;
}

@Component({
  selector: 'app-scan-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './scan-card.component.html',
  styleUrl: './scan-card.component.css',
})
export class ScanCardComponent {
  @Input() section!: ScanSectionData;
  @Input() index = 0;
  @Input() mode: 'trainee' | 'professional' = 'trainee';
  @Input() isLoading = false;
  @Input() totalSections = 1;
  @Input() confident: any = null;

  @Output() fileSelected = new EventEmitter<Event>();
  @Output() reset = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
  @Output() submitTrainee = new EventEmitter<void>();
  @Output() submitProfessional = new EventEmitter<void>();
  @Output() openReport = new EventEmitter<void>();
}
