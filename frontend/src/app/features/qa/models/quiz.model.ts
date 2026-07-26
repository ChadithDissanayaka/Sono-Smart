export interface Question {
  id: number;
  text: string;
  imageUrl: string;
  options: string[];
  correctAnswer: number;
  selectedAnswer?: number;
}

export interface QuizAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface QuizResult {
  _id?: string;
  user?: string;
  correctAnswers: number;
  totalQuestions: number;
  accuracy?: number;
  timeSpent: string;
  startTime?: Date | null;
  endTime?: Date | null;
  sessionDuration?: number;
  answers: QuizAnswer[];
  createdAt?: string;
}
