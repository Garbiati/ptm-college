// ============================================
// PTM College - API de Submissão de Avaliação
// ============================================
// POST /api/assessments/[id]/submit
// Submete respostas de uma avaliação
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * POST /api/assessments/[id]/submit
 * Submete respostas de uma avaliação
 *
 * Body:
 * - answers: Array<{ questionId: string, selectedOptionId: string }>
 *
 * Retorna:
 * - 200: Resultado da avaliação
 * - 400: Dados inválidos ou limite de tentativas atingido
 * - 401: Não autenticado
 * - 404: Avaliação não encontrada
 * - 500: Erro interno
 */
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { id: assessmentId } = await context.params;

    // Verifica autenticação
    const { payload, error } = await verifyAuth(request);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: error || 'Não autenticado' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Valida answers
    if (!body.answers || !Array.isArray(body.answers)) {
      return NextResponse.json(
        { success: false, error: 'Respostas são obrigatórias' },
        { status: 400 }
      );
    }

    // Busca avaliação com questões
    const assessment = await prisma.assessment.findUnique({
      where: { id: assessmentId },
      include: {
        questions: {
          include: { options: true },
        },
        module: true,
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Avaliação não encontrada' },
        { status: 404 }
      );
    }

    // Verifica número de tentativas
    const previousAttempts = await prisma.assessmentAttempt.count({
      where: {
        userId: payload.userId,
        assessmentId,
      },
    });

    if (previousAttempts >= assessment.maxAttempts) {
      return NextResponse.json(
        {
          success: false,
          error: `Limite de ${assessment.maxAttempts} tentativas atingido`,
        },
        { status: 400 }
      );
    }

    // Processa respostas
    const answersMap = new Map(
      body.answers.map((a: { questionId: string; selectedOptionId: string }) => [
        a.questionId,
        a.selectedOptionId,
      ])
    );

    let correctCount = 0;
    const processedAnswers: Array<{
      questionId: string;
      selectedOptionId: string;
      isCorrect: boolean;
    }> = [];

    for (const question of assessment.questions) {
      const selectedOptionId = answersMap.get(question.id) as string | undefined;
      const isCorrect = selectedOptionId === question.correctOptionId;

      if (isCorrect) {
        correctCount++;
      }

      processedAnswers.push({
        questionId: question.id,
        selectedOptionId: selectedOptionId || '',
        isCorrect,
      });
    }

    // Calcula nota
    const score = Math.round((correctCount / assessment.questions.length) * 100);
    const passed = score >= assessment.passingScore;

    // Cria tentativa
    const attempt = await prisma.assessmentAttempt.create({
      data: {
        userId: payload.userId,
        assessmentId,
        score,
        passed,
        answers: {
          create: processedAnswers,
        },
      },
      include: {
        answers: true,
      },
    });

    // Atualiza progresso do usuário se passou
    if (passed) {
      await prisma.userProgress.upsert({
        where: {
          userId_moduleId: {
            userId: payload.userId,
            moduleId: assessment.moduleId,
          },
        },
        create: {
          userId: payload.userId,
          moduleId: assessment.moduleId,
          status: 'completed',
          completedAt: new Date(),
        },
        update: {
          status: 'completed',
          completedAt: new Date(),
        },
      });
    } else if (previousAttempts + 1 >= assessment.maxAttempts) {
      // Atingiu limite sem passar
      await prisma.userProgress.upsert({
        where: {
          userId_moduleId: {
            userId: payload.userId,
            moduleId: assessment.moduleId,
          },
        },
        create: {
          userId: payload.userId,
          moduleId: assessment.moduleId,
          status: 'failed',
        },
        update: {
          status: 'failed',
        },
      });
    }

    // Prepara resultado com explicações
    const results = assessment.questions.map(q => {
      const answer = processedAnswers.find(a => a.questionId === q.id);
      return {
        questionId: q.id,
        questionText: q.text,
        selectedOptionId: answer?.selectedOptionId || '',
        correctOptionId: q.correctOptionId,
        isCorrect: answer?.isCorrect || false,
        explanation: q.explanation,
        options: q.options,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        attemptId: attempt.id,
        score,
        passed,
        passingScore: assessment.passingScore,
        correctCount,
        totalQuestions: assessment.questions.length,
        attemptsUsed: previousAttempts + 1,
        maxAttempts: assessment.maxAttempts,
        results,
      },
      message: passed ? 'Parabéns! Você foi aprovado!' : 'Você não atingiu a nota mínima.',
    });
  } catch (error) {
    console.error('Erro ao submeter avaliação:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao submeter avaliação' },
      { status: 500 }
    );
  }
}
