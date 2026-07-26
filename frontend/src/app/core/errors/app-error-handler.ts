import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    // Centralized place to log/report uncaught application errors.
    // Kept intentionally simple (console only) so it doesn't change any
    // existing app behavior - wire up a real logging service here if needed.
    console.error('Unhandled application error:', error);
  }
}
