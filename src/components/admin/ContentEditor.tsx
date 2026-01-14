// ============================================
// PTM College - Editor de Conteúdo
// ============================================
// Componente para criar/editar conteúdos de módulos
// Suporta: texto (markdown), PDF, imagem e vídeo
// ============================================

'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { ContentType, Content } from '@/types';
import { cn } from '@/lib/utils';
import { CONTENT_TYPES } from '@/lib/constants';

/**
 * Dados do formulário de conteúdo
 */
export interface ContentFormData {
  type: ContentType;
  title: string;
  data: string;
  duration?: number;
}

interface ContentEditorProps {
  /** Conteúdo existente para edição (opcional) */
  initialData?: Content;
  /** Callback ao salvar */
  onSave: (data: ContentFormData) => void;
  /** Callback ao cancelar */
  onCancel: () => void;
}

/**
 * Opções de tipo de conteúdo
 */
const contentTypeOptions = [
  {
    type: CONTENT_TYPES.TEXT as ContentType,
    label: 'Texto',
    icon: '📝',
    description: 'Conteúdo em texto (Markdown)',
  },
  {
    type: CONTENT_TYPES.PDF as ContentType,
    label: 'PDF',
    icon: '📄',
    description: 'Documento PDF (URL)',
  },
  {
    type: CONTENT_TYPES.IMAGE as ContentType,
    label: 'Imagem',
    icon: '🖼️',
    description: 'Imagem ilustrativa (URL)',
  },
  {
    type: CONTENT_TYPES.VIDEO as ContentType,
    label: 'Vídeo',
    icon: '🎥',
    description: 'Vídeo externo (URL)',
  },
];

/**
 * ContentEditor - Editor para criar/editar conteúdos
 *
 * Funcionalidades:
 * - Seleção de tipo de conteúdo
 * - Editor de texto markdown
 * - Campos para URLs (PDF, imagem, vídeo)
 * - Estimativa de duração
 *
 * Baseado em: Notion, Ghost CMS, Medium Editor
 */
export function ContentEditor({ initialData, onSave, onCancel }: ContentEditorProps) {
  const [formData, setFormData] = useState<ContentFormData>({
    type: initialData?.type || 'text',
    title: initialData?.title || '',
    data: initialData?.data || '',
    duration: initialData?.duration || 5,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  /**
   * Valida formulário
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Título é obrigatório';
    }

    if (!formData.data.trim()) {
      if (formData.type === 'text') {
        newErrors.data = 'Conteúdo é obrigatório';
      } else {
        newErrors.data = 'URL é obrigatória';
      }
    } else if (formData.type !== 'text') {
      // Valida URL para tipos que não são texto
      try {
        new URL(formData.data);
      } catch {
        newErrors.data = 'URL inválida';
      }
    }

    if (!formData.duration || formData.duration < 1) {
      newErrors.duration = 'Duração mínima é 1 minuto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Envia formulário
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData);
  };

  const selectedType = contentTypeOptions.find(opt => opt.type === formData.type);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Seleção de tipo */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Conteúdo</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {contentTypeOptions.map(option => (
            <button
              key={option.type}
              type="button"
              onClick={() => setFormData(prev => ({ ...prev, type: option.type }))}
              className={cn(
                'p-3 border rounded-lg text-center transition-all',
                formData.type === option.type
                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              )}
            >
              <span className="text-2xl block mb-1">{option.icon}</span>
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
        {selectedType && <p className="text-xs text-gray-500 mt-2">{selectedType.description}</p>}
      </div>

      {/* Título */}
      <Input
        label="Título do Conteúdo *"
        placeholder="Ex: Introdução ao tema"
        value={formData.title}
        onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
        error={errors.title}
      />

      {/* Campo de conteúdo (varia por tipo) */}
      {formData.type === 'text' ? (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Conteúdo (Markdown) *
          </label>
          <textarea
            className={cn(
              'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm',
              errors.data ? 'border-red-500' : 'border-gray-300'
            )}
            rows={10}
            placeholder={`# Título

Escreva seu conteúdo aqui usando **Markdown**.

## Subtítulo

- Item 1
- Item 2
- Item 3

> Citação importante

\`\`\`
Código de exemplo
\`\`\``}
            value={formData.data}
            onChange={e => setFormData(prev => ({ ...prev, data: e.target.value }))}
          />
          {errors.data && <p className="text-sm text-red-500 mt-1">{errors.data}</p>}
          <p className="text-xs text-gray-500 mt-1">
            Suporta Markdown: **negrito**, *itálico*, # títulos, listas, etc.
          </p>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            URL do{' '}
            {formData.type === 'pdf' ? 'PDF' : formData.type === 'image' ? 'Imagem' : 'Vídeo'} *
          </label>
          <input
            type="url"
            className={cn(
              'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
              errors.data ? 'border-red-500' : 'border-gray-300'
            )}
            placeholder={
              formData.type === 'pdf'
                ? 'https://exemplo.com/documento.pdf'
                : formData.type === 'image'
                  ? 'https://exemplo.com/imagem.jpg'
                  : 'https://youtube.com/watch?v=...'
            }
            value={formData.data}
            onChange={e => setFormData(prev => ({ ...prev, data: e.target.value }))}
          />
          {errors.data && <p className="text-sm text-red-500 mt-1">{errors.data}</p>}

          {/* Preview de URL */}
          {formData.data && !errors.data && (
            <div className="mt-2 p-2 bg-gray-50 rounded border">
              {formData.type === 'image' && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={formData.data}
                  alt="Preview"
                  className="max-h-32 rounded"
                  onError={e => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              {formData.type === 'pdf' && (
                <a
                  href={formData.data}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm flex items-center gap-2"
                >
                  📄 Abrir PDF em nova aba
                </a>
              )}
              {formData.type === 'video' && (
                <a
                  href={formData.data}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm flex items-center gap-2"
                >
                  🎥 Abrir vídeo em nova aba
                </a>
              )}
            </div>
          )}
        </div>
      )}

      {/* Duração estimada */}
      <Input
        label="Duração Estimada (minutos)"
        type="number"
        min={1}
        max={60}
        value={formData.duration}
        onChange={e => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 5 }))}
        error={errors.duration}
      />

      {/* Ações */}
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" size="sm" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" size="sm">
          {initialData ? 'Atualizar' : 'Adicionar'}
        </Button>
      </div>
    </form>
  );
}
