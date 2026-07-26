import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { QuizAnswer, QuizResult } from '../models/quiz.model';
import { QuizApiService } from '../../../infrastructure/api/quiz-api.service';

export type { QuizAnswer, QuizResult };

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  constructor(private quizApi: QuizApiService) {}

  saveQuizResult(quizResult: Omit<QuizResult, '_id' | 'user' | 'createdAt'>): Observable<QuizResult> {
    return this.quizApi.saveResult(quizResult).pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error saving quiz result:', error);
        return of(null as any);
      })
    );
  }

  getQuizResults(): Observable<QuizResult[]> {
    return this.quizApi.getResults().pipe(
      map(response => response.data),
      catchError(error => {
        console.error('Error fetching quiz results:', error);
        return of([]);
      })
    );
  }

  getQuizResult(id: string): Observable<QuizResult> {
    return this.quizApi.getResult(id).pipe(
      map(response => response.data),
      catchError(error => {
        console.error(`Error fetching quiz result ${id}:`, error);
        return of(null as any);
      })
    );
  }
}
