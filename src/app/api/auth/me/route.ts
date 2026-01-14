// ============================================
// PTM College - API de Usuário Atual
// ============================================
// GET /api/auth/me
// Retorna dados do usuário autenticado
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';
import prisma from '@/lib/prisma';

/**
 * GET /api/auth/me
 * Retorna dados do usuário autenticado
 *
 * Headers:
 * - Authorization: Bearer <token>
 *
 * Retorna:
 * - 200: Dados do usuário
 * - 401: Não autenticado
 * - 500: Erro interno
 */
export async function GET(request: NextRequest) {
  try {
    // Verifica autenticação
    const { payload, error } = await verifyAuth(request);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: error || 'Não autenticado' },
        { status: 401 }
      );
    }

    // Busca dados atualizados do usuário
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        crm: true,
        specialty: true,
        avatar: true,
        createdAt: true,
      },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Usuário não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Erro na API de usuário atual:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
