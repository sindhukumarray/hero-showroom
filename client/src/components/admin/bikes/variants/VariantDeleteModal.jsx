import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from '../../../Modal';
import Button from '../../../Button';

/**
 * Confirmation modal for deleting or safe-deactivating a bike variant trim.
 */
const VariantDeleteModal = ({
  isOpen,
  onClose,
  deleteVariantTarget,
  isDeletingVariant = false,
  onConfirm
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !isDeletingVariant && onClose()}
      title="Delete or Safe-Deactivate Variant"
      subtitle="Referential integrity enforcement active."
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Safety Guard Active</p>
            <p className="mt-0.5 text-amber-300/90 leading-relaxed">
              If variant <span className="font-bold text-white">{deleteVariantTarget?.name}</span> is referenced by leads, test rides, or offers, it will be <strong>safely deactivated</strong> instead of deleted.
            </p>
          </div>
        </div>

        <p className="text-xs text-neutral-300">
          Confirm removal of variant{' '}
          <span className="font-semibold text-white">&quot;{deleteVariantTarget?.name}&quot;</span>?
        </p>

        <div className="pt-3 border-t border-neutral-800 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isDeletingVariant}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onConfirm}
            disabled={isDeletingVariant}
          >
            {isDeletingVariant ? 'Processing...' : 'Confirm Remove'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default VariantDeleteModal;
