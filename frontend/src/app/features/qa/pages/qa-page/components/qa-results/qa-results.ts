import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qa-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qa-results.html',
  styleUrl: './qa-results.css',
})
export class QaResults {
  @Input() correctAnswers = 0;
  @Input() totalQuestions = 0;

  @Output() restart = new EventEmitter<void>();
}
