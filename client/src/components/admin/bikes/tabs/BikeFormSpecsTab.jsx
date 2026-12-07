import React from 'react';
import { BRAKE_TYPES, ABS_TYPES } from '../constants';

/**
 * Tab 3: Bike mileage, certified range, and braking specs.
 */
const BikeFormSpecsTab = ({
  bikeFormData,
  setBikeFormData
}) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Estimated Mileage (kmpl)
          </label>
          <input
            type="number"
            min="0"
            placeholder="e.g. 65"
            value={bikeFormData.estimatedKmpl}
            onChange={(e) => setBikeFormData({ ...bikeFormData, estimatedKmpl: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Certified Range / Battery (km)
          </label>
          <input
            type="number"
            min="0"
            placeholder="e.g. 0 (or range for EV)"
            value={bikeFormData.certifiedRangeKm}
            onChange={(e) => setBikeFormData({ ...bikeFormData, certifiedRangeKm: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Front Brake
          </label>
          <select
            value={bikeFormData.frontBrake}
            onChange={(e) => setBikeFormData({ ...bikeFormData, frontBrake: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {BRAKE_TYPES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Rear Brake
          </label>
          <select
            value={bikeFormData.rearBrake}
            onChange={(e) => setBikeFormData({ ...bikeFormData, rearBrake: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {BRAKE_TYPES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            ABS Type
          </label>
          <select
            value={bikeFormData.absType}
            onChange={(e) => setBikeFormData({ ...bikeFormData, absType: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {ABS_TYPES.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default BikeFormSpecsTab;
