import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Gauge, Fuel } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';
import Card from '../Card';
import Badge from '../Badge';
import Loading from '../Loading';
import CompareButton from '../compare/CompareButton';
import FavoriteButton from '../favorites/FavoriteButton';
import { formatPriceRange } from '../../utils/formatters';
import { getBikeImageUrl, handleImageError } from '../../utils/bikeImages';

/**
 * Featured Motorcycles section for HomePage.
 * Highlights flagship models with virtual studio imagery, engineering pills,
 * comparison trigger, and direct catalogue routing.
 */
export const HomeFeaturedBikesSection = ({
  bikes = [],
  bikesLoading = false,
  bikesError = null
}) => {
  return (
    <Section
      id="featured-bikes"
      eyebrow="Flagship Lineup"
      title="Featured Motorcycles"
      description="Precision-engineered performance machines, roadsters, and connected electric mobility."
      actions={
        <NavLink to="/bikes">
          <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
            Full Catalogue
          </Button>
        </NavLink>
      }
    >
      {bikesLoading ? (
        <Loading type="skeleton" rows={2} />
      ) : bikesError ? (
        <div className="p-6 text-center text-xs text-muted-foreground glass-surface rounded-card border border-border">
          Motorcycle catalogue loading in background.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bikes.map((bike) => {
            const imageUrl = getBikeImageUrl(bike);
            return (
              <Card
                key={bike._id || bike.slug}
                interactive
                variant="elevated"
                className="bg-white rounded-2xl border border-border/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4 p-5 group"
              >
                <div className="space-y-3">
                  {/* Header & Badges */}
                  <div className="flex items-center justify-between">
                    <Badge variant="brand" size="sm">
                      {bike.brand?.name || 'Hero'}
                    </Badge>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-surface-200 font-bold uppercase tracking-wider">
                        {bike.category}
                      </span>
                      <FavoriteButton entityType="bike" entityId={bike._id || bike.id} size="sm" />
                    </div>
                  </div>

                  {/* Virtual Studio Showcase */}
                  <div className="w-full h-40 rounded-xl bg-[#0A0C10] border border-border/80 flex items-center justify-center relative overflow-hidden group-hover:border-brand-red/40 transition-all">
                    <img
                      src={imageUrl}
                      alt={bike.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={handleImageError}
                      loading="lazy"
                    />
                  </div>

                  {/* Model Name */}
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
                  <div className="space-y-1.5 pt-2 border-t border-border/60 text-xs">
                    <div className="flex items-center justify-between text-surface-200">
                      <span className="flex items-center gap-1.5 text-surface-200">
                        <Gauge className="w-3.5 h-3.5 text-brand-red" /> Power & Engine
                      </span>
                      <span className="font-semibold text-surface-50">
                        {bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : bike.fuelType}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-surface-200">
                      <span className="flex items-center gap-1.5 text-surface-200">
                        <Fuel className="w-3.5 h-3.5 text-brand-red" /> Fuel
                      </span>
                      <span className="font-semibold text-surface-50">{bike.fuelType}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-3 border-t border-border/80 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-display font-black text-surface-50 text-base leading-tight">
                      {formatPriceRange(bike.priceRange?.minPrice, bike.priceRange?.maxPrice)}
                    </div>
                    <span className="text-[10px] text-surface-200">Ex-Showroom</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CompareButton bike={bike} size="sm" />
                    <NavLink to={`/bikes/${bike.slug}`}>
                      <Button
                        variant="primary"
                        size="sm"
                        icon={ArrowRight}
                        iconPosition="right"
                        className="text-xs bg-brand-red hover:bg-brand-red-hover text-white shadow-button px-3.5 py-1.5 rounded-lg font-semibold"
                      >
                        Details
                      </Button>
                    </NavLink>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </Section>
  );
};

HomeFeaturedBikesSection.propTypes = {
  bikes: PropTypes.arrayOf(PropTypes.object),
  bikesLoading: PropTypes.bool,
  bikesError: PropTypes.string
};

export default HomeFeaturedBikesSection;
