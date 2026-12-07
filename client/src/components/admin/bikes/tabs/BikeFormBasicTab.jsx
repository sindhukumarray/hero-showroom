import React from 'react';
import { CATEGORIES } from '../constants';

/**
 * Tab 1: Basic bike model info, category, brand, and pricing tier.
 */
const BikeFormBasicTab = ({
  bikeFormData,
  setBikeFormData,
  bikeFormErrors,
  brands = [],
  editingBike,
  slugify
}) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Bike Name */}
        <div>
          <label className="block text-xs font-medium text-neutral-300 mb-1">
            Bike Model Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Hero Splendor Plus XTEC"
            value={bikeFormData.name}
            onChange={(e) => {
              const nameVal = e.target.value;
              setBikeFormData((prev) => ({
                ...prev,
                name: nameVal,
                slug: !editingBike && slugify ? slugify(nameVal) : prev.slug
              }));
            }}
            className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red ${
              bikeFormErrors.name ? 'border-red-500' : 'border-border'
            }`}
          />
          {bikeFormErrors.name && (
            <p className="text-[11px] text-red-500 mt-1">{bikeFormErrors.name}</p>
          )}
        </div>

        {/* Bike Slug */}
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            URL Slug *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. hero-splendor-plus-xtec"
            value={bikeFormData.slug}
            onChange={(e) => setBikeFormData({ ...bikeFormData, slug: e.target.value })}
            className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-surface-50 font-mono focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red ${
              bikeFormErrors.slug ? 'border-red-500' : 'border-border'
            }`}
          />
          {bikeFormErrors.slug && (
            <p className="text-[11px] text-red-500 mt-1">{bikeFormErrors.slug}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Brand Selector */}
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Brand *
          </label>
          <select
            required
            value={bikeFormData.brand}
            onChange={(e) => setBikeFormData({ ...bikeFormData, brand: e.target.value })}
            className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red ${
              bikeFormErrors.brand ? 'border-red-500' : 'border-border'
            }`}
          >
            <option value="" disabled>Select Brand</option>
            {brands.map((b) => (
              <option key={b._id} value={b._id}>
                {b.name}
              </option>
            ))}
          </select>
          {bikeFormErrors.brand && (
            <p className="text-[11px] text-red-500 mt-1">{bikeFormErrors.brand}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Category *
          </label>
          <select
            required
            value={bikeFormData.category}
            onChange={(e) => setBikeFormData({ ...bikeFormData, category: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3.5 rounded-lg bg-surface-500 border border-border">
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Min Ex-Showroom Price (₹) *
          </label>
          <input
            type="number"
            required
            min="0"
            placeholder="e.g. 75000"
            value={bikeFormData.minPrice}
            onChange={(e) => setBikeFormData({ ...bikeFormData, minPrice: e.target.value })}
            className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red ${
              bikeFormErrors.minPrice ? 'border-red-500' : 'border-border'
            }`}
          />
          {bikeFormErrors.minPrice && (
            <p className="text-[11px] text-red-500 mt-1">{bikeFormErrors.minPrice}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Max Ex-Showroom Price (₹) *
          </label>
          <input
            type="number"
            required
            min="0"
            placeholder="e.g. 85000"
            value={bikeFormData.maxPrice}
            onChange={(e) => setBikeFormData({ ...bikeFormData, maxPrice: e.target.value })}
            className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red ${
              bikeFormErrors.maxPrice ? 'border-red-500' : 'border-border'
            }`}
          />
          {bikeFormErrors.maxPrice && (
            <p className="text-[11px] text-red-500 mt-1">{bikeFormErrors.maxPrice}</p>
          )}
        </div>
      </div>

      {/* Tagline */}
      <div>
        <label className="block text-xs font-medium text-surface-200 mb-1">
          Marketing Tagline
        </label>
        <input
          type="text"
          placeholder="e.g. India's Most Trusted Commuter"
          value={bikeFormData.tagline}
          onChange={(e) => setBikeFormData({ ...bikeFormData, tagline: e.target.value })}
          className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-medium text-surface-200 mb-1">
          Full Description
        </label>
        <textarea
          rows="3"
          placeholder="Comprehensive model description..."
          value={bikeFormData.description}
          onChange={(e) => setBikeFormData({ ...bikeFormData, description: e.target.value })}
          className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 placeholder-muted-foreground focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
      </div>
    </div>
  );
};

export default BikeFormBasicTab;
