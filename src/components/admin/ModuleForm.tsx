// ============================================
// PTM College - Formulário de Módulo
// ============================================
// Componente para criar/editar módulos de treinamento
// Suporta criação e edição com validação completa
// ============================================

'use client';

import { useState } from 'react';
import { Button, Input, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { Category, Content, TrainingModule } from '@/types';
import { ContentEditor, ContentFormData } from './ContentEditor';
import { cn } from '@/lib/utils';

/**
 * Dados do formulário de módulo
 */
export interface ModuleFormData {
  title: string;
  description: string;
  categoryId: string;
  estimatedDuration: number;
  isPublished: boolean;
  thumbnail?: string;
  contents: Content[];
}

interface ModuleFormProps {
  /** Módulo existente para edição (opcional) */
  initialData?: TrainingModule;
  /** Lista de categorias disponíveis */
  categories: Category[];
  /** Callback ao salvar (submit) */
  onSubmit: (data: ModuleFormData) => Promise<void>;
  /** Callback ao cancelar */
  onCancel: () => void;
  /** Estado de loading */
  isLoading?: boolean;
}

/**
 * ModuleForm - Formulário completo para criar/editar módulos
 *
 * Funcionalidades:
 * - Campos básicos (título, descrição, categoria, duração)
 * - Editor de conteúdos com ordenação
 * - Preview de conteúdos adicionados
 * - Validação de campos obrigatórios
 *
 * Baseado em: Udemy Course Creator, Moodle Course Management
 */
export function ModuleForm({
  initialData,
  categories,
  onSubmit,
  onCancel,
  isLoading = false,
}: ModuleFormProps) {
  const [formData, setFormData] = useState<ModuleFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    categoryId: initialData?.categoryId || categories[0]?.id || '',
    estimatedDuration: initialData?.estimatedDuration || 30,
    isPublished: initialData?.isPublished || false,
    thumbnail: initialData?.thumbnail,
    contents: initialData?.contents || [],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<'details' | 'contents'>('details');
  const [showContentEditor, setShowContentEditor] = useState(false);
  const [editingContent, setEditingContent] = useState<Content | null>(null);

  // Calcular duração estimada baseada nos conteúdos
  const calculatedDuration =
    formData.contents.length > 0
      ? formData.contents.reduce((acc, content) => acc + (content.duration || 5), 0)
      : formData.estimatedDuration;

  /**
   * Valida formulário antes de enviar
   */
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Título é obrigatório';
    } else if (formData.title.length < 5) {
      newErrors.title = 'Título deve ter pelo menos 5 caracteres';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Descrição é obrigatória';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Descrição deve ter pelo menos 20 caracteres';
    }

    if (!formData.categoryId) {
      newErrors.categoryId = 'Selecione uma categoria';
    }

    if (formData.estimatedDuration < 5 || formData.estimatedDuration > 180) {
      newErrors.estimatedDuration = 'Duração deve estar entre 5 e 180 minutos';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Envia formulário
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    // Usa duração calculada se houver conteúdos
    const submitData = {
      ...formData,
      estimatedDuration: calculatedDuration,
    };
    await onSubmit(submitData);
  };

  /**
   * Adiciona novo conteúdo
   */
  const handleAddContent = (contentData: ContentFormData) => {
    const newContent: Content = {
      id: `content-${Date.now()}`,
      ...contentData,
      order: formData.contents.length,
    };
    setFormData(prev => ({
      ...prev,
      contents: [...prev.contents, newContent],
    }));
    setShowContentEditor(false);
  };

  /**
   * Atualiza conteúdo existente
   */
  const handleUpdateContent = (contentData: ContentFormData) => {
    if (!editingContent) return;
    setFormData(prev => ({
      ...prev,
      contents: prev.contents.map(c => (c.id === editingContent.id ? { ...c, ...contentData } : c)),
    }));
    setEditingContent(null);
    setShowContentEditor(false);
  };

  /**
   * Remove conteúdo
   */
  const handleRemoveContent = (contentId: string) => {
    setFormData(prev => ({
      ...prev,
      contents: prev.contents
        .filter(c => c.id !== contentId)
        .map((c, idx) => ({ ...c, order: idx })),
    }));
  };

  /**
   * Move conteúdo na lista (reordenação)
   */
  const handleMoveContent = (contentId: string, direction: 'up' | 'down') => {
    const currentIndex = formData.contents.findIndex(c => c.id === contentId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= formData.contents.length) return;

    const newContents = [...formData.contents];
    [newContents[currentIndex], newContents[newIndex]] = [
      newContents[newIndex],
      newContents[currentIndex],
    ];

    setFormData(prev => ({
      ...prev,
      contents: newContents.map((c, idx) => ({ ...c, order: idx })),
    }));
  };

  /**
   * Renderiza ícone do tipo de conteúdo
   */
  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'text':
        return '📝';
      case 'pdf':
        return '📄';
      case 'image':
        return '🖼️';
      case 'video':
        return '🎥';
      default:
        return '📋';
    }
  };

  const selectedCategory = categories.find(c => c.id === formData.categoryId);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Tabs */}
      <div className="flex border-b">
        <button
          type="button"
          onClick={() => setActiveTab('details')}
          className={cn(
            'px-4 py-2 font-medium border-b-2 -mb-px transition-colors',
            activeTab === 'details'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          )}
        >
          📋 Detalhes do Módulo
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('contents')}
          className={cn(
            'px-4 py-2 font-medium border-b-2 -mb-px transition-colors',
            activeTab === 'contents'
              ? 'border-blue-600 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          )}
        >
          📚 Conteúdos ({formData.contents.length})
        </button>
      </div>

      {/* Tab: Detalhes */}
      {activeTab === 'details' && (
        <div className="space-y-4">
          <Input
            label="Título do Módulo *"
            placeholder="Ex: Código de Vestimenta para Telemedicina"
            value={formData.title}
            onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
            error={errors.title}
            disabled={isLoading}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição *</label>
            <textarea
              className={cn(
                'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]',
                errors.description ? 'border-red-500' : 'border-gray-300'
              )}
              placeholder="Descreva o conteúdo e objetivos deste módulo de treinamento..."
              value={formData.description}
              onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              disabled={isLoading}
            />
            {errors.description && (
              <p className="text-sm text-red-500 mt-1">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoria *</label>
              <select
                className={cn(
                  'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
                  errors.categoryId ? 'border-red-500' : 'border-gray-300'
                )}
                value={formData.categoryId}
                onChange={e => setFormData(prev => ({ ...prev, categoryId: e.target.value }))}
                disabled={isLoading}
              >
                <option value="">Selecione uma categoria</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-sm text-red-500 mt-1">{errors.categoryId}</p>
              )}
            </div>

            <Input
              label="Duração Estimada (minutos)"
              type="number"
              min={5}
              max={180}
              value={formData.estimatedDuration}
              onChange={e =>
                setFormData(prev => ({
                  ...prev,
                  estimatedDuration: parseInt(e.target.value) || 30,
                }))
              }
              error={errors.estimatedDuration}
              disabled={isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL da Thumbnail (opcional)
            </label>
            <input
              type="url"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://exemplo.com/imagem.jpg"
              value={formData.thumbnail || ''}
              onChange={e =>
                setFormData(prev => ({ ...prev, thumbnail: e.target.value || undefined }))
              }
              disabled={isLoading}
            />
          </div>

          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <input
              type="checkbox"
              id="isPublished"
              checked={formData.isPublished}
              onChange={e => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
              disabled={isLoading}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
            />
            <label htmlFor="isPublished" className="text-sm text-gray-700">
              <span className="font-medium">Publicar módulo</span>
              <span className="text-gray-500 block">
                Módulos publicados ficam visíveis para todos os médicos
              </span>
            </label>
          </div>

          {/* Preview */}
          {selectedCategory && (
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader className="py-3">
                <CardTitle className="text-sm text-blue-800">Preview</CardTitle>
              </CardHeader>
              <CardContent className="py-3">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="px-2 py-1 rounded text-xs text-white"
                    style={{ backgroundColor: selectedCategory.color }}
                  >
                    {selectedCategory.icon} {selectedCategory.name}
                  </span>
                  <span
                    className={cn(
                      'px-2 py-1 rounded text-xs',
                      formData.isPublished
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    )}
                  >
                    {formData.isPublished ? 'Publicado' : 'Rascunho'}
                  </span>
                </div>
                <h4 className="font-semibold text-gray-900">
                  {formData.title || 'Título do módulo'}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {formData.description || 'Descrição do módulo...'}
                </p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                  <span>📚 {formData.contents.length} conteúdos</span>
                  <span>⏱️ {calculatedDuration} min</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Tab: Conteúdos */}
      {activeTab === 'contents' && (
        <div className="space-y-4">
          {/* Lista de conteúdos */}
          {formData.contents.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <span className="text-4xl mb-3 block">📚</span>
              <h3 className="font-semibold text-gray-900 mb-1">Nenhum conteúdo adicionado</h3>
              <p className="text-sm text-gray-600 mb-4">
                Adicione textos, PDFs, imagens ou vídeos ao seu módulo
              </p>
              <Button type="button" onClick={() => setShowContentEditor(true)} disabled={isLoading}>
                + Adicionar Conteúdo
              </Button>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-900">Conteúdos do Módulo</h3>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setEditingContent(null);
                    setShowContentEditor(true);
                  }}
                  disabled={isLoading}
                >
                  + Adicionar
                </Button>
              </div>

              <div className="space-y-2">
                {formData.contents.map((content, index) => (
                  <div
                    key={content.id}
                    className="flex items-center gap-3 p-3 bg-white border rounded-lg hover:shadow-sm transition-shadow"
                  >
                    <span className="text-2xl">{getContentTypeIcon(content.type)}</span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">{content.title}</h4>
                      <p className="text-xs text-gray-500">
                        {content.type.toUpperCase()} • {content.duration || 5} min
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleMoveContent(content.id, 'up')}
                        disabled={index === 0 || isLoading}
                        className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                        title="Mover para cima"
                      >
                        ⬆️
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMoveContent(content.id, 'down')}
                        disabled={index === formData.contents.length - 1 || isLoading}
                        className="p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                        title="Mover para baixo"
                      >
                        ⬇️
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingContent(content);
                          setShowContentEditor(true);
                        }}
                        disabled={isLoading}
                        className="p-1 text-blue-600 hover:text-blue-800"
                        title="Editar"
                      >
                        ✏️
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveContent(content.id)}
                        disabled={isLoading}
                        className="p-1 text-red-600 hover:text-red-800"
                        title="Remover"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Editor de conteúdo (modal inline) */}
          {showContentEditor && (
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader className="py-3">
                <CardTitle className="text-sm">
                  {editingContent ? 'Editar Conteúdo' : 'Novo Conteúdo'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ContentEditor
                  initialData={editingContent || undefined}
                  onSave={editingContent ? handleUpdateContent : handleAddContent}
                  onCancel={() => {
                    setShowContentEditor(false);
                    setEditingContent(null);
                  }}
                />
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Ações */}
      <div className="flex items-center justify-between pt-6 border-t">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading}>
          Cancelar
        </Button>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            {formData.contents.length} conteúdo(s) • {calculatedDuration} min
          </span>
          <Button type="submit" isLoading={isLoading}>
            {initialData ? 'Salvar Alterações' : 'Criar Módulo'}
          </Button>
        </div>
      </div>
    </form>
  );
}
