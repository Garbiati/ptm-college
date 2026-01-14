// ============================================
// PTM College - Página de Gerenciamento (Admin)
// ============================================
// Dashboard administrativo para diretores
// Gerenciar módulos, categorias e conteúdos
// ============================================

'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@/components/ui';
import {
  AdminStats,
  CategoryBadge,
  CategoryModal,
  ModuleCard,
  DeleteConfirmModal,
} from '@/components/admin';
import {
  getModules,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  deleteModule,
} from '@/lib/api';
import { TrainingModule, Category } from '@/types';
import { COLORS } from '@/lib/constants';

/**
 * AdminPage - Dashboard de gerenciamento de conteúdo
 *
 * Funcionalidades:
 * - Estatísticas gerais (módulos, publicados, categorias)
 * - CRUD de categorias
 * - Listagem de módulos com ações
 * - Filtro por categoria
 *
 * Acesso: Apenas diretores
 *
 * Baseado em: Udemy Instructor Dashboard, Moodle Course Management
 */
export default function AdminPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  // Estados principais
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Estados de filtro
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  // Estados de modais
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isSavingCategory, setIsSavingCategory] = useState(false);

  // Estados de exclusão
  const [deletingModuleId, setDeletingModuleId] = useState<string | null>(null);
  const [showDeleteModuleModal, setShowDeleteModuleModal] = useState(false);
  const [isDeletingModule, setIsDeletingModule] = useState(false);

  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null);
  const [showDeleteCategoryModal, setShowDeleteCategoryModal] = useState(false);
  const [isDeletingCategory, setIsDeletingCategory] = useState(false);

  /**
   * Carrega dados do servidor
   */
  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const [modulesRes, categoriesRes] = await Promise.all([getModules(), getCategories()]);

      if (modulesRes.success) {
        setModules(modulesRes.data || []);
      } else {
        setError(modulesRes.error || 'Erro ao carregar módulos');
      }

      if (categoriesRes.success) {
        setCategories(categoriesRes.data || []);
      }
    } catch (err) {
      console.error('Erro ao carregar dados:', err);
      setError('Erro de conexão');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Carrega dados iniciais
  useEffect(() => {
    // Redirecionar se não for diretor
    if (!isAuthenticated || user?.role !== 'director') {
      router.push('/');
      return;
    }

    loadData();
  }, [isAuthenticated, user?.role, router, loadData]);

  /**
   * Retorna categoria por ID
   */
  const getCategoryById = (categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  };

  /**
   * Filtra módulos por categoria selecionada
   */
  const filteredModules = selectedCategoryId
    ? modules.filter(m => m.categoryId === selectedCategoryId)
    : modules;

  /**
   * Limpa mensagem de sucesso após 3 segundos
   */
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // ============================================
  // Handlers de Categoria
  // ============================================

  /**
   * Abre modal para criar categoria
   */
  const handleNewCategory = () => {
    setEditingCategory(null);
    setShowCategoryModal(true);
  };

  /**
   * Abre modal para editar categoria
   */
  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
    setShowCategoryModal(true);
  };

  /**
   * Salva categoria (criar ou editar)
   */
  const handleSaveCategory = async (data: {
    name: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
  }) => {
    setIsSavingCategory(true);
    setError(null);

    try {
      const response = editingCategory
        ? await updateCategory(editingCategory.id, data)
        : await createCategory(data);

      if (response.success) {
        setSuccessMessage(editingCategory ? 'Categoria atualizada!' : 'Categoria criada!');
        setShowCategoryModal(false);
        setEditingCategory(null);
        await loadData(); // Recarrega dados
      } else {
        setError(response.error || 'Erro ao salvar categoria');
      }
    } catch (err) {
      console.error('Erro ao salvar categoria:', err);
      setError('Erro de conexão');
    } finally {
      setIsSavingCategory(false);
    }
  };

  /**
   * Confirma exclusão de categoria
   */
  const handleConfirmDeleteCategory = async () => {
    if (!deletingCategoryId) return;

    setIsDeletingCategory(true);
    setError(null);

    try {
      const response = await deleteCategory(deletingCategoryId);

      if (response.success) {
        setSuccessMessage('Categoria excluída!');
        setShowDeleteCategoryModal(false);
        setDeletingCategoryId(null);
        await loadData();
      } else {
        setError(response.error || 'Erro ao excluir categoria');
        setShowDeleteCategoryModal(false);
      }
    } catch (err) {
      console.error('Erro ao excluir categoria:', err);
      setError('Erro de conexão');
      setShowDeleteCategoryModal(false);
    } finally {
      setIsDeletingCategory(false);
    }
  };

  // ============================================
  // Handlers de Módulo
  // ============================================

  /**
   * Inicia processo de exclusão de módulo
   */
  const handleDeleteModule = (moduleId: string) => {
    setDeletingModuleId(moduleId);
    setShowDeleteModuleModal(true);
  };

  /**
   * Confirma exclusão de módulo
   */
  const handleConfirmDeleteModule = async () => {
    if (!deletingModuleId) return;

    setIsDeletingModule(true);
    setError(null);

    try {
      const response = await deleteModule(deletingModuleId);

      if (response.success) {
        setSuccessMessage('Módulo excluído!');
        setShowDeleteModuleModal(false);
        setDeletingModuleId(null);
        await loadData();
      } else {
        setError(response.error || 'Erro ao excluir módulo');
        setShowDeleteModuleModal(false);
      }
    } catch (err) {
      console.error('Erro ao excluir módulo:', err);
      setError('Erro de conexão');
      setShowDeleteModuleModal(false);
    } finally {
      setIsDeletingModule(false);
    }
  };

  // ============================================
  // Renderização
  // ============================================

  // Verifica autenticação
  if (!isAuthenticated || user?.role !== 'director') {
    return null;
  }

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Dados para o módulo sendo excluído
  const moduleToDelete = deletingModuleId ? modules.find(m => m.id === deletingModuleId) : null;

  // Dados para a categoria sendo excluída
  const categoryToDelete = deletingCategoryId
    ? categories.find(c => c.id === deletingCategoryId)
    : null;

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0D2137]">Gerenciar Conteúdo</h1>
          <p className="text-sm sm:text-base text-gray-600">
            Crie e organize módulos de treinamento
          </p>
        </div>
        <Link href="/admin/modules/new">
          <Button className="w-full sm:w-auto">+ Novo Módulo</Button>
        </Link>
      </div>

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
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
          <p className="text-red-800 flex items-center gap-2">
            <span>❌</span> {error}
          </p>
          <button onClick={() => setError(null)} className="text-red-600 hover:text-red-800">
            ✕
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="mb-6 sm:mb-8">
        <AdminStats
          stats={[
            {
              value: modules.length,
              label: 'Total de Módulos',
              color: COLORS.navy,
            },
            {
              value: modules.filter(m => m.isPublished).length,
              label: 'Publicados',
              color: COLORS.success,
            },
            {
              value: modules.filter(m => !m.isPublished).length,
              label: 'Rascunhos',
              color: COLORS.warning,
            },
            {
              value: categories.length,
              label: 'Categorias',
              color: COLORS.primary,
            },
          ]}
        />
      </div>

      {/* Categories */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Categorias</CardTitle>
            <Button variant="outline" size="sm" onClick={handleNewCategory}>
              + Nova Categoria
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {categories.length === 0 ? (
            <div className="text-center py-8">
              <span className="text-3xl mb-2 block">📁</span>
              <p className="text-gray-600 mb-4">Nenhuma categoria criada ainda</p>
              <Button size="sm" onClick={handleNewCategory}>
                Criar primeira categoria
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Filtro ativo */}
              {selectedCategoryId && (
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-gray-600">Filtrando por:</span>
                  <button
                    onClick={() => setSelectedCategoryId(null)}
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    Limpar filtro ✕
                  </button>
                </div>
              )}

              {/* Lista de categorias */}
              <div className="flex flex-wrap gap-2">
                {categories.map(category => {
                  const moduleCount = modules.filter(m => m.categoryId === category.id).length;

                  return (
                    <div key={category.id} className="relative group">
                      <CategoryBadge
                        category={category}
                        isSelected={selectedCategoryId === category.id}
                        isEditable
                        moduleCount={moduleCount}
                        onClick={() =>
                          setSelectedCategoryId(
                            selectedCategoryId === category.id ? null : category.id
                          )
                        }
                        onEdit={() => handleEditCategory(category)}
                      />
                      {/* Botão de excluir (aparece no hover) */}
                      {moduleCount === 0 && (
                        <button
                          onClick={() => {
                            setDeletingCategoryId(category.id);
                            setShowDeleteCategoryModal(true);
                          }}
                          className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Excluir categoria"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-gray-500">
                💡 Clique em uma categoria para filtrar módulos. Categorias sem módulos podem ser
                excluídas.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modules List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>
              Módulos de Treinamento
              {selectedCategoryId && (
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({filteredModules.length} módulos)
                </span>
              )}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {filteredModules.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-4xl mb-3 block">📚</span>
              <h3 className="font-semibold text-gray-900 mb-2">
                {selectedCategoryId
                  ? 'Nenhum módulo nesta categoria'
                  : 'Nenhum módulo criado ainda'}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedCategoryId
                  ? 'Crie um novo módulo ou selecione outra categoria'
                  : 'Comece criando seu primeiro módulo de treinamento'}
              </p>
              <Link href="/admin/modules/new">
                <Button>+ Criar Módulo</Button>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {filteredModules.map(trainingModule => (
                <ModuleCard
                  key={trainingModule.id}
                  trainingModule={trainingModule}
                  category={getCategoryById(trainingModule.categoryId)}
                  onDelete={handleDeleteModule}
                  isDeleting={isDeletingModule && deletingModuleId === trainingModule.id}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Modal de Categoria */}
      <CategoryModal
        isOpen={showCategoryModal}
        onClose={() => {
          setShowCategoryModal(false);
          setEditingCategory(null);
        }}
        onSave={handleSaveCategory}
        initialData={editingCategory || undefined}
        isLoading={isSavingCategory}
      />

      {/* Modal de Confirmação - Excluir Módulo */}
      <DeleteConfirmModal
        isOpen={showDeleteModuleModal}
        title="Excluir Módulo"
        message="Tem certeza que deseja excluir este módulo? Todos os conteúdos, avaliações e progresso dos usuários serão perdidos."
        itemName={moduleToDelete?.title}
        onConfirm={handleConfirmDeleteModule}
        onCancel={() => {
          setShowDeleteModuleModal(false);
          setDeletingModuleId(null);
        }}
        isLoading={isDeletingModule}
      />

      {/* Modal de Confirmação - Excluir Categoria */}
      <DeleteConfirmModal
        isOpen={showDeleteCategoryModal}
        title="Excluir Categoria"
        message="Tem certeza que deseja excluir esta categoria?"
        itemName={categoryToDelete?.name}
        onConfirm={handleConfirmDeleteCategory}
        onCancel={() => {
          setShowDeleteCategoryModal(false);
          setDeletingCategoryId(null);
        }}
        isLoading={isDeletingCategory}
      />
    </div>
  );
}
