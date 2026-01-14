import { cn } from '@/lib/utils';

interface GridProps {
  children: React.ReactNode;
  className?: string;
  cols?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
}

const colsClasses = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

const gapClasses = {
  sm: 'gap-3 sm:gap-4',
  md: 'gap-4 sm:gap-6',
  lg: 'gap-6 sm:gap-8',
};

/**
 * Grid responsivo para layouts de cards/itens
 * Ajusta automaticamente colunas por breakpoint
 */
export const Grid = ({ children, className, cols = 3, gap = 'md' }: GridProps) => {
  return (
    <div className={cn('grid', colsClasses[cols], gapClasses[gap], className)}>{children}</div>
  );
};
