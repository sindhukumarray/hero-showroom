import React from 'react';
import PropTypes from 'prop-types';

/**
 * Showroom Active Status & Verified Badge Toggles Section.
 */
const ShowroomStatusSection = ({ formData, onFieldChange }) => {
  return (
    <div className="flex items-center space-x-6 pt-2">
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="showroomIsActive"
          checked={formData.isActive}
          onChange={(e) => onFieldChange('isActive', e.target.checked)}
          className="w-4 h-4 rounded border-border text-brand-red focus:ring-brand-red focus:ring-offset-white"
        />
        <label
          htmlFor="showroomIsActive"
          className="text-sm font-medium text-surface-100 cursor-pointer"
        >
          Active in Public Catalogue
        </label>
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          id="showroomIsVerified"
          checked={formData.isVerified}
          onChange={(e) => onFieldChange('isVerified', e.target.checked)}
          className="w-4 h-4 rounded border-border text-emerald-600 focus:ring-emerald-500 focus:ring-offset-white"
        />
        <label
          htmlFor="showroomIsVerified"
          className="text-sm font-medium text-surface-100 cursor-pointer"
        >
          Verified Dealership Badge
        </label>
      </div>
    </div>
  );
};

ShowroomStatusSection.propTypes = {
  formData: PropTypes.shape({
    isActive: PropTypes.bool,
    isVerified: PropTypes.bool
  }).isRequired,
  onFieldChange: PropTypes.func.isRequired
};

export default ShowroomStatusSection;
