import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';
import Card from '../Card';
import Badge from '../Badge';
import Loading from '../Loading';

/**
 * Top Brands section for HomePage.
 * Displays official manufacturer brand divisions with independent loading and fallback states.
 */
export const HomeBrandsSection = ({
  brands = [],
  brandsLoading = false,
  brandsError = null,
  onSelectBrand
}) => {
  return (
    <Section
      id="brands"
      eyebrow="Portfolio & Divisions"
      title="Official Brand Divisions"
      description="Explore authorized brand lines from world-leading commuter flagships to premium luxury outlets."
      actions={
        <NavLink to="/showrooms">
          <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
            View All Showrooms
          </Button>
        </NavLink>
      }
    >
      {brandsLoading ? (
        <Loading type="skeleton" rows={1} />
      ) : brandsError ? (
        <div className="p-6 text-center text-xs text-muted-foreground glass-surface rounded-card border border-border">
          Brands currently loading in background.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Card
              key={brand._id || brand.slug}
              interactive
              variant="elevated"
              onClick={() => onSelectBrand?.(brand)}
              className="flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="brand" size="sm">
                    {brand.originCountry || 'Official'}
                  </Badge>
                  <Building2 className="w-5 h-5 text-muted-foreground" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="typography-h3 text-surface-50">{brand.name}</h3>
                  <p className="typography-small text-brand-red text-xs font-semibold">
                    {brand.originCountry || 'Automotive Division'}
                  </p>
                </div>
                <p className="typography-small text-surface-200 text-xs leading-relaxed line-clamp-2">
                  {brand.description || 'Authorized automotive manufacturer and dealership division.'}
                </p>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span>Explore Dealerships</span>
                <span className="text-brand-red font-semibold flex items-center gap-1">
                  Discover <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
};

HomeBrandsSection.propTypes = {
  brands: PropTypes.arrayOf(PropTypes.object),
  brandsLoading: PropTypes.bool,
  brandsError: PropTypes.string,
  onSelectBrand: PropTypes.func.isRequired
};

export default HomeBrandsSection;
