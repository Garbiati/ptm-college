/**
 * Constantes de configuração do Portal Treinamentos
 * Centralizadas para manter consistência (DRY)
 */

// Cores do tema Portal Telemedicina
export const COLORS = {
  primary: '#4A9BD9', // Azul principal
  primaryHover: '#3B8BC9', // Azul escuro (hover)
  accent: '#E07850', // Coral/laranja (CTAs)
  accentHover: '#D06840', // Coral escuro (hover)
  navy: '#0D2137', // Azul marinho (fundos escuros)
  navyLight: '#1E3A5F', // Azul marinho claro
  success: '#22C55E', // Verde sucesso
  danger: '#EF4444', // Vermelho erro
  warning: '#F59E0B', // Amarelo aviso
} as const;

// Breakpoints responsivos (Tailwind defaults)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// Espaçamentos padrão para consistência
export const SPACING = {
  page: {
    x: 'px-4 sm:px-6 lg:px-8',
    y: 'py-8 sm:py-12 lg:py-16',
  },
  section: {
    y: 'py-12 md:py-16 lg:py-20',
  },
  container: 'max-w-7xl mx-auto',
} as const;

// Configurações de grid responsivo
export const GRID = {
  cols1: 'grid-cols-1',
  cols2: 'grid-cols-1 sm:grid-cols-2',
  cols3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  cols4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  gap: 'gap-4 sm:gap-6',
} as const;

// Configurações de tipografia responsiva
export const TYPOGRAPHY = {
  h1: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold',
  h2: 'text-xl sm:text-2xl md:text-3xl font-bold',
  h3: 'text-lg sm:text-xl font-semibold',
  body: 'text-sm sm:text-base',
  small: 'text-xs sm:text-sm',
} as const;

// Configurações do Quiz/Avaliação
export const ASSESSMENT = {
  defaultPassingScore: 70,
  defaultMaxAttempts: 3,
  defaultTimeLimit: 30, // minutos
} as const;

// Configurações de módulos
export const MODULE = {
  defaultDuration: 30, // minutos
  minDuration: 5,
  maxDuration: 180,
} as const;

// Status de progresso
export const PROGRESS_STATUS = {
  NOT_STARTED: 'not-started',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

// Tipos de conteúdo suportados
export const CONTENT_TYPES = {
  TEXT: 'text',
  PDF: 'pdf',
  IMAGE: 'image',
  VIDEO: 'video',
} as const;

// Categorias padrão
export const CATEGORIES = [
  { id: 'cat-1', label: '📋 Normas e Procedimentos' },
  { id: 'cat-2', label: '👔 Apresentação Profissional' },
  { id: 'cat-3', label: '💻 Tecnologia e Plataforma' },
  { id: 'cat-4', label: '⚖️ Ética e Compliance' },
  { id: 'cat-5', label: '🏥 Casos Clínicos' },
] as const;

// Credenciais de demo (apenas para POC)
export const DEMO_CREDENTIALS = {
  director: { email: 'carlos.silva@ptm.com', password: 'director123' },
  doctor: { email: 'ana.santos@ptm.com', password: 'doctor123' },
} as const;
