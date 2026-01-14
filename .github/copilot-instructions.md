# Portal Treinamentos - Plataforma de Treinamento Médico

## Visão Geral do Projeto
Plataforma educacional para treinamento de médicos que atuam em telemedicina. O sistema permite que médicos diretores gerenciem conteúdos de treinamento e que médicos realizem cursos com avaliações.

**Repositório**: https://github.com/Garbiati/ptm-college
**Deploy**: https://ptm-college.vercel.app

## Stack Tecnológica
- **Framework**: Next.js 14 com App Router
- **Linguagem**: TypeScript (strict mode)
- **Estilização**: Tailwind CSS (mobile-first)
- **Estado**: React Hooks + Context API
- **Testes**: Jest + Testing Library
- **Linting**: ESLint + Prettier
- **Pre-commit**: Husky + lint-staged
- **Deploy**: Vercel

## 🎯 Princípios de Desenvolvimento (OBRIGATÓRIO)

### Boas Práticas - Seguir SEMPRE:
1. **DRY**: Não repetir código. Use constantes em `/lib/constants.ts`
2. **KISS**: Soluções simples. Evite over-engineering
3. **SOLID**: Responsabilidade única por componente/função
4. **Clean Code**: Nomes descritivos, funções pequenas
5. **Mobile-First**: Sempre desenvolver pensando em mobile primeiro
6. **Testes**: Criar testes para regras de negócio importantes

### Checklist OBRIGATÓRIO antes de entregar:
```bash
npm run lint         # Sem erros de lint
npm run format:check # Código formatado
npm run test         # Testes passando
npm run build        # Build sem erros
```

Ou use o comando completo:
```bash
npm run validate     # Executa todos acima
```

## Estrutura do Projeto
```
src/
├── app/                    # App Router (Next.js 14)
│   ├── login/             # Página de login
│   ├── training/          # Área de treinamentos
│   ├── progress/          # Progresso do médico
│   ├── admin/             # Área do diretor
│   └── layout.tsx         # Layout principal
├── components/            # Componentes React
│   ├── ui/               # Componentes base reutilizáveis
│   │   ├── Button.tsx    # + Button.test.tsx
│   │   ├── Card.tsx      # + Card.test.tsx
│   │   ├── Container.tsx # Layout responsivo
│   │   ├── Grid.tsx      # Grid responsivo
│   │   ├── Section.tsx   # Seções padronizadas
│   │   ├── Skeleton.tsx  # Loading states
│   │   ├── EmptyState.tsx # Estados vazios
│   │   └── index.ts      # Re-exports
│   ├── training/         # Componentes de treinamento
│   ├── assessment/       # Componentes de avaliação
│   └── layout/           # Header (com menu mobile) e Footer
├── contexts/             # React Context (AuthContext)
├── hooks/                # Custom React Hooks
├── lib/
│   ├── api.ts           # Funções de acesso a dados
│   ├── constants.ts     # CORES, BREAKPOINTS, CONFIGS (usar sempre!)
│   └── utils.ts         # Funções utilitárias + utils.test.ts
├── types/
│   └── index.ts         # Todos os tipos centralizados
└── data/                 # Mock data (JSON)
```

## Credenciais de Demo (POC)

| Perfil | Email | Senha |
|--------|-------|-------|
| Diretor | carlos.silva@ptm.com | director123 |
| Médica | ana.santos@ptm.com | doctor123 |
| Médico | pedro.costa@ptm.com | doctor123 |

## Convenções de Código

### Nomenclatura
- **Componentes**: PascalCase (ex: `TrainingCard.tsx`)
- **Hooks**: camelCase com prefixo "use" (ex: `useTraining.ts`)
- **Tipos**: PascalCase com sufixo descritivo (ex: `TrainingModule`, `Assessment`)
- **Arquivos de dados**: kebab-case (ex: `training-modules.json`)

