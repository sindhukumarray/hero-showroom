import React from 'react';
import PropTypes from 'prop-types';
import Card from '../../Card';
import Badge from '../../Badge';
import EmptyState from '../../EmptyState';
import { formatCurrency } from '../../../utils/formatters';

/**
 * Trim variants and colorways section for BikeDetailPage.
 * Renders available trim packages, color swatches with hex chips,
 * technical dimension pills, and key features.
 */
export const BikeVariantsSection = ({
  variants = [],
  selectedVariant,
  onSelectVariant
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="typography-h2 text-surface-50 font-bold">Trim Variants & Colorways</h2>
          <p className="typography-small text-muted-foreground text-sm">
            Explore available specification packages and ex-showroom price points
          </p>
        </div>
        <Badge variant="brand" size="md">
          {variants.length} {variants.length === 1 ? 'Variant' : 'Variants'}
        </Badge>
      </div>

      {variants.length === 0 ? (
        <EmptyState
          title="No variants configured"
          message="No specific variant packages have been registered for this model yet."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {variants.map((variant) => (
            <Card
              key={variant._id || variant.slug}
              variant={selectedVariant?.slug === variant.slug ? 'accent' : 'default'}
              interactive
              onClick={() => onSelectVariant(variant)}
              className="space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="typography-h3 text-surface-50 text-lg font-bold">{variant.name}</h3>
                  <p className="font-display font-black text-xl text-brand-red mt-1">
                    {formatCurrency(variant.exShowroomPrice)}
                  </p>
                  <span className="text-[10px] text-muted-foreground">Ex-Showroom Price</span>
                </div>
                {selectedVariant?.slug === variant.slug && (
                  <Badge variant="brand" size="sm">
                    Selected
                  </Badge>
                )}
              </div>

              {/* Color swatches */}
              {Array.isArray(variant.colors) && variant.colors.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-surface-200">Colorways:</span>
                  <div className="flex flex-wrap gap-2">
                    {variant.colors.map((c, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-900 border border-border/80 text-xs"
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                          style={{ backgroundColor: c.hexCode || '#222' }}
                          aria-hidden="true"
                        />
                        <span className="text-surface-100 text-[11px] truncate max-w-[120px]">
                          {c.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Dimensions & Specifications */}
              {variant.keySpecifications && (
                <div className="grid grid-cols-2 gap-2 text-xs pt-3 border-t border-border/60">
                  {variant.keySpecifications.kerbWeightKg > 0 && (
                    <div className="text-surface-200">
                      <span className="text-muted-foreground block text-[10px]">Kerb Weight</span>
                      <span className="font-medium text-surface-100">
                        {variant.keySpecifications.kerbWeightKg} kg
                      </span>
                    </div>
                  )}
                  {variant.keySpecifications.fuelCapacityLitres > 0 && (
                    <div className="text-surface-200">
                      <span className="text-muted-foreground block text-[10px]">Fuel Tank</span>
                      <span className="font-medium text-surface-100">
                        {variant.keySpecifications.fuelCapacityLitres} L
                      </span>
                    </div>
                  )}
                  {variant.keySpecifications.seatHeightMm > 0 && (
                    <div className="text-surface-200">
                      <span className="text-muted-foreground block text-[10px]">Seat Height</span>
                      <span className="font-medium text-surface-100">
                        {variant.keySpecifications.seatHeightMm} mm
                      </span>
                    </div>
                  )}
                  {variant.keySpecifications.groundClearanceMm > 0 && (
                    <div className="text-surface-200">
                      <span className="text-muted-foreground block text-[10px]">Ground Clearance</span>
                      <span className="font-medium text-surface-100">
                        {variant.keySpecifications.groundClearanceMm} mm
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features Tags */}
              {Array.isArray(variant.keyFeatures) && variant.keyFeatures.length > 0 && (
                <div className="pt-2 border-t border-border/40 flex flex-wrap gap-1.5">
                  {variant.keyFeatures.map((f, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded bg-surface-800 text-surface-200 border border-border/40"
                    >
                      ✓ {f}
                    </span>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

BikeVariantsSection.propTypes = {
  variants: PropTypes.arrayOf(PropTypes.object),
  selectedVariant: PropTypes.object,
  onSelectVariant: PropTypes.func.isRequired
};

export default BikeVariantsSection;
