import React from 'react';
import { FUEL_TYPES, COOLING_TYPES } from '../constants';

/**
 * Tab 2: Bike engine, displacement, power, cooling, transmission.
 */
const BikeFormEngineTab = ({
  bikeFormData,
  setBikeFormData
}) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Displacement (cc)
          </label>
          <input
            type="number"
            min="0"
            placeholder="e.g. 97.2"
            value={bikeFormData.displacementCc}
            onChange={(e) => setBikeFormData({ ...bikeFormData, displacementCc: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Max Power
          </label>
          <input
            type="text"
            placeholder="e.g. 8.02 PS @ 8000 rpm"
            value={bikeFormData.maxPower}
            onChange={(e) => setBikeFormData({ ...bikeFormData, maxPower: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Max Torque
          </label>
          <input
            type="text"
            placeholder="e.g. 8.05 Nm @ 6000 rpm"
            value={bikeFormData.maxTorque}
            onChange={(e) => setBikeFormData({ ...bikeFormData, maxTorque: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Fuel Type
          </label>
          <select
            value={bikeFormData.fuelType}
            onChange={(e) => setBikeFormData({ ...bikeFormData, fuelType: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {FUEL_TYPES.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Transmission
          </label>
          <input
            type="text"
            placeholder="e.g. 4 Speed Constant Mesh"
            value={bikeFormData.transmission}
            onChange={(e) => setBikeFormData({ ...bikeFormData, transmission: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-surface-200 mb-1">
            Cooling System
          </label>
          <select
            value={bikeFormData.cooling}
            onChange={(e) => setBikeFormData({ ...bikeFormData, cooling: e.target.value })}
            className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-100 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
          >
            {COOLING_TYPES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-surface-200 mb-1">
          Emission Standard
        </label>
        <input
          type="text"
          placeholder="e.g. BS6 Phase 2"
          value={bikeFormData.emissionStandard}
          onChange={(e) => setBikeFormData({ ...bikeFormData, emissionStandard: e.target.value })}
          className="w-full px-3 py-2 bg-white border border-border rounded-lg text-sm text-surface-50 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red"
        />
      </div>
    </div>
  );
};

export default BikeFormEngineTab;
