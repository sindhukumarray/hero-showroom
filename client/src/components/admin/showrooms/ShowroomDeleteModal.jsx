import React from 'react';
import PropTypes from 'prop-types';
import { ShieldAlert } from 'lucide-react';
import Modal from '../../Modal';
import Button from '../../Button';

/**
 * Safe removal or deactivation confirmation dialog with catalogue integrity protection.
 */
const ShowroomDeleteModal = ({ isOpen, onClose, target, isDeleting, onConfirm }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Showroom Removal / Deactivation"
      size="sm"
      maxWidth="max-w-md"
    >
      <div className="space-y-4">
        <div className="p-3 bg-amber-950/30 border border-amber-500/30 rounded-lg flex items-start space-x-3 text-amber-200">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <p className="font-semibold text-amber-300">Catalogue Integrity Safeguard</p>
            <p>
              If <strong>{target?.name}</strong> is referenced by existing customer enquiry leads,
              test rides, offers, or reviews, it will be{' '}
              <span className="underline">safely deactivated</span> rather than permanently deleted
              to preserve customer history.
            </p>
          </div>
        </div>

        <p className="text-sm text-neutral-300">
          Are you sure you want to proceed with removing or deactivating{' '}
          <strong className="text-white">{target?.name}</strong>?
        </p>

        <div className="pt-3 border-t border-neutral-800 flex justify-end space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isDeleting}
            className="border-neutral-800 text-neutral-300"
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onConfirm}
            disabled={isDeleting}
            className="bg-rose-600 hover:bg-rose-700 text-white font-medium"
          >
            {isDeleting ? 'Processing...' : 'Confirm Safe Removal'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

ShowroomDeleteModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  target: PropTypes.shape({
    name: PropTypes.string
  }),
  isDeleting: PropTypes.bool.isRequired,
  onConfirm: PropTypes.func.isRequired
};

export default ShowroomDeleteModal;
