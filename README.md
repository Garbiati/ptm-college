# PTM College - Plataforma de Treinamento Médico

## 🏥 Sobre o Projeto

PTM College é uma plataforma educacional para treinamento de médicos que atuam em telemedicina. O sistema permite que médicos diretores gerenciem conteúdos de treinamento e que médicos realizem cursos com avaliações.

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
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Estado**: React Context API
- **Backend**: Mock data (JSON)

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
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Gera build de produção
npm run start    # Inicia o servidor de produção
npm run lint     # Verifica problemas no código
```

## 🎯 Roadmap

- [x] Estrutura inicial do projeto
- [x] Sistema de autenticação (mock)
- [x] Listagem de módulos de treinamento
- [x] Visualização de conteúdo
- [x] Sistema de avaliação (Quiz)
- [x] Dashboard de progresso
- [x] Área administrativa
- [ ] Persistência de dados (localStorage)
- [ ] Upload de arquivos
- [ ] Relatórios de desempenho
- [ ] Integração com backend real

## 🤝 Contribuindo

Para contribuir, siga as convenções definidas em `.github/copilot-instructions.md`

## 📄 Licença

Este projeto é proprietário e de uso interno.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
