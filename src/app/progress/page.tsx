'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, ProgressBar } from '@/components/ui';
import { getUserProgress, getDashboardStats, getModules } from '@/lib/api';
import { UserProgress, TrainingModule } from '@/types';
import { formatDate, getStatusColor, getStatusText } from '@/lib/utils';

export default function ProgressPage() {
  const { user, isAuthenticated } = useAuth();
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [stats, setStats] = useState({
    totalModules: 0,
    completedModules: 0,
    inProgressModules: 0,
    averageScore: 0,
    totalTrainingHours: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.id) return;
      
      setIsLoading(true);
      const [progressRes, statsRes, modulesRes] = await Promise.all([
        getUserProgress(user.id),
        getDashboardStats(user.id),
        getModules(),
      ]);

      if (progressRes.success) setProgress(progressRes.data || []);
      if (statsRes.success && statsRes.data) setStats(statsRes.data);
      if (modulesRes.success) setModules(modulesRes.data || []);
      
      setIsLoading(false);
    };

    loadData();
  }, [user?.id]);

  const getModuleById = (moduleId: string) => {
    return modules.find(m => m.id === moduleId);
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <span className="text-4xl mb-4 block">🔒</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Acesso Restrito
            </h3>
            <p className="text-gray-500">
              Faça login para ver seu progresso.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0D2137]">Meu Progresso</h1>
        <p className="text-gray-600">Acompanhe sua evolução nos treinamentos</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-[#0D2137]">{stats.totalModules}</div>
            <div className="text-sm text-gray-500">Total de Módulos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-[#4A9BD9]">{stats.completedModules}</div>
            <div className="text-sm text-gray-500">Concluídos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-[#1E3A5F]">{stats.inProgressModules}</div>
            <div className="text-sm text-gray-500">Em Andamento</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-[#4A9BD9]">{stats.averageScore}%</div>
            <div className="text-sm text-gray-500">Média de Notas</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-3xl font-bold text-[#0D2137]">{stats.totalTrainingHours}h</div>
            <div className="text-sm text-gray-500">Horas de Treino</div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <h2 className="font-semibold text-[#0D2137] mb-4">Progresso Geral</h2>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <ProgressBar
                value={stats.completedModules}
                max={stats.totalModules}
                size="lg"
                color="green"
              />
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-[#4A9BD9]">
                {stats.totalModules > 0 
                  ? Math.round((stats.completedModules / stats.totalModules) * 100) 
                  : 0}%
              </span>
              <p className="text-sm text-gray-500">completo</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Modules Progress List */}
      <Card>
        <CardContent className="p-0">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Histórico de Treinamentos</h2>
          </div>
          
          {progress.length === 0 ? (
            <div className="p-12 text-center">
              <span className="text-4xl mb-4 block">📚</span>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Nenhum treinamento iniciado
              </h3>
              <p className="text-gray-500 mb-4">
                Comece um treinamento para ver seu progresso aqui.
              </p>
              <Link 
                href="/training"
                className="text-blue-600 hover:underline"
              >
                Ver treinamentos disponíveis →
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {progress.map(p => {
                const module = getModuleById(p.moduleId);
                if (!module) return null;
                
                const completionPercent = Math.round(
                  (p.completedContents.length / module.contents.length) * 100
                );

                return (
                  <Link
                    key={p.id}
                    href={`/training/${module.id}`}
                    className="block p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{module.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(p.status)}`}>
                        {getStatusText(p.status)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-2">
                      <div className="flex-1">
                        <ProgressBar value={completionPercent} size="sm" />
                      </div>
                      <span className="text-sm text-gray-600">{completionPercent}%</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>
                        {p.completedContents.length} de {module.contents.length} conteúdos
                      </span>
                      {p.assessmentAttempts.length > 0 && (
                        <span>
                          Melhor nota: {Math.max(...p.assessmentAttempts.map(a => a.score))}%
                        </span>
                      )}
                      <span>Iniciado em {formatDate(p.startedAt)}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
