export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'professional' | 'trainee';
  specialization?: string;
  institution?: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  refreshToken?: string;
  user: User;
  message?: string;
}
