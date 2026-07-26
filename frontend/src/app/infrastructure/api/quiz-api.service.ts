import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { QuizResult } from '../../features/qa/models/quiz.model';

@Injectable({ providedIn: 'root' })
export class QuizApiService {
  private readonly base = `${API_BASE_URL}/quiz`;

  constructor(private http: HttpClient) {}

  saveResult(quizResult: Omit<QuizResult, '_id' | 'user' | 'createdAt'>): Observable<any> {
    return this.http.post<any>(`${this.base}/results`, quizResult);
  }

  getResults(): Observable<any> {
    return this.http.get<any>(`${this.base}/results`);
  }

  getResult(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/results/${id}`);
  }
}
