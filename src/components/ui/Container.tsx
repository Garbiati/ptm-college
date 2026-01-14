import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: boolean;
}

const sizeClasses = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
  full: 'max-w-full',
};

/**
 * Container responsivo para layout consistente
 * Aplica padding horizontal e centraliza conteúdo
 */
export const Container = ({ children, className, size = 'xl', padding = true }: ContainerProps) => {
  return (
    <div
      className={cn(
        sizeClasses[size],
        'mx-auto w-full',
        padding && 'px-4 sm:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </div>
  );
};
