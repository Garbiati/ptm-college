// ============================================
// PTM College - API de Progresso do Usuário
// ============================================
// GET /api/progress/[userId] - Busca progresso
// POST /api/progress/[userId] - Atualiza progresso
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

interface RouteContext {
  params: Promise<{ userId: string }>;
}

/**
 * GET /api/progress/[userId]
 * Busca progresso de um usuário
 *
 * Query params:
 * - moduleId: string - Filtrar por módulo específico
 *
 * Retorna:
 * - 200: Progresso do usuário
 * - 401: Não autenticado
 * - 403: Sem permissão para ver progresso de outro usuário
 * - 500: Erro interno
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { userId } = await context.params;
    const { searchParams } = new URL(request.url);
    const moduleId = searchParams.get('moduleId');

    // Verifica autenticação
    const { payload, error } = await verifyAuth(request);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: error || 'Não autenticado' },
        { status: 401 }
      );
    }

    // Apenas diretores podem ver progresso de outros usuários
    if (payload.userId !== userId && payload.role !== 'director') {
      return NextResponse.json(
        { success: false, error: 'Sem permissão para ver progresso de outro usuário' },
        { status: 403 }
      );
    }

    // Busca progresso
    if (moduleId) {
      // Progresso de um módulo específico
      const progress = await prisma.userProgress.findUnique({
        where: {
          userId_moduleId: {
            userId,
            moduleId,
          },
        },
        include: {
          module: {
            select: {
              id: true,
              title: true,
              estimatedDuration: true,
            },
          },
        },
      });

      // Busca tentativas de avaliação
      let assessmentAttempts: unknown[] = [];
      if (progress) {
        const progressModule = await prisma.trainingModule.findUnique({
          where: { id: moduleId },
          include: { assessment: true },
        });

        if (progressModule?.assessment) {
          assessmentAttempts = await prisma.assessmentAttempt.findMany({
            where: {
              userId,
              assessmentId: progressModule.assessment.id,
            },
            include: {
              answers: true,
            },
            orderBy: { createdAt: 'desc' },
          });
        }
      }

      return NextResponse.json({
        success: true,
        data: progress
          ? {
              ...progress,
              completedContents: JSON.parse(progress.completedContents),
              assessmentAttempts,
            }
          : null,
      });
    }

    // Progresso de todos os módulos
    const progressList = await prisma.userProgress.findMany({
      where: { userId },
      include: {
        module: {
          select: {
            id: true,
            title: true,
            estimatedDuration: true,
            assessment: {
              select: { id: true },
            },
          },
        },
      },
      orderBy: { lastAccessedAt: 'desc' },
    });

    // Formata dados
    const formattedProgress = progressList.map(p => ({
      ...p,
      completedContents: JSON.parse(p.completedContents),
    }));

    return NextResponse.json({
      success: true,
      data: formattedProgress,
    });
  } catch (error) {
    console.error('Erro ao buscar progresso:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar progresso' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/progress/[userId]
 * Atualiza ou cria progresso do usuário em um módulo
 *
 * Body:
 * - moduleId: string (obrigatório)
 * - completedContentId: string - ID do conteúdo a marcar como completo
 * - status: string - Status do progresso
 *
 * Retorna:
 * - 200: Progresso atualizado
 * - 400: Dados inválidos
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 500: Erro interno
 */
export async function POST(request: NextRequest, context: RouteContext) {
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

    // Usuário só pode atualizar próprio progresso
    if (payload.userId !== userId) {
      return NextResponse.json(
        { success: false, error: 'Sem permissão para atualizar progresso de outro usuário' },
        { status: 403 }
      );
    }

    const body = await request.json();

    if (!body.moduleId) {
      return NextResponse.json(
        { success: false, error: 'moduleId é obrigatório' },
        { status: 400 }
      );
    }

    // Verifica se módulo existe
    const trainingModule = await prisma.trainingModule.findUnique({
      where: { id: body.moduleId },
      include: { contents: true, assessment: true },
    });

    if (!trainingModule) {
      return NextResponse.json({ success: false, error: 'Módulo não encontrado' }, { status: 404 });
    }

    // Busca ou cria progresso
    let progress = await prisma.userProgress.findUnique({
      where: {
        userId_moduleId: {
          userId,
          moduleId: body.moduleId,
        },
      },
    });

    if (!progress) {
      // Cria novo progresso
      progress = await prisma.userProgress.create({
        data: {
          userId,
          moduleId: body.moduleId,
          status: 'in-progress',
          completedContents: '[]',
        },
      });
    }

    // Atualiza progresso
    const completedContents: string[] = JSON.parse(progress.completedContents);

    // Adiciona conteúdo completado
    if (body.completedContentId && !completedContents.includes(body.completedContentId)) {
      completedContents.push(body.completedContentId);
    }

    // Determina status
    let status = body.status || progress.status;
    let completedAt = progress.completedAt;

    // Verifica se completou todos os conteúdos
    const allContentsCompleted = trainingModule.contents.every(c =>
      completedContents.includes(c.id)
    );

    if (allContentsCompleted && !trainingModule.assessment) {
      // Módulo sem avaliação - completa automaticamente
      status = 'completed';
      completedAt = new Date();
    } else if (completedContents.length > 0 && status === 'not-started') {
      status = 'in-progress';
    }

    // Atualiza no banco
    const updatedProgress = await prisma.userProgress.update({
      where: { id: progress.id },
      data: {
        completedContents: JSON.stringify(completedContents),
        status,
        completedAt,
        lastAccessedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        ...updatedProgress,
        completedContents,
      },
      message: 'Progresso atualizado com sucesso',
    });
  } catch (error) {
    console.error('Erro ao salvar progresso:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao salvar progresso' },
      { status: 500 }
    );
  }
}
