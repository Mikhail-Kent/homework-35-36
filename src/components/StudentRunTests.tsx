import React, { useState, useEffect } from 'react';
import { QuestionBlock } from './QuestionBlock';
import { TimerBox } from './TimerBox';
import { Question, checkQuestion, CheckResult } from '../utils/checkQuestion';

const sampleQuestions: Question[] = [
  {
    id: 'q1',
    type: 'single',
    text: 'What is 2 + 2?',
    options: ['3', '4', '5'],
    correctAnswer: '4',
    maxScore: 1
  },
  {
    id: 'q2',
    type: 'text',
    text: 'Describe React in one sentence.',
    maxScore: 1
  }
];

export const StudentRunTests: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [finished, setFinished] = useState(false);

  const totalTime = 60;
  const [remainingTime, setRemainingTime] = useState(totalTime);

  useEffect(() => {
    if (finished || remainingTime <= 0) {
      return;
    }
    const id = setInterval(() => {
      setRemainingTime(prev => {
        if (prev <= 1) {
          setFinished(true);
          setShowResult(true);
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [finished, remainingTime]);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    setShowResult(true);
    setFinished(true);
  };

  const results: Record<string, CheckResult> = {};
  let totalScore = 0;
  let totalMax = 0;
  if (showResult) {
    sampleQuestions.forEach(q => {
      const res = checkQuestion(q, answers[q.id] || null);
      results[q.id] = res;
      totalScore += res.score;
      totalMax += res.maxScore;
    });
  }

  const danger = remainingTime <= totalTime / 4;

  return (
    <div style={{ padding: 20 }}>
      <h2>Test</h2>
      <TimerBox remainingTime={remainingTime} danger={danger} finished={finished} />
      {sampleQuestions.map(q => (
        <QuestionBlock
          key={q.id}
          question={q}
          answer={answers[q.id] || ''}
          onChange={val => handleAnswerChange(q.id, val)}
          showResult={showResult}
          result={results[q.id]}
        />
      ))}

      {showResult && (
        <div>
          <strong>Total:</strong> {totalScore} / {totalMax}
        </div>
      )}

      <button onClick={handleSubmit} disabled={showResult}>
        Submit
      </button>
    </div>
  );
};
