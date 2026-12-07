import React from 'react';
import PropTypes from 'prop-types';
import { AlertCircle, RefreshCw } from 'lucide-react';
import Modal from '../../Modal';
import Button from '../../Button';
import ShowroomIdentSection from './ShowroomIdentSection';
import ShowroomAddressSection from './ShowroomAddressSection';
import ShowroomContactSection from './ShowroomContactSection';
import ShowroomStatusSection from './ShowroomStatusSection';

/**
 * Modal form for registering a new showroom outlet or editing an existing one.
 */
const ShowroomFormModal = ({
  isOpen,
  onClose,
  editingShowroom,
  formData,
  formErrors,
  isSubmitting,
  brands,
  cities,
  showroomTypes,
  onNameChange,
  onFieldChange,
  onSubmit
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        editingShowroom
          ? `Edit Showroom: ${editingShowroom.name}`
          : 'Register New Showroom Outlet'
      }
      size="lg"
      maxWidth="max-w-3xl"
    >
      <form
        onSubmit={onSubmit}
        className="space-y-4 max-h-[75vh] overflow-y-auto px-1 pr-2"
      >
        {formErrors.general && (
          <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-lg text-rose-300 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{formErrors.general}</span>
          </div>
        )}

        {/* Section 1: Identification & Categorization */}
        <ShowroomIdentSection
          formData={formData}
          formErrors={formErrors}
          brands={brands}
          cities={cities}
          showroomTypes={showroomTypes}
          onNameChange={onNameChange}
          onFieldChange={onFieldChange}
        />

        {/* Section 2: Address & Geospatial Coordinates */}
        <ShowroomAddressSection
          formData={formData}
          formErrors={formErrors}
          onFieldChange={onFieldChange}
        />

        {/* Section 3: Contact & Operating Hours */}
        <ShowroomContactSection
          formData={formData}
          formErrors={formErrors}
          onFieldChange={onFieldChange}
        />

        {/* Section 4: Public Status & Verified Badge */}
        <ShowroomStatusSection
          formData={formData}
          onFieldChange={onFieldChange}
        />

        {/* Modal Actions */}
        <div className="pt-4 border-t border-border flex justify-end space-x-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isSubmitting}
            className="border-border text-surface-200"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isSubmitting}
            className="bg-red-600 hover:bg-red-700 text-white font-medium"
          >
            {isSubmitting ? (
              <span className="flex items-center">
                <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Saving...
              </span>
            ) : editingShowroom ? (
              'Update Showroom'
            ) : (
              'Add Showroom'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

ShowroomFormModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  editingShowroom: PropTypes.object,
  formData: PropTypes.object.isRequired,
  formErrors: PropTypes.object.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
  brands: PropTypes.array.isRequired,
  cities: PropTypes.array.isRequired,
  showroomTypes: PropTypes.array.isRequired,
  onNameChange: PropTypes.func.isRequired,
  onFieldChange: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default ShowroomFormModal;
