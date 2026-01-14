// ============================================
// PTM College - API de Login
// ============================================
// POST /api/auth/login
// Autentica usuário e retorna token JWT
// ============================================

import { NextRequest, NextResponse } from 'next/server';
import { login, AUTH_COOKIE_NAME } from '@/lib/auth';

/**
 * POST /api/auth/login
 * Realiza autenticação do usuário
 *
 * Body:
 * - email: string (obrigatório)
 * - password: string (obrigatório)
 *
 * Retorna:
 * - 200: Sucesso com dados do usuário e token
 * - 400: Email ou senha não fornecidos
 * - 401: Credenciais inválidas
 * - 500: Erro interno
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validação de campos obrigatórios
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email e senha são obrigatórios' },
        { status: 400 }
      );
    }

    // Tenta fazer login
    const result = await login(email, password);

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 401 });
    }

    // Cria response com cookie de autenticação
    const response = NextResponse.json({
      success: true,
      data: {
        user: result.user,
        token: result.token,
      },
      message: 'Login realizado com sucesso',
    });

    // Define cookie httpOnly para segurança
    response.cookies.set(AUTH_COOKIE_NAME, result.token!, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 horas
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Erro na API de login:', error);
    return NextResponse.json(
      { success: false, error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
