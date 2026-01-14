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

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 🔑 Credenciais de Demo

| Perfil | Email | Senha |
|--------|-------|-------|
| 👔 Diretor | carlos.silva@ptm.com | director123 |
| 👩‍⚕️ Médica | ana.santos@ptm.com | doctor123 |
| 👨‍⚕️ Médico | pedro.costa@ptm.com | doctor123 |

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript (strict mode)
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
│   ├── login/             # Página de login
│   ├── training/          # Área de treinamentos
│   ├── progress/          # Progresso do usuário
│   └── admin/             # Área administrativa
├── components/            # Componentes React
│   ├── ui/               # Componentes base
│   ├── training/         # Componentes de treinamento
│   ├── assessment/       # Componentes de avaliação
│   └── layout/           # Header e Footer
├── contexts/             # React Context
├── lib/                   # Utilitários e API
├── types/                 # TypeScript types
└── data/                  # Mock data (JSON)
```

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
```

## 🎯 Roadmap

- [x] Estrutura inicial do projeto
- [x] Sistema de autenticação (mock)
- [x] Listagem de módulos de treinamento
- [x] Visualização de conteúdo
- [x] Sistema de avaliação (Quiz)
- [x] Dashboard de progresso
- [x] Área administrativa
- [x] Testes unitários com Jest
- [x] Pre-commit hooks com Husky
- [x] Responsividade mobile-first
- [ ] Persistência de dados (localStorage)
- [ ] Upload de arquivos
- [ ] Relatórios de desempenho
- [ ] Integração com backend real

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
