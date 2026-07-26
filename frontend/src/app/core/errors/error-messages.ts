export const ERROR_MESSAGES: Record<number, string> = {
  400: 'That request could not be processed. Please check the details and try again.',
  401: 'Your session has expired. Please log in again.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource could not be found.',
  409: 'This action conflicts with existing data.',
  422: 'Some of the submitted data is invalid.',
  500: 'Something went wrong on our end. Please try again shortly.',
};

export function fallbackMessage(status: number): string {
  return ERROR_MESSAGES[status] || 'An unexpected error occurred. Please try again.';
}
