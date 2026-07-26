import { Component, inject } from '@angular/core';
import { CommonModule, AsyncPipe } from '@angular/common';
import { Alert, AlertService } from '../../../core/services/alert.service';

@Component({
  selector: 'app-alert-host',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './alert-host.html',
  styleUrl: './alert-host.css',
})
export class AlertHost {
  private readonly alertService = inject(AlertService);

  readonly alerts$ = this.alertService.alerts$;

  dismiss(alert: Alert): void {
    this.alertService.dismiss(alert.id);
  }
}
