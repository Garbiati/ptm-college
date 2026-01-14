'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '@/components/ui';
import { getModules, getCategories } from '@/lib/api';
import { TrainingModule, Category } from '@/types';
import { formatDate, formatDuration } from '@/lib/utils';

export default function AdminPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [modules, setModules] = useState<TrainingModule[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Redirecionar se não for diretor
    if (!isAuthenticated || user?.role !== 'director') {
      router.push('/');
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      const [modulesRes, categoriesRes] = await Promise.all([getModules(), getCategories()]);
      if (modulesRes.success) setModules(modulesRes.data || []);
      if (categoriesRes.success) setCategories(categoriesRes.data || []);
      setIsLoading(false);
    };

    loadData();
  }, [isAuthenticated, user?.role, router]);

  const getCategoryById = (categoryId: string) => {
    return categories.find(c => c.id === categoryId);
  };

  if (!isAuthenticated || user?.role !== 'director') {
    return null;
  }

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-8"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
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
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#0D2137]">Gerenciar Conteúdo</h1>
          <p className="text-gray-600">Crie e organize módulos de treinamento</p>
        </div>
        <Link href="/admin/modules/new">
          <Button>+ Novo Módulo</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-[#0D2137]">{modules.length}</div>
            <div className="text-sm text-gray-500">Total de Módulos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-[#4A9BD9]">
              {modules.filter(m => m.isPublished).length}
            </div>
            <div className="text-sm text-gray-500">Publicados</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-[#F59E0B]">
              {modules.filter(m => !m.isPublished).length}
            </div>
            <div className="text-sm text-gray-500">Rascunhos</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{categories.length}</div>
            <div className="text-sm text-gray-500">Categorias</div>
          </CardContent>
        </Card>
      </div>

      {/* Categories */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Categorias</CardTitle>
            <Button variant="outline" size="sm">
              + Nova Categoria
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <Badge
                key={category.id}
                className="px-3 py-2 cursor-pointer hover:opacity-80"
                style={{ backgroundColor: category.color, color: 'white' }}
              >
                {category.icon} {category.name}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Modules List */}
      <Card>
        <CardHeader>
          <CardTitle>Módulos de Treinamento</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-gray-100">
            {modules.map(module => {
              const category = getCategoryById(module.categoryId);
              return (
                <div key={module.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{module.title}</h3>
                        <Badge variant={module.isPublished ? 'success' : 'warning'}>
                          {module.isPublished ? 'Publicado' : 'Rascunho'}
                        </Badge>
                        {category && (
                          <Badge
                            className="text-xs"
                            style={{ backgroundColor: category.color, color: 'white' }}
                          >
                            {category.icon} {category.name}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-1">
                        {module.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>📚 {module.contents.length} conteúdos</span>
                        <span>⏱️ {formatDuration(module.estimatedDuration)}</span>
                        {module.assessment && <span>📝 Avaliação</span>}
                        <span>Atualizado: {formatDate(module.updatedAt)}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Link href={`/training/${module.id}`}>
                        <Button variant="ghost" size="sm">
                          👁️ Ver
                        </Button>
                      </Link>
                      <Link href={`/admin/modules/${module.id}`}>
                        <Button variant="outline" size="sm">
                          ✏️ Editar
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        🗑️
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
