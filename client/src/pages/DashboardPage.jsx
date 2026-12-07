import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Bike,
  Compass,
  GitCompare,
  Heart,
  Star,
  User as UserIcon,
  Mail,
  Calendar,
  Clock,
  RefreshCw,
  Bell,
  Tag,
  AlertCircle
} from 'lucide-react';
import { pageTransition, getAccessibleVariant } from '../animations/variants';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useSEO } from '../hooks/useSEO';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import {
  leadService,
  testRideService,
  favoriteService,
  reviewService,
  offerService
} from '../services';
import Container from '../components/Container';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Loading from '../components/Loading';
import EmptyState from '../components/EmptyState';
import LeadActivityList from '../components/dashboard/LeadActivityList';
import TestRideActivityList from '../components/dashboard/TestRideActivityList';
import FavoritesActivityList from '../components/dashboard/FavoritesActivityList';
import ReviewActivityList from '../components/dashboard/ReviewActivityList';
import NotificationsActivityList from '../components/dashboard/NotificationsActivityList';
import DashboardSummaryCard from '../components/dashboard/DashboardSummaryCard';
import OffersActivityList from '../components/dashboard/OffersActivityList';
import ProfileSection from '../components/dashboard/ProfileSection';
import {
  DashboardOverviewMetrics,
  DashboardHighlights,
  DashboardQuickTools
} from '../components/dashboard/overview';

/**
 * Valid dashboard section/tab identifiers
 */
const VALID_TABS = [
  'overview',
  'leads',
  'testRides',
  'offers',
  'favorites',
  'reviews',
  'notifications',
  'profile'
];

/**
 * Customer Dashboard Page
 * Central authenticated activity hub integrating Leads, Test Rides, Offers, Favorites, Reviews, Notifications, and Account Profile.
 */
