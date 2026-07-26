import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizResult } from '../../../../../qa/models/quiz.model';
import { ScanResult } from '../../../../../scans/models/scan.model';

@Component({
  selector: 'app-trainee-reports-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trainee-reports-table.component.html',
  styleUrl: './trainee-reports-table.component.css',
})
export class TraineeReportsTableComponent {
  @Input() quizResults: QuizResult[] = [];
  @Input() scanResults: ScanResult[] = [];

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  formatTime(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatDuration(startTime: Date | null | undefined, endTime: Date | null | undefined): string {
    if (!startTime || !endTime) return 'N/A';

    const start = new Date(startTime);
    const end = new Date(endTime);
    const durationMs = end.getTime() - start.getTime();

    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);

    return `${minutes}m ${seconds}s`;
  }
}
