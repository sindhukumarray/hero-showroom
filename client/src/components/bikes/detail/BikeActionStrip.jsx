import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { Calendar, Send, Compass } from 'lucide-react';
import Button from '../../Button';

/**
 * Bottom action strip for BikeDetailPage.
 * Offers sticky/prominent shortcuts to test ride booking, lead enquiry,
 * and dealer showroom locations.
 */
export const BikeActionStrip = ({
  bike,
  onOpenTestRideModal,
  onOpenLeadModal
}) => {
  if (!bike) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 rounded-card glass-surface border border-border">
      <div>
        <h4 className="font-display font-bold text-surface-50 text-base">
          Ready to Experience {bike.name}?
        </h4>
        <p className="typography-small text-xs text-muted-foreground">
          Schedule a free dealership test ride or request official on-road price quotes
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
        <Button
          variant="primary"
          size="md"
          icon={Calendar}
          onClick={onOpenTestRideModal}
          className="w-full sm:w-auto"
        >
          Book Test Ride
        </Button>
        <Button
          variant="secondary"
          size="md"
          icon={Send}
          onClick={onOpenLeadModal}
          className="w-full sm:w-auto"
        >
          Enquire Now
        </Button>
        {bike.brand?._id ? (
          <Link to={`/showrooms?brand=${bike.brand._id}`} className="w-full sm:w-auto">
            <Button variant="outline" size="md" icon={Compass} fullWidth className="sm:w-auto">
              Find Showrooms
            </Button>
          </Link>
        ) : (
          <Link to="/showrooms" className="w-full sm:w-auto">
            <Button variant="outline" size="md" icon={Compass} fullWidth className="sm:w-auto">
              All Showrooms
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};

BikeActionStrip.propTypes = {
  bike: PropTypes.shape({
    name: PropTypes.string,
    brand: PropTypes.object
  }).isRequired,
  onOpenTestRideModal: PropTypes.func.isRequired,
  onOpenLeadModal: PropTypes.func.isRequired
};

export default BikeActionStrip;
