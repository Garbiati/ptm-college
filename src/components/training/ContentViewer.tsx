'use client';

import { Content } from '@/types';
import { cn } from '@/lib/utils';

interface ContentViewerProps {
  content: Content;
  onComplete: (contentId: string) => void;
  isCompleted: boolean;
}

export const ContentViewer = ({ content, onComplete, isCompleted }: ContentViewerProps) => {
  const getContentIcon = (type: Content['type']) => {
    const icons = {
      text: '📄',
      pdf: '📑',
      image: '🖼️',
      video: '🎬',
    };
    return icons[type] || '📄';
  };

  const renderContent = () => {
    switch (content.type) {
      case 'text':
        return (
          <div className="prose prose-blue max-w-none">
            {/* Renderiza markdown como HTML simples para o POC */}
            <div
              className="whitespace-pre-wrap"
              dangerouslySetInnerHTML={{
                __html: content.data
                  .replace(
                    /^# (.*$)/gm,
                    '<h1 class="text-2xl font-bold text-gray-900 mb-4">$1</h1>'
                  )
                  .replace(
                    /^## (.*$)/gm,
                    '<h2 class="text-xl font-semibold text-gray-800 mt-6 mb-3">$1</h2>'
                  )
                  .replace(
                    /^### (.*$)/gm,
                    '<h3 class="text-lg font-medium text-gray-700 mt-4 mb-2">$1</h3>'
                  )
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/^- (.*$)/gm, '<li class="ml-4">$1</li>')
                  .replace(
                    /^> (.*$)/gm,
                    '<blockquote class="border-l-4 border-blue-500 pl-4 py-2 my-4 bg-blue-50 rounded-r">$1</blockquote>'
                  )
                  .replace(/\n\n/g, '</p><p class="my-3">')
                  .replace(/✅/g, '<span class="text-green-600">✅</span>')
                  .replace(/❌/g, '<span class="text-red-600">❌</span>')
                  .replace(/⚠️/g, '<span class="text-yellow-600">⚠️</span>'),
              }}
            />
          </div>
        );

      case 'pdf':
        return (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <span className="text-6xl mb-4 block">📑</span>
            <p className="text-gray-600 mb-4">Visualizador de PDF</p>
            <a
              href={content.data}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Abrir PDF
            </a>
          </div>
        );

      case 'image':
        return (
          <div className="rounded-lg overflow-hidden bg-gray-100 p-4">
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-6xl">🖼️</span>
            </div>
            <p className="text-center text-gray-500 mt-2 text-sm">Imagem: {content.title}</p>
          </div>
        );

      case 'video':
        return (
          <div className="rounded-lg overflow-hidden bg-gray-900 aspect-video flex items-center justify-center">
            <div className="text-center text-white">
              <span className="text-6xl mb-4 block">🎬</span>
              <p className="text-gray-300">Player de vídeo</p>
            </div>
          </div>
        );

      default:
        return <p className="text-gray-500">Tipo de conteúdo não suportado</p>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {/* Header do conteúdo */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{getContentIcon(content.type)}</span>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{content.title}</h2>
            {content.duration && (
              <p className="text-sm text-gray-500">{content.duration} min de leitura</p>
            )}
          </div>
        </div>

        <button
          onClick={() => onComplete(content.id)}
          className={cn(
            'px-4 py-2 rounded-lg font-medium text-sm transition-colors',
            isCompleted
              ? 'bg-green-100 text-green-700 cursor-default'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          )}
          disabled={isCompleted}
        >
          {isCompleted ? '✓ Concluído' : 'Marcar como lido'}
        </button>
      </div>

      {/* Área do conteúdo */}
      <div className="p-6">{renderContent()}</div>
    </div>
  );
};
