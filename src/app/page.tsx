'use client';

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button, Card, CardContent } from '@/components/ui';

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  const features = [
    {
      icon: '📚',
      title: 'Conteúdo Estruturado',
      description: 'Módulos organizados por categorias com textos, PDFs e imagens.',
    },
    {
      icon: '📝',
      title: 'Avaliações',
      description: 'Testes para validar o conhecimento adquirido em cada módulo.',
    },
    {
      icon: '📊',
      title: 'Acompanhamento',
      description: 'Dashboard para acompanhar seu progresso e certificações.',
    },
    {
      icon: '👔',
      title: 'Normas e Padrões',
      description: 'Treinamentos sobre vestimenta, postura e procedimentos.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-portal-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djZoLTZWMzRoLTRWMjhoNHYtNmg2djZoNHY2aC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#E07850] rounded-full animate-pulse"></span>
              <span className="text-sm">Portal Telemedicina</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Portal Treinamentos para Conduta Médica em Teleconsulta
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Capacite-se com nossos módulos de treinamento especializados.
              Aprenda as normas, procedimentos e boas práticas para atendimento
              de excelência em telemedicina.
            </p>
            <div className="flex flex-wrap gap-4">
              {isAuthenticated ? (
                <Link href="/training">
                  <Button size="lg" className="bg-[#E07850] text-white hover:bg-[#D06840] shadow-lg">
                    Acessar Treinamentos
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login">
                    <Button size="lg" className="bg-[#E07850] text-white hover:bg-[#D06840] shadow-lg">
                      Entrar na Plataforma
                    </Button>
                  </Link>
                  <button className="px-6 py-3 text-lg font-medium rounded-lg border-2 border-white bg-white/10 text-white hover:bg-white/20 transition-all duration-200 backdrop-blur-sm">
                    Saiba Mais
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Welcome back section for authenticated users */}
      {isAuthenticated && (
        <section className="py-8 bg-[#4A9BD9]/5 border-b border-[#4A9BD9]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#0D2137]">
                  Bem-vindo(a) de volta, {user?.name?.split(' ')[0]}! 👋
                </h2>
                <p className="text-gray-600">
                  Continue de onde parou ou explore novos treinamentos.
                </p>
              </div>
              <div className="flex gap-3">
                <Link href="/training">
                  <Button>Ver Treinamentos</Button>
                </Link>
                {user?.role === 'director' && (
                  <Link href="/admin">
                    <Button variant="outline">Gerenciar Conteúdo</Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0D2137] mb-4">
              Recursos da Plataforma
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tudo o que você precisa para se capacitar em telemedicina
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} hover>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#4A9BD9]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0D2137] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0D2137]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Acesse a plataforma e inicie seu treinamento em telemedicina hoje mesmo.
          </p>
          {!isAuthenticated && (
            <Link href="/login">
              <Button size="lg" className="bg-[#E07850] hover:bg-[#D06840]">
                Acessar Plataforma
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Demo Credentials */}
      <section className="py-8 bg-[#4A9BD9]/10 border-t border-[#4A9BD9]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm text-[#0D2137] font-medium mb-2">
              🔑 Credenciais para Demo (POC)
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-[#0D2137]/80">
              <span>
                <strong>Diretor:</strong> carlos.silva@ptm.com / director123
              </span>
              <span className="text-[#4A9BD9]">|</span>
              <span>
                <strong>Médico:</strong> ana.santos@ptm.com / doctor123
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
