// ============================================
// PTM College - Seed do Banco de Dados
// ============================================
// Este script popula o banco de dados com dados
// iniciais para desenvolvimento e testes.
//
// Executar: npm run db:seed
// ============================================

/* eslint-disable no-console */

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ============================================
// Dados de Seed
// ============================================

// Usuários padrão do sistema
const users = [
  {
    id: 'user-1',
    email: 'carlos.silva@ptm.com',
    password: 'director123',
    name: 'Dr. Carlos Silva',
    role: 'director',
    crm: 'CRM-SP 123456',
    specialty: 'Clínica Geral',
    avatar: '/avatars/director.jpg',
  },
  {
    id: 'user-2',
    email: 'ana.santos@ptm.com',
    password: 'doctor123',
    name: 'Dra. Ana Santos',
    role: 'doctor',
    crm: 'CRM-SP 789012',
    specialty: 'Cardiologia',
    avatar: '/avatars/doctor-1.jpg',
  },
  {
    id: 'user-3',
    email: 'pedro.costa@ptm.com',
    password: 'doctor123',
    name: 'Dr. Pedro Costa',
    role: 'doctor',
    crm: 'CRM-RJ 345678',
    specialty: 'Dermatologia',
    avatar: '/avatars/doctor-2.jpg',
  },
];

// Categorias de treinamento
const categories = [
  {
    id: 'cat-1',
    name: 'Normas e Procedimentos',
    slug: 'normas-procedimentos',
    description: 'Regras e procedimentos padrão para atendimento em telemedicina',
    icon: '📋',
    color: '#3B82F6',
    order: 1,
  },
  {
    id: 'cat-2',
    name: 'Apresentação Profissional',
    slug: 'apresentacao-profissional',
    description: 'Vestimenta, postura e comunicação adequadas',
    icon: '👔',
    color: '#10B981',
    order: 2,
  },
  {
    id: 'cat-3',
    name: 'Tecnologia e Plataforma',
    slug: 'tecnologia-plataforma',
    description: 'Uso das ferramentas tecnológicas de telemedicina',
    icon: '💻',
    color: '#8B5CF6',
    order: 3,
  },
  {
    id: 'cat-4',
    name: 'Ética e Compliance',
    slug: 'etica-compliance',
    description: 'Aspectos éticos e legais da telemedicina',
    icon: '⚖️',
    color: '#F59E0B',
    order: 4,
  },
  {
    id: 'cat-5',
    name: 'Casos Clínicos',
    slug: 'casos-clinicos',
    description: 'Estudos de caso e situações práticas',
    icon: '🏥',
    color: '#EF4444',
    order: 5,
  },
];

