import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DashboardPage from './DashboardPage';
import * as AuthContextModule from '../context/AuthContext';
import * as NotificationContextModule from '../context/NotificationContext';
import {
  leadService,
  testRideService,
  favoriteService,
  reviewService,
  offerService
} from '../services';

const mockUser = {
  _id: 'user-1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'customer',
  phone: '+91 98765 43210',
  createdAt: '2024-01-15T00:00:00.000Z'
};

const mockLeads = [
  {
    _id: 'lead-1',
    name: 'John Doe',
    status: 'new',
    bike: { _id: 'bike-1', name: 'Hero Karizma XMR' },
    showroom: { _id: 'showroom-1', name: 'Hero Premia Mumbai' },
    createdAt: '2024-02-01T10:00:00.000Z'
  }
];

const mockTestRides = [
  {
    _id: 'ride-1',
    status: 'confirmed',
    bike: { _id: 'bike-2', name: 'Hero Mavrick 440' },
    showroom: { _id: 'showroom-1', name: 'Hero Premia Mumbai' },
    preferredDate: '2024-03-20T00:00:00.000Z',
    preferredTime: '11:00',
    createdAt: '2024-02-10T10:00:00.000Z'
  }
];

const mockOffers = [
  {
    _id: 'offer-1',
    title: 'Festive Season Benefits',
    description: 'Get special exchange bonus and finance discounts on all premium models.',
    discountValue: 7500,
    active: true,
    validUntil: '2024-12-31T00:00:00.000Z'
  }
];

const mockFavorites = [
  {
    _id: 'fav-1',
    bike: { _id: 'bike-1', name: 'Hero Karizma XMR', price: 179900 }
  }
];

const mockReviews = [
  {
    _id: 'rev-1',
    rating: 5,
    comment: 'Superb customer hospitality and prompt test ride assistance.',
    showroom: { _id: 'showroom-1', name: 'Hero Premia Mumbai' },
    createdAt: '2024-02-05T00:00:00.000Z'
  }
];

const mockNotifications = [
  {
    _id: 'notif-1',
    title: 'Test Ride Confirmed',
    message: 'Your test ride booking for Hero Mavrick 440 has been confirmed.',
    isRead: false,
    createdAt: '2024-02-10T10:05:00.000Z'
  }
];

