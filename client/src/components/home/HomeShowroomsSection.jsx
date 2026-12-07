import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { ArrowRight, MapPin, Star, CheckCircle2 } from 'lucide-react';
import Section from '../Section';
import Button from '../Button';
import Card from '../Card';
import Badge from '../Badge';
import Loading from '../Loading';

/**
 * Featured Showrooms section for HomePage.
 * Displays authorized dealership outlets with certified ratings, address, and direct routing.
 */
export const HomeShowroomsSection = ({
  showrooms = [],
  showroomsLoading = false,
  showroomsError = null
}) => {
  return (
    <Section
      id="featured-showrooms"
      eyebrow="Authorized Network"
      title="Featured Showrooms"
      description="Visit certified showroom locations featuring dedicated test ride tracks and VIP service lounges."
      actions={
        <NavLink to="/showrooms">
          <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
            Locate Showroom
          </Button>
        </NavLink>
      }
    >
      {showroomsLoading ? (
        <Loading type="skeleton" rows={2} />
      ) : showroomsError ? (
        <div className="p-6 text-center text-xs text-muted-foreground glass-surface rounded-card border border-border">
          Showroom directory loading in background.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showrooms.map((showroom) => (
            <Card
              key={showroom._id || showroom.slug}
              interactive
              variant="default"
              className="flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="success" size="sm" dot>
                    {showroom.brand?.name || 'Verified Outlet'}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-brand-red" />
                    {showroom.city?.name || 'City'}
                  </span>
                </div>

                <h3 className="typography-h3 text-surface-50 text-lg line-clamp-1">{showroom.name}</h3>

                <p className="typography-small text-surface-200 text-xs line-clamp-2">
                  {showroom.address?.fullAddress}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-muted-foreground">
                  <span className="px-2 py-0.5 rounded bg-surface-800 border border-border flex items-center gap-1 text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {showroom.rating?.average ? showroom.rating.average.toFixed(1) : '4.5'}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-surface-800 border border-border">
                    {showroom.showroomType}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Official
                </span>
                <NavLink to={`/showrooms/${showroom.slug}`}>
                  <Button variant="secondary" size="sm" className="text-xs">
                    View Dealer
                  </Button>
                </NavLink>
              </div>
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
};

HomeShowroomsSection.propTypes = {
  showrooms: PropTypes.arrayOf(PropTypes.object),
  showroomsLoading: PropTypes.bool,
  showroomsError: PropTypes.string
};

export default HomeShowroomsSection;
