import React from 'react';

/**
 * Tab 4: Bike hero image URL and gallery URLs.
 */
const BikeFormMediaTab = ({
  bikeFormData,
  setBikeFormData
}) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-surface-200 mb-1">
          Hero Image URL
        </label>
        <input
          type="url"
          placeholder="https://images.example.com/bikes/hero-splendor.jpg"
          value={bikeFormData.heroImage}
          onChange={(e) => setBikeFormData({ ...bikeFormData, heroImage: e.target.value })}
          className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-surface-200 mb-1">
          Gallery Image URLs (one per line)
        </label>
        <textarea
          rows="3"
          placeholder="https://images.example.com/bikes/gallery-1.jpg&#10;https://images.example.com/bikes/gallery-2.jpg"
          value={bikeFormData.galleryText}
          onChange={(e) => setBikeFormData({ ...bikeFormData, galleryText: e.target.value })}
          className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 font-mono focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
      </div>
    </div>
  );
};

export default BikeFormMediaTab;
