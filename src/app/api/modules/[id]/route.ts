// ============================================
// PTM College - API de Módulo Individual
// ============================================
// GET /api/modules/[id] - Busca módulo
// PUT /api/modules/[id] - Atualiza módulo
// DELETE /api/modules/[id] - Remove módulo
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/modules/[id]
 * Busca um módulo específico por ID
 *
 * Retorna:
 * - 200: Dados do módulo
 * - 404: Módulo não encontrado
 * - 500: Erro interno
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const trainingModule = await prisma.trainingModule.findUnique({
      where: { id },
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
    });

    if (!trainingModule) {
      return NextResponse.json({ success: false, error: 'Módulo não encontrado' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: trainingModule,
    });
  } catch (error) {
    console.error('Erro ao buscar módulo:', error);
    return NextResponse.json({ success: false, error: 'Erro ao buscar módulo' }, { status: 500 });
  }
}

/**
 * PUT /api/modules/[id]
 * Atualiza um módulo existente
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Body: campos a serem atualizados
 *
 * Retorna:
 * - 200: Módulo atualizado
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 404: Módulo não encontrado
 * - 500: Erro interno
 */
export async function PUT(request: NextRequest, context: RouteContext) {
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
        { success: false, error: 'Apenas diretores podem editar módulos' },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    // Verifica se módulo existe
    const existingModule = await prisma.trainingModule.findUnique({
      where: { id },
    });

    if (!existingModule) {
      return NextResponse.json({ success: false, error: 'Módulo não encontrado' }, { status: 404 });
    }

    // Atualiza módulo
    const updatedModule = await prisma.$transaction(async tx => {
      // Atualiza dados básicos do módulo
      await tx.trainingModule.update({
        where: { id },
        data: {
          title: body.title,
          description: body.description,
          thumbnail: body.thumbnail,
          isPublished: body.isPublished,
          order: body.order,
          estimatedDuration: body.estimatedDuration,
          categoryId: body.categoryId,
        },
      });

      // Se conteúdos foram fornecidos, atualiza
      if (body.contents && Array.isArray(body.contents)) {
        // Remove conteúdos antigos
        await tx.content.deleteMany({ where: { moduleId: id } });

        // Cria novos conteúdos
        for (const content of body.contents) {
          await tx.content.create({
            data: {
              id: content.id,
              type: content.type,
              title: content.title,
              data: content.data,
              order: content.order || 0,
              duration: content.duration,
              moduleId: id,
            },
          });
        }
      }

      // Se assessment foi fornecido, atualiza
      if (body.assessment !== undefined) {
        // Remove assessment antigo
        await tx.assessment.deleteMany({ where: { moduleId: id } });

        if (body.assessment) {
          const assessment = await tx.assessment.create({
            data: {
              title: body.assessment.title,
              description: body.assessment.description || '',
              passingScore: body.assessment.passingScore || 70,
              maxAttempts: body.assessment.maxAttempts || 3,
              timeLimit: body.assessment.timeLimit,
              moduleId: id,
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
                      id: option.id,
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
      }

      // Retorna módulo atualizado
      return tx.trainingModule.findUnique({
        where: { id },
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

    return NextResponse.json({
      success: true,
      data: updatedModule,
      message: 'Módulo atualizado com sucesso',
    });
  } catch (error) {
    console.error('Erro ao atualizar módulo:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao atualizar módulo' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/modules/[id]
 * Remove um módulo
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Retorna:
 * - 200: Módulo removido
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 404: Módulo não encontrado
 * - 500: Erro interno
 */
export async function DELETE(request: NextRequest, context: RouteContext) {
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
        { success: false, error: 'Apenas diretores podem remover módulos' },
        { status: 403 }
      );
    }

    const { id } = await context.params;

    // Verifica se módulo existe
    const existingModule = await prisma.trainingModule.findUnique({
      where: { id },
    });

    if (!existingModule) {
      return NextResponse.json({ success: false, error: 'Módulo não encontrado' }, { status: 404 });
    }

    // Remove módulo (cascades para contents, assessment, progress)
    await prisma.trainingModule.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Módulo removido com sucesso',
    });
  } catch (error) {
    console.error('Erro ao remover módulo:', error);
    return NextResponse.json({ success: false, error: 'Erro ao remover módulo' }, { status: 500 });
  }
}
