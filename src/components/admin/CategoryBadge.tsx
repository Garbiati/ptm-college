// ============================================
// PTM College - Badge de Categoria
// ============================================
// Badge clicável para categoria
// ============================================

'use client';

import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  /** Dados da categoria */
  category: Category;
  /** Se está selecionada */
  isSelected?: boolean;
  /** Se é editável (mostra botão editar) */
  isEditable?: boolean;
  /** Callback ao clicar */
  onClick?: () => void;
  /** Callback ao editar */
  onEdit?: () => void;
  /** Contagem de módulos (opcional) */
  moduleCount?: number;
}

/**
 * CategoryBadge - Badge interativo para categoria
 *
 * Funcionalidades:
 * - Exibe ícone, nome e cor
 * - Clicável para filtrar
 * - Botão de edição opcional
 * - Contador de módulos opcional
 */
export function CategoryBadge({
  category,
  isSelected = false,
  isEditable = false,
  onClick,
  onEdit,
  moduleCount,
}: CategoryBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all',
        onClick ? 'cursor-pointer hover:opacity-80' : '',
        isSelected ? 'ring-2 ring-offset-2 ring-blue-500' : ''
      )}
      style={{ backgroundColor: category.color, color: 'white' }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <span>{category.icon}</span>
      <span>{category.name}</span>

      {moduleCount !== undefined && (
        <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded text-xs">{moduleCount}</span>
      )}

      {isEditable && onEdit && (
        <button
          onClick={e => {
            e.stopPropagation();
            onEdit();
          }}
          className="ml-1 p-0.5 hover:bg-white/20 rounded transition-colors"
          title="Editar categoria"
        >
          ✏️
        </button>
      )}
    </div>
  );
}
