import React from 'react';
import PropTypes from 'prop-types';
import { Navigation } from 'lucide-react';

/**
 * Showroom Physical Address & Geospatial Coordinates Section.
 */
const ShowroomAddressSection = ({ formData, formErrors, onFieldChange }) => {
  return (
    <div className="space-y-3">
      {/* Full Address */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
          Full Physical Address *
        </label>
        <textarea
          required
          rows={2}
          value={formData.fullAddress}
          onChange={(e) => onFieldChange('fullAddress', e.target.value)}
          placeholder="e.g. Plot 42, Senapati Bapat Marg, Lower Parel, Mumbai 400013"
          className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
        {formErrors.fullAddress && (
          <p className="text-xs text-rose-500 mt-1">{formErrors.fullAddress}</p>
        )}
      </div>

      {/* Street, Area, Pincode */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Street
          </label>
          <input
            type="text"
            value={formData.street}
            onChange={(e) => onFieldChange('street', e.target.value)}
            placeholder="Senapati Bapat Marg"
            className="w-full px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Area / Locality
          </label>
          <input
            type="text"
            value={formData.area}
            onChange={(e) => onFieldChange('area', e.target.value)}
            placeholder="Lower Parel"
            className="w-full px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Pincode
          </label>
          <input
            type="text"
            value={formData.pincode}
            onChange={(e) => onFieldChange('pincode', e.target.value)}
            placeholder="400013"
            className="w-full px-3 py-1.5 bg-white border border-border rounded-lg text-xs text-surface-50 focus:outline-none focus:border-brand-red"
          />
        </div>
      </div>

      {/* Coordinates */}
      <div className="p-3 bg-surface-500 border border-border rounded-lg space-y-2">
        <span className="text-xs font-semibold text-surface-100 flex items-center space-x-1.5">
          <Navigation className="w-3.5 h-3.5 text-muted-foreground" />
          <span>Geospatial Coordinates (for Radius / Nearby Discovery)</span>
        </span>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] text-muted-foreground mb-1">
              Latitude (-90 to 90)
            </label>
            <input
              type="number"
              step="any"
              value={formData.latitude}
              onChange={(e) => onFieldChange('latitude', e.target.value)}
              placeholder="18.9950"
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
            {formErrors.latitude && (
              <p className="text-[11px] text-rose-500 mt-1">{formErrors.latitude}</p>
            )}
          </div>
          <div>
            <label className="block text-[11px] text-muted-foreground mb-1">
              Longitude (-180 to 180)
            </label>
            <input
              type="number"
              step="any"
              value={formData.longitude}
              onChange={(e) => onFieldChange('longitude', e.target.value)}
              placeholder="72.8258"
              className="w-full px-2.5 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
            />
            {formErrors.longitude && (
              <p className="text-[11px] text-rose-500 mt-1">{formErrors.longitude}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

ShowroomAddressSection.propTypes = {
  formData: PropTypes.shape({
    fullAddress: PropTypes.string,
    street: PropTypes.string,
    area: PropTypes.string,
    pincode: PropTypes.string,
    latitude: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    longitude: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
  }).isRequired,
  formErrors: PropTypes.object.isRequired,
  onFieldChange: PropTypes.func.isRequired
};

export default ShowroomAddressSection;
