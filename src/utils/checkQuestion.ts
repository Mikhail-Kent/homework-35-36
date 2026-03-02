export type CheckStatus = 'correct' | 'wrong' | 'no-answer' | 'ungraded';

export interface CheckResult {
  score: number;
  maxScore: number;
  status: CheckStatus;
}

export interface Question {
  id: string;
  type: 'single' | 'text';
  text: string;
  options?: string[];
  correctAnswer?: string;
  maxScore: number;
}

export function checkQuestion(
  question?: Question | null,
  answer?: string | null
): CheckResult {
  if (!question) {
    return { score: 0, maxScore: 0, status: 'ungraded' };
  }

  const maxScore = question.maxScore || 0;
  if (question.type === 'text') {
    return { score: 0, maxScore, status: 'ungraded' };
  }

  if (question.type === 'single') {
    if (!answer || answer === '') {
      return { score: 0, maxScore, status: 'no-answer' };
    }
    const correct = question.correctAnswer || '';
    if (answer === correct) {
      return { score: maxScore, maxScore, status: 'correct' };
    } else {
      return { score: 0, maxScore, status: 'wrong' };
    }
  }

  return { score: 0, maxScore, status: 'ungraded' };
}
