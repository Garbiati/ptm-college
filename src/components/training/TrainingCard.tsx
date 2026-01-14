'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, Badge, ProgressBar } from '@/components/ui';
import { TrainingModule, UserProgress } from '@/types';
import { formatDuration, calculateProgress } from '@/lib/utils';

interface TrainingCardProps {
  module: TrainingModule;
  progress?: UserProgress;
  showProgress?: boolean;
}

export const TrainingCard = ({ module, progress, showProgress = true }: TrainingCardProps) => {
  const totalContents = module.contents.length;
  const completedContents = progress?.completedContents.length || 0;
  const progressPercent = calculateProgress(completedContents, totalContents);

  const getStatusBadge = () => {
    if (!progress) {
      return <Badge variant="default">Não iniciado</Badge>;
    }
    switch (progress.status) {
      case 'completed':
        return <Badge variant="success">Concluído</Badge>;
      case 'in-progress':
        return <Badge variant="info">Em andamento</Badge>;
      case 'failed':
        return <Badge variant="danger">Reprovado</Badge>;
      default:
        return <Badge variant="default">Não iniciado</Badge>;
    }
  };

  // Mapeamento de thumbnails por módulo
  const getThumbnail = () => {
    // Primeiro tenta usar o thumbnail do módulo, senão usa fallback
    if (module.thumbnail) {
      return module.thumbnail;
    }
    const thumbnails: Record<string, string> = {
      'mod-1': '/thumbnails/vestimenta.jpg',
      'mod-2': '/thumbnails/ambiente.jpg',
      'mod-3': '/thumbnails/etica.jpg',
    };
    return thumbnails[module.id] || null;
  };

  const thumbnail = getThumbnail();

  return (
    <Link href={`/training/${module.id}`}>
      <Card hover className="h-full flex flex-col">
        {/* Thumbnail */}
        <div className="h-40 rounded-t-xl relative overflow-hidden">
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={module.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#4A9BD9] to-[#0D2137] flex items-center justify-center">
              <span className="text-5xl">📚</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>

        <CardContent className="flex-1 flex flex-col">
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs font-medium text-[#4A9BD9] uppercase tracking-wide">
              {formatDuration(module.estimatedDuration)}
            </span>
            {showProgress && getStatusBadge()}
          </div>

          <h3 className="text-lg font-semibold text-[#0D2137] mb-2 line-clamp-2">{module.title}</h3>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">{module.description}</p>

          {showProgress && (
            <div className="mt-auto">
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>
                  {completedContents} de {totalContents} conteúdos
                </span>
                <span>{progressPercent}%</span>
              </div>
              <ProgressBar
                value={progressPercent}
                size="sm"
                color={progress?.status === 'completed' ? 'green' : 'blue'}
              />
            </div>
          )}

          {module.assessment && (
            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center text-sm text-[#0D2137]/70">
              <span className="mr-1">📝</span>
              <span>Avaliação incluída</span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};
