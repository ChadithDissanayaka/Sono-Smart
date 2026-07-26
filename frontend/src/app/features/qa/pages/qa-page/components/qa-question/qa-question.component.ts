import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Question } from '../../../../models/quiz.model';

@Component({
  selector: 'app-qa-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qa-question.component.html',
  styleUrl: './qa-question.component.css',
})
export class QaQuestionComponent {
  @Input() question!: Question;
  @Input() currentQuestionIndex = 0;
  @Input() totalQuestions = 0;
  @Input() remainingTime = '15:00';

  @Output() selectAnswer = new EventEmitter<number>();
  @Output() next = new EventEmitter<void>();
  @Output() previous = new EventEmitter<void>();

  readonly optionLetters = ['A', 'B', 'C', 'D'];
}
