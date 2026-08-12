import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from './api.config';
import { AuthResponse } from '../../features/auth/models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly base = `${API_BASE_URL}/auth`;

  constructor(private http: HttpClient) {}

  register(userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: 'professional' | 'trainee';
  }): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.base}/register`, userData);
  }

  login(email: string, password: string, rememberMe: boolean): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.base}/login`, { email, password, rememberMe });
  }

  refreshToken(refreshToken: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.base}/refresh-token`, { refreshToken });
  }

  logout(): Observable<{ success: boolean; message?: string }> {
    return this.http.post<{ success: boolean; message?: string }>(`${this.base}/logout`, {});
  }
}
