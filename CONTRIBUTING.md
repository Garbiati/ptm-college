# Portal Treinamentos - Guia de Desenvolvimento com Agentes de IA

## 📋 Visão Geral

Este documento define as diretrizes, boas práticas e convenções para agentes de IA que trabalham neste projeto. Seguir estas regras garante consistência, qualidade e manutenibilidade do código.

## 🎯 Princípios Fundamentais

### 1. DRY (Don't Repeat Yourself)
- **Constantes centralizadas**: Use `/src/lib/constants.ts` para cores, breakpoints, configurações
- **Componentes reutilizáveis**: Use `/src/components/ui/` para componentes base
- **Utilitários compartilhados**: Use `/src/lib/utils.ts` para funções helper
- **Hooks customizados**: Crie hooks em `/src/hooks/` para lógica reutilizável

```typescript
// ❌ Errado - repetindo cores
<div className="bg-[#4A9BD9]">
<button className="text-[#4A9BD9]">

// ✅ Correto - usando constantes
import { COLORS } from '@/lib/constants';
<div style={{ backgroundColor: COLORS.primary }}>
```

### 2. KISS (Keep It Simple, Stupid)
- Prefira soluções simples e legíveis
- Evite abstrações prematuras
- Componentes devem fazer uma coisa bem feita
- Não otimize antes de medir

### 3. SOLID

#### Single Responsibility
```typescript
// ❌ Componente fazendo muitas coisas
const UserDashboard = () => {
  // busca dados, renderiza, gerencia estado, faz validação
}

// ✅ Responsabilidades separadas
const useUserData = () => { /* hook para dados */ }
const UserStats = () => { /* componente de stats */ }
const UserProgress = () => { /* componente de progresso */ }
```

#### Open/Closed
- Componentes extensíveis via props, não modificando código fonte
- Use composition over inheritance

#### Liskov Substitution
- Props interfaces devem ser consistentes entre variantes

#### Interface Segregation
- Props específicas por componente, não interfaces gigantes

#### Dependency Inversion
- Dependa de abstrações (interfaces/types), não implementações
- Use Context API para injeção de dependências

### 4. Clean Code
- Nomes descritivos e significativos
- Funções pequenas (< 20 linhas ideal)
- Evite comentários óbvios - código deve ser auto-documentado
- Trate erros explicitamente

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # App Router (Next.js 14)
│   └── [rota]/
│       └── page.tsx        # Página da rota
├── components/
│   ├── ui/                 # Componentes base reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── index.ts        # Re-export de todos
│   ├── layout/             # Header, Footer, layouts
│   ├── training/           # Componentes de treinamento
│   └── assessment/         # Componentes de avaliação
├── contexts/               # React Context providers
├── hooks/                  # Custom hooks
├── lib/                    # Utilitários e funções
│   ├── api.ts             # Funções de API
│   ├── constants.ts       # Constantes do projeto
│   └── utils.ts           # Funções utilitárias
├── types/                  # TypeScript types
│   └── index.ts           # Todos os types centralizados
└── data/                   # Mock data (JSON)
```

## 📝 Convenções de Código

### Nomenclatura
| Tipo | Padrão | Exemplo |
|------|--------|---------|
| Componentes | PascalCase | `TrainingCard.tsx` |
| Hooks | camelCase com "use" | `useTraining.ts` |
| Utilitários | camelCase | `formatDate.ts` |
| Constantes | SCREAMING_SNAKE | `COLORS`, `BREAKPOINTS` |
| Types/Interfaces | PascalCase | `TrainingModule`, `User` |
| Arquivos de dados | kebab-case | `training-modules.json` |

### Componentes
```typescript
// Template padrão de componente

import { cn } from '@/lib/utils';

interface ComponentProps {
  title: string;
  variant?: 'primary' | 'secondary';
  className?: string;
  children?: React.ReactNode;
}

/**
 * Descrição breve do componente
 */
