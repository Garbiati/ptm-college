// ============================================
// PTM College - Stats Card do Admin
// ============================================
// Cards de estatísticas para dashboard admin
// ============================================

'use client';

import { Card, CardContent } from '@/components/ui';

interface Stat {
  /** Valor numérico */
  value: number;
  /** Rótulo descritivo */
  label: string;
  /** Cor do valor (opcional) */
  color?: string;
  /** Ícone (opcional) */
  icon?: string;
}

interface AdminStatsProps {
  /** Lista de estatísticas */
  stats: Stat[];
}

/**
 * AdminStats - Grid de cards de estatísticas
 *
 * Exibe métricas principais do dashboard
 * em um grid responsivo de cards
 */
export function AdminStats({ stats }: AdminStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardContent className="p-4 text-center">
            {stat.icon && <span className="text-2xl mb-1 block">{stat.icon}</span>}
            <div className="text-2xl font-bold" style={{ color: stat.color || '#0D2137' }}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
