import React from 'react';

/**
 * Tab 5: Bike visibility flags (isFeatured, isActive).
 */
const BikeFormStatusTab = ({
  bikeFormData,
  setBikeFormData
}) => {
  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-surface-100">
          <input
            type="checkbox"
            checked={bikeFormData.isFeatured}
            onChange={(e) => setBikeFormData({ ...bikeFormData, isFeatured: e.target.checked })}
            className="w-4 h-4 rounded border-border text-brand-red focus:ring-brand-red focus:ring-offset-white"
          />
          <span>Featured on Home / Top of Catalogue</span>
        </label>

        <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-surface-100">
          <input
            type="checkbox"
            checked={bikeFormData.isActive}
            onChange={(e) => setBikeFormData({ ...bikeFormData, isActive: e.target.checked })}
            className="w-4 h-4 rounded border-border text-brand-red focus:ring-brand-red focus:ring-offset-white"
          />
          <span>Active in Public Catalogue</span>
        </label>
      </div>
    </div>
  );
};

export default BikeFormStatusTab;
