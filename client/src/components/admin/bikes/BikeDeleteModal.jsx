import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from '../../Modal';
import Button from '../../Button';

/**
 * Confirmation modal for deleting or safely deactivating a motorcycle model.
 */
const BikeDeleteModal = ({
  isOpen,
  onClose,
  deleteBikeTarget,
  isDeletingBike = false,
  onConfirm
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !isDeletingBike && onClose()}
      title="Delete or Safe-Deactivate Bike Model"
      subtitle="Referential integrity enforcement will prevent data loss."
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-lg bg-amber-950/30 border border-amber-500/30 text-amber-200 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Safety Guard Active</p>
            <p className="mt-0.5 text-amber-300/90 leading-relaxed">
              If <span className="font-bold text-white">{deleteBikeTarget?.name}</span> is associated with catalogue variants, customer leads, test rides, offers, or favorites, it will be <strong>safely deactivated</strong> instead of deleted.
            </p>
          </div>
        </div>

        <p className="text-xs text-neutral-300">
          Are you sure you want to proceed with removing{' '}
          <span className="font-semibold text-white">&quot;{deleteBikeTarget?.name}&quot;</span>?
        </p>

        <div className="pt-3 border-t border-neutral-800 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isDeletingBike}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={onConfirm}
            disabled={isDeletingBike}
          >
            {isDeletingBike ? 'Processing...' : 'Confirm Remove'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default BikeDeleteModal;
