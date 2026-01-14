// ============================================
// PTM College - Modal de Confirmação de Exclusão
// ============================================
// Modal reutilizável para confirmar exclusões
// ============================================

'use client';

import { Button } from '@/components/ui';

interface DeleteConfirmModalProps {
  /** Se o modal está aberto */
  isOpen: boolean;
  /** Título do modal */
  title: string;
  /** Mensagem de confirmação */
  message: string;
  /** Nome do item sendo excluído */
  itemName?: string;
  /** Callback ao confirmar */
  onConfirm: () => void;
  /** Callback ao cancelar */
  onCancel: () => void;
  /** Estado de loading */
  isLoading?: boolean;
}

/**
 * DeleteConfirmModal - Modal de confirmação de exclusão
 *
 * Exibe um modal de confirmação antes de excluir
 * itens importantes do sistema
 */
export function DeleteConfirmModal({
  isOpen,
  title,
  message,
  itemName,
  onConfirm,
  onCancel,
  isLoading = false,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onCancel} aria-hidden="true" />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
        <div className="p-6">
          {/* Ícone de aviso */}
          <div className="text-center mb-4">
            <span className="inline-flex items-center justify-center w-12 h-12 bg-red-100 rounded-full text-2xl">
              ⚠️
            </span>
          </div>

          {/* Título */}
          <h2 className="text-xl font-bold text-gray-900 text-center mb-2">{title}</h2>

          {/* Mensagem */}
          <p className="text-gray-600 text-center mb-4">{message}</p>

          {/* Nome do item */}
          {itemName && (
            <div className="p-3 bg-red-50 rounded-lg text-center mb-4">
              <span className="font-medium text-red-800">{itemName}</span>
            </div>
          )}

          {/* Aviso */}
          <p className="text-sm text-red-600 text-center mb-6">Esta ação não pode ser desfeita.</p>

          {/* Ações */}
          <div className="flex justify-center gap-3">
            <Button variant="outline" onClick={onCancel} disabled={isLoading}>
              Cancelar
            </Button>
            <Button variant="danger" onClick={onConfirm} isLoading={isLoading}>
              Excluir
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
