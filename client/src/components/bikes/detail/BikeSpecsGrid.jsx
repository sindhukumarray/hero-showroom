import React from 'react';
import PropTypes from 'prop-types';
import {
  Gauge,
  Fuel,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import Card from '../../Card';

/**
 * Engineering specifications grid for BikeDetailPage.
 * Renders 4 elevated technical cards covering Powertrain, Drivetrain,
 * Brakes & Safety, and Brand Heritage.
 */
export const BikeSpecsGrid = ({ bike }) => {
  if (!bike) return null;

  return (
    <div className="space-y-4">
      <h2 className="typography-h2 text-surface-50 font-bold">Engineering Specifications</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Powertrain & Engine */}
        <Card variant="elevated" className="space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
            <div className="w-8 h-8 rounded-lg bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <Gauge className="w-4 h-4" />
            </div>
            <h3 className="typography-h3 text-surface-50 text-base">Powertrain</h3>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Displacement</span>
              <span className="font-medium text-surface-100">
                {bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : 'N/A'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Max Power</span>
              <span className="font-medium text-surface-100">{bike.engine?.maxPower || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Max Torque</span>
              <span className="font-medium text-surface-100">{bike.engine?.maxTorque || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Cooling</span>
              <span className="font-medium text-surface-100">{bike.engine?.cooling || 'Air Cooled'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Emission Standard</span>
              <span className="font-medium text-surface-100">
                {bike.engine?.emissionStandard || 'BS6 Phase 2'}
              </span>
            </div>
          </div>
        </Card>

        {/* Transmission & Fuel */}
        <Card variant="elevated" className="space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
            <div className="w-8 h-8 rounded-lg bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <Fuel className="w-4 h-4" />
            </div>
            <h3 className="typography-h3 text-surface-50 text-base">Drivetrain</h3>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Transmission</span>
              <span className="font-medium text-surface-100">{bike.transmission || 'Manual'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Fuel Type</span>
              <span className="font-medium text-surface-100">{bike.fuelType}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Category</span>
              <span className="font-medium text-surface-100">{bike.category}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Est. Mileage / Range</span>
              <span className="font-medium text-emerald-400">
                {bike.mileage?.estimatedKmpl
                  ? `${bike.mileage.estimatedKmpl} kmpl`
                  : bike.mileage?.certifiedRangeKm
                  ? `${bike.mileage.certifiedRangeKm} km (IDC)`
                  : 'Class Leading'}
              </span>
            </div>
          </div>
        </Card>

        {/* Brakes & Safety */}
        <Card variant="elevated" className="space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
            <div className="w-8 h-8 rounded-lg bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="typography-h3 text-surface-50 text-base">Brakes & Safety</h3>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Front Brake</span>
              <span className="font-medium text-surface-100">{bike.brakes?.front || 'Disc'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Rear Brake</span>
              <span className="font-medium text-surface-100">{bike.brakes?.rear || 'Drum'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">ABS Configuration</span>
              <span className="font-medium text-surface-100">
                {bike.brakes?.absType || 'Single Channel ABS'}
              </span>
            </div>
          </div>
        </Card>

        {/* Brand Division Overview */}
        <Card variant="elevated" className="space-y-4">
          <div className="flex items-center gap-2.5 pb-2 border-b border-border/60">
            <div className="w-8 h-8 rounded-lg bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="typography-h3 text-surface-50 text-base">Brand Heritage</h3>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Manufacturer</span>
              <span className="font-semibold text-brand-red">{bike.brand?.name}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Origin</span>
              <span className="font-medium text-surface-100">
                {bike.brand?.originCountry || 'India'}
              </span>
            </div>
            {bike.brand?.website && (
              <div className="pt-2">
                <a
                  href={bike.brand.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-red hover:underline"
                >
                  Official Portal →
                </a>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

BikeSpecsGrid.propTypes = {
  bike: PropTypes.shape({
    engine: PropTypes.object,
    transmission: PropTypes.string,
    fuelType: PropTypes.string,
    category: PropTypes.string,
    mileage: PropTypes.object,
    brakes: PropTypes.object,
    brand: PropTypes.object
  }).isRequired
};

export default BikeSpecsGrid;
