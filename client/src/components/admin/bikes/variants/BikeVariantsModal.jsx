import React from 'react';
import { Plus, Layers } from 'lucide-react';
import Modal from '../../../Modal';
import Button from '../../../Button';
import Loading from '../../../Loading';
import VariantCard from './VariantCard';
import VariantFormModal from './VariantFormModal';
import VariantDeleteModal from './VariantDeleteModal';
import { formatPriceINR } from '../constants';

/**
 * Master modal for managing a motorcycle model's variants and colorways.
 */
const BikeVariantsModal = ({
  activeVariantBike,
  onClose,
  variants = [],
  isLoadingVariants = false,
  variantError = null,
  isVariantFormOpen = false,
  editingVariant = null,
  variantFormData,
  setVariantFormData,
  variantFormErrors = {},
  isSubmittingVariant = false,
  onOpenCreateVariant,
  onCloseVariantForm,
  onOpenEditVariant,
  onAddColorRow,
  onRemoveColorRow,
  onColorChange,
  onSubmitVariant,
  onToggleVariantStatus,
  deleteVariantTarget = null,
  setDeleteVariantTarget,
  isDeletingVariant = false,
  onConfirmDeleteVariant
}) => {
  return (
    <>
      <Modal
        isOpen={Boolean(activeVariantBike)}
        onClose={onClose}
        title={`Variants: ${activeVariantBike?.name || ''}`}
        subtitle={`Catalogue Trims & Colorways for ${activeVariantBike?.brand?.name || 'Hero'} ${activeVariantBike?.name || ''}`}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          {/* Header Action Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <div>
              <p className="text-xs text-neutral-400">
                Model Category: <span className="text-white font-medium">{activeVariantBike?.category}</span> &bull; Base Range:{' '}
                <span className="text-emerald-400 font-medium">
                  {formatPriceINR(activeVariantBike?.priceRange?.minPrice)} - {formatPriceINR(activeVariantBike?.priceRange?.maxPrice)}
                </span>
              </p>
            </div>

            {!isVariantFormOpen && (
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={onOpenCreateVariant}
                className="text-xs"
              >
                Add Variant Trim
              </Button>
            )}
          </div>

          {/* Variant Form (Create/Edit) */}
          {isVariantFormOpen ? (
            <VariantFormModal
              editingVariant={editingVariant}
              variantFormData={variantFormData}
              setVariantFormData={setVariantFormData}
              variantFormErrors={variantFormErrors}
              isSubmittingVariant={isSubmittingVariant}
              onClose={onCloseVariantForm}
              onAddColorRow={onAddColorRow}
              onRemoveColorRow={onRemoveColorRow}
              onColorChange={onColorChange}
              onSubmit={onSubmitVariant}
            />
          ) : null}

          {/* Variants List Table */}
          {isLoadingVariants ? (
            <div className="py-8 flex justify-center">
              <Loading />
            </div>
          ) : variantError ? (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
              {variantError}
            </div>
          ) : variants.length === 0 ? (
            <div className="text-center py-10 bg-surface-500 rounded-xl border border-border p-6">
              <Layers className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm font-semibold text-surface-50">No variants configured yet</p>
              <p className="text-xs text-muted-foreground mt-1 mb-4">
                Add trims like Drum Brake, Disc Brake, Alloy Wheels, or XTEC editions.
              </p>
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={onOpenCreateVariant}
                className="text-xs"
              >
                Add First Variant
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {variants.map((v) => (
                <VariantCard
                  key={v._id}
                  variant={v}
                  onToggleStatus={onToggleVariantStatus}
                  onEdit={onOpenEditVariant}
                  onDelete={setDeleteVariantTarget}
                />
              ))}
            </div>
          )}
        </div>
      </Modal>

      {/* Variant Safe-Delete Modal */}
      <VariantDeleteModal
        isOpen={Boolean(deleteVariantTarget)}
        onClose={() => !isDeletingVariant && setDeleteVariantTarget(null)}
        deleteVariantTarget={deleteVariantTarget}
        isDeletingVariant={isDeletingVariant}
        onConfirm={onConfirmDeleteVariant}
      />
    </>
  );
};

export default BikeVariantsModal;