// ============================================
// Função de Seed Principal
// ============================================
async function main() {
  console.log('🌱 Iniciando seed do banco de dados...\n');

  // Limpar dados existentes (ordem importante por causa das foreign keys)
  console.log('🧹 Limpando dados existentes...');
  await prisma.userAnswer.deleteMany();
  await prisma.assessmentAttempt.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.assessment.deleteMany();
  await prisma.content.deleteMany();
  await prisma.trainingModule.deleteMany();
  await prisma.category.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  // Criar usuários
  console.log('👥 Criando usuários...');
  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    await prisma.user.create({
      data: {
        ...user,
        password: hashedPassword,
      },
    });
    console.log(`   ✓ Usuário criado: ${user.email}`);
  }

  // Criar categorias
  console.log('\n📂 Criando categorias...');
  for (const category of categories) {
    await prisma.category.create({
      data: category,
    });
    console.log(`   ✓ Categoria criada: ${category.name}`);
  }

  // Criar módulo 1: Código de Vestimenta
  console.log('\n📚 Criando módulos de treinamento...');

  const module1 = await prisma.trainingModule.create({
    data: {
      id: 'mod-1',
      title: 'Código de Vestimenta para Telemedicina',
      description:
        'Aprenda as normas de vestimenta adequadas para atendimentos via telemedicina, incluindo cores, estilos e acessórios permitidos.',
      thumbnail: '/thumbnails/vestimenta.jpg',
      isPublished: true,
      order: 1,
      estimatedDuration: 30,
      categoryId: 'cat-2',
      createdById: 'user-1',
    },
  });
  console.log(`   ✓ Módulo criado: ${module1.title}`);

  // Conteúdos do módulo 1
  await prisma.content.createMany({
    data: [
      {
        id: 'content-1-1',
        type: 'text',
        title: 'Introdução às Normas de Vestimenta',
        data: '# Normas de Vestimenta para Telemedicina\n\n## Por que a vestimenta importa?\n\nA apresentação visual em uma consulta de telemedicina é tão importante quanto em uma consulta presencial. O paciente precisa sentir confiança no profissional que está atendendo.\n\n### Princípios Básicos\n\n1. **Profissionalismo**: Sua aparência deve transmitir seriedade e competência\n2. **Conforto**: Você precisa estar confortável para focar no atendimento\n3. **Adequação**: A vestimenta deve ser apropriada para o ambiente de saúde\n\n## Cores Recomendadas\n\n- **Branco**: Tradicional e associado à área da saúde\n- **Azul claro/marinho**: Transmite calma e confiança\n- **Cinza**: Neutro e profissional\n\n> ⚠️ **Evite**: Cores muito vibrantes, estampas chamativas ou roupas informais como camisetas com estampas.',
        order: 1,
        duration: 10,
        moduleId: module1.id,
      },
      {
        id: 'content-1-2',
        type: 'text',
        title: 'Vestimenta Adequada - Detalhes',
        data: '# Detalhes da Vestimenta\n\n## Para Médicos\n\n### Opção 1: Jaleco\n- Jaleco branco limpo e bem passado\n- Crachá de identificação visível\n- Camisa social por baixo\n\n### Opção 2: Roupa Social\n- Camisa social (cores neutras)\n- Blazer ou cardigã (opcional)\n- Evitar decotes ou roupas justas\n\n## Acessórios\n\n✅ **Permitidos**:\n- Relógio discreto\n- Brincos pequenos\n- Óculos (se necessário)\n- Estetoscópio visível\n\n❌ **Evitar**:\n- Joias chamativas\n- Piercings visíveis\n- Bonés ou chapéus\n- Óculos escuros\n\n## Cabelo e Maquiagem\n\n- Cabelo limpo e arrumado\n- Barba feita ou aparada\n- Maquiagem discreta\n- Unhas limpas e curtas',
        order: 2,
        duration: 10,
        moduleId: module1.id,
      },
      {
        id: 'content-1-3',
        type: 'image',
        title: 'Exemplos Visuais de Vestimenta',
        data: '/images/vestimenta-exemplos.jpg',
        order: 3,
        duration: 5,
        moduleId: module1.id,
      },
    ],
  });

  // Assessment do módulo 1
  const assess1 = await prisma.assessment.create({
    data: {
      id: 'assess-1',
      title: 'Avaliação - Código de Vestimenta',
      description: 'Teste seus conhecimentos sobre as normas de vestimenta para telemedicina',
      passingScore: 70,
      maxAttempts: 3,
      timeLimit: 15,
      moduleId: module1.id,
    },
  });

  // Questões do assessment 1
  const q1 = await prisma.question.create({
    data: {
      id: 'q1',
      text: 'Qual das seguintes cores é MAIS recomendada para vestimenta em telemedicina?',
      correctOptionId: 'q1-b',
      explanation:
        'Branco e azul claro são cores que transmitem profissionalismo e estão associadas à área da saúde.',
      order: 1,
      assessmentId: assess1.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q1-a', text: 'Vermelho vibrante', order: 1, questionId: q1.id },
      { id: 'q1-b', text: 'Branco ou azul claro', order: 2, questionId: q1.id },
      { id: 'q1-c', text: 'Amarelo fluorescente', order: 3, questionId: q1.id },
      { id: 'q1-d', text: 'Estampa de oncinha', order: 4, questionId: q1.id },
    ],
  });

  const q2 = await prisma.question.create({
    data: {
      id: 'q2',
      text: 'O uso de jaleco em consultas de telemedicina é:',
      correctOptionId: 'q2-c',
      explanation:
        'O jaleco é uma opção recomendada que transmite profissionalismo, mas roupa social adequada também é aceita.',
      order: 2,
      assessmentId: assess1.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q2-a', text: 'Obrigatório em todas as situações', order: 1, questionId: q2.id },
      { id: 'q2-b', text: 'Proibido por lei', order: 2, questionId: q2.id },
      { id: 'q2-c', text: 'Recomendado, mas não obrigatório', order: 3, questionId: q2.id },
      { id: 'q2-d', text: 'Apenas para pediatras', order: 4, questionId: q2.id },
    ],
  });

  const q3 = await prisma.question.create({
    data: {
      id: 'q3',
      text: 'Qual acessório deve ser EVITADO em consultas de telemedicina?',
      correctOptionId: 'q3-d',
      explanation:
        'Joias chamativas podem distrair o paciente e não transmitem profissionalismo adequado.',
      order: 3,
      assessmentId: assess1.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q3-a', text: 'Estetoscópio', order: 1, questionId: q3.id },
      { id: 'q3-b', text: 'Crachá de identificação', order: 2, questionId: q3.id },
      { id: 'q3-c', text: 'Óculos de grau', order: 3, questionId: q3.id },
      { id: 'q3-d', text: 'Joias chamativas e grandes', order: 4, questionId: q3.id },
    ],
  });

  // Criar módulo 2: Ambiente de Trabalho
  const module2 = await prisma.trainingModule.create({
    data: {
      id: 'mod-2',
      title: 'Ambiente de Trabalho para Telemedicina',
      description:
        'Configure seu ambiente de trabalho ideal para realizar consultas de telemedicina com qualidade e profissionalismo.',
      thumbnail: '/thumbnails/ambiente.jpg',
      isPublished: true,
      order: 2,
      estimatedDuration: 25,
      categoryId: 'cat-3',
      createdById: 'user-1',
    },
  });
  console.log(`   ✓ Módulo criado: ${module2.title}`);

  await prisma.content.createMany({
    data: [
      {
        id: 'content-2-1',
        type: 'text',
        title: 'Configurando seu Ambiente',
        data: '# Ambiente Ideal para Telemedicina\n\n## Requisitos Básicos\n\n### Iluminação\n- Luz frontal ou lateral (nunca atrás)\n- Evite janelas ao fundo\n- Prefira luz natural quando possível\n- Use ring light se necessário\n\n### Fundo\n- Parede lisa ou estante organizada\n- Evite fundos bagunçados\n- Cores neutras são preferíveis\n- Certificados e diplomas são bem-vindos\n\n### Som\n- Ambiente silencioso\n- Use headset com microfone\n- Evite eco e reverberação\n- Tenha backup de áudio\n\n## Equipamentos Necessários\n\n| Equipamento | Mínimo | Recomendado |\n|-------------|--------|-------------|\n| Câmera | HD 720p | Full HD 1080p |\n| Microfone | Integrado | Headset dedicado |\n| Internet | 5 Mbps | 25 Mbps+ |\n| Monitor | 21" | 24"+ |',
        order: 1,
        duration: 15,
        moduleId: module2.id,
      },
      {
        id: 'content-2-2',
        type: 'text',
        title: 'Checklist Pré-Consulta',
        data: '# Checklist Pré-Consulta\n\n## 15 minutos antes\n\n- [ ] Testar câmera e microfone\n- [ ] Verificar conexão de internet\n- [ ] Organizar ambiente visível\n- [ ] Verificar iluminação\n- [ ] Ter prontuário do paciente em mãos\n\n## 5 minutos antes\n\n- [ ] Estar posicionado na frente da câmera\n- [ ] Ajustar enquadramento (rosto centralizado)\n- [ ] Silenciar celular pessoal\n- [ ] Fechar outras aplicações\n- [ ] Água disponível\n\n## Durante a consulta\n\n- Manter contato visual (olhar para câmera)\n- Falar de forma clara e pausada\n- Confirmar que paciente está ouvindo bem\n- Fazer anotações discretamente',
        order: 2,
        duration: 10,
        moduleId: module2.id,
      },
    ],
  });

  const assess2 = await prisma.assessment.create({
    data: {
      id: 'assess-2',
      title: 'Avaliação - Ambiente de Trabalho',
      description: 'Verifique seus conhecimentos sobre configuração de ambiente para telemedicina',
      passingScore: 80,
      maxAttempts: 3,
      timeLimit: 10,
      moduleId: module2.id,
    },
  });

  const q2_1 = await prisma.question.create({
    data: {
      id: 'q2-1',
      text: 'Qual é a posição ideal para a fonte de luz em consultas de telemedicina?',
      correctOptionId: 'q2-1-b',
      explanation:
        'A luz frontal ou lateral ilumina adequadamente o rosto do médico, evitando sombras e contra-luz.',
      order: 1,
      assessmentId: assess2.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q2-1-a', text: 'Atrás do médico', order: 1, questionId: q2_1.id },
      { id: 'q2-1-b', text: 'Frontal ou lateral ao médico', order: 2, questionId: q2_1.id },
      { id: 'q2-1-c', text: 'Debaixo da mesa', order: 3, questionId: q2_1.id },
      { id: 'q2-1-d', text: 'Não importa a posição', order: 4, questionId: q2_1.id },
    ],
  });

  const q2_2 = await prisma.question.create({
    data: {
      id: 'q2-2',
      text: 'Qual velocidade de internet é RECOMENDADA para telemedicina?',
      correctOptionId: 'q2-2-b',
      explanation:
        'Uma conexão de 25 Mbps ou mais garante qualidade de vídeo e áudio estáveis durante a consulta.',
      order: 2,
      assessmentId: assess2.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q2-2-a', text: '1 Mbps', order: 1, questionId: q2_2.id },
      { id: 'q2-2-b', text: '25 Mbps ou mais', order: 2, questionId: q2_2.id },
      { id: 'q2-2-c', text: 'Apenas Wi-Fi', order: 3, questionId: q2_2.id },
      { id: 'q2-2-d', text: 'Qualquer velocidade serve', order: 4, questionId: q2_2.id },
    ],
  });

  // Criar módulo 3: Ética em Telemedicina
  const module3 = await prisma.trainingModule.create({
    data: {
      id: 'mod-3',
      title: 'Ética em Telemedicina',
      description:
        'Princípios éticos fundamentais e regulamentação para atuação em telemedicina no Brasil.',
      thumbnail: '/thumbnails/etica.jpg',
      isPublished: true,
      order: 3,
      estimatedDuration: 45,
      categoryId: 'cat-4',
      createdById: 'user-1',
    },
  });
  console.log(`   ✓ Módulo criado: ${module3.title}`);

  await prisma.content.createMany({
    data: [
      {
        id: 'content-3-1',
        type: 'text',
        title: 'Regulamentação da Telemedicina',
        data: '# Regulamentação da Telemedicina no Brasil\n\n## Base Legal\n\n### Resolução CFM nº 2.314/2022\nEstabelece as normas técnicas concernentes à telemedicina.\n\n### Pontos Principais:\n\n1. **Definição**: Telemedicina é o exercício da medicina mediado por tecnologias\n2. **Modalidades**:\n   - Teleconsulta\n   - Teleinterconsulta\n   - Telediagnóstico\n   - Telecirurgia\n   - Telemonitoramento\n   - Teletriagem\n\n## Requisitos Obrigatórios\n\n- Cadastro no CRM do estado de atuação\n- Consentimento livre e esclarecido do paciente\n- Registro em prontuário eletrônico\n- Garantia de sigilo e privacidade\n- Assinatura digital (ICP-Brasil)\n\n## Limitações\n\n> ⚠️ **Atenção**: A telemedicina NÃO substitui o atendimento presencial quando este for clinicamente necessário.',
        order: 1,
        duration: 20,
        moduleId: module3.id,
      },
      {
        id: 'content-3-2',
        type: 'text',
        title: 'Sigilo e Privacidade',
        data: '# Sigilo e Privacidade na Telemedicina\n\n## LGPD na Saúde\n\nA Lei Geral de Proteção de Dados (Lei 13.709/2018) classifica dados de saúde como **dados sensíveis**, exigindo proteção especial.\n\n### Responsabilidades do Médico:\n\n1. **Consentimento**: Obter consentimento específico para coleta e tratamento de dados\n2. **Minimização**: Coletar apenas dados necessários\n3. **Segurança**: Usar plataformas com criptografia\n4. **Transparência**: Informar como os dados serão usados\n\n## Boas Práticas\n\n✅ **Faça**:\n- Use conexões seguras (VPN quando possível)\n- Confirme identidade do paciente\n- Evite discussões em locais públicos\n- Faça logout após cada sessão\n\n❌ **Evite**:\n- Gravar consultas sem consentimento\n- Compartilhar telas com dados de outros pacientes\n- Usar redes Wi-Fi públicas\n- Enviar dados por WhatsApp pessoal',
        order: 2,
        duration: 25,
        moduleId: module3.id,
      },
    ],
  });

  const assess3 = await prisma.assessment.create({
    data: {
      id: 'assess-3',
      title: 'Avaliação - Ética em Telemedicina',
      description: 'Teste seus conhecimentos sobre ética e regulamentação em telemedicina',
      passingScore: 80,
      maxAttempts: 2,
      timeLimit: 20,
      moduleId: module3.id,
    },
  });

  const q3_1 = await prisma.question.create({
    data: {
      id: 'q3-1',
      text: 'Segundo a LGPD, dados de saúde são classificados como:',
      correctOptionId: 'q3-1-b',
      explanation:
        'A LGPD classifica dados de saúde como dados sensíveis, exigindo consentimento específico e proteção especial.',
      order: 1,
      assessmentId: assess3.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q3-1-a', text: 'Dados públicos', order: 1, questionId: q3_1.id },
      { id: 'q3-1-b', text: 'Dados sensíveis', order: 2, questionId: q3_1.id },
      { id: 'q3-1-c', text: 'Dados comerciais', order: 3, questionId: q3_1.id },
      { id: 'q3-1-d', text: 'Dados temporários', order: 4, questionId: q3_1.id },
    ],
  });

  const q3_2 = await prisma.question.create({
    data: {
      id: 'q3-2',
      text: 'Qual resolução do CFM regulamenta a telemedicina no Brasil?',
      correctOptionId: 'q3-2-b',
      explanation:
        'A Resolução CFM nº 2.314/2022 estabelece as normas técnicas para prática da telemedicina.',
      order: 2,
      assessmentId: assess3.id,
    },
  });
  await prisma.questionOption.createMany({
    data: [
      { id: 'q3-2-a', text: 'Resolução CFM nº 1.000/2000', order: 1, questionId: q3_2.id },
      { id: 'q3-2-b', text: 'Resolução CFM nº 2.314/2022', order: 2, questionId: q3_2.id },
      { id: 'q3-2-c', text: 'Resolução CFM nº 500/2010', order: 3, questionId: q3_2.id },
      { id: 'q3-2-d', text: 'Não existe regulamentação', order: 4, questionId: q3_2.id },
    ],
  });

  // Criar progresso inicial para Dra. Ana Santos
  console.log('\n📊 Criando progresso de usuário...');
  await prisma.userProgress.create({
    data: {
      id: 'progress-1',
      userId: 'user-2',
      moduleId: 'mod-1',
      status: 'completed',
      completedContents: JSON.stringify(['content-1-1', 'content-1-2', 'content-1-3']),
      completedAt: new Date('2024-02-01'),
    },
  });

  await prisma.userProgress.create({
    data: {
      id: 'progress-2',
      userId: 'user-2',
      moduleId: 'mod-2',
      status: 'in-progress',
      completedContents: JSON.stringify(['content-2-1']),
    },
  });

  // Criar tentativa de avaliação para Dra. Ana Santos
  await prisma.assessmentAttempt.create({
    data: {
      id: 'attempt-1',
      userId: 'user-2',
      assessmentId: 'assess-1',
      score: 100,
      passed: true,
      answers: {
        create: [
          { questionId: 'q1', selectedOptionId: 'q1-b', isCorrect: true },
          { questionId: 'q2', selectedOptionId: 'q2-c', isCorrect: true },
          { questionId: 'q3', selectedOptionId: 'q3-d', isCorrect: true },
        ],
      },
    },
  });

  console.log(`   ✓ Progresso criado para Dra. Ana Santos`);

  console.log('\n✅ Seed concluído com sucesso!\n');
  console.log('📝 Credenciais de acesso:');
  console.log('   Diretor: carlos.silva@ptm.com / director123');
  console.log('   Médica:  ana.santos@ptm.com / doctor123');
  console.log('   Médico:  pedro.costa@ptm.com / doctor123\n');
}

// Executar seed
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async e => {
    console.error('❌ Erro ao executar seed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
