'use client';

import { Content } from '@/types';
import { cn } from '@/lib/utils';

interface ContentSidebarProps {
  contents: Content[];
  currentContentId: string;
  completedContentIds: string[];
  onSelectContent: (contentId: string) => void;
}

export const ContentSidebar = ({
  contents,
  currentContentId,
  completedContentIds,
  onSelectContent,
}: ContentSidebarProps) => {
  const getContentIcon = (type: Content['type']) => {
    const icons = {
      text: '📄',
      pdf: '📑',
      image: '🖼️',
      video: '🎬',
    };
    return icons[type] || '📄';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Conteúdo do Módulo</h3>
        <p className="text-sm text-gray-500">
          {completedContentIds.length} de {contents.length} concluídos
        </p>
      </div>

      <nav className="p-2">
        {contents.map((content, index) => {
          const isCompleted = completedContentIds.includes(content.id);
          const isCurrent = content.id === currentContentId;

          return (
            <button
              key={content.id}
              onClick={() => onSelectContent(content.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors',
                isCurrent
                  ? 'bg-blue-50 border border-blue-200'
                  : 'hover:bg-gray-50'
              )}
            >
              {/* Indicador de status */}
              <div
                className={cn(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0',
                  isCompleted
                    ? 'bg-green-100 text-green-700'
                    : isCurrent
                    ? 'bg-blue-100 text-blue-700'
                    : 'bg-gray-100 text-gray-500'
                )}
              >
                {isCompleted ? '✓' : index + 1}
              </div>

              {/* Informações do conteúdo */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm">{getContentIcon(content.type)}</span>
                  <span
                    className={cn(
                      'text-sm font-medium truncate',
                      isCurrent ? 'text-blue-700' : 'text-gray-700'
                    )}
                  >
                    {content.title}
                  </span>
                </div>
                {content.duration && (
                  <span className="text-xs text-gray-500">{content.duration} min</span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