export const Component = ({
  title,
  variant = 'primary',
  className,
  children,
}: ComponentProps) => {
  return (
    <div className={cn('base-classes', className)}>
      {children}
    </div>
  );
};
```

### Responsividade (Mobile-First)
```typescript
// Sempre use breakpoints mobile-first
<div className="
  text-sm sm:text-base md:text-lg    // Tipografia
  p-4 sm:p-6 lg:p-8                  // Espaçamento
  grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  // Grid
">
```

### Cores do Tema
```typescript
import { COLORS } from '@/lib/constants';

// Cores principais
COLORS.primary      // #4A9BD9 - Azul (links, ações secundárias)
COLORS.accent       // #E07850 - Coral (CTAs, botões principais)
COLORS.navy         // #0D2137 - Azul marinho (textos, fundos)
COLORS.success      // #22C55E - Verde (sucesso)
COLORS.danger       // #EF4444 - Vermelho (erro)
```

## ✅ Testes

### Estrutura de Testes
- Testes unitários ao lado do arquivo: `Component.test.tsx`
- Testes de integração em `__tests__/`
- Coverage mínimo: 50%

### Executando Testes
```bash
npm run test           # Rodar todos os testes
npm run test:watch     # Modo watch
npm run test:coverage  # Com coverage
```

### Padrão de Teste
```typescript
import { render, screen } from '@testing-library/react';
import { Component } from './Component';

describe('Component', () => {
  it('renders correctly', () => {
    render(<Component title="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('applies variant styles', () => {
    render(<Component title="Test" variant="secondary" />);
    expect(screen.getByText('Test')).toHaveClass('bg-secondary');
  });
});
```

## 🔧 Fluxo de Desenvolvimento

### Antes de Cada Commit
O projeto usa Husky + lint-staged para validação automática:
1. ESLint verifica erros de código
2. Prettier formata o código
3. Testes são executados (no push)

### Checklist para Entregas
Antes de finalizar qualquer prompt/tarefa:
- [ ] `npm run lint` - sem erros
- [ ] `npm run format:check` - código formatado
- [ ] `npm run test` - testes passando
- [ ] `npm run build` - build sem erros

### Comando Completo de Validação
```bash
npm run validate  # lint + format + test + build
```

## 🚀 Adicionando Novas Funcionalidades

### 1. Novo Componente UI
```bash
# Criar arquivo
src/components/ui/NewComponent.tsx
src/components/ui/NewComponent.test.tsx

# Exportar no index
# Adicionar em src/components/ui/index.ts
```

### 2. Nova Página
```bash
# Criar pasta e page.tsx
src/app/nova-rota/page.tsx

# Se precisar de loading state
src/app/nova-rota/loading.tsx
```

### 3. Novo Hook
```bash
# Criar arquivo
src/hooks/useNomeDoHook.ts
src/hooks/useNomeDoHook.test.ts
```

### 4. Novo Type
```typescript
// Adicionar em src/types/index.ts
export interface NovoType {
  id: string;
  // ...
}
```

## 🎨 Padrões de UI/UX

### Layout Responsivo
- Container máximo: `max-w-7xl`
- Padding horizontal: `px-4 sm:px-6 lg:px-8`
- Padding vertical de seções: `py-12 sm:py-16 md:py-20`

### Grid de Cards
```typescript
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
```

### Estados de Loading
Use componentes Skeleton para loading states:
```typescript
import { TrainingGridSkeleton } from '@/components/ui';

if (isLoading) return <TrainingGridSkeleton count={6} />;
```

### Estados Vazios
```typescript
import { EmptyState } from '@/components/ui';

<EmptyState
  icon={<span>📭</span>}
  title="Nenhum item encontrado"
  description="Tente ajustar seus filtros"
  action={<Button>Limpar filtros</Button>}
/>
```

## 🔒 Segurança

- Nunca commitar credenciais reais
- Usar variáveis de ambiente para secrets
- Validar inputs do usuário
- Sanitizar dados antes de renderizar

## 📚 Referências

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
