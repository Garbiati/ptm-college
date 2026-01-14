'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { TrainingCard } from '@/components/training';
import { Card, CardContent, Badge } from '@/components/ui';
import { getPublishedModules, getCategories, getUserProgress } from '@/lib/api';
import { TrainingModule, Category, UserProgress } from '@/types';

export default function TrainingPage() {
  const { user, isAuthenticated } = useAuth();
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [progress, setProgress] = useState<UserProgress[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);

      const [modulesRes, categoriesRes] = await Promise.all([
        getPublishedModules(),
        getCategories(),
      ]);

      if (modulesRes.success) setModules(modulesRes.data || []);
      if (categoriesRes.success) setCategories(categoriesRes.data || []);

      // Carregar progresso do usuário se autenticado
      if (user?.id) {
        const progressRes = await getUserProgress(user.id);
        if (progressRes.success) setProgress(progressRes.data || []);
      }

      setIsLoading(false);
    };

    loadData();
  }, [user?.id]);

  const filteredModules = selectedCategory
    ? modules.filter(m => m.categoryId === selectedCategory)
    : modules;

  const getModuleProgress = (moduleId: string) => {
    return progress.find(p => p.moduleId === moduleId);
  };

  const getCategoryById = (categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  };

  if (isLoading) {
    return (
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
        <div className="animate-pulse">
          <div className="h-6 sm:h-8 bg-gray-200 rounded w-1/3 mb-3 sm:mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-2/3 mb-6 sm:mb-8"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-56 sm:h-64 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-12">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0D2137] mb-1 sm:mb-2">Treinamentos</h1>
        <p className="text-sm sm:text-base text-gray-600">
          Explore nossos módulos de treinamento e desenvolva suas habilidades em telemedicina.
        </p>
      </div>

      {/* Stats for authenticated users */}
      {isAuthenticated && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-[#0D2137]">{modules.length}</div>
              <div className="text-xs sm:text-sm text-gray-500">Disponíveis</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-[#4A9BD9]">
                {progress.filter(p => p.status === 'completed').length}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">Concluídos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-[#E07850]">
                {progress.filter(p => p.status === 'in-progress').length}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">Em andamento</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-400">
                {modules.length - progress.length}
              </div>
              <div className="text-xs sm:text-sm text-gray-500">Não iniciados</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Category Filter */}
      <div className="mb-6 sm:mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
              selectedCategory === null
                ? 'bg-[#4A9BD9] text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-[#4A9BD9]/10 hover:text-[#4A9BD9]'
            }`}
          >
            Todos
          </button>
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-[#4A9BD9] text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-[#4A9BD9]/10 hover:text-[#4A9BD9]'
              }`}
            >
              <span className="hidden sm:inline">{category.icon} </span>
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Modules Grid */}
      {filteredModules.length === 0 ? (
        <Card>
          <CardContent className="p-8 sm:p-12 text-center">
            <span className="text-3xl sm:text-4xl mb-4 block">📭</span>
            <h3 className="text-base sm:text-lg font-medium text-[#0D2137] mb-2">
              Nenhum módulo encontrado
            </h3>
            <p className="text-sm text-gray-500">Não há módulos disponíveis nesta categoria.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredModules.map(module => {
            const category = getCategoryById(module.categoryId);
            return (
              <div key={module.id} className="relative">
                {category && (
                  <Badge
                    className="absolute top-4 left-4 z-10"
                    style={{ backgroundColor: category.color, color: 'white' }}
                  >
                    {category.icon} {category.name}
                  </Badge>
                )}
                <TrainingCard
                  module={module}
                  progress={getModuleProgress(module.id)}
                  showProgress={isAuthenticated}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
