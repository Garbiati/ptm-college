'use client';

import { useState } from 'react';
import { Assessment, Question, UserAnswer } from '@/types';
import { Button, Card, CardContent, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/utils';

interface QuizPlayerProps {
  assessment: Assessment;
  onComplete: (answers: UserAnswer[], score: number, passed: boolean) => void;
  onCancel: () => void;
}

export const QuizPlayer = ({ assessment, onComplete, onCancel }: QuizPlayerProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [submittedAnswers, setSubmittedAnswers] = useState<UserAnswer[]>([]);

  const currentQuestion = assessment.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / assessment.questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === assessment.questions.length - 1;
  const hasAnswered = !!answers[currentQuestion?.id];

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (showResults) return;
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      submitQuiz();
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentQuestionIndex(prev => Math.max(0, prev - 1));
  };

  const submitQuiz = () => {
    const userAnswers: UserAnswer[] = assessment.questions.map(q => ({
      questionId: q.id,
      selectedOptionId: answers[q.id] || '',
      isCorrect: answers[q.id] === q.correctOptionId,
    }));

    const correctCount = userAnswers.filter(a => a.isCorrect).length;
    const score = Math.round((correctCount / assessment.questions.length) * 100);
    const passed = score >= assessment.passingScore;

    setSubmittedAnswers(userAnswers);
    setShowResults(true);
    onComplete(userAnswers, score, passed);
  };

  if (showResults) {
    const correctCount = submittedAnswers.filter(a => a.isCorrect).length;
    const score = Math.round((correctCount / assessment.questions.length) * 100);
    const passed = score >= assessment.passingScore;

    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-8 text-center">
          <div className={cn(
            'w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6',
            passed ? 'bg-[#4A9BD9]/10' : 'bg-red-100'
          )}>
            <span className="text-5xl">{passed ? '🎉' : '😔'}</span>
          </div>
          
          <h2 className="text-2xl font-bold text-[#0D2137] mb-2">
            {passed ? 'Parabéns!' : 'Não foi dessa vez'}
          </h2>
          
          <p className="text-gray-600 mb-6">
            {passed 
              ? 'Você foi aprovado na avaliação!'
              : `Você precisa de ${assessment.passingScore}% para aprovação. Tente novamente!`
            }
          </p>

          <div className={cn(
            'rounded-xl p-6 mb-6',
            passed ? 'bg-[#4A9BD9]/5' : 'bg-gray-50'
          )}>
            <div className={cn(
              'text-4xl font-bold mb-2',
              passed ? 'text-[#4A9BD9]' : 'text-[#0D2137]'
            )}>{score}%</div>
            <p className="text-gray-500">
              {correctCount} de {assessment.questions.length} questões corretas
            </p>
          </div>

          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={onCancel}>
              Voltar ao módulo
            </Button>
            {!passed && (
              <Button onClick={() => {
                setShowResults(false);
                setCurrentQuestionIndex(0);
                setAnswers({});
                setSubmittedAnswers([]);
              }}>
                Tentar novamente
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-[#0D2137]">{assessment.title}</h2>
          <span className="text-sm text-gray-500">
            Questão {currentQuestionIndex + 1} de {assessment.questions.length}
          </span>
        </div>
        <ProgressBar value={progress} size="sm" color="green" />
      </div>

      {/* Question Card */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <p className="text-lg text-[#0D2137] mb-6">{currentQuestion.text}</p>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.id;

              return (
                <button
                  key={option.id}
                  onClick={() => handleSelectOption(currentQuestion.id, option.id)}
                  className={cn(
                    'w-full p-4 rounded-lg border-2 text-left transition-all duration-200',
                    isSelected
                      ? 'border-[#4A9BD9] bg-[#4A9BD9]/5'
                      : 'border-gray-200 hover:border-[#4A9BD9]/50 hover:bg-[#4A9BD9]/5'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                        isSelected
                          ? 'border-[#4A9BD9] bg-[#4A9BD9]'
                          : 'border-gray-300'
                      )}
                    >
                      {isSelected && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <span className={cn(
                      'text-gray-700',
                      isSelected && 'text-[#4A9BD9] font-medium'
                    )}>
                      {option.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          ← Anterior
        </Button>

        <Button variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>

        <Button
          onClick={handleNext}
          disabled={!hasAnswered}
        >
          {isLastQuestion ? 'Finalizar' : 'Próxima →'}
        </Button>
      </div>
    </div>
  );
};
