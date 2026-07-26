export interface StandardResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export type RoleType = 'professional' | 'trainee';