describe('DashboardPage Integration & Modular Overview Component Tests', () => {
  let mockFetchNotifications;
  let mockLogout;

  beforeEach(() => {
    vi.clearAllMocks();

    mockFetchNotifications = vi.fn();
    mockLogout = vi.fn();

    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: mockUser,
      isLoading: false,
      isAuthenticated: true,
      logout: mockLogout
    });

    vi.spyOn(NotificationContextModule, 'useNotifications').mockReturnValue({
      notifications: mockNotifications,
      unreadCount: 1,
      fetchNotifications: mockFetchNotifications
    });

    vi.spyOn(leadService, 'getMyLeads').mockResolvedValue({
      success: true,
      data: mockLeads
    });

    vi.spyOn(testRideService, 'getMyTestRides').mockResolvedValue({
      success: true,
      data: mockTestRides
    });

    vi.spyOn(favoriteService, 'getMyFavorites').mockResolvedValue({
      success: true,
      data: mockFavorites
    });

    vi.spyOn(reviewService, 'getMyReviews').mockResolvedValue({
      success: true,
      data: mockReviews
    });

    vi.spyOn(offerService, 'getOffers').mockResolvedValue({
      success: true,
      data: mockOffers
    });
  });

  const renderDashboard = (initialEntry = '/dashboard') => {
    return render(
      <MemoryRouter initialEntries={[initialEntry]}>
        <DashboardPage />
      </MemoryRouter>
    );
  };

  it('renders auth loading state while session authentication is resolving', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: null,
      isLoading: true,
      isAuthenticated: false,
      logout: mockLogout
    });

    renderDashboard();

    expect(screen.getByRole('status', { name: /authenticating customer session/i })).toBeInTheDocument();
  });

  it('aggregates customer activity across all services and renders welcome header', async () => {
    renderDashboard();

    expect(await screen.findByRole('heading', { level: 1, name: /welcome back, john/i })).toBeInTheDocument();
    expect(screen.getByText('HERO SHOWROOM HUB')).toBeInTheDocument();
    expect(screen.getByText('CUSTOMER')).toBeInTheDocument();

    expect(leadService.getMyLeads).toHaveBeenCalledTimes(1);
    expect(testRideService.getMyTestRides).toHaveBeenCalledTimes(1);
    expect(favoriteService.getMyFavorites).toHaveBeenCalledTimes(1);
    expect(reviewService.getMyReviews).toHaveBeenCalledTimes(1);
    expect(offerService.getOffers).toHaveBeenCalledWith({ active: 'true' });
    expect(mockFetchNotifications).toHaveBeenCalledTimes(1);
  });

  it('renders all 6 overview summary metric cards with accurate activity counts', async () => {
    renderDashboard();

    expect(await screen.findByRole('heading', { level: 2, name: /activity overview/i })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'My Leads' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Test Rides' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Live Offers' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Wishlist' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'My Reviews' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Notifications' })).toBeInTheDocument();

    expect(screen.getByText('1 Active')).toBeInTheDocument();
    expect(screen.getByText('1 Scheduled')).toBeInTheDocument();
    expect(screen.getByText('1 Live')).toBeInTheDocument();
    expect(screen.getByText('1 Saved')).toBeInTheDocument();
    expect(screen.getByText('1 Given')).toBeInTheDocument();
  });

  it('renders key activity highlights: test ride preview, enquiry preview, and featured offer', async () => {
    renderDashboard();

    expect(await screen.findByRole('heading', { level: 2, name: /key activity highlights/i })).toBeInTheDocument();

    expect(screen.getByText(/upcoming test ride/i)).toBeInTheDocument();
    expect(screen.getByText('Hero Mavrick 440')).toBeInTheDocument();

    expect(screen.getByText(/recent enquiry/i)).toBeInTheDocument();
    expect(screen.getByText('Hero Karizma XMR')).toBeInTheDocument();

    expect(screen.getByText(/featured campaign/i)).toBeInTheDocument();
    expect(screen.getByText('Festive Season Benefits')).toBeInTheDocument();
    expect(screen.getByText(/benefits up to ₹7,500/i)).toBeInTheDocument();
  });

  it('renders zero activity empty state when customer has no history or bookings', async () => {
    vi.spyOn(leadService, 'getMyLeads').mockResolvedValue({ success: true, data: [] });
    vi.spyOn(testRideService, 'getMyTestRides').mockResolvedValue({ success: true, data: [] });
    vi.spyOn(favoriteService, 'getMyFavorites').mockResolvedValue({ success: true, data: [] });
    vi.spyOn(reviewService, 'getMyReviews').mockResolvedValue({ success: true, data: [] });
    vi.spyOn(offerService, 'getOffers').mockResolvedValue({ success: true, data: [] });
    vi.spyOn(NotificationContextModule, 'useNotifications').mockReturnValue({
      notifications: [],
      unreadCount: 0,
      fetchNotifications: mockFetchNotifications
    });

    renderDashboard();

    expect(await screen.findByText(/your motorcycle activity hub is ready/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /explore flagship motorcycles/i })).toBeInTheDocument();
  });

  it('switches between all 8 tabs correctly via tab navigation bar', async () => {
    renderDashboard();

    await screen.findByRole('heading', { level: 1, name: /welcome back, john/i });

    // 1. Leads tab
    const leadsTab = screen.getByRole('tab', { name: /my leads/i });
    fireEvent.click(leadsTab);
    expect(await screen.findByRole('heading', { level: 2, name: /dealership enquiries & quotes/i })).toBeInTheDocument();

    // 2. Test Rides tab
    const ridesTab = screen.getByRole('tab', { name: /test rides/i });
    fireEvent.click(ridesTab);
    expect(await screen.findByRole('heading', { level: 2, name: /test ride appointments/i })).toBeInTheDocument();

    // 3. Offers tab
    const offersTab = screen.getByRole('tab', { name: /offers/i });
    fireEvent.click(offersTab);
    expect(await screen.findByRole('heading', { level: 2, name: /promotional offers & schemes/i })).toBeInTheDocument();

    // 4. Favorites tab
    const favsTab = screen.getByRole('tab', { name: /favorites/i });
    fireEvent.click(favsTab);
    expect(await screen.findByRole('heading', { level: 2, name: /saved wishlist/i })).toBeInTheDocument();

    // 5. Reviews tab
    const reviewsTab = screen.getByRole('tab', { name: /my reviews/i });
    fireEvent.click(reviewsTab);
    expect(await screen.findByRole('heading', { level: 2, name: /my showroom reviews/i })).toBeInTheDocument();

    // 6. Notifications tab
    const notifsTab = screen.getByRole('tab', { name: /notifications/i });
    fireEvent.click(notifsTab);
    expect(await screen.findByRole('heading', { level: 2, name: /customer notifications & alerts/i })).toBeInTheDocument();

    // 7. Profile tab
    const profileTab = screen.getByRole('tab', { name: /profile \/ account/i });
    fireEvent.click(profileTab);
    expect(await screen.findByRole('heading', { level: 2, name: /account credentials & profile/i })).toBeInTheDocument();

    // 8. Return to Overview tab
    const overviewTab = screen.getByRole('tab', { name: /overview/i });
    fireEvent.click(overviewTab);
    expect(await screen.findByRole('heading', { level: 2, name: /activity overview/i })).toBeInTheDocument();
  });

  it('switches tab when an overview summary card is clicked', async () => {
    renderDashboard();

    await screen.findByRole('heading', { level: 2, name: /activity overview/i });

    const leadsCard = screen.getByRole('heading', { level: 3, name: 'My Leads' }).closest('div');
    fireEvent.click(leadsCard);

    expect(await screen.findByRole('heading', { level: 2, name: /dealership enquiries & quotes/i })).toBeInTheDocument();
  });

  it('initializes active tab directly from URL search parameter (?tab=offers)', async () => {
    renderDashboard('/dashboard?tab=offers');

    expect(await screen.findByRole('heading', { level: 2, name: /promotional offers & schemes/i })).toBeInTheDocument();
  });

  it('renders error state and retries fetching when activity request fails', async () => {
    vi.spyOn(leadService, 'getMyLeads').mockRejectedValueOnce(new Error('Network connectivity issue'));

    renderDashboard();

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/network connectivity issue/i)).toBeInTheDocument();

    const retryBtn = screen.getByRole('button', { name: /retry/i });
    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(leadService.getMyLeads).toHaveBeenCalledTimes(2);
    });
  });

  it('refreshes hub data when header Refresh Hub button is clicked', async () => {
    renderDashboard();

    await screen.findByRole('heading', { level: 1, name: /welcome back, john/i });

    const refreshBtn = screen.getByRole('button', { name: /refresh dashboard data/i });
    fireEvent.click(refreshBtn);

    await waitFor(() => {
      expect(leadService.getMyLeads).toHaveBeenCalledTimes(2);
      expect(mockFetchNotifications).toHaveBeenCalledTimes(2);
    });
  });

  it('renders quick discovery tools with links to catalog, showrooms, comparison, and offers', async () => {
    renderDashboard();

    expect(await screen.findByRole('heading', { level: 2, name: /quick discovery tools/i })).toBeInTheDocument();
    expect(screen.getByText('Explore Bikes')).toBeInTheDocument();
    expect(screen.getByText('Find Showrooms')).toBeInTheDocument();
    expect(screen.getByText('Compare Models')).toBeInTheDocument();
    expect(screen.getByText('Promotional Offers')).toBeInTheDocument();
  });
});
