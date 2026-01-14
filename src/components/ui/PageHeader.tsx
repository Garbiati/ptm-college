import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  breadcrumb?: React.ReactNode;
}

/**
 * Cabeçalho de página padronizado
 * Inclui título, descrição opcional, breadcrumb e ação
 */
export const PageHeader = ({
  title,
  description,
  action,
  className,
  breadcrumb,
}: PageHeaderProps) => {
  return (
    <div className={cn('mb-6 sm:mb-8', className)}>
      {breadcrumb && <div className="mb-4">{breadcrumb}</div>}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0D2137] truncate">
            {title}
          </h1>
          {description && (
            <p className="mt-1 sm:mt-2 text-sm sm:text-base text-gray-600 line-clamp-2">
              {description}
            </p>
          )}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>
    </div>
  );
};
