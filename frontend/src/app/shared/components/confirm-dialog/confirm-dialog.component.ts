import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.css',
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() title = 'Confirm Deletion';
  @Input() message = 'Are you sure you want to delete this item?';
  @Input() warningText = 'This action cannot be undone.';
  @Input() confirmLabel = 'Delete';
  @Input() cancelLabel = 'Cancel';

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  close(event: Event): void {
    const target = event.target as HTMLElement;
    if (
      target.classList.contains('modal-overlay') ||
      target.classList.contains('close-btn') ||
      target.closest('.close-btn') ||
      target.classList.contains('btn-secondary')
    ) {
      this.cancelled.emit();
    }
  }
}
