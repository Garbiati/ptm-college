'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { ContentViewer, ContentSidebar } from '@/components/training';
import { AssessmentCard, QuizPlayer } from '@/components/assessment';
import { Button, Card, CardContent, ProgressBar } from '@/components/ui';
import { getModuleById, getModuleProgress } from '@/lib/api';
import { TrainingModule, UserProgress, UserAnswer } from '@/types';
import { formatDuration, calculateProgress } from '@/lib/utils';

interface TrainingDetailPageProps {
  params: Promise<{ id: string }>;
}

export default function TrainingDetailPage({ params }: TrainingDetailPageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  
  const [module, setModule] = useState<TrainingModule | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [currentContentId, setCurrentContentId] = useState<string | null>(null);
  const [completedContentIds, setCompletedContentIds] = useState<string[]>([]);
  const [showAssessment, setShowAssessment] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      
      const moduleRes = await getModuleById(id);
      if (moduleRes.success && moduleRes.data) {
        setModule(moduleRes.data);
        if (moduleRes.data.contents.length > 0) {
          setCurrentContentId(moduleRes.data.contents[0].id);
        }
      }

      if (user?.id) {
        const progressRes = await getModuleProgress(user.id, id);
        if (progressRes.success && progressRes.data) {
          setProgress(progressRes.data);
          setCompletedContentIds(progressRes.data.completedContents);
        }
      }

      setIsLoading(false);
    };

    loadData();
  }, [id, user?.id]);

  const handleCompleteContent = (contentId: string) => {
    if (!completedContentIds.includes(contentId)) {
      setCompletedContentIds(prev => [...prev, contentId]);
    }
  };

  const handleAssessmentComplete = (answers: UserAnswer[], score: number, passed: boolean) => {
    console.log('Assessment completed:', { answers, score, passed });
    // Em produção, salvaríamos no backend
  };

  const currentContent = module?.contents.find(c => c.id === currentContentId);
  const progressPercent = module 
    ? calculateProgress(completedContentIds.length, module.contents.length)
    : 0;
  const allContentCompleted = module 
    ? completedContentIds.length === module.contents.length
    : false;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 h-96 bg-gray-200 rounded-xl"></div>
            <div className="h-64 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!module) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card>
          <CardContent className="p-12 text-center">
            <span className="text-4xl mb-4 block">🔍</span>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Módulo não encontrado
            </h3>
            <p className="text-gray-500 mb-4">
              O módulo que você está procurando não existe ou foi removido.
            </p>
            <Link href="/training">
              <Button>Voltar aos Treinamentos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (showAssessment && module.assessment) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <QuizPlayer
          assessment={module.assessment}
          onComplete={handleAssessmentComplete}
          onCancel={() => setShowAssessment(false)}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm">
          <li>
            <Link href="/training" className="text-blue-600 hover:underline">
              Treinamentos
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-gray-600">{module.title}</li>
        </ol>
      </nav>

      {/* Module Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{module.title}</h1>
        <p className="text-gray-600 mb-4">{module.description}</p>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
          <span>⏱️ {formatDuration(module.estimatedDuration)}</span>
          <span>📚 {module.contents.length} conteúdos</span>
          {module.assessment && <span>📝 Avaliação incluída</span>}
        </div>

        {/* Progress Bar */}
        {isAuthenticated && (
          <div className="mt-4">
            <ProgressBar
              value={progressPercent}
              showLabel
              color={progressPercent === 100 ? 'green' : 'blue'}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {currentContent && (
            <ContentViewer
              content={currentContent}
              onComplete={handleCompleteContent}
              isCompleted={completedContentIds.includes(currentContent.id)}
            />
          )}

          {/* Assessment Section */}
          {module.assessment && allContentCompleted && (
            <AssessmentCard
              assessment={module.assessment}
              attempts={progress?.assessmentAttempts || []}
              onStartAssessment={() => setShowAssessment(true)}
              disabled={!allContentCompleted}
            />
          )}

          {module.assessment && !allContentCompleted && (
            <Card className="border-dashed border-2">
              <CardContent className="p-6 text-center">
                <span className="text-3xl mb-2 block">🔒</span>
                <h3 className="font-medium text-gray-900 mb-1">Avaliação Bloqueada</h3>
                <p className="text-sm text-gray-500">
                  Complete todos os conteúdos para desbloquear a avaliação.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <ContentSidebar
              contents={module.contents}
              currentContentId={currentContentId || ''}
              completedContentIds={completedContentIds}
              onSelectContent={setCurrentContentId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
