import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

/**
 * Skeleton loader para estados de carregamento
 * Melhora a percepção de performance
 */
export const Skeleton = ({ className, variant = 'rectangular', width, height }: SkeletonProps) => {
  const variantClasses = {
    text: 'rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  return (
    <div
      className={cn('animate-pulse bg-gray-200', variantClasses[variant], className)}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    />
  );
};

/**
 * Skeleton para cards de treinamento
 */
export const TrainingCardSkeleton = () => (
  <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
    <Skeleton height={160} className="w-full" />
    <div className="p-4 space-y-3">
      <div className="flex justify-between">
        <Skeleton width={60} height={20} />
        <Skeleton width={80} height={20} />
      </div>
      <Skeleton height={24} className="w-3/4" />
      <Skeleton height={16} className="w-full" />
      <Skeleton height={16} className="w-2/3" />
      <Skeleton height={8} className="w-full mt-4" />
    </div>
  </div>
);

/**
 * Grid de skeletons para loading de lista
 */
export const TrainingGridSkeleton = ({ count = 6 }: { count?: number }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <TrainingCardSkeleton key={i} />
    ))}
  </div>
);
