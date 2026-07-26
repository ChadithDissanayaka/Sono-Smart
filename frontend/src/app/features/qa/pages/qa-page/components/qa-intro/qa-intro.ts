import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qa-intro',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './qa-intro.html',
  styleUrl: './qa-intro.css',
})
export class QaIntro {
  @Output() start = new EventEmitter<void>();
}
