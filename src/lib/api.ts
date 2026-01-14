// ============================================
// PTM College - Cliente de API
// ============================================
// Funções utilitárias para chamadas à API
// Centraliza lógica de fetch e tratamento de erros
// ============================================

import { User, TrainingModule, Category, UserProgress, ApiResponse, DashboardStats } from '@/types';

// ============================================
// Configuração
// ============================================

const API_BASE = '/api';

/**
 * Helper para obter token de autenticação
 */
function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('ptm-token');
}

/**
 * Helper para fazer requisições autenticadas
 */
async function fetchWithAuth<T>(url: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const token = getAuthToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${url}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro na requisição:', error);
    return {
      success: false,
      error: 'Erro de conexão',
    };
  }
}

// ============================================
// Usuários
// ============================================

/**
 * Busca dados do usuário atual
 */
export async function getCurrentUser(): Promise<ApiResponse<User>> {
  return fetchWithAuth<User>('/auth/me');
}

/**
 * Busca usuário por ID (apenas diretores)
 */
export async function getUserById(id: string): Promise<ApiResponse<User>> {
  return fetchWithAuth<User>(`/users/${id}`);
}

// ============================================
// Categorias
// ============================================

/**
 * Lista todas as categorias
 */
export async function getCategories(): Promise<ApiResponse<Category[]>> {
  return fetchWithAuth<Category[]>('/categories');
}

/**
 * Busca categoria por ID
 */
export async function getCategoryById(id: string): Promise<ApiResponse<Category>> {
  const response = await getCategories();
  if (response.success && response.data) {
    const category = response.data.find(c => c.id === id);
    return category
      ? { success: true, data: category }
      : { success: false, error: 'Categoria não encontrada' };
  }
  return { success: false, error: response.error };
}

// ============================================
// Módulos de Treinamento
// ============================================

/**
 * Lista todos os módulos
 * @param options - Filtros opcionais
 */
export async function getModules(options?: {
  published?: boolean;
  categoryId?: string;
}): Promise<ApiResponse<TrainingModule[]>> {
  const params = new URLSearchParams();
  if (options?.published !== undefined) {
    params.set('published', String(options.published));
  }
  if (options?.categoryId) {
    params.set('categoryId', options.categoryId);
  }
  const query = params.toString();
  return fetchWithAuth<TrainingModule[]>(`/modules${query ? `?${query}` : ''}`);
}

/**
 * Lista apenas módulos publicados
 */
export async function getPublishedModules(): Promise<ApiResponse<TrainingModule[]>> {
  return getModules({ published: true });
}

/**
 * Busca módulo por ID
 */
export async function getModuleById(id: string): Promise<ApiResponse<TrainingModule>> {
  return fetchWithAuth<TrainingModule>(`/modules/${id}`);
}

/**
 * Lista módulos por categoria
 */
export async function getModulesByCategory(
  categoryId: string
): Promise<ApiResponse<TrainingModule[]>> {
  return getModules({ categoryId });
}

/**
 * Cria novo módulo (apenas diretores)
 */
export async function createModule(
  data: Partial<TrainingModule>
): Promise<ApiResponse<TrainingModule>> {
  return fetchWithAuth<TrainingModule>('/modules', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Atualiza módulo existente (apenas diretores)
 */
export async function updateModule(
  id: string,
  data: Partial<TrainingModule>
): Promise<ApiResponse<TrainingModule>> {
  return fetchWithAuth<TrainingModule>(`/modules/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Remove módulo (apenas diretores)
 */
export async function deleteModule(id: string): Promise<ApiResponse<void>> {
  return fetchWithAuth<void>(`/modules/${id}`, {
    method: 'DELETE',
  });
}

// ============================================
// Progresso do Usuário
// ============================================

/**
 * Busca progresso do usuário
 */
export async function getUserProgress(userId: string): Promise<ApiResponse<UserProgress[]>> {
  return fetchWithAuth<UserProgress[]>(`/progress/${userId}`);
}

/**
 * Busca progresso de um módulo específico
 */
export async function getModuleProgress(
  userId: string,
  moduleId: string
): Promise<ApiResponse<UserProgress | null>> {
  return fetchWithAuth<UserProgress | null>(`/progress/${userId}?moduleId=${moduleId}`);
}

/**
 * Atualiza progresso do usuário
 */
export async function updateProgress(
  userId: string,
  data: { moduleId: string; completedContentId?: string; status?: string }
): Promise<ApiResponse<UserProgress>> {
  return fetchWithAuth<UserProgress>(`/progress/${userId}`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

// ============================================
// Avaliações
// ============================================

/**
 * Submete respostas de avaliação
 */
export async function submitAssessment(
  assessmentId: string,
  answers: Array<{ questionId: string; selectedOptionId: string }>
): Promise<
  ApiResponse<{
    attemptId: string;
    score: number;
    passed: boolean;
    passingScore: number;
    correctCount: number;
    totalQuestions: number;
    attemptsUsed: number;
    maxAttempts: number;
    results: Array<{
      questionId: string;
      questionText: string;
      selectedOptionId: string;
      correctOptionId: string;
      isCorrect: boolean;
      explanation?: string;
    }>;
  }>
> {
  return fetchWithAuth(`/assessments/${assessmentId}/submit`, {
    method: 'POST',
    body: JSON.stringify({ answers }),
  });
}

// ============================================
// Estatísticas do Dashboard
// ============================================

/**
 * Busca estatísticas do dashboard
 */
export async function getDashboardStats(userId: string): Promise<ApiResponse<DashboardStats>> {
  return fetchWithAuth<DashboardStats>(`/stats/${userId}`);
}

// ============================================
// Categorias - CRUD Completo
// ============================================

/**
 * Cria nova categoria (apenas diretores)
 */
export async function createCategory(data: {
  name: string;
  slug: string;
  description: string;
  icon?: string;
  color?: string;
}): Promise<ApiResponse<Category>> {
  return fetchWithAuth<Category>('/categories', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * Atualiza categoria existente (apenas diretores)
 */
export async function updateCategory(
  id: string,
  data: Partial<{
    name: string;
    slug: string;
    description: string;
    icon: string;
    color: string;
    order: number;
  }>
): Promise<ApiResponse<Category>> {
  return fetchWithAuth<Category>(`/categories/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * Remove categoria (apenas diretores)
 * Nota: Não permite remover categorias com módulos associados
 */
export async function deleteCategory(id: string): Promise<ApiResponse<void>> {
  return fetchWithAuth<void>(`/categories/${id}`, {
    method: 'DELETE',
  });
}
