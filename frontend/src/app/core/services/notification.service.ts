import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface AppNotification {
  id: number;
  title: string;
  body?: string;
  read: boolean;
  createdAt: Date;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private nextId = 1;
  private readonly notificationsSubject = new BehaviorSubject<AppNotification[]>([]);

  readonly notifications$ = this.notificationsSubject.asObservable();

  add(title: string, body?: string): void {
    const notification: AppNotification = {
      id: this.nextId++,
      title,
      body,
      read: false,
      createdAt: new Date(),
    };
    this.notificationsSubject.next([notification, ...this.notificationsSubject.value]);
  }

  markAsRead(id: number): void {
    this.notificationsSubject.next(
      this.notificationsSubject.value.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  markAllAsRead(): void {
    this.notificationsSubject.next(this.notificationsSubject.value.map((n) => ({ ...n, read: true })));
  }

  clear(): void {
    this.notificationsSubject.next([]);
  }
}
