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
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20 lg:py-28 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#E07850] rounded-full animate-pulse"></span>
              <span className="text-xs sm:text-sm">Portal Telemedicina</span>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              Portal Treinamentos para Conduta Médica em Teleconsulta
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-8 leading-relaxed">
              Capacite-se com nossos módulos de treinamento especializados. Aprenda as normas,
              procedimentos e boas práticas para atendimento de excelência em telemedicina.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {isAuthenticated ? (
                <Link href="/training" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#E07850] text-white hover:bg-[#D06840] shadow-lg"
                  >
                    Acessar Treinamentos
                  </Button>
                </Link>
              ) : (
                <>
                  <Link href="/login" className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      className="w-full sm:w-auto bg-[#E07850] text-white hover:bg-[#D06840] shadow-lg"
                    >
                      Entrar na Plataforma
                    </Button>
                  </Link>
                  <button className="w-full sm:w-auto px-6 py-3 text-base sm:text-lg font-medium rounded-lg border-2 border-white bg-white/10 text-white hover:bg-white/20 transition-all duration-200 backdrop-blur-sm">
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
        <section className="py-6 sm:py-8 bg-[#4A9BD9]/5 border-b border-[#4A9BD9]/10">
          <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <h2 className="text-lg sm:text-xl font-semibold text-[#0D2137]">
                  Bem-vindo(a) de volta, {user?.name?.split(' ')[0]}! 👋
                </h2>
                <p className="text-sm sm:text-base text-gray-600">
                  Continue de onde parou ou explore novos treinamentos.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                <Link href="/training" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto">Ver Treinamentos</Button>
                </Link>
                {user?.role === 'director' && (
                  <Link href="/admin" className="w-full sm:w-auto">
                    <Button variant="outline" className="w-full sm:w-auto">
                      Gerenciar Conteúdo
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="py-10 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0D2137] mb-3 sm:mb-4">
              Recursos da Plataforma
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
              Tudo o que você precisa para se capacitar em telemedicina
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <Card key={index} hover>
                <CardContent className="p-4 sm:p-6 text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#4A9BD9]/10 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <span className="text-2xl sm:text-3xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#0D2137] mb-1 sm:mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-16 bg-[#0D2137]">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4">
            Pronto para começar?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Acesse a plataforma e inicie seu treinamento em telemedicina hoje mesmo.
          </p>
          {!isAuthenticated && (
            <Link href="/login">
              <Button size="lg" className="bg-[#E07850] hover:bg-[#D06840] text-white">
                Acessar Plataforma
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Demo Credentials */}
      <section className="py-5 sm:py-8 bg-[#4A9BD9]/10 border-t border-[#4A9BD9]/20">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs sm:text-sm text-[#0D2137] font-medium mb-2">
              🔑 Credenciais para Demo (POC)
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-4 text-xs sm:text-sm text-[#0D2137]/80">
              <span>
                <strong>Diretor:</strong> carlos.silva@ptm.com / director123
              </span>
              <span className="hidden sm:inline text-[#4A9BD9]">|</span>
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
