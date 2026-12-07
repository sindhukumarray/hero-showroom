import React from 'react';
import { AlertCircle } from 'lucide-react';
import Modal from '../../Modal';
import Button from '../../Button';
import BikeFormBasicTab from './tabs/BikeFormBasicTab';
import BikeFormEngineTab from './tabs/BikeFormEngineTab';
import BikeFormSpecsTab from './tabs/BikeFormSpecsTab';
import BikeFormMediaTab from './tabs/BikeFormMediaTab';
import BikeFormStatusTab from './tabs/BikeFormStatusTab';

const TABS = [
  { id: 'basic', label: 'Basic Info & Pricing' },
  { id: 'engine', label: 'Engine' },
  { id: 'specs', label: 'Specs & Brakes' },
  { id: 'media', label: 'Images & Media' },
  { id: 'status', label: 'Visibility & Status' }
];

/**
 * Modal dialog for creating or updating a motorcycle model in the catalogue.
 */
const BikeFormModal = ({
  isOpen,
  onClose,
  editingBike,
  bikeFormData,
  setBikeFormData,
  bikeFormErrors = {},
  isSubmittingBike = false,
  bikeFormTab = 'basic',
  setBikeFormTab,
  brands = [],
  slugify,
  onSubmit
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={() => !isSubmittingBike && onClose()}
      title={editingBike ? `Edit Bike: ${editingBike.name}` : 'Add New Bike Model'}
      subtitle="Configure motorcycle specifications, pricing, brand association, and active status."
      maxWidth="max-w-3xl"
    >
      <form onSubmit={onSubmit} className="space-y-4">
        {bikeFormErrors.general && (
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{bikeFormErrors.general}</span>
          </div>
        )}

        {/* Form Tabs */}
        <div className="flex items-center gap-1.5 border-b border-neutral-800 pb-2 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setBikeFormTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                bikeFormTab === tab.id
                  ? 'bg-neutral-800 text-brand-red font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        {bikeFormTab === 'basic' && (
          <BikeFormBasicTab
            bikeFormData={bikeFormData}
            setBikeFormData={setBikeFormData}
            bikeFormErrors={bikeFormErrors}
            brands={brands}
            editingBike={editingBike}
            slugify={slugify}
          />
        )}

        {bikeFormTab === 'engine' && (
          <BikeFormEngineTab
            bikeFormData={bikeFormData}
            setBikeFormData={setBikeFormData}
          />
        )}

        {bikeFormTab === 'specs' && (
          <BikeFormSpecsTab
            bikeFormData={bikeFormData}
            setBikeFormData={setBikeFormData}
          />
        )}

        {bikeFormTab === 'media' && (
          <BikeFormMediaTab
            bikeFormData={bikeFormData}
            setBikeFormData={setBikeFormData}
          />
        )}

        {bikeFormTab === 'status' && (
          <BikeFormStatusTab
            bikeFormData={bikeFormData}
            setBikeFormData={setBikeFormData}
          />
        )}

        {/* Form Actions Footer */}
        <div className="pt-4 border-t border-border flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={isSubmittingBike}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={isSubmittingBike}
          >
            {isSubmittingBike ? 'Saving Bike...' : editingBike ? 'Update Bike Model' : 'Create Bike Model'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default BikeFormModal;
