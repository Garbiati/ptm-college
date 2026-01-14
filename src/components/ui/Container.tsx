import { cn } from '@/lib/utils';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: boolean;
  /** Usar largura total em mobile (sem max-width até breakpoint sm) */
  fluidMobile?: boolean;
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
 * Com fluidMobile=true, usa largura total em mobile com padding mínimo
 */
export const Container = ({
  children,
  className,
  size = 'xl',
  padding = true,
  fluidMobile = false,
}: ContainerProps) => {
  return (
    <div
      className={cn(
        fluidMobile ? `sm:${sizeClasses[size]}` : sizeClasses[size],
        'mx-auto w-full',
        padding && (fluidMobile ? 'px-3 sm:px-6 lg:px-8' : 'px-4 sm:px-6 lg:px-8'),
        className
      )}
    >
      {children}
    </div>
  );
};
