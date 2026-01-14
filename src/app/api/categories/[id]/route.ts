// ============================================
// PTM College - API de Categoria Individual
// ============================================
// GET /api/categories/[id] - Busca categoria por ID
// PUT /api/categories/[id] - Atualiza categoria
// DELETE /api/categories/[id] - Remove categoria
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/categories/[id]
 * Busca uma categoria pelo ID
 *
 * Retorna:
 * - 200: Categoria encontrada
 * - 404: Categoria não encontrada
 * - 500: Erro interno
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { modules: true },
        },
      },
    });

    if (!category) {
      return NextResponse.json(
        { success: false, error: 'Categoria não encontrada' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: category,
    });
  } catch (error) {
    console.error('Erro ao buscar categoria:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar categoria' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/categories/[id]
 * Atualiza uma categoria existente
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Body:
 * - name: string
 * - slug: string
 * - description: string
 * - icon: string
 * - color: string (hex color)
 * - order: number
 *
 * Retorna:
 * - 200: Categoria atualizada
 * - 400: Dados inválidos
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 404: Categoria não encontrada
 * - 500: Erro interno
 */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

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
        { success: false, error: 'Apenas diretores podem editar categorias' },
        { status: 403 }
      );
    }

    // Verifica se categoria existe
    const existingCategory = await prisma.category.findUnique({
      where: { id },
    });

    if (!existingCategory) {
      return NextResponse.json(
        { success: false, error: 'Categoria não encontrada' },
        { status: 404 }
      );
    }

    const body = await request.json();

    // Verifica se novo slug já existe (se estiver sendo alterado)
    if (body.slug && body.slug !== existingCategory.slug) {
      const slugExists = await prisma.category.findUnique({
        where: { slug: body.slug },
      });

      if (slugExists) {
        return NextResponse.json(
          { success: false, error: 'Já existe uma categoria com este slug' },
          { status: 400 }
        );
      }
    }

    // Atualiza categoria
    const category = await prisma.category.update({
      where: { id },
      data: {
        name: body.name ?? existingCategory.name,
        slug: body.slug ?? existingCategory.slug,
        description: body.description ?? existingCategory.description,
        icon: body.icon ?? existingCategory.icon,
        color: body.color ?? existingCategory.color,
        order: body.order ?? existingCategory.order,
      },
    });

    return NextResponse.json({
      success: true,
      data: category,
      message: 'Categoria atualizada com sucesso',
    });
  } catch (error) {
    console.error('Erro ao atualizar categoria:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao atualizar categoria' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/categories/[id]
 * Remove uma categoria
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Nota: Não permite remover categorias com módulos associados
 *
 * Retorna:
 * - 200: Categoria removida
 * - 400: Categoria possui módulos
 * - 401: Não autenticado
 * - 403: Sem permissão
 * - 404: Categoria não encontrada
 * - 500: Erro interno
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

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
        { success: false, error: 'Apenas diretores podem remover categorias' },
        { status: 403 }
      );
    }

    // Verifica se categoria existe
    const existingCategory = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { modules: true },
        },
      },
    });

    if (!existingCategory) {
      return NextResponse.json(
        { success: false, error: 'Categoria não encontrada' },
        { status: 404 }
      );
    }

    // Não permite remover categoria com módulos
    if (existingCategory._count.modules > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Não é possível remover: categoria possui ${existingCategory._count.modules} módulo(s) associado(s)`,
        },
        { status: 400 }
      );
    }

    // Remove categoria
    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({
      success: true,
      message: 'Categoria removida com sucesso',
    });
  } catch (error) {
    console.error('Erro ao remover categoria:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao remover categoria' },
      { status: 500 }
    );
  }
}
