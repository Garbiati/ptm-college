// ============================================
// PTM College - API de Logout
// ============================================
// POST /api/auth/logout
// Encerra sessão do usuário e remove token
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { logout, AUTH_COOKIE_NAME } from '@/lib/auth';

/**
 * POST /api/auth/logout
 * Encerra a sessão do usuário
 *
 * Headers:
 * - Authorization: Bearer <token> (opcional se cookie estiver presente)
 *
 * Retorna:
 * - 200: Logout realizado com sucesso
 * - 500: Erro interno
 */
export async function POST(request: NextRequest) {
  try {
    // Obtém token do request
    const authHeader = request.headers.get('Authorization');
    let token: string | null = null;

    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.slice(7);
    } else {
      token = request.cookies.get(AUTH_COOKIE_NAME)?.value || null;
    }

    // Remove sessão do banco se token existir
    if (token) {
      await logout(token);
    }

    // Cria response removendo o cookie
    const response = NextResponse.json({
      success: true,
      message: 'Logout realizado com sucesso',
    });

    // Remove cookie de autenticação
    response.cookies.delete(AUTH_COOKIE_NAME);

    return response;
  } catch (error) {
    console.error('Erro na API de logout:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
