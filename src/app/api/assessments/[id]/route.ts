// ============================================
// PTM College - API de Avaliações
// ============================================
// POST /api/assessments/[id]/submit - Submete respostas
// GET /api/assessments/[id]/attempts - Lista tentativas
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/assessments/[id]
 * Busca uma avaliação por ID
 *
 * Retorna:
 * - 200: Dados da avaliação
 * - 404: Avaliação não encontrada
 * - 500: Erro interno
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const assessment = await prisma.assessment.findUnique({
      where: { id },
      include: {
        questions: {
          orderBy: { order: 'asc' },
          include: {
            options: {
              orderBy: { order: 'asc' },
            },
          },
        },
        module: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    if (!assessment) {
      return NextResponse.json(
        { success: false, error: 'Avaliação não encontrada' },
        { status: 404 }
      );
    }

    // Remove correctOptionId das questões para não expor respostas
    const safeAssessment = {
      ...assessment,
      questions: assessment.questions.map(q => ({
        id: q.id,
        text: q.text,
        order: q.order,
        options: q.options,
        // Não inclui correctOptionId e explanation
      })),
    };

    return NextResponse.json({
      success: true,
      data: safeAssessment,
    });
  } catch (error) {
    console.error('Erro ao buscar avaliação:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar avaliação' },
      { status: 500 }
    );
  }
}
