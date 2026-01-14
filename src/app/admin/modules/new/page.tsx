// ============================================
// PTM College - Criar Novo Módulo
// ============================================
// Página para criar novo módulo de treinamento
// Usa o ModuleForm para entrada de dados
// ============================================

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import { ModuleForm, ModuleFormData } from '@/components/admin';
import { getCategories, createModule } from '@/lib/api';
import { Category } from '@/types';

/**
 * NewModulePage - Página de criação de novo módulo
 *
 * Funcionalidades:
 * - Formulário completo com validação
 * - Editor de conteúdos inline
 * - Salvamento real no backend
 * - Feedback de sucesso/erro
 *
 * Acesso: Apenas diretores
 */
export default function NewModulePage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Carrega categorias
  useEffect(() => {
    // Redirecionar se não for diretor
    if (!isAuthenticated || user?.role !== 'director') {
      router.push('/');
      return;
    }

    const loadCategories = async () => {
      setIsLoading(true);
      const response = await getCategories();
      if (response.success && response.data) {
        setCategories(response.data);
      } else {
        setError('Erro ao carregar categorias');
      }
      setIsLoading(false);
    };

    loadCategories();
  }, [isAuthenticated, user?.role, router]);

  /**
   * Salva o módulo no backend
   */
  const handleSubmit = async (data: ModuleFormData) => {
    setIsSaving(true);
    setError(null);

    try {
      const response = await createModule({
        title: data.title,
        description: data.description,
        categoryId: data.categoryId,
        thumbnail: data.thumbnail,
        estimatedDuration: data.estimatedDuration,
        isPublished: data.isPublished,
        contents: data.contents,
      });

      if (response.success) {
        // Redireciona para a página de edição ou lista
        router.push(`/admin`);
      } else {
        setError(response.error || 'Erro ao criar módulo');
      }
    } catch (err) {
      console.error('Erro ao criar módulo:', err);
      setError('Erro de conexão. Tente novamente.');
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Cancela e volta para o admin
   */
  const handleCancel = () => {
    router.push('/admin');
  };

  // Verifica autenticação
  if (!isAuthenticated || user?.role !== 'director') {
    return null;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>
          <div className="h-64 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/admin" className="text-blue-600 hover:underline">
              Gerenciar Conteúdo
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-600">Novo Módulo</li>
        </ol>
      </nav>

      {/* Mensagem de erro */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 flex items-center gap-2">
            <span>❌</span> {error}
          </p>
        </div>
      )}

      {/* Formulário */}
      <Card>
        <CardHeader>
          <CardTitle>Criar Novo Módulo de Treinamento</CardTitle>
        </CardHeader>
        <CardContent>
          {categories.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-4xl mb-3 block">📁</span>
              <h3 className="font-semibold text-gray-900 mb-2">Nenhuma categoria encontrada</h3>
              <p className="text-sm text-gray-600 mb-4">
                Crie pelo menos uma categoria antes de criar módulos.
              </p>
              <Link href="/admin" className="text-blue-600 hover:underline">
                Voltar e criar categoria
              </Link>
            </div>
          ) : (
            <ModuleForm
              categories={categories}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isSaving}
            />
          )}
        </CardContent>
      </Card>

      {/* Card informativo */}
      <Card className="mt-6">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div className="text-sm text-gray-600">
              <p className="font-medium text-gray-900 mb-1">Dicas para criar um bom módulo</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Use títulos claros e descritivos</li>
                <li>Organize conteúdos em uma sequência lógica</li>
                <li>Adicione textos, PDFs e imagens para enriquecer o material</li>
                <li>Revise todo o conteúdo antes de publicar</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
