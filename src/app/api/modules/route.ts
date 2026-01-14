// ============================================
// PTM College - API de Módulos de Treinamento
// ============================================
// GET /api/modules - Lista módulos
// POST /api/modules - Cria novo módulo
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

/**
 * GET /api/modules
 * Lista todos os módulos de treinamento
 *
 * Query params:
 * - published: 'true' | 'false' - Filtrar por status de publicação
 * - categoryId: string - Filtrar por categoria
 *
 * Retorna:
 * - 200: Lista de módulos
 * - 500: Erro interno
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const published = searchParams.get('published');
    const categoryId = searchParams.get('categoryId');

    // Construir filtro dinâmico
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const where: any = {};

    if (published === 'true') {
      where.isPublished = true;
    } else if (published === 'false') {
      where.isPublished = false;
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    // Busca módulos com relacionamentos
    const modules = await prisma.trainingModule.findMany({
      where,
      include: {
        category: true,
        contents: {
          orderBy: { order: 'asc' },
        },
        assessment: {
          include: {
            questions: {
              orderBy: { order: 'asc' },
              include: {
                options: {
                  orderBy: { order: 'asc' },
                },
              },
            },
          },
        },
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { order: 'asc' },
    });

    return NextResponse.json({
      success: true,
      data: modules,
    });
  } catch (error) {
    console.error('Erro ao buscar módulos:', error);
    return NextResponse.json({ success: false, error: 'Erro ao buscar módulos' }, { status: 500 });
  }
}

/**
 * POST /api/modules
 * Cria um novo módulo de treinamento
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Body:
 * - title: string (obrigatório)
 * - description: string
 * - categoryId: string (obrigatório)
 * - thumbnail: string
 * - contents: Content[]
 * - assessment: Assessment
 * - isPublished: boolean
 * - estimatedDuration: number
 *
 * Retorna:
 * - 201: Módulo criado
 * - 400: Dados inválidos
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 500: Erro interno
 */
export async function POST(request: NextRequest) {
  try {
    // Verifica autenticação
    const { payload, error } = await verifyAuth(request);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: error || 'Não autenticado' },
        { status: 401 }
      );
    }

    // Verifica se é diretor
    if (payload.role !== 'director') {
      return NextResponse.json(
        { success: false, error: 'Apenas diretores podem criar módulos' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validação básica
    if (!body.title || !body.categoryId) {
      return NextResponse.json(
        { success: false, error: 'Título e categoria são obrigatórios' },
        { status: 400 }
      );
    }

    // Verifica se categoria existe
    const category = await prisma.category.findUnique({
      where: { id: body.categoryId },
    });

    if (!category) {
      return NextResponse.json(
        { success: false, error: 'Categoria não encontrada' },
        { status: 400 }
      );
    }

    // Obtém próxima ordem
    const lastModule = await prisma.trainingModule.findFirst({
      orderBy: { order: 'desc' },
    });
    const nextOrder = (lastModule?.order || 0) + 1;

    // Cria módulo com transação
    const newModule = await prisma.$transaction(async tx => {
      // Cria o módulo
      const createdModule = await tx.trainingModule.create({
        data: {
          title: body.title,
          description: body.description || '',
          thumbnail: body.thumbnail,
          isPublished: body.isPublished || false,
          order: nextOrder,
          estimatedDuration: body.estimatedDuration || 30,
          categoryId: body.categoryId,
          createdById: payload.userId,
        },
      });

      // Cria conteúdos se fornecidos
      if (body.contents && Array.isArray(body.contents)) {
        for (const content of body.contents) {
          await tx.content.create({
            data: {
              type: content.type,
              title: content.title,
              data: content.data,
              order: content.order || 0,
              duration: content.duration,
              moduleId: createdModule.id,
            },
          });
        }
      }

      // Cria assessment se fornecido
      if (body.assessment) {
        const assessment = await tx.assessment.create({
          data: {
            title: body.assessment.title,
            description: body.assessment.description || '',
            passingScore: body.assessment.passingScore || 70,
            maxAttempts: body.assessment.maxAttempts || 3,
            timeLimit: body.assessment.timeLimit,
            moduleId: createdModule.id,
          },
        });

        // Cria questões
        if (body.assessment.questions && Array.isArray(body.assessment.questions)) {
          for (const question of body.assessment.questions) {
            const q = await tx.question.create({
              data: {
                text: question.text,
                explanation: question.explanation,
                order: question.order || 0,
                correctOptionId: question.correctOptionId,
                assessmentId: assessment.id,
              },
            });

            // Cria opções
            if (question.options && Array.isArray(question.options)) {
              for (const option of question.options) {
                await tx.questionOption.create({
                  data: {
                    id: option.id, // Mantém ID para referência em correctOptionId
                    text: option.text,
                    order: option.order || 0,
                    questionId: q.id,
                  },
                });
              }
            }
          }
        }
      }

      // Retorna módulo completo
      return tx.trainingModule.findUnique({
        where: { id: createdModule.id },
        include: {
          category: true,
          contents: { orderBy: { order: 'asc' } },
          assessment: {
            include: {
              questions: {
                orderBy: { order: 'asc' },
                include: { options: { orderBy: { order: 'asc' } } },
              },
            },
          },
        },
      });
    });

    return NextResponse.json(
      {
        success: true,
        data: newModule,
        message: 'Módulo criado com sucesso',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Erro ao criar módulo:', error);
    return NextResponse.json({ success: false, error: 'Erro ao criar módulo' }, { status: 500 });
  }
}
