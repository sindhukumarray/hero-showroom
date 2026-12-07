import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gauge, Fuel, ArrowRight } from 'lucide-react';
import Card from './Card';
import Badge from './Badge';
import Button from './Button';
import FavoriteButton from './favorites/FavoriteButton';
import CompareButton from './compare/CompareButton';
import { formatPriceRange } from '../utils/formatters';
import { getBikeImageUrl, FALLBACK_BIKE_IMAGE } from '../utils/bikeImages';

/**
 * Reusable BikeCard Component
 * Displays vehicle card with image showcase, technical specs, pricing range,
 * and quick actions (Favorite, Compare, Details).
 */
const BikeCard = ({ bike, className = '' }) => {
  const [imgSrc, setImgSrc] = useState(() => getBikeImageUrl(bike));

  if (!bike) return null;

  const handleImageError = () => {
    setImgSrc(FALLBACK_BIKE_IMAGE);
  };

  const powerDisplay = bike.engine?.displacementCc
    ? `${bike.engine.displacementCc} cc`
    : bike.engine?.maxPower || 'Electric';

  const mileageDisplay = bike.mileage?.estimatedKmpl
    ? `${bike.mileage.estimatedKmpl} kmpl`
    : bike.mileage?.certifiedRangeKm
    ? `${bike.mileage.certifiedRangeKm} km`
    : bike.fuelType || 'Petrol';

  return (
    <Card
      variant="elevated"
      interactive
      className={`flex flex-col justify-between space-y-5 group bg-white border border-border shadow-card hover:shadow-card-hover rounded-2xl overflow-hidden p-5 ${className}`}
    >
      <div className="space-y-4">
        {/* Header Badges + Favorite Toggle */}
        <div className="flex items-center justify-between gap-2">
          <Badge variant="brand" size="sm">
            {bike.brand?.name || 'Brand'}
          </Badge>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-surface-200 font-semibold uppercase tracking-wider">
              {bike.category || 'Motorcycle'}
            </span>
            <FavoriteButton entityType="bike" entityId={bike._id} size="sm" />
          </div>
        </div>

        {/* Bike Image / Virtual Studio Showcase */}
        <div className="w-full h-44 rounded-xl bg-[#0A0C10] border border-border/80 flex items-center justify-center relative overflow-hidden group-hover:border-brand-red/40 transition-all">
          <img
            src={imgSrc}
            alt={bike.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={handleImageError}
            loading="lazy"
          />
        </div>

        {/* Title & Tagline */}
        <div>
          <h3 className="font-display font-bold text-surface-50 text-base line-clamp-1 group-hover:text-brand-red transition-colors">
            {bike.name}
          </h3>
          {bike.tagline && (
            <p className="text-xs text-surface-200 truncate mt-0.5">
              {bike.tagline}
            </p>
          )}
        </div>

        {/* Technical Specs Indicators */}
        <div className="space-y-2 text-xs pt-1 border-t border-border/60">
          <div className="flex items-center justify-between text-surface-200">
            <span className="flex items-center gap-1.5 text-surface-200">
              <Gauge className="w-3.5 h-3.5 text-brand-red" /> Power & Engine
            </span>
            <span className="font-semibold text-surface-50">
              {powerDisplay}
            </span>
          </div>
          <div className="flex items-center justify-between text-surface-200">
            <span className="flex items-center gap-1.5 text-surface-200">
              <Fuel className="w-3.5 h-3.5 text-brand-red" /> Fuel & Mileage
            </span>
            <span className="font-semibold text-surface-50">
              {mileageDisplay}
            </span>
          </div>
        </div>
      </div>

      {/* Pricing & CTA Buttons */}
      <div className="pt-4 border-t border-border/80 flex items-center justify-between gap-2">
        <div>
          <div className="font-display font-black text-surface-50 text-base leading-tight">
            {formatPriceRange(bike.priceRange?.minPrice, bike.priceRange?.maxPrice)}
          </div>
          <span className="text-[10px] text-surface-200">Ex-Showroom Range</span>
        </div>
        <div className="flex items-center gap-2">
          <CompareButton bike={bike} size="sm" />
          <Link to={`/bikes/${bike.slug}`}>
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              className="text-xs bg-brand-red hover:bg-brand-red-hover text-white shadow-button px-3.5 py-1.5 rounded-lg font-semibold"
            >
              Details
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
};

export default BikeCard;
