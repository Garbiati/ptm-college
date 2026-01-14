// ============================================
// PTM College - Types/Interfaces
// ============================================

// Tipos de Usuário
export type UserRole = 'doctor' | 'director';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  crm: string;
  specialty?: string;
  createdAt: string;
}

// Tipos de Conteúdo
export type ContentType = 'text' | 'pdf' | 'image' | 'video';

export interface Content {
  id: string;
  type: ContentType;
  title: string;
  data: string; // URL para mídia ou texto markdown
  order: number;
  duration?: number; // Tempo estimado em minutos
}

// Categorias de Treinamento
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

// Módulo de Treinamento
export interface TrainingModule {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  thumbnail?: string;
  contents: Content[];
  assessment?: Assessment;
  isPublished: boolean;
  order: number;
  estimatedDuration: number; // minutos
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

// Sistema de Avaliação
export interface Question {
  id: string;
  text: string;
  options: QuestionOption[];
  correctOptionId: string;
  explanation?: string;
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  passingScore: number; // Porcentagem (0-100)
  maxAttempts: number;
  timeLimit?: number; // minutos
}

// Progresso do Usuário
export interface UserProgress {
  id: string;
  moduleId: string;
  userId: string;
  completedContents: string[]; // IDs dos conteúdos completados
  assessmentAttempts: AssessmentAttempt[];
  startedAt: string;
  completedAt?: string;
  lastAccessedAt?: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'failed';
}

export interface AssessmentAttempt {
  id: string;
  assessmentId: string;
  userId: string;
  answers: UserAnswer[];
  score: number;
  passed: boolean;
  startedAt: string;
  completedAt: string;
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}

// Dashboard Stats
export interface DashboardStats {
  totalModules: number;
  completedModules: number;
  inProgressModules: number;
  averageScore: number;
  totalTrainingHours: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
