# Sistema de Gestão de Conteúdo (Admin)

## Visão Geral

O módulo de administração permite que diretores gerenciem todo o conteúdo educacional da plataforma. Foi projetado seguindo as melhores práticas de plataformas de ensino como Udemy, Coursera e Moodle.

## Arquitetura de Conteúdo

```
Categoria (Category)
└── Módulo de Treinamento (TrainingModule)
    ├── Conteúdos (Content[])
    │   ├── Texto (Markdown)
    │   ├── PDF (URL)
    │   ├── Imagem (URL)
    │   └── Vídeo (URL)
    └── Avaliação (Assessment)
        └── Questões (Question[])
            └── Opções (QuestionOption[])
```

### Hierarquia
1. **Categoria**: Agrupa módulos por área de conhecimento
2. **Módulo**: Curso/treinamento completo com conteúdos e avaliação
3. **Conteúdo**: Material didático (texto, PDF, imagem, vídeo)
4. **Avaliação**: Quiz de múltipla escolha para validar aprendizado

## Componentes Administrativos

### Localização
```
src/components/admin/
├── index.ts              # Re-exports
├── ModuleForm.tsx        # Formulário de módulo (criar/editar)
├── ContentEditor.tsx     # Editor de conteúdo individual
├── CategoryModal.tsx     # Modal para CRUD de categorias
├── ModuleCard.tsx        # Card para listagem de módulos
├── CategoryBadge.tsx     # Badge interativo de categoria
├── AdminStats.tsx        # Cards de estatísticas
└── DeleteConfirmModal.tsx # Modal de confirmação de exclusão
```

### ModuleForm

Formulário completo para criar/editar módulos.

**Props:**
- `initialData?: TrainingModule` - Dados para edição
- `categories: Category[]` - Lista de categorias disponíveis
- `onSubmit: (data: ModuleFormData) => Promise<void>` - Callback de salvamento
- `onCancel: () => void` - Callback de cancelamento
- `isLoading?: boolean` - Estado de loading

**Funcionalidades:**
- Abas: Detalhes e Conteúdos
- Validação de campos obrigatórios
- Editor inline de conteúdos
- Reordenação de conteúdos (drag-like)
- Preview em tempo real
- Cálculo automático de duração

**Exemplo de uso:**
```tsx
<ModuleForm
  categories={categories}
  onSubmit={handleSubmit}
  onCancel={handleCancel}
  isLoading={isSaving}
/>
```

### ContentEditor

Editor para criar/editar conteúdos individuais.

**Tipos de conteúdo suportados:**
- `text`: Texto em Markdown
- `pdf`: URL de documento PDF
- `image`: URL de imagem
- `video`: URL de vídeo (YouTube, Vimeo, etc.)

**Props:**
- `initialData?: Content` - Conteúdo existente
- `onSave: (data: ContentFormData) => void` - Callback de salvamento
- `onCancel: () => void` - Callback de cancelamento

### CategoryModal

Modal para criar/editar categorias.

**Props:**
- `isOpen: boolean` - Visibilidade do modal
- `onClose: () => void` - Callback de fechamento
- `onSave: (data: CategoryFormData) => Promise<void>` - Callback de salvamento
- `initialData?: Category` - Dados para edição
- `isLoading?: boolean` - Estado de loading

**Funcionalidades:**
- Geração automática de slug
- Seleção de ícone (emoji)
- Seleção de cor (8 cores pré-definidas)
- Preview em tempo real

## API Routes

### Categorias

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/categories` | Lista todas as categorias |
| POST | `/api/categories` | Cria nova categoria (diretor) |
| GET | `/api/categories/[id]` | Busca categoria por ID |
| PUT | `/api/categories/[id]` | Atualiza categoria (diretor) |
| DELETE | `/api/categories/[id]` | Remove categoria (diretor) |

**Regras de negócio:**
- Apenas diretores podem criar/editar/remover categorias
- Não é possível remover categorias com módulos associados
- Slug deve ser único

### Módulos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/modules` | Lista módulos (com filtros) |
| POST | `/api/modules` | Cria novo módulo (diretor) |
| GET | `/api/modules/[id]` | Busca módulo por ID |
| PUT | `/api/modules/[id]` | Atualiza módulo (diretor) |
| DELETE | `/api/modules/[id]` | Remove módulo (diretor) |

