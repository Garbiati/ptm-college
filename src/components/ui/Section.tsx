import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'white' | 'gray' | 'navy' | 'primary' | 'transparent';
  padding?: 'sm' | 'md' | 'lg' | 'none';
}

const backgroundClasses = {
  white: 'bg-white',
  gray: 'bg-gray-50',
  navy: 'bg-[#0D2137] text-white',
  primary: 'bg-[#4A9BD9] text-white',
  transparent: 'bg-transparent',
};

const paddingClasses = {
  none: '',
  sm: 'py-8 sm:py-12',
  md: 'py-12 sm:py-16 md:py-20',
  lg: 'py-16 sm:py-20 md:py-24 lg:py-32',
};

/**
 * Section responsiva para layouts consistentes
 * Padroniza padding vertical e backgrounds
 */
export const Section = ({
  children,
  className,
  background = 'white',
  padding = 'md',
}: SectionProps) => {
  return (
    <section className={cn(backgroundClasses[background], paddingClasses[padding], className)}>
      {children}
    </section>
  );
};
