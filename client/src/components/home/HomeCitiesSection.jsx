import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';
import Card from '../Card';
import Badge from '../Badge';
import Loading from '../Loading';

/**
 * Popular Cities section for HomePage.
 * Displays major metropolitan dealership regions with tier classifications and active showrooms.
 */
export const HomeCitiesSection = ({
  cities = [],
  citiesLoading = false,
  citiesError = null,
  onSelectCity
}) => {
  return (
    <Section
      id="cities"
      eyebrow="Dealership Network"
      title="Popular Dealer Cities"
      description="Find official showrooms in major metropolitan centers with verified test ride fleets."
      actions={
        <NavLink to="/showrooms">
          <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
            All Cities
          </Button>
        </NavLink>
      }
    >
      {citiesLoading ? (
        <Loading type="skeleton" rows={1} />
      ) : citiesError ? (
        <div className="p-6 text-center text-xs text-muted-foreground glass-surface rounded-card border border-border">
          Cities directory currently loading in background.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {cities.map((city) => (
            <Card
              key={city._id || city.slug}
              interactive
              variant="glass"
              onClick={() => onSelectCity?.(city)}
              className="p-5 text-center flex flex-col items-center justify-between space-y-3 group"
            >
              <div className="w-10 h-10 rounded-full bg-surface-800 border border-border group-hover:border-brand-red/40 flex items-center justify-center text-brand-red transition-colors">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-display font-bold text-surface-50 text-base">{city.name}</h4>
                <p className="typography-small text-[11px] text-muted-foreground">{city.state}</p>
              </div>
              <Badge variant="default" size="sm">
                {city.tier || 'Metro'}
              </Badge>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
};

HomeCitiesSection.propTypes = {
  cities: PropTypes.arrayOf(PropTypes.object),
  citiesLoading: PropTypes.bool,
  citiesError: PropTypes.string,
  onSelectCity: PropTypes.func.isRequired
};

export default HomeCitiesSection;
