interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

/**
 * Estado vazio para listas/páginas sem conteúdo
 * Fornece feedback visual e ação sugerida
 */
export const EmptyState = ({ icon, title, description, action }: EmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && (
        <div className="w-16 h-16 mb-4 flex items-center justify-center text-4xl text-gray-400">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-[#0D2137] mb-2">{title}</h3>
      {description && <p className="text-gray-600 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
};
