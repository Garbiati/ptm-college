// ============================================
// PTM College - Editar Módulo
// ============================================
// Página para editar módulo de treinamento existente
// ============================================

'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, Button } from '@/components/ui';
import { ModuleForm, ModuleFormData, DeleteConfirmModal } from '@/components/admin';
import { getCategories, getModuleById, updateModule, deleteModule } from '@/lib/api';
import { Category, TrainingModule } from '@/types';

interface EditModulePageProps {
  params: Promise<{ id: string }>;
}

/**
 * EditModulePage - Página de edição de módulo
 *
 * Funcionalidades:
 * - Carrega módulo existente
 * - Formulário pré-preenchido
 * - Atualização no backend
 * - Opção de excluir módulo
 *
 * Acesso: Apenas diretores
 */
export default function EditModulePage({ params }: EditModulePageProps) {
  const { id } = use(params);
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  const [trainingModule, setTrainingModule] = useState<TrainingModule | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Carrega dados
  useEffect(() => {
    // Redirecionar se não for diretor
    if (!isAuthenticated || user?.role !== 'director') {
      router.push('/');
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const [moduleRes, categoriesRes] = await Promise.all([getModuleById(id), getCategories()]);

        if (moduleRes.success && moduleRes.data) {
          setTrainingModule(moduleRes.data);
        } else {
          setError(moduleRes.error || 'Módulo não encontrado');
        }

        if (categoriesRes.success && categoriesRes.data) {
          setCategories(categoriesRes.data);
        }
      } catch (err) {
        console.error('Erro ao carregar dados:', err);
        setError('Erro de conexão');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [id, isAuthenticated, user?.role, router]);

  /**
   * Salva alterações do módulo
   */
  const handleSubmit = async (data: ModuleFormData) => {
    setIsSaving(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await updateModule(id, {
        title: data.title,
        description: data.description,
        categoryId: data.categoryId,
        thumbnail: data.thumbnail,
        estimatedDuration: data.estimatedDuration,
        isPublished: data.isPublished,
        contents: data.contents,
      });

      if (response.success) {
        setSuccessMessage('Módulo atualizado com sucesso!');
        // Atualiza dados locais
        if (response.data) {
          setTrainingModule(response.data);
        }
      } else {
        setError(response.error || 'Erro ao atualizar módulo');
      }
    } catch (err) {
      console.error('Erro ao atualizar módulo:', err);
      setError('Erro de conexão. Tente novamente.');
    } finally {
      setIsSaving(false);
    }
  };

  /**
   * Exclui o módulo
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);

    try {
      const response = await deleteModule(id);

      if (response.success) {
        router.push('/admin');
      } else {
        setError(response.error || 'Erro ao excluir módulo');
        setShowDeleteModal(false);
      }
    } catch (err) {
      console.error('Erro ao excluir módulo:', err);
      setError('Erro de conexão. Tente novamente.');
      setShowDeleteModal(false);
    } finally {
      setIsDeleting(false);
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

  // Módulo não encontrado
  if (!trainingModule) {
    return (
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <span className="text-4xl mb-3 block">🔍</span>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Módulo não encontrado</h2>
            <p className="text-gray-600 mb-4">
              O módulo que você está procurando não existe ou foi removido.
            </p>
            <Link href="/admin">
              <Button>Voltar para Gerenciar</Button>
            </Link>
          </CardContent>
        </Card>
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
          <li className="text-gray-600 truncate max-w-[200px]">{trainingModule.title}</li>
        </ol>
      </nav>

      {/* Mensagem de sucesso */}
      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 flex items-center gap-2">
            <span>✅</span> {successMessage}
          </p>
        </div>
      )}

      {/* Mensagem de erro */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 flex items-center gap-2">
            <span>❌</span> {error}
          </p>
        </div>
      )}

      {/* Header com ações */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Editar Módulo</h1>
        <div className="flex items-center gap-2">
          <Link href={`/training/${id}`} target="_blank">
            <Button variant="outline" size="sm">
              👁️ Visualizar
            </Button>
          </Link>
          <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
            🗑️ Excluir
          </Button>
        </div>
      </div>

      {/* Formulário */}
      <Card>
        <CardHeader>
          <CardTitle>Informações do Módulo</CardTitle>
        </CardHeader>
        <CardContent>
          <ModuleForm
            initialData={trainingModule}
            categories={categories}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isSaving}
          />
        </CardContent>
      </Card>

      {/* Modal de confirmação de exclusão */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        title="Excluir Módulo"
        message="Tem certeza que deseja excluir este módulo? Todos os conteúdos, avaliações e progresso dos usuários serão perdidos."
        itemName={trainingModule.title}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        isLoading={isDeleting}
      />
    </div>
  );
}
