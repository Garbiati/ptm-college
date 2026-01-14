// ============================================
// PTM College - API de Categorias
// ============================================
// GET /api/categories - Lista categorias
// POST /api/categories - Cria nova categoria
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { verifyAuth } from '@/lib/auth';

/**
 * GET /api/categories
 * Lista todas as categorias de treinamento
 *
 * Retorna:
 * - 200: Lista de categorias ordenadas
 * - 500: Erro interno
 */
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: { modules: true },
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar categorias' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/categories
 * Cria uma nova categoria
 *
 * Requer autenticação: Sim (apenas directors)
 *
 * Body:
 * - name: string (obrigatório)
 * - slug: string (obrigatório, único)
 * - description: string
 * - icon: string
 * - color: string (hex color)
 *
 * Retorna:
 * - 201: Categoria criada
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
        { success: false, error: 'Apenas diretores podem criar categorias' },
        { status: 403 }
      );
    }

    const body = await request.json();

    // Validação
    if (!body.name || !body.slug) {
      return NextResponse.json(
        { success: false, error: 'Nome e slug são obrigatórios' },
        { status: 400 }
      );
    }

    // Verifica se slug já existe
    const existingCategory = await prisma.category.findUnique({
      where: { slug: body.slug },
    });

    if (existingCategory) {
      return NextResponse.json(
        { success: false, error: 'Já existe uma categoria com este slug' },
        { status: 400 }
      );
    }

    // Obtém próxima ordem
    const lastCategory = await prisma.category.findFirst({
      orderBy: { order: 'desc' },
    });
    const nextOrder = (lastCategory?.order || 0) + 1;

    // Cria categoria
    const category = await prisma.category.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description || '',
        icon: body.icon || 'book',
        color: body.color || '#3b82f6',
        order: nextOrder,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: category,
        message: 'Categoria criada com sucesso',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Erro ao criar categoria:', error);
    return NextResponse.json({ success: false, error: 'Erro ao criar categoria' }, { status: 500 });
  }
}
