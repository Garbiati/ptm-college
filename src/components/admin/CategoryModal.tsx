// ============================================
// PTM College - Modal de Categoria
// ============================================
// Modal para criar/editar categorias
// ============================================

'use client';

import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface CategoryModalProps {
  /** Se o modal está aberto */
  isOpen: boolean;
  /** Callback ao fechar */
  onClose: () => void;
  /** Callback ao salvar */
  onSave: (data: CategoryFormData) => Promise<void>;
  /** Categoria existente para edição (opcional) */
  initialData?: Category;
  /** Estado de loading */
  isLoading?: boolean;
}

export interface CategoryFormData {
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

/**
 * Cores pré-definidas para categorias
 */
const colorOptions = [
  { value: '#3b82f6', label: 'Azul' },
  { value: '#22c55e', label: 'Verde' },
  { value: '#f59e0b', label: 'Amarelo' },
  { value: '#ef4444', label: 'Vermelho' },
  { value: '#8b5cf6', label: 'Roxo' },
  { value: '#ec4899', label: 'Rosa' },
  { value: '#06b6d4', label: 'Ciano' },
  { value: '#f97316', label: 'Laranja' },
];

/**
 * Ícones sugeridos para categorias
 */
const iconOptions = ['📋', '👔', '💻', '⚖️', '🏥', '📚', '🎓', '💡', '🔬', '📝', '🩺', '💊'];

/**
 * Gera slug a partir do nome
 */
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove acentos
    .replace(/[^a-z0-9]+/g, '-') // Substitui caracteres especiais por hífen
    .replace(/^-+|-+$/g, ''); // Remove hífens no início/fim
}

/**
 * CategoryModal - Modal para gerenciar categorias
 *
 * Funcionalidades:
 * - Criar nova categoria
 * - Editar categoria existente
 * - Seleção de cor e ícone
 * - Geração automática de slug
 */
export function CategoryModal({
  isOpen,
  onClose,
  onSave,
  initialData,
  isLoading = false,
}: CategoryModalProps) {
  const [formData, setFormData] = useState<CategoryFormData>(() => {
    if (initialData) {
      return {
        name: initialData.name,
        slug: initialData.slug,
        description: initialData.description,
        icon: initialData.icon,
        color: initialData.color,
      };
    }
    return {
      name: '',
      slug: '',
      description: '',
      icon: '📚',
      color: '#3b82f6',
    };
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);

  // Reset form when modal opens/closes or initialData changes
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name,
          slug: initialData.slug,
          description: initialData.description,
          icon: initialData.icon,
          color: initialData.color,
        });
      } else {
        setFormData({
          name: '',
          slug: '',
          description: '',
          icon: '📚',
          color: '#3b82f6',
        });
      }
      setErrors({});
    }
  }

  // Gera slug automaticamente ao digitar nome
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData(prev => ({
      ...prev,
      name,
      // Só gera slug automático se não estiver editando
      slug: initialData ? prev.slug : generateSlug(name),
    }));
  };

  /**
   * Valida formulário
   */
  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (formData.name.length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug é obrigatório';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = 'Slug deve conter apenas letras minúsculas, números e hífens';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Descrição é obrigatória';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Envia formulário
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSave(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {initialData ? 'Editar Categoria' : 'Nova Categoria'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nome da Categoria *"
              placeholder="Ex: Normas e Procedimentos"
              value={formData.name}
              onChange={handleNameChange}
              error={errors.name}
              disabled={isLoading}
            />

            <Input
              label="Slug (URL) *"
              placeholder="normas-e-procedimentos"
              value={formData.slug}
              onChange={e => setFormData(prev => ({ ...prev, slug: e.target.value }))}
              error={errors.slug}
              disabled={isLoading}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descrição *</label>
              <textarea
                className={cn(
                  'w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500',
                  errors.description ? 'border-red-500' : 'border-gray-300'
                )}
                rows={3}
                placeholder="Descreva o tipo de conteúdo desta categoria..."
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                disabled={isLoading}
              />
              {errors.description && (
                <p className="text-sm text-red-500 mt-1">{errors.description}</p>
              )}
            </div>

            {/* Seleção de ícone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ícone</label>
              <div className="flex flex-wrap gap-2">
                {iconOptions.map(icon => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, icon }))}
                    className={cn(
                      'w-10 h-10 rounded-lg border-2 flex items-center justify-center text-xl transition-all',
                      formData.icon === icon
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    )}
                    disabled={isLoading}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Seleção de cor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Cor</label>
              <div className="flex flex-wrap gap-2">
                {colorOptions.map(color => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                    className={cn(
                      'w-10 h-10 rounded-lg border-2 transition-all',
                      formData.color === color.value
                        ? 'ring-2 ring-offset-2 ring-blue-500'
                        : 'hover:scale-110'
                    )}
                    style={{ backgroundColor: color.value }}
                    title={color.label}
                    disabled={isLoading}
                  />
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 mb-2">Preview:</p>
              <span
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-white text-sm font-medium"
                style={{ backgroundColor: formData.color }}
              >
                {formData.icon} {formData.name || 'Nome da categoria'}
              </span>
            </div>

            {/* Ações */}
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
                Cancelar
              </Button>
              <Button type="submit" isLoading={isLoading}>
                {initialData ? 'Salvar' : 'Criar Categoria'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
