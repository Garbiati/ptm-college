'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { Button, Card, CardContent, CardHeader, CardTitle, Input } from '@/components/ui';
import { generateId } from '@/lib/utils';

export default function NewModulePage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'cat-1',
    estimatedDuration: 30,
  });
  const [isSaving, setIsSaving] = useState(false);

  // Redirecionar se não for diretor
  if (!isAuthenticated || user?.role !== 'director') {
    router.push('/');
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Simular salvamento
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newModule = {
      id: generateId(),
      ...formData,
      categoryId: formData.category,
      contents: [],
      isPublished: false,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: user?.id,
    };

    // TODO: Salvar no backend quando disponível
    // Por enquanto, apenas redireciona
    void newModule; // Evitar erro de variável não utilizada

    router.push('/admin');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/admin" className="text-blue-600 hover:underline">
              Gerenciar Conteúdo
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-600">Novo Módulo</li>
        </ol>
      </nav>

      <Card>
        <CardHeader>
          <CardTitle>Criar Novo Módulo de Treinamento</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Título do Módulo"
              placeholder="Ex: Código de Vestimenta para Telemedicina"
              value={formData.title}
              onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Descrição</label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                placeholder="Descreva o conteúdo e objetivos deste módulo..."
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.category}
                onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
              >
                <option value="cat-1">📋 Normas e Procedimentos</option>
                <option value="cat-2">👔 Apresentação Profissional</option>
                <option value="cat-3">💻 Tecnologia e Plataforma</option>
                <option value="cat-4">⚖️ Ética e Compliance</option>
                <option value="cat-5">🏥 Casos Clínicos</option>
              </select>
            </div>

            <Input
              label="Duração Estimada (minutos)"
              type="number"
              min="5"
              max="180"
              value={formData.estimatedDuration}
              onChange={e =>
                setFormData(prev => ({ ...prev, estimatedDuration: parseInt(e.target.value) }))
              }
              required
            />

            <div className="flex items-center justify-between pt-4 border-t">
              <Link href="/admin">
                <Button variant="outline" type="button">
                  Cancelar
                </Button>
              </Link>
              <Button type="submit" isLoading={isSaving}>
                Criar Módulo
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="mt-6">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div className="text-sm text-gray-600">
              <p className="font-medium text-gray-900 mb-1">Próximos passos</p>
              <p>
                Após criar o módulo, você poderá adicionar conteúdos (textos, PDFs, imagens) e
                configurar a avaliação com questões de múltipla escolha.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
