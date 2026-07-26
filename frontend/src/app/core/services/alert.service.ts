import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AlertKind = 'success' | 'error' | 'info' | 'warning';

export interface Alert {
  id: number;
  kind: AlertKind;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class AlertService {
  private nextId = 1;
  private readonly alertsSubject = new BehaviorSubject<Alert[]>([]);

  readonly alerts$ = this.alertsSubject.asObservable();

  private push(kind: AlertKind, message: string, durationMs = 4000): void {
    const alert: Alert = { id: this.nextId++, kind, message };
    this.alertsSubject.next([...this.alertsSubject.value, alert]);

    if (durationMs > 0) {
      setTimeout(() => this.dismiss(alert.id), durationMs);
    }
  }

  success(message: string): void {
    this.push('success', message);
  }

  error(message: string): void {
    this.push('error', message);
  }

  info(message: string): void {
    this.push('info', message);
  }

  warning(message: string): void {
    this.push('warning', message);
  }

  dismiss(id: number): void {
    this.alertsSubject.next(this.alertsSubject.value.filter((a) => a.id !== id));
  }
}
