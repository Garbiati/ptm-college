'use client';

import { Assessment, AssessmentAttempt } from '@/types';
import { Card, CardContent, Badge, Button } from '@/components/ui';
import { formatDate } from '@/lib/utils';

interface AssessmentCardProps {
  assessment: Assessment;
  attempts: AssessmentAttempt[];
  onStartAssessment: () => void;
  disabled?: boolean;
}

export const AssessmentCard = ({
  assessment,
  attempts,
  onStartAssessment,
  disabled = false,
}: AssessmentCardProps) => {
  const hasAttempts = attempts.length > 0;
  const lastAttempt = hasAttempts ? attempts[attempts.length - 1] : null;
  const hasPassed = attempts.some(a => a.passed);
  const remainingAttempts = assessment.maxAttempts - attempts.length;

  return (
    <Card className="overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📝</span>
            <div>
              <h3 className="font-semibold text-lg">{assessment.title}</h3>
              <p className="text-blue-100 text-sm">{assessment.description}</p>
            </div>
          </div>
          {hasPassed && (
            <Badge className="bg-green-500 text-white">
              ✓ Aprovado
            </Badge>
          )}
        </div>
      </div>

      <CardContent className="p-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {assessment.questions.length}
            </div>
            <div className="text-sm text-gray-500">Questões</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {assessment.passingScore}%
            </div>
            <div className="text-sm text-gray-500">Nota mínima</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {assessment.timeLimit || '∞'}
            </div>
            <div className="text-sm text-gray-500">
              {assessment.timeLimit ? 'Minutos' : 'Sem limite'}
            </div>
          </div>
        </div>

        {/* Histórico de tentativas */}
        {hasAttempts && (
          <div className="mb-6">
            <h4 className="font-medium text-gray-900 mb-3">Histórico de Tentativas</h4>
            <div className="space-y-2">
              {attempts.map((attempt, index) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">#{index + 1}</span>
                    <div>
                      <span className="font-medium text-gray-900">{attempt.score}%</span>
                      <span className="text-gray-500 text-sm ml-2">
                        {formatDate(attempt.completedAt)}
                      </span>
                    </div>
                  </div>
                  <Badge variant={attempt.passed ? 'success' : 'danger'}>
                    {attempt.passed ? 'Aprovado' : 'Reprovado'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Ações */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            {hasPassed ? (
              <span className="text-green-600 font-medium">Avaliação concluída com sucesso!</span>
            ) : remainingAttempts > 0 ? (
              <span>{remainingAttempts} tentativa(s) restante(s)</span>
            ) : (
              <span className="text-red-600">Sem tentativas restantes</span>
            )}
          </div>
          <Button
            onClick={onStartAssessment}
            disabled={disabled || hasPassed || remainingAttempts <= 0}
          >
            {hasPassed ? 'Concluído' : hasAttempts ? 'Tentar novamente' : 'Iniciar avaliação'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
