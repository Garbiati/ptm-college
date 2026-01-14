// ============================================
// PTM College - Prisma Client Singleton
// ============================================
// Mantém uma única instância do Prisma Client
// em desenvolvimento para evitar hot-reload issues.
// ============================================

import { PrismaClient } from '@prisma/client';

// Declaração global para desenvolvimento
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Instância singleton do Prisma Client
 * Em desenvolvimento, reutiliza a mesma instância entre hot-reloads
 * Em produção, cria uma nova instância por módulo
 */
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

// Preserva a instância em desenvolvimento
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
