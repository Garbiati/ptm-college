# Portal Treinamentos - Plataforma de Treinamento Médico

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-black)](https://ptm-college.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://typescriptlang.org)
[![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com)

## 🏥 Sobre o Projeto

Portal Treinamentos é uma plataforma educacional para treinamento de médicos que atuam em telemedicina. O sistema permite que médicos diretores gerenciem conteúdos de treinamento e que médicos realizem cursos com avaliações.

🔗 **Demo ao vivo**: [ptm-college.vercel.app](https://ptm-college.vercel.app)

## ✨ Funcionalidades

### Para Médicos
- 📚 Acesso a módulos de treinamento organizados por categoria
- 📖 Conteúdo em diversos formatos (texto, PDF, imagens)
- 📝 Avaliações com questões de múltipla escolha
- 📊 Dashboard de progresso pessoal

### Para Diretores
- ➕ Criação de novos módulos de treinamento
- 📂 Organização de conteúdos por categorias
- ✏️ Edição de materiais existentes
- 👥 Acompanhamento do progresso dos médicos

## 🚀 Começando

### Pré-requisitos

- Node.js 18.17 ou superior
- npm ou yarn

### Instalação

```bash
# Instale as dependências
npm install

# Configure o banco de dados
npm run db:push

# Popule o banco com dados iniciais
npm run db:seed

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

### Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Variáveis disponíveis:
- `DATABASE_URL`: URL de conexão com o banco de dados (padrão: SQLite)
- `JWT_SECRET`: Chave secreta para tokens JWT (gere uma chave segura em produção)

## 🔑 Credenciais de Demo

| Perfil | Email | Senha |
|--------|-------|-------|
| 👔 Diretor | carlos.silva@ptm.com | director123 |
| 👩‍⚕️ Médica | ana.santos@ptm.com | doctor123 |
| 👨‍⚕️ Médico | pedro.costa@ptm.com | doctor123 |

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript (strict mode)
- **Banco de Dados**: SQLite (desenvolvimento) / PostgreSQL (produção)
- **ORM**: Prisma 5
- **Autenticação**: JWT com cookies HttpOnly
- **Estilização**: Tailwind CSS (mobile-first)
- **Estado**: React Context API
- **Testes**: Jest + Testing Library
- **Linting**: ESLint + Prettier
- **Pre-commit**: Husky + lint-staged
- **Deploy**: Vercel

## 📁 Estrutura do Projeto

```
src/
├── app/                    # Páginas (App Router)
│   ├── api/               # API Routes (backend)
│   │   ├── auth/          # Autenticação (login, logout, me)
│   │   ├── modules/       # CRUD de módulos
│   │   ├── categories/    # CRUD de categorias
│   │   ├── progress/      # Progresso do usuário
│   │   ├── assessments/   # Avaliações e submissões
│   │   └── stats/         # Estatísticas do dashboard
│   ├── login/             # Página de login
│   ├── training/          # Área de treinamentos
│   ├── progress/          # Progresso do usuário
│   └── admin/             # Área administrativa
├── components/            # Componentes React
│   ├── ui/               # Componentes base
│   ├── training/         # Componentes de treinamento
│   ├── assessment/       # Componentes de avaliação
│   └── layout/           # Header e Footer
├── contexts/             # React Context (AuthContext)
├── lib/                   # Utilitários
│   ├── api.ts            # Cliente de API
│   ├── auth.ts           # Utilitários de autenticação JWT
│   ├── prisma.ts         # Cliente Prisma singleton
│   ├── constants.ts      # Constantes globais
│   └── utils.ts          # Funções utilitárias
├── types/                 # TypeScript types
└── data/                  # Dados de referência (JSON)

prisma/
├── schema.prisma         # Schema do banco de dados
├── seed.ts               # Script de seed inicial
└── dev.db                # Banco SQLite (desenvolvimento)
```

## 🗄️ Banco de Dados

### Comandos Prisma

```bash
npm run db:push      # Aplica schema no banco (desenvolvimento)
npm run db:seed      # Popula banco com dados iniciais
npm run db:studio    # Abre interface visual do Prisma
npm run db:generate  # Regenera cliente Prisma
```

### Schema do Banco

O banco de dados possui as seguintes entidades:

- **User**: Usuários (médicos e diretores)
- **Session**: Sessões de autenticação
- **Category**: Categorias de módulos
- **TrainingModule**: Módulos de treinamento
- **Content**: Conteúdos dos módulos (texto, PDF, imagem, vídeo)
- **Assessment**: Avaliações de cada módulo
- **Question**: Questões das avaliações
- **QuestionOption**: Opções de resposta
- **UserProgress**: Progresso do usuário em cada módulo
- **AssessmentAttempt**: Tentativas de avaliação
- **UserAnswer**: Respostas do usuário

## 🔐 Autenticação

O sistema utiliza JWT (JSON Web Tokens) para autenticação:

1. **Login**: POST `/api/auth/login` - Retorna token JWT
2. **Logout**: POST `/api/auth/logout` - Invalida sessão
3. **Verificação**: GET `/api/auth/me` - Retorna usuário autenticado

O token é armazenado em cookie HttpOnly e também no localStorage para uso no frontend.

## 📡 API Endpoints

### Autenticação
- `POST /api/auth/login` - Login com email/senha
- `POST /api/auth/logout` - Logout (invalida sessão)
- `GET /api/auth/me` - Retorna usuário autenticado

### Módulos
- `GET /api/modules` - Lista todos os módulos
- `POST /api/modules` - Cria novo módulo (requer director)
- `GET /api/modules/[id]` - Detalhes do módulo
- `PUT /api/modules/[id]` - Atualiza módulo (requer director)
- `DELETE /api/modules/[id]` - Remove módulo (requer director)

### Categorias
- `GET /api/categories` - Lista categorias
- `POST /api/categories` - Cria categoria (requer director)

### Progresso
- `GET /api/progress/[userId]` - Progresso do usuário
- `POST /api/progress/[userId]` - Atualiza progresso

### Avaliações
- `GET /api/assessments/[id]` - Detalhes da avaliação
- `POST /api/assessments/[id]/submit` - Submete respostas

### Estatísticas
- `GET /api/stats/[userId]` - Estatísticas do dashboard

## 📝 Scripts Disponíveis

```bash
npm run dev          # Inicia o servidor de desenvolvimento
npm run build        # Gera build de produção
npm run start        # Inicia o servidor de produção
npm run lint         # Verifica problemas no código
npm run lint:fix     # Corrige problemas automaticamente
npm run format       # Formata código com Prettier
npm run format:check # Verifica formatação
npm run test         # Executa testes
npm run test:watch   # Testes em modo watch
npm run test:coverage # Testes com coverage
npm run validate     # Lint + Format + Test + Build
npm run db:push      # Aplica schema no banco
npm run db:seed      # Popula banco com dados
npm run db:studio    # Interface visual do Prisma
npm run db:generate  # Regenera cliente Prisma
```

## 🎯 Roadmap

- [x] Estrutura inicial do projeto
- [x] Sistema de autenticação JWT
- [x] Backend com Prisma + SQLite
- [x] API REST completa
- [x] Listagem de módulos de treinamento
- [x] Visualização de conteúdo
- [x] Sistema de avaliação (Quiz)
- [x] Dashboard de progresso
- [x] Área administrativa
- [x] Testes unitários com Jest
- [x] Pre-commit hooks com Husky
- [x] Responsividade mobile-first
- [ ] Upload de arquivos
- [ ] Relatórios de desempenho
- [ ] Migração para PostgreSQL (produção)

## 🧪 Qualidade de Código

Este projeto segue boas práticas de desenvolvimento:

- **DRY**: Constantes centralizadas em `/src/lib/constants.ts`
- **KISS**: Soluções simples e legíveis
- **SOLID**: Componentes com responsabilidade única
- **Clean Code**: Nomes descritivos, funções pequenas
- **Mobile-First**: Responsividade pensada para mobile
- **Testes**: Cobertura para regras de negócio

### Antes de cada commit
O Husky executa automaticamente:
1. ESLint para verificar código
2. Prettier para formatação

### Antes de cada push
1. Testes são executados
2. Build é validado

## 🤝 Contribuindo

Consulte o [CONTRIBUTING.md](CONTRIBUTING.md) para diretrizes detalhadas.

Para contribuições rápidas, siga as convenções em `.github/copilot-instructions.md`

## 📄 Licença

Este projeto é proprietário e de uso interno.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
