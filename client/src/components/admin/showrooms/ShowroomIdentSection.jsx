import React from 'react';
import PropTypes from 'prop-types';

/**
 * Showroom Core Identification & Relationship Form Section.
 */
const ShowroomIdentSection = ({
  formData,
  formErrors,
  brands,
  cities,
  showroomTypes,
  onNameChange,
  onFieldChange
}) => {
  return (
    <div className="space-y-3">
      {/* Name and Slug */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Showroom Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={onNameChange}
            placeholder="e.g. Hero Premia Mumbai South"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
          {formErrors.name && <p className="text-xs text-rose-500 mt-1">{formErrors.name}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            URL Slug *
          </label>
          <input
            type="text"
            required
            value={formData.slug}
            onChange={(e) => onFieldChange('slug', e.target.value.toLowerCase())}
            placeholder="e.g. hero-premia-mumbai-south"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm font-mono text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
          {formErrors.slug && <p className="text-xs text-rose-500 mt-1">{formErrors.slug}</p>}
        </div>
      </div>

      {/* Brand and City Selects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Manufacturer / Brand *
          </label>
          <select
            required
            aria-label="Select Brand"
            value={formData.brand}
            onChange={(e) => onFieldChange('brand', e.target.value)}
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="">Select Brand</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
          {formErrors.brand && <p className="text-xs text-rose-500 mt-1">{formErrors.brand}</p>}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Target City Location *
          </label>
          <select
            required
            aria-label="Select City"
            value={formData.city}
            onChange={(e) => onFieldChange('city', e.target.value)}
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            <option value="">Select City</option>
            {cities.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name} ({c.state}) - {c.tier}
              </option>
            ))}
          </select>
          {formErrors.city && <p className="text-xs text-rose-500 mt-1">{formErrors.city}</p>}
        </div>
      </div>

      {/* Dealer & Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Dealer / Operator Name
          </label>
          <input
            type="text"
            value={formData.dealerName}
            onChange={(e) => onFieldChange('dealerName', e.target.value)}
            placeholder="e.g. Apex Mobility LLP"
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-surface-200 mb-1.5">
            Showroom Tier / Format
          </label>
          <select
            aria-label="Showroom Tier / Format"
            value={formData.showroomType}
            onChange={(e) => onFieldChange('showroomType', e.target.value)}
            className="w-full px-3.5 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {showroomTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

ShowroomIdentSection.propTypes = {
  formData: PropTypes.shape({
    name: PropTypes.string,
    slug: PropTypes.string,
    brand: PropTypes.string,
    city: PropTypes.string,
    dealerName: PropTypes.string,
    showroomType: PropTypes.string
  }).isRequired,
  formErrors: PropTypes.object.isRequired,
  brands: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired
    })
  ).isRequired,
  cities: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      state: PropTypes.string,
      tier: PropTypes.string
    })
  ).isRequired,
  showroomTypes: PropTypes.arrayOf(PropTypes.string).isRequired,
  onNameChange: PropTypes.func.isRequired,
  onFieldChange: PropTypes.func.isRequired
};

export default ShowroomIdentSection;
