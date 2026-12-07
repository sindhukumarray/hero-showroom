import React from 'react';
import PropTypes from 'prop-types';

/**
 * Showroom Contact Channels, Operating Hours & Facilities Form Section.
 */
const ShowroomContactSection = ({ formData, formErrors, onFieldChange }) => {
  return (
    <div className="space-y-3">
      {/* Primary & Alternate Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Primary Phone *
          </label>
          <input
            type="text"
            required
            value={formData.phone}
            onChange={(e) => onFieldChange('phone', e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
          {formErrors.phone && <p className="text-xs text-rose-500 mt-1">{formErrors.phone}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Alternate Phone
          </label>
          <input
            type="text"
            value={formData.alternatePhone}
            onChange={(e) => onFieldChange('alternatePhone', e.target.value)}
            placeholder="022-24901234"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
      </div>

      {/* Email & Website */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Contact Email
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => onFieldChange('email', e.target.value)}
            placeholder="mumbai.south@heroshowroom.in"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
          {formErrors.email && <p className="text-xs text-rose-500 mt-1">{formErrors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Dealer Website
          </label>
          <input
            type="url"
            value={formData.website}
            onChange={(e) => onFieldChange('website', e.target.value)}
            placeholder="https://dealer.heromotocorp.com"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
      </div>

      {/* Opening Hours & Days */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Opening Hours
          </label>
          <input
            type="text"
            value={formData.openingHoursText}
            onChange={(e) => onFieldChange('openingHoursText', e.target.value)}
            placeholder="9:00 AM - 8:00 PM"
            className="w-full px-3 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Days Open
          </label>
          <input
            type="text"
            value={formData.daysOpen}
            onChange={(e) => onFieldChange('daysOpen', e.target.value)}
            placeholder="Monday to Sunday"
            className="w-full px-3 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
          />
        </div>
      </div>

      {/* Facilities */}
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
          Available Facilities (comma separated)
        </label>
        <input
          type="text"
          value={formData.facilities}
          onChange={(e) => onFieldChange('facilities', e.target.value)}
          placeholder="Test Rides Available, Authorized Service, EV Fast Charging"
          className="w-full px-3 py-1.5 bg-white border border-border rounded text-xs text-surface-50 focus:outline-none focus:border-brand-red"
        />
      </div>
    </div>
  );
};

ShowroomContactSection.propTypes = {
  formData: PropTypes.shape({
    phone: PropTypes.string,
    alternatePhone: PropTypes.string,
    email: PropTypes.string,
    website: PropTypes.string,
    openingHoursText: PropTypes.string,
    daysOpen: PropTypes.string,
    facilities: PropTypes.string
  }).isRequired,
  formErrors: PropTypes.object.isRequired,
  onFieldChange: PropTypes.func.isRequired
};

export default ShowroomContactSection;
