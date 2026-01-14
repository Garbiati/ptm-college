// ============================================
// PTM College - Card de Módulo (Admin)
// ============================================
// Card para exibir módulo na listagem admin
// ============================================

'use client';

import Link from 'next/link';
import { Button, Badge } from '@/components/ui';
import { TrainingModule, Category } from '@/types';
import { formatDate, formatDuration } from '@/lib/utils';

interface ModuleCardProps {
  /** Dados do módulo */
  trainingModule: TrainingModule;
  /** Categoria do módulo */
  category?: Category;
  /** Callback ao clicar em excluir */
  onDelete?: (moduleId: string) => void;
  /** Estado de loading */
  isDeleting?: boolean;
}

/**
 * ModuleCard - Card compacto para listagem de módulos
 *
 * Exibe:
 * - Título e descrição
 * - Status (publicado/rascunho)
 * - Categoria
 * - Estatísticas (conteúdos, duração)
 * - Ações (ver, editar, excluir)
 */
export function ModuleCard({
  trainingModule,
  category,
  onDelete,
  isDeleting = false,
}: ModuleCardProps) {
  return (
    <div className="p-4 hover:bg-gray-50 transition-colors border-b last:border-b-0">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {/* Título e badges */}
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 truncate">{trainingModule.title}</h3>
            <Badge variant={trainingModule.isPublished ? 'success' : 'warning'}>
              {trainingModule.isPublished ? 'Publicado' : 'Rascunho'}
            </Badge>
            {category && (
              <Badge
                className="text-xs"
                style={{ backgroundColor: category.color, color: 'white' }}
              >
                {category.icon} {category.name}
              </Badge>
            )}
          </div>

          {/* Descrição */}
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{trainingModule.description}</p>

          {/* Metadados */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              📚 {trainingModule.contents?.length || 0} conteúdos
            </span>
            <span className="flex items-center gap-1">
              ⏱️ {formatDuration(trainingModule.estimatedDuration)}
            </span>
            {trainingModule.assessment && (
              <span className="flex items-center gap-1">📝 Avaliação</span>
            )}
            <span className="flex items-center gap-1">
              🔄 {formatDate(trainingModule.updatedAt)}
            </span>
          </div>
        </div>

        {/* Ações */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href={`/training/${trainingModule.id}`}>
            <Button variant="ghost" size="sm" title="Visualizar">
              👁️ Ver
            </Button>
          </Link>
          <Link href={`/admin/modules/${trainingModule.id}`}>
            <Button variant="outline" size="sm" title="Editar">
              ✏️ Editar
            </Button>
          </Link>
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => onDelete(trainingModule.id)}
              disabled={isDeleting}
              title="Excluir"
            >
              🗑️
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