const DashboardPage = () => {
  const { user, isLoading: authLoading, logout } = useAuth();
  const { notifications, unreadCount, fetchNotifications } = useNotifications();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const shouldReduceMotion = usePrefersReducedMotion();
  const accessiblePageTransition = getAccessibleVariant(pageTransition, shouldReduceMotion);

  useSEO({
    title: 'Customer Dashboard | Hero Showroom',
    description: 'Manage your motorcycle discovery journey, view scheduled dealership test rides, track offers, and access authorized Hero hub services.'
  });

  // Recent Activity State
  const [leads, setLeads] = useState([]);
  const [testRides, setTestRides] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [offers, setOffers] = useState([]);
  const [activityLoading, setActivityLoading] = useState(true);
  const [activityError, setActivityError] = useState(null);

  // Active tab state initialized from query param if valid, defaulting to 'overview'
  const tabFromUrl = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    tabFromUrl && VALID_TABS.includes(tabFromUrl) ? tabFromUrl : 'overview'
  );

  // Synchronize activeTab when URL searchParams changes externally
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && VALID_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    } else if (!tabParam && activeTab !== 'overview') {
      setActiveTab('overview');
    }
  }, [searchParams]);

  /**
   * Switch active tab and synchronize URL query parameter (?tab=...)
   */
  const handleTabChange = useCallback(
    (tabId) => {
      if (VALID_TABS.includes(tabId)) {
        setActiveTab(tabId);
        setSearchParams({ tab: tabId });
      }
    },
    [setSearchParams]
  );

  /**
   * Fetch customer activity across all integrated services
   */
  const fetchUserActivity = useCallback(async () => {
    try {
      setActivityLoading(true);
      setActivityError(null);

      const [leadsRes, ridesRes, favsRes, reviewsRes, offersRes] = await Promise.allSettled([
        leadService.getMyLeads(),
        testRideService.getMyTestRides(),
        favoriteService.getMyFavorites(),
        reviewService.getMyReviews(),
        offerService.getOffers({ active: 'true' })
      ]);

      if (leadsRes.status === 'fulfilled') setLeads(leadsRes.value?.data || []);
      if (ridesRes.status === 'fulfilled') setTestRides(ridesRes.value?.data || []);
      if (favsRes.status === 'fulfilled') setFavorites(favsRes.value?.data || []);
      if (reviewsRes.status === 'fulfilled') setReviews(reviewsRes.value?.data || []);
      if (offersRes.status === 'fulfilled') setOffers(offersRes.value?.data || []);

      const failedRes = [leadsRes, ridesRes, favsRes, reviewsRes, offersRes].find(
        (r) => r.status === 'rejected'
      );
      if (failedRes) {
        setActivityError(failedRes.reason?.message || 'Failed to load your recent activity. Please try again.');
      }

      fetchNotifications();
    } catch (err) {
      setActivityError(err?.message || 'Failed to load your recent activity. Please try again.');
    } finally {
      setActivityLoading(false);
    }
  }, [fetchNotifications]);

  useEffect(() => {
    if (user) {
      fetchUserActivity();
    }
  }, [user, fetchUserActivity]);

  if (authLoading) {
    return (
      <Container className="py-24 flex items-center justify-center min-h-[50vh]">
        <Loading text="Authenticating customer session..." size="lg" />
      </Container>
    );
  }

  // Safe user presentation properties
  const displayName = user?.name || 'Rider';
  const firstName = displayName.split(' ')[0];
  const userRole = user?.role ? user.role.toUpperCase() : 'CUSTOMER';

  const quickActions = [
    {
      title: 'Explore Bikes',
      description: 'Discover commuter, sports, and electric bikes across all price ranges.',
      href: '/bikes',
      icon: Bike,
      badge: 'Flagship Models'
    },
    {
      title: 'Find Showrooms',
      description: 'Locate authorized Premia, Arena, and standard dealers near your city.',
      href: '/showrooms',
      icon: Compass,
      badge: 'Authorized Hubs'
    },
    {
      title: 'Compare Models',
      description: 'Evaluate technical specifications, variants, and ex-showroom prices side-by-side.',
      href: '/compare',
      icon: GitCompare,
      badge: 'Spec Matrix'
    },
    {
      title: 'Promotional Offers',
      description: 'Review active festive discounts, exchange bonuses, and special finance rates.',
      href: '/offers',
      icon: Tag,
      badge: 'Exclusive Deals'
    }
  ];

  // Tab navigation configuration
  const tabConfig = [
    {
      id: 'overview',
      label: 'Overview',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'leads',
      label: 'My Leads',
      icon: Mail,
      badge: leads.length
    },
    {
      id: 'testRides',
      label: 'Test Rides',
      icon: Calendar,
      badge: testRides.length
    },
    {
      id: 'offers',
      label: 'Offers',
      icon: Tag,
      badge: offers.length
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: Heart,
      badge: favorites.length
    },
    {
      id: 'reviews',
      label: 'My Reviews',
      icon: Star,
      badge: reviews.length
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : notifications.length,
      badgeVariant: unreadCount > 0 ? 'brand' : 'outline'
    },
    {
      id: 'profile',
      label: 'Profile / Account',
      icon: UserIcon,
      badge: null
    }
  ];

  // Most recent activity items for quick overview cards
  const nextUpcomingRide = testRides.find(
    (r) => r.status === 'confirmed' || r.status === 'requested'
  ) || testRides[0];

  const latestLead = leads[0];
  const latestOffer = offers[0];

  const hasAnyActivity =
    leads.length > 0 ||
    testRides.length > 0 ||
    favorites.length > 0 ||
    reviews.length > 0 ||
    notifications.length > 0;

  return (
    <Container className="py-10 md:py-16">
      <motion.div
        variants={accessiblePageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="space-y-8"
      >
        {/* ============================================================== */}
        {/* 1. Header / Welcome Section                                    */}
        {/* ============================================================== */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/60">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="brand" size="sm" className="font-semibold tracking-wider">
                HERO SHOWROOM HUB
              </Badge>
              <Badge variant="outline" size="sm" className="font-mono text-xs">
                {userRole}
              </Badge>
            </div>

            <h1 className="typography-h1 text-surface-50 font-bold tracking-tight">
              Welcome back, {firstName}
            </h1>

            <p className="typography-body text-surface-200 text-sm md:text-base max-w-2xl">
              Your personal motorcycle discovery command center. Manage scheduled test rides, dealership enquiries, exclusive offers, and vehicle wishlists.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <Button
              variant="outline"
              size="sm"
              icon={RefreshCw}
              onClick={fetchUserActivity}
              disabled={activityLoading}
              className="text-xs"
              aria-label="Refresh dashboard data"
            >
              {activityLoading ? 'Updating...' : 'Refresh Hub'}
            </Button>
          </div>
        </header>

        {/* Global Activity Error Alert */}
        {activityError && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/80 flex items-center justify-between gap-4 text-xs text-rose-200"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />
              <span>{activityError}</span>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={fetchUserActivity}
              className="shrink-0 text-xs"
            >
              Retry
            </Button>
          </div>
        )}

        {/* ============================================================== */}
        {/* 2. Navigation Tabs (8 distinct sections)                       */}
        {/* ============================================================== */}
        <nav
          role="tablist"
          aria-label="Customer dashboard sections"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-border/60 select-none"
        >
          {tabConfig.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-controls={`tabpanel-${tab.id}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`
                  px-3.5 py-2.5 text-xs md:text-sm font-semibold rounded-t-lg transition-all flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red
                  ${isActive
                    ? 'bg-surface-800 text-brand-red border-b-2 border-brand-red shadow-xs font-bold'
                    : 'text-muted-foreground hover:text-surface-100 hover:bg-surface-900/60'}
                `}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-brand-red' : 'text-muted-foreground'}`} aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.badge !== null && tab.badge !== undefined && (
                  <Badge
                    variant={tab.badgeVariant || (isActive ? 'brand' : 'outline')}
                    size="sm"
                    className="text-[10px] px-1.5 py-0 min-w-[20px] text-center"
                  >
                    {tab.badge}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>

        {/* ============================================================== */}
        {/* 3. Tab Panel Contents                                          */}
        {/* ============================================================== */}
        <main
          id={`tabpanel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="space-y-8"
        >
          {/* ============================================================ */}
          {/* TAB 1: OVERVIEW                                              */}
          {/* ============================================================ */}
          {activeTab === 'overview' && (
            <div className="space-y-10">
              {/* Responsive activity layout tokens: grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 */}
              {/* Overview Summary Metric Cards: <DashboardSummaryCard /> */}
              <DashboardOverviewMetrics
                leads={leads}
                testRides={testRides}
                offers={offers}
                favorites={favorites}
                reviews={reviews}
                notifications={notifications}
                unreadCount={unreadCount}
                activityLoading={activityLoading}
                onTabChange={handleTabChange}
                summaryCardComponent={DashboardSummaryCard}
              />

              {/* Activity Highlights / Next Actions */}
              <DashboardHighlights
                nextUpcomingRide={nextUpcomingRide}
                latestLead={latestLead}
                latestOffer={latestOffer}
                onTabChange={handleTabChange}
                onNavigate={navigate}
              />

              {/* Zero Activity Full Empty State (if completely empty) */}
              {!activityLoading && !hasAnyActivity && !activityError && (
                <EmptyState
                  icon={Clock}
                  title="Your motorcycle activity hub is ready"
                  message="Schedule test rides at authorized Hero dealerships, save your favorite motorcycle builds to wishlist, or connect with showrooms for tailored price quotes."
                  actionLabel="Explore Flagship Motorcycles"
                  onAction={() => navigate('/bikes')}
                  className="border-dashed max-w-full py-10"
                />
              )}

              {/* Quick Discovery Tools (responsive grid: grid-cols-1 sm:grid-cols-2 lg:grid-cols-4) */}
              <DashboardQuickTools quickActions={quickActions} />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 2: MY LEADS                                              */}
          {/* ============================================================ */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Dealership Enquiries & Quotes
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Track your vehicle price enquiries, finance requests, and dealer correspondence.
                </p>
              </div>

              <LeadActivityList
                leads={leads}
                isLoading={activityLoading}
                error={activityError}
                onRetry={fetchUserActivity}
                onExplore={() => navigate('/bikes')}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 3: TEST RIDES                                            */}
          {/* ============================================================ */}
          {activeTab === 'testRides' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Test Ride Appointments
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Scheduled showroom visits, time slots, and motorcycle test ride bookings.
                </p>
              </div>

              <TestRideActivityList
                testRides={testRides}
                isLoading={activityLoading}
                error={activityError}
                onRetry={fetchUserActivity}
                onExplore={() => navigate('/bikes')}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 4: OFFERS                                                */}
          {/* ============================================================ */}
          {activeTab === 'offers' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Promotional Offers & Schemes
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Live dealer bonuses, cashback opportunities, and model-specific benefits.
                </p>
              </div>

              <OffersActivityList
                offers={offers}
                isLoading={activityLoading}
                error={activityError}
                onRetry={fetchUserActivity}
                onExplore={() => navigate('/bikes')}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 5: FAVORITES                                             */}
          {/* ============================================================ */}
          {activeTab === 'favorites' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Saved Wishlist
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Motorcycles and authorized dealerships you have bookmarked for quick access.
                </p>
              </div>

              <FavoritesActivityList
                favorites={favorites}
                isLoading={activityLoading}
                error={activityError}
                onRetry={fetchUserActivity}
                onExplore={() => navigate('/bikes')}
                onRemoved={fetchUserActivity}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 6: REVIEWS                                               */}
          {/* ============================================================ */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  My Showroom Reviews
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Ratings and dealership experience feedback submitted by your account.
                </p>
              </div>

              <ReviewActivityList
                reviews={reviews}
                isLoading={activityLoading}
                error={activityError}
                onRetry={fetchUserActivity}
                onExplore={() => navigate('/showrooms')}
                onRefresh={fetchUserActivity}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 7: NOTIFICATIONS                                         */}
          {/* ============================================================ */}
          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Customer Notifications & Alerts
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Real-time status updates on test ride appointments, enquiry responses, and alerts.
                </p>
              </div>

              <NotificationsActivityList
                onExplore={() => navigate('/bikes')}
              />
            </div>
          )}

          {/* ============================================================ */}
          {/* TAB 8: PROFILE / ACCOUNT                                     */}
          {/* ============================================================ */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="typography-h3 text-surface-100">
                  Account Credentials & Profile
                </h2>
                <p className="typography-small text-muted-foreground text-xs md:text-sm">
                  Your registered account identity, security status, and personal details.
                </p>
              </div>

              <ProfileSection
                user={user}
                onLogout={logout}
                onExplore={() => navigate('/bikes')}
              />
            </div>
          )}
        </main>
      </motion.div>
    </Container>
  );
};

export default DashboardPage;