**Query params para GET /api/modules:**
- `published=true|false` - Filtrar por status
- `categoryId=<id>` - Filtrar por categoria

## Funções de API (Client)

Localizadas em `src/lib/api.ts`:

```typescript
// Módulos
getModules(options?) // Lista módulos
getModuleById(id)    // Busca por ID
createModule(data)   // Cria módulo
updateModule(id, data) // Atualiza módulo
deleteModule(id)     // Remove módulo

// Categorias
getCategories()      // Lista categorias
createCategory(data) // Cria categoria
updateCategory(id, data) // Atualiza categoria
deleteCategory(id)   // Remove categoria
```

## Fluxo de Trabalho

### Criar Novo Módulo
1. Diretor acessa `/admin`
2. Clica em "+ Novo Módulo"
3. Preenche detalhes (título, descrição, categoria)
4. Adiciona conteúdos na aba "Conteúdos"
5. Clica em "Criar Módulo"
6. Sistema salva via POST `/api/modules`
7. Redireciona para listagem

### Editar Módulo
1. Diretor acessa `/admin`
2. Clica em "Editar" no módulo desejado
3. Navega para `/admin/modules/[id]`
4. Faz alterações necessárias
5. Clica em "Salvar Alterações"
6. Sistema atualiza via PUT `/api/modules/[id]`

### Gerenciar Categorias
1. Diretor acessa `/admin`
2. Na seção "Categorias", pode:
   - Clicar em "+ Nova Categoria" para criar
   - Clicar no ícone ✏️ para editar
   - Clicar no ✕ (categorias sem módulos) para excluir
   - Clicar na categoria para filtrar módulos

## Instruções para Agentes de IA

### Ao criar novos componentes admin:
1. Seguir estrutura de `src/components/admin/`
2. Exportar via `index.ts`
3. Usar tipos de `@/types`
4. Usar componentes base de `@/components/ui`
5. Documentar props com JSDoc

### Ao modificar formulários:
1. Manter validação no frontend
2. API deve validar novamente (nunca confiar no client)
3. Usar estados de loading/error
4. Mostrar feedback visual (toasts, mensagens)

### Ao adicionar novos tipos de conteúdo:
1. Adicionar tipo em `CONTENT_TYPES` (`lib/constants.ts`)
2. Atualizar `ContentType` em `types/index.ts`
3. Atualizar `ContentEditor.tsx` com novo campo
4. Atualizar `ContentViewer.tsx` para renderização

### Ao criar novas funcionalidades admin:
1. Verificar autenticação (`useAuth`)
2. Verificar role (`user?.role === 'director'`)
3. Usar modais de confirmação para ações destrutivas
4. Implementar estados de loading
5. Tratar erros com mensagens claras

## Padrões de UI

### Cores
Usar constantes de `lib/constants.ts`:
- `COLORS.primary` - Ações principais
- `COLORS.success` - Status positivo
- `COLORS.warning` - Status de atenção
- `COLORS.danger` - Ações destrutivas
- `COLORS.navy` - Textos e fundos escuros

### Componentes
- `Button` - Ações (primary, outline, ghost, danger)
- `Card` - Container de conteúdo
- `Badge` - Status e tags
- `Input` - Campos de formulário
- `Modal` - Diálogos flutuantes

### Feedback
- Loading: Use prop `isLoading` nos botões
- Sucesso: Mensagem verde temporária (3s)
- Erro: Mensagem vermelha persistente (dismissível)
- Confirmação: Modal antes de ações destrutivas

## Checklist de Qualidade

Antes de entregar alterações no admin:

- [ ] Formulários validam campos obrigatórios
- [ ] Estados de loading estão implementados
- [ ] Erros são tratados e exibidos
- [ ] Ações destrutivas pedem confirmação
- [ ] Componentes são responsivos (mobile-first)
- [ ] Props estão tipadas corretamente
- [ ] Funções de API tratam erros
- [ ] `npm run lint` passa sem erros
- [ ] `npm run build` compila com sucesso
