import React from 'react';
import { CheckResult, Question } from '../utils/checkQuestion';

interface QuestionBlockProps {
  question: Question;
  answer: string | null;
  onChange?: (value: string) => void;
  showResult: boolean;
  result?: CheckResult;
}

export const QuestionBlock: React.FC<QuestionBlockProps> = ({
  question,
  answer,
  onChange,
  showResult,
  result
}) => {
  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange && onChange(e.target.value);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <div>{question.text}</div>
      {question.type === 'single' && question.options && (
        <div>
          {question.options.map(opt => (
            <label key={opt} style={{ display: 'block' }}>
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={answer === opt}
                onChange={handleSelect}
                disabled={showResult}
              />{' '}
              {opt}
            </label>
          ))}
        </div>
      )}
      {question.type === 'text' && (
        <textarea
          value={answer || ''}
          onChange={e => onChange && onChange(e.target.value)}
          disabled={showResult}
          rows={3}
          style={{ width: '100%' }}
        />
      )}
      {showResult && result && (
        <div>
          <strong>Result:</strong> {result.status} ({result.score}/{result.maxScore})
        </div>
      )}
    </div>
  );
};
