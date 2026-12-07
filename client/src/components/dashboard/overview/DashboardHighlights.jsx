import React from 'react';
import { Calendar, Clock, Mail, Sparkles } from 'lucide-react';
import Card from '../../Card';
import Badge from '../../Badge';
import Button from '../../Button';

/**
 * DashboardHighlights
 * Renders the 3 key customer activity highlight preview cards:
 * 1. Next Upcoming Test Ride preview
 * 2. Latest Lead Enquiry preview
 * 3. Featured Campaign / Promotional Offer highlight
 */
export const DashboardHighlights = ({
  nextUpcomingRide,
  latestLead,
  latestOffer,
  onTabChange,
  onNavigate
}) => {
  return (
    <section aria-labelledby="highlights-heading" className="space-y-4">
      <h2 id="highlights-heading" className="typography-h3 text-surface-100">
        Key Activity Highlights
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Next Test Ride Preview */}
        <Card variant="elevated" className="p-5 border-border/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-medium tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                Upcoming Test Ride
              </span>
              {nextUpcomingRide && (
                <Badge variant="brand" size="sm" className="capitalize text-[10px]">
                  {nextUpcomingRide.status || 'Requested'}
                </Badge>
              )}
            </div>

            {nextUpcomingRide ? (
              <div className="space-y-1.5">
                <h4 className="typography-h3 text-surface-100 font-bold">
                  {nextUpcomingRide.bike?.name || 'Motorcycle Model'}
                </h4>
                <p className="text-xs text-surface-200">
                  Showroom: {nextUpcomingRide.showroom?.name || 'Authorized Dealership'}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 pt-1">
                  <Clock className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                  <span>
                    {nextUpcomingRide.preferredDate
                      ? new Date(nextUpcomingRide.preferredDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })
                      : 'Date pending'}
                    {nextUpcomingRide.preferredTime && ` at ${nextUpcomingRide.preferredTime} hrs`}
                  </span>
                </p>
              </div>
            ) : (
              <div className="py-3 text-xs text-muted-foreground">
                You do not have any pending or confirmed test ride bookings.
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-border/40">
            {nextUpcomingRide ? (
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => onTabChange?.('testRides')}
                className="text-xs"
              >
                View Test Rides &rarr;
              </Button>
            ) : (
              <Button
                variant="primary"
                size="sm"
                fullWidth
                onClick={() => onNavigate?.('/bikes')}
                className="text-xs"
              >
                Book a Test Ride
              </Button>
            )}
          </div>
        </Card>

        {/* Latest Lead Enquiry Preview */}
        <Card variant="elevated" className="p-5 border-border/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-medium tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                Recent Enquiry
              </span>
              {latestLead && (
                <Badge variant="info" size="sm" className="capitalize text-[10px]">
                  {latestLead.status || 'New'}
                </Badge>
              )}
            </div>

            {latestLead ? (
              <div className="space-y-1.5">
                <h4 className="typography-h3 text-surface-100 font-bold">
                  {latestLead.bike?.name || 'Selected Motorcycle'}
                </h4>
                <p className="text-xs text-surface-200">
                  Dealership: {latestLead.showroom?.name || 'Authorized Hub'}
                </p>
                <p className="text-xs text-muted-foreground pt-1">
                  Submitted on{' '}
                  {latestLead.createdAt
                    ? new Date(latestLead.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })
                    : 'Recently'}
                </p>
              </div>
            ) : (
              <div className="py-3 text-xs text-muted-foreground">
                No dealership queries or price quotes requested yet.
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-border/40">
            {latestLead ? (
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => onTabChange?.('leads')}
                className="text-xs"
              >
                View My Enquiries &rarr;
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                fullWidth
                onClick={() => onNavigate?.('/bikes')}
                className="text-xs"
              >
                Request Price Quote
              </Button>
            )}
          </div>
        </Card>

        {/* Promotional Offer Highlight */}
        <Card variant="elevated" className="p-5 border-border/80 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-medium tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-red" aria-hidden="true" />
                Featured Campaign
              </span>
              <Badge variant="brand" size="sm" className="text-[10px]">
                Live Offer
              </Badge>
            </div>

            {latestOffer ? (
              <div className="space-y-1.5">
                <h4 className="typography-h3 text-surface-100 font-bold line-clamp-1">
                  {latestOffer.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {latestOffer.description}
                </p>
                {latestOffer.discountValue > 0 && (
                  <p className="text-sm font-bold text-brand-red pt-1">
                    Benefits up to ₹{Number(latestOffer.discountValue).toLocaleString('en-IN')}
                  </p>
                )}
              </div>
            ) : (
              <div className="py-3 text-xs text-muted-foreground">
                Explore authorized dealer campaigns and festival benefits.
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-border/40">
            <Button
              variant="secondary"
              size="sm"
              fullWidth
              onClick={() => onTabChange?.('offers')}
              className="text-xs"
            >
              Explore All Offers &rarr;
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default DashboardHighlights;
