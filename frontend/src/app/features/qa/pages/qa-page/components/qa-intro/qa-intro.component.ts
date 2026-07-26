import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qa-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qa-intro.component.html',
  styleUrl: './qa-intro.component.css',
})
export class QaIntroComponent {
  @Output() start = new EventEmitter<void>();
}