### Padrões de Componentes
```typescript
// Sempre use tipos explícitos
interface ComponentProps {
  title: string;
  children: React.ReactNode;
}

// Prefira function components com arrow functions
export const Component = ({ title, children }: ComponentProps) => {
  return <div>{children}</div>;
};
```

### Padrões de Estado
- Use `useState` para estado local simples
- Use `useReducer` para estado complexo
- Use Context API para estado global (autenticação, tema)

## Funcionalidades Principais

### 1. Gestão de Conteúdo (Diretor)
- Criar/editar módulos de treinamento
- Organizar conteúdos em categorias
- Adicionar materiais (PDFs, textos, imagens)
- Criar avaliações/quizzes

### 2. Área de Treinamento (Médico)
- Visualizar módulos disponíveis
- Consumir conteúdo (ler textos, ver PDFs)
- Realizar avaliações
- Acompanhar progresso

### 3. Sistema de Avaliação
- Questões múltipla escolha
- Nota mínima para aprovação (configurável)
- Feedback imediato
- Histórico de tentativas
- Limite de tentativas

## Modelos de Dados

### TrainingModule
```typescript
interface TrainingModule {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  contents: Content[];
  assessment?: Assessment;
  isPublished: boolean;
  estimatedDuration: number;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}
```

### Content
```typescript
interface Content {
  id: string;
  type: 'text' | 'pdf' | 'image' | 'video';
  title: string;
  data: string; // URL ou texto markdown
  order: number;
  duration?: number;
}
```

### Assessment
```typescript
interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  passingScore: number; // Porcentagem (0-100)
  maxAttempts: number;
  timeLimit?: number;
}
```

## Instruções para Agentes de IA

### Ao criar novos componentes:
1. Siga a estrutura de pastas existente em `/src/components`
2. Use Tailwind CSS para estilização
3. Sempre defina interfaces TypeScript
4. Exporte componentes via arquivo `index.ts` da pasta
5. Use a função `cn()` de `/lib/utils` para combinar classes

### Ao adicionar funcionalidades:
1. Primeiro, adicione tipos em `/src/types/index.ts`
2. Depois, atualize mock data em `/src/data`
3. Adicione funções de API em `/src/lib/api.ts`
4. Por fim, implemente componentes e páginas

### Ao criar novas páginas:
1. Use o App Router (pasta `/src/app`)
2. Adicione `'use client'` para componentes com hooks
3. Implemente loading states com skeleton
4. Verifique autenticação quando necessário

### Ao modificar código existente:
1. Leia o contexto completo do arquivo
2. Mantenha consistência com padrões existentes
3. Não remova funcionalidades sem confirmação
4. Teste as alterações com `npm run dev`

### Padrões de UI:
- Cards para conteúdo agrupado
- Badges para status e categorias
- ProgressBar para indicar progresso
- Buttons com variantes: primary, secondary, outline, ghost, danger

### Comandos úteis:
```bash
npm run dev      # Iniciar desenvolvimento (http://localhost:3000)
npm run build    # Build para produção
npm run lint     # Verificar código
```

## Roadmap POC
- [x] Estrutura inicial do projeto
- [x] Autenticação mock com Context API
- [x] Listagem de módulos de treinamento
- [x] Visualização de conteúdo
- [x] Sistema de avaliação (Quiz)
- [x] Dashboard de progresso
- [x] Área administrativa (Diretor)
- [x] Testes unitários com Jest
- [x] Pre-commit hooks com Husky
- [x] Responsividade mobile-first
- [ ] Persistência de dados (localStorage)
- [ ] Upload de arquivos (PDFs, imagens)
- [ ] Relatórios de desempenho

## Próximos Passos para Produção
1. Integrar backend real (API REST ou GraphQL)
2. Implementar autenticação JWT
3. Adicionar upload de arquivos (S3 ou similar)
4. Implementar notificações
5. Adicionar relatórios e analytics
6. Implementar certificados de conclusão
