// ============================================
// PTM College - API de Estatísticas do Dashboard
// ============================================
// GET /api/stats/[userId]
// Retorna estatísticas de progresso do usuário
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

interface RouteContext {
  params: Promise<{ userId: string }>;
}

/**
 * GET /api/stats/[userId]
 * Retorna estatísticas de progresso para o dashboard
 *
 * Retorna:
 * - 200: Estatísticas do usuário
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 500: Erro interno
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { userId } = await context.params;

    // Verifica autenticação
    const { payload, error } = await verifyAuth(request);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: error || 'Não autenticado' },
        { status: 401 }
      );
    }

    // Apenas diretores podem ver stats de outros usuários
    if (payload.userId !== userId && payload.role !== 'director') {
      return NextResponse.json({ success: false, error: 'Sem permissão' }, { status: 403 });
    }

    // Conta módulos publicados
    const totalModules = await prisma.trainingModule.count({
      where: { isPublished: true },
    });

    // Busca progresso do usuário
    const progressList = await prisma.userProgress.findMany({
      where: { userId },
      include: {
        module: {
          select: {
            estimatedDuration: true,
          },
        },
      },
    });

    const completedModules = progressList.filter(p => p.status === 'completed').length;
    const inProgressModules = progressList.filter(p => p.status === 'in-progress').length;

    // Busca tentativas de avaliação para calcular média
    const attempts = await prisma.assessmentAttempt.findMany({
      where: {
        userId,
        passed: true,
      },
      select: {
        score: true,
      },
    });

    const averageScore =
      attempts.length > 0
        ? Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length)
        : 0;

    // Calcula horas de treinamento (módulos completados)
    const completedProgress = progressList.filter(p => p.status === 'completed');
    const totalMinutes = completedProgress.reduce(
      (sum, p) => sum + (p.module.estimatedDuration || 0),
      0
    );
    const totalTrainingHours = Math.round((totalMinutes / 60) * 10) / 10;

    return NextResponse.json({
      success: true,
      data: {
        totalModules,
        completedModules,
        inProgressModules,
        averageScore,
        totalTrainingHours,
      },
    });
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar estatísticas' },
      { status: 500 }
    );
  }
}
