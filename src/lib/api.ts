import { User, TrainingModule, Category, UserProgress, ApiResponse } from '@/types';
import usersData from '@/data/users.json';
import categoriesData from '@/data/categories.json';
import modulesData from '@/data/training-modules.json';
import progressData from '@/data/user-progress.json';

// Simula delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ============================================
// Usuários
// ============================================
export async function getUsers(): Promise<ApiResponse<User[]>> {
  await delay(200);
  return { success: true, data: usersData.users as User[] };
}

export async function getUserById(id: string): Promise<ApiResponse<User | null>> {
  await delay(100);
  const user = usersData.users.find(u => u.id === id) as User | undefined;
  return { success: true, data: user || null };
}

export async function getUserByEmail(email: string): Promise<ApiResponse<User | null>> {
  await delay(100);
  const user = usersData.users.find(u => u.email === email) as User | undefined;
  return { success: true, data: user || null };
}

// ============================================
// Categorias
// ============================================
export async function getCategories(): Promise<ApiResponse<Category[]>> {
  await delay(150);
  return { success: true, data: categoriesData.categories as Category[] };
}

export async function getCategoryById(id: string): Promise<ApiResponse<Category | null>> {
  await delay(100);
  const category = categoriesData.categories.find(c => c.id === id) as Category | undefined;
  return { success: true, data: category || null };
}

// ============================================
// Módulos de Treinamento
// ============================================
export async function getModules(): Promise<ApiResponse<TrainingModule[]>> {
  await delay(300);
  return { success: true, data: modulesData.modules as unknown as TrainingModule[] };
}

export async function getPublishedModules(): Promise<ApiResponse<TrainingModule[]>> {
  await delay(300);
  const published = modulesData.modules.filter(m => m.isPublished) as unknown as TrainingModule[];
  return { success: true, data: published };
}

export async function getModuleById(id: string): Promise<ApiResponse<TrainingModule | null>> {
  await delay(200);
  const trainingModule = modulesData.modules.find(m => m.id === id) as unknown as
    | TrainingModule
    | undefined;
  return { success: true, data: trainingModule || null };
}

export async function getModulesByCategory(
  categoryId: string
): Promise<ApiResponse<TrainingModule[]>> {
  await delay(250);
  const modules = modulesData.modules.filter(
    m => m.categoryId === categoryId
  ) as unknown as TrainingModule[];
  return { success: true, data: modules };
}

// ============================================
// Progresso do Usuário
// ============================================
export async function getUserProgress(userId: string): Promise<ApiResponse<UserProgress[]>> {
  await delay(200);
  const progress = progressData.progress.filter(
    p => p.userId === userId
  ) as unknown as UserProgress[];
  return { success: true, data: progress };
}

export async function getModuleProgress(
  userId: string,
  moduleId: string
): Promise<ApiResponse<UserProgress | null>> {
  await delay(150);
  const progress = progressData.progress.find(
    p => p.userId === userId && p.moduleId === moduleId
  ) as unknown as UserProgress | undefined;
  return { success: true, data: progress || null };
}

// ============================================
// Estatísticas do Dashboard
// ============================================
export async function getDashboardStats(userId: string): Promise<
  ApiResponse<{
    totalModules: number;
    completedModules: number;
    inProgressModules: number;
    averageScore: number;
    totalTrainingHours: number;
  }>
> {
  await delay(300);

  const allModules = modulesData.modules.filter(m => m.isPublished);
  const userProgressList = progressData.progress.filter(p => p.userId === userId);

  const completed = userProgressList.filter(p => p.status === 'completed').length;
  const inProgress = userProgressList.filter(p => p.status === 'in-progress').length;

  // Calcula média de notas
  const allAttempts = userProgressList.flatMap(p => p.assessmentAttempts);
  const passedAttempts = allAttempts.filter(a => a.passed);
  const averageScore =
    passedAttempts.length > 0
      ? passedAttempts.reduce((sum, a) => sum + a.score, 0) / passedAttempts.length
      : 0;

  // Calcula horas de treinamento
  const completedModuleIds = userProgressList
    .filter(p => p.status === 'completed')
    .map(p => p.moduleId);
  const totalMinutes = allModules
    .filter(m => completedModuleIds.includes(m.id))
    .reduce((sum, m) => sum + m.estimatedDuration, 0);

  return {
    success: true,
    data: {
      totalModules: allModules.length,
      completedModules: completed,
      inProgressModules: inProgress,
      averageScore: Math.round(averageScore),
      totalTrainingHours: Math.round((totalMinutes / 60) * 10) / 10,
    },
  };
}
