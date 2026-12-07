import React from 'react';
import { Mail, Calendar, Tag, Heart, Star, Bell } from 'lucide-react';
import DashboardSummaryCard from '../DashboardSummaryCard';

/**
 * DashboardOverviewMetrics
 * Renders the 6 key customer activity summary cards in a responsive grid.
 */
export const DashboardOverviewMetrics = ({
  leads = [],
  testRides = [],
  offers = [],
  favorites = [],
  reviews = [],
  notifications = [],
  unreadCount = 0,
  activityLoading = false,
  onTabChange,
  summaryCardComponent: SummaryCard = DashboardSummaryCard
}) => {
  return (
    <section aria-labelledby="summary-cards-heading" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 id="summary-cards-heading" className="typography-h3 text-surface-100">
          Activity Overview
        </h2>
        <span className="text-xs text-muted-foreground">
          Click any card to inspect full records
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Card 1: My Leads */}
        <SummaryCard
          title="My Leads"
          count={leads.length}
          subtitle="Dealership quotes"
          icon={Mail}
          badge={leads.length > 0 ? `${leads.length} Active` : '0 Active'}
          badgeVariant="info"
          isLoading={activityLoading}
          onClick={() => onTabChange?.('leads')}
        />

        {/* Card 2: Test Rides */}
        <SummaryCard
          title="Test Rides"
          count={testRides.length}
          subtitle="Booked appointments"
          icon={Calendar}
          badge={testRides.length > 0 ? `${testRides.length} Scheduled` : '0 Booked'}
          badgeVariant="brand"
          isLoading={activityLoading}
          onClick={() => onTabChange?.('testRides')}
        />

        {/* Card 3: Offers */}
        <SummaryCard
          title="Live Offers"
          count={offers.length}
          subtitle="Promotions & savings"
          icon={Tag}
          badge={offers.length > 0 ? `${offers.length} Live` : 'No Offers'}
          badgeVariant="warning"
          isLoading={activityLoading}
          onClick={() => onTabChange?.('offers')}
        />

        {/* Card 4: Favorites */}
        <SummaryCard
          title="Wishlist"
          count={favorites.length}
          subtitle="Bikes & showrooms"
          icon={Heart}
          badge={favorites.length > 0 ? `${favorites.length} Saved` : '0 Saved'}
          badgeVariant="brand"
          isLoading={activityLoading}
          onClick={() => onTabChange?.('favorites')}
        />

        {/* Card 5: Reviews */}
        <SummaryCard
          title="My Reviews"
          count={reviews.length}
          subtitle="Showroom feedback"
          icon={Star}
          badge={reviews.length > 0 ? `${reviews.length} Given` : '0 Given'}
          badgeVariant="outline"
          isLoading={activityLoading}
          onClick={() => onTabChange?.('reviews')}
        />

        {/* Card 6: Notifications */}
        <SummaryCard
          title="Notifications"
          count={unreadCount > 0 ? unreadCount : notifications.length}
          subtitle={unreadCount > 0 ? `${unreadCount} Unread alerts` : 'All read'}
          icon={Bell}
          badge={unreadCount > 0 ? `${unreadCount} Unread` : 'Up to date'}
          badgeVariant={unreadCount > 0 ? 'brand' : 'outline'}
          isLoading={activityLoading}
          onClick={() => onTabChange?.('notifications')}
        />
      </div>
    </section>
  );
};

export default DashboardOverviewMetrics;
