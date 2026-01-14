import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina classes CSS com Tailwind Merge
 * Evita conflitos de classes do Tailwind
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formata data para exibição em português
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Formata duração em minutos para texto legível
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
}

/**
 * Gera um ID único simples
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Calcula porcentagem de progresso
 */
export function calculateProgress(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

/**
 * Trunca texto com reticências
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Retorna cor de status baseada no estado
 */
export function getStatusColor(
  status: 'not-started' | 'in-progress' | 'completed' | 'failed'
): string {
  const colors = {
    'not-started': 'text-gray-500 bg-gray-100',
    'in-progress': 'text-blue-700 bg-blue-100',
    completed: 'text-green-700 bg-green-100',
    failed: 'text-red-700 bg-red-100',
  };
  return colors[status] || colors['not-started'];
}

/**
 * Retorna texto de status em português
 */
export function getStatusText(
  status: 'not-started' | 'in-progress' | 'completed' | 'failed'
): string {
  const texts = {
    'not-started': 'Não iniciado',
    'in-progress': 'Em andamento',
    completed: 'Concluído',
    failed: 'Reprovado',
  };
  return texts[status] || texts['not-started'];
}
