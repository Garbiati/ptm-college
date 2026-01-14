// ============================================
// PTM College - Biblioteca de Autenticação
// ============================================
// Funções utilitárias para autenticação JWT
// usando a biblioteca 'jose' (compatível com Edge Runtime)
// ============================================

import { SignJWT, jwtVerify, JWTPayload } from 'jose';
import { cookies } from 'next/headers';
import prisma from './prisma';
import bcrypt from 'bcryptjs';

// ============================================
// Constantes de Configuração
// ============================================

// Nome do cookie que armazena o token
export const AUTH_COOKIE_NAME = 'ptm-auth-token';

// Tempo de expiração do token (24 horas)
const TOKEN_EXPIRATION = '24h';

// Secret key para assinar tokens (convertida para Uint8Array)
const getSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET não está definido nas variáveis de ambiente');
  }
  return new TextEncoder().encode(secret);
};

// ============================================
// Tipos
// ============================================

/**
 * Payload do token JWT
 * Contém informações básicas do usuário para evitar consultas ao banco
 */
export interface TokenPayload extends JWTPayload {
  userId: string;
  email: string;
  role: 'doctor' | 'director';
  name: string;
}

/**
 * Resultado da autenticação
 */
export interface AuthResult {
  success: boolean;
  user?: {
    id: string;
    email: string;
    name: string;
    role: string;
    crm: string;
    specialty?: string | null;
    avatar?: string | null;
  };
  token?: string;
  error?: string;
}

/**
 * Usuário autenticado (sem dados sensíveis)
 */
export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  role: 'doctor' | 'director';
  crm: string;
  specialty?: string | null;
  avatar?: string | null;
}

// ============================================
// Funções de Autenticação
// ============================================

/**
 * Realiza login do usuário
 * Valida credenciais e retorna token JWT
 *
 * @param email - Email do usuário
 * @param password - Senha em texto plano
 * @returns Resultado da autenticação com token
 */
export async function login(email: string, password: string): Promise<AuthResult> {
  try {
    // Busca usuário pelo email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Usuário não encontrado
    if (!user) {
      return {
        success: false,
        error: 'Email ou senha inválidos',
      };
    }

    // Verifica senha com bcrypt
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return {
        success: false,
        error: 'Email ou senha inválidos',
      };
    }

    // Gera token JWT
    const token = await generateToken({
      userId: user.id,
      email: user.email,
      role: user.role as 'doctor' | 'director',
      name: user.name,
    });

    // Salva sessão no banco (opcional, para invalidação futura)
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    await prisma.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt,
      },
    });

    // Retorna dados do usuário (sem senha)
    return {
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        crm: user.crm,
        specialty: user.specialty,
        avatar: user.avatar,
      },
      token,
    };
  } catch (error) {
    console.error('Erro no login:', error);
    return {
      success: false,
      error: 'Erro interno do servidor',
    };
  }
}

/**
 * Realiza logout do usuário
 * Remove a sessão do banco de dados
 *
 * @param token - Token JWT a ser invalidado
 */
export async function logout(token: string): Promise<void> {
  try {
    await prisma.session.deleteMany({
      where: { token },
    });
  } catch (error) {
    console.error('Erro no logout:', error);
  }
}

/**
 * Gera um token JWT assinado
 *
 * @param payload - Dados a serem incluídos no token
 * @returns Token JWT assinado
 */
export async function generateToken(payload: Omit<TokenPayload, 'iat' | 'exp'>): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRATION)
    .sign(getSecretKey());

  return token;
}

/**
 * Verifica e decodifica um token JWT
 *
 * @param token - Token JWT a ser verificado
 * @returns Payload do token ou null se inválido
 */
export async function verifyToken(token: string): Promise<TokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as TokenPayload;
  } catch {
    return null;
  }
}

/**
 * Obtém o token do cookie de autenticação
 * Para uso em Server Components e Route Handlers
 *
 * @returns Token JWT ou null se não existir
 */
export async function getTokenFromCookies(): Promise<string | null> {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get(AUTH_COOKIE_NAME);
  return tokenCookie?.value || null;
}

/**
 * Obtém o usuário autenticado a partir do token no cookie
 * Para uso em Server Components e Route Handlers
 *
 * @returns Usuário autenticado ou null se não logado
 */
export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const token = await getTokenFromCookies();

  if (!token) {
    return null;
  }

  // Verifica se o token é válido
  const payload = await verifyToken(token);
  if (!payload) {
    return null;
  }

  // Verifica se a sessão ainda existe no banco
  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    // Sessão expirada ou não encontrada
    return null;
  }

  // Atualiza último acesso
  await prisma.session.update({
    where: { id: session.id },
    data: { lastAccessAt: new Date() },
  });

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role as 'doctor' | 'director',
    crm: session.user.crm,
    specialty: session.user.specialty,
    avatar: session.user.avatar,
  };
}

/**
 * Verifica se o usuário tem uma determinada role
 *
 * @param requiredRole - Role necessária
 * @returns True se o usuário tem a role, false caso contrário
 */
export async function hasRole(requiredRole: 'doctor' | 'director'): Promise<boolean> {
  const user = await getAuthenticatedUser();
  if (!user) return false;

  // Director tem acesso a tudo
  if (user.role === 'director') return true;

  return user.role === requiredRole;
}

/**
 * Middleware helper para verificar autenticação em API Routes
 *
 * @param request - Request do Next.js
 * @returns Payload do token ou null se não autenticado
 */
export async function verifyAuth(
  request: Request
): Promise<{ payload: TokenPayload | null; error?: string }> {
  // Tenta obter token do header Authorization
  const authHeader = request.headers.get('Authorization');
  let token: string | null = null;

  if (authHeader?.startsWith('Bearer ')) {
    token = authHeader.slice(7);
  } else {
    // Fallback para cookie (se existir no request)
    const cookieHeader = request.headers.get('Cookie');
    if (cookieHeader) {
      const cookies = Object.fromEntries(
        cookieHeader.split(';').map(c => {
          const [key, ...values] = c.trim().split('=');
          return [key, values.join('=')];
        })
      );
      token = cookies[AUTH_COOKIE_NAME] || null;
    }
  }

  if (!token) {
    return { payload: null, error: 'Token não fornecido' };
  }

  const payload = await verifyToken(token);
  if (!payload) {
    return { payload: null, error: 'Token inválido ou expirado' };
  }

  // Verifica sessão no banco
  const session = await prisma.session.findUnique({
    where: { token },
  });

  if (!session || session.expiresAt < new Date()) {
    return { payload: null, error: 'Sessão expirada' };
  }

  return { payload };
}

/**
 * Hash de senha usando bcrypt
 * Útil para criar novos usuários
 *
 * @param password - Senha em texto plano
 * @returns Hash da senha
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}
