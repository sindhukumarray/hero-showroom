import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import * as brandServiceModule from '../services/brandService';
import * as cityServiceModule from '../services/cityService';
import * as bikeServiceModule from '../services/bikeService';
import * as showroomServiceModule from '../services/showroomService';
import * as offerServiceModule from '../services/offerService';

const mockBrands = [
  { _id: 'b-1', name: 'Hero Premia', originCountry: 'India', description: 'Premium flagship motorcycle division.' },
  { _id: 'b-2', name: 'Vida Electric', originCountry: 'India', description: 'Next-generation connected EV mobility.' }
];

const mockCities = [
  { _id: 'c-1', name: 'New Delhi', state: 'Delhi', tier: 'Tier 1' },
  { _id: 'c-2', name: 'Bengaluru', state: 'Karnataka', tier: 'Tier 1' }
];

const mockBikes = [
  {
    _id: 'bike-1',
    name: 'Karizma XMR 210',
    slug: 'karizma-xmr-210',
    category: 'Sport',
    fuelType: 'Petrol',
    priceRange: { minPrice: 179900, maxPrice: 199900 },
    engine: { displacementCc: 210 },
    brand: { name: 'Hero Premia' },
    isActive: true
  },
  {
    _id: 'bike-2',
    name: 'Vida V1 Pro',
    slug: 'vida-v1-pro',
    category: 'Electric',
    fuelType: 'Electric',
    priceRange: { minPrice: 145000, maxPrice: 159000 },
    engine: { displacementCc: 0 },
    brand: { name: 'Vida Electric' },
    isActive: true
  }
];

const mockShowrooms = [
  {
    _id: 's-1',
    name: 'Hero Premia Connaught Place',
    slug: 'hero-premia-connaught-place',
    brand: { name: 'Hero Premia' },
    city: { name: 'New Delhi' },
    address: { fullAddress: '12 Barakhamba Road, Connaught Place, New Delhi' },
    rating: { average: 4.8 },
    showroomType: 'Premia Flagship'
  }
];

const mockOffers = [
  {
    _id: 'off-1',
    title: 'Monsoon Zero Down Payment',
    slug: 'monsoon-zero-down-payment',
    offerType: 'financing',
    description: 'Drive home your preferred Hero motorcycle with zero processing fee and zero down payment.'
  }
];

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

describe('HomePage Component Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();

    vi.spyOn(brandServiceModule, 'getBrands').mockResolvedValue({
      success: true,
      data: mockBrands
    });

    vi.spyOn(cityServiceModule, 'getCities').mockResolvedValue({
      success: true,
      data: mockCities
    });

    vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes
    });

    vi.spyOn(showroomServiceModule, 'getShowrooms').mockResolvedValue({
      success: true,
      data: mockShowrooms
    });

    vi.spyOn(offerServiceModule, 'getOffers').mockResolvedValue({
      success: true,
      data: mockOffers
    });
  });

  const renderHomePage = () => {
    return render(
      <MemoryRouter>
        <AuthProvider>
          <CompareProvider>
            <HomePage />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('renders all foundation sections and titles', async () => {
    renderHomePage();

    // Check Section Titles
    expect(screen.getByRole('button', { name: /Search Directory/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Official Brand Divisions' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Popular Dealer Cities' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Featured Motorcycles' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Built for the Discerning Rider' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Ready to Experience Official Dealership Excellence?' })).toBeInTheDocument();

    // Check entities loaded
    await waitFor(() => {
      expect(screen.getAllByText('Hero Premia').length).toBeGreaterThan(0);
      expect(screen.getAllByText('New Delhi').length).toBeGreaterThan(0);
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
      expect(screen.getByText('Hero Premia Connaught Place')).toBeInTheDocument();
    });
  });

  it('submits search query and navigates to correct category endpoint', async () => {
    renderHomePage();

    const searchInput = screen.getByPlaceholderText(/models, cities, or authorized dealer showrooms/i);
    fireEvent.change(searchInput, { target: { value: 'Karizma' } });

    const submitBtn = screen.getByRole('button', { name: /Search Directory/i });
    fireEvent.click(submitBtn);

    expect(mockNavigate).toHaveBeenCalledWith('/bikes?search=Karizma');
  });

  it('handles category tabs and directs search to showrooms for showroom categories', async () => {
    renderHomePage();

    const showroomsTab = screen.getByRole('button', { name: 'Showrooms' });
    fireEvent.click(showroomsTab);

    const searchInput = screen.getByPlaceholderText(/showrooms\.\.\./i);
    fireEvent.change(searchInput, { target: { value: 'Premia' } });

    const submitBtn = screen.getByRole('button', { name: /Search Directory/i });
    fireEvent.click(submitBtn);

    expect(mockNavigate).toHaveBeenCalledWith('/showrooms?search=Premia');
  });

  it('clicks popular search chips and navigates to bike catalogue', async () => {
    renderHomePage();

    const chip = screen.getByRole('button', { name: 'Splendor' });
    fireEvent.click(chip);

    expect(mockNavigate).toHaveBeenCalledWith('/bikes?search=Splendor');
  });

  it('renders promotional offers section when offers are present', async () => {
    renderHomePage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: 'Exclusive Offers & Benefits' })).toBeInTheDocument();
      expect(screen.getByText('Monsoon Zero Down Payment')).toBeInTheDocument();
    });
  });

  it('handles independent error state gracefully when brands fail', async () => {
    vi.spyOn(brandServiceModule, 'getBrands').mockRejectedValue(new Error('Brands unavailable'));
    renderHomePage();

    await waitFor(() => {
      expect(screen.getByText(/Brands currently loading in background/i)).toBeInTheDocument();
    });

    // Cities and bikes should still render normally
    await waitFor(() => {
      expect(screen.getAllByText('New Delhi').length).toBeGreaterThan(0);
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    });
  });

  it('short-circuits and ignores late-settling promises across all 5 services after unmount', async () => {
    let resolveBrands, resolveCities, resolveBikes, rejectShowrooms, rejectOffers;
    const brandsPromise = new Promise((res) => { resolveBrands = res; });
    const citiesPromise = new Promise((res) => { resolveCities = res; });
    const bikesPromise = new Promise((res) => { resolveBikes = res; });
    const showroomsPromise = new Promise((_, rej) => { rejectShowrooms = rej; });
    const offersPromise = new Promise((_, rej) => { rejectOffers = rej; });

    vi.spyOn(brandServiceModule, 'getBrands').mockReturnValue(brandsPromise);
    vi.spyOn(cityServiceModule, 'getCities').mockReturnValue(citiesPromise);
    vi.spyOn(bikeServiceModule, 'getBikes').mockReturnValue(bikesPromise);
    vi.spyOn(showroomServiceModule, 'getShowrooms').mockReturnValue(showroomsPromise);
    vi.spyOn(offerServiceModule, 'getOffers').mockReturnValue(offersPromise);

    const lateBikesData = [...mockBikes];
    const bikeFilterSpy = vi.spyOn(lateBikesData, 'filter');

    const { unmount } = renderHomePage();

    // Unmount while all five requests are in flight
    unmount();

    // Settle all 5 deferred promises (mix of resolves and rejections) after unmount
    await act(async () => {
      resolveBrands({ success: true, data: mockBrands });
      resolveCities({ success: true, data: mockCities });
      resolveBikes({ success: true, data: lateBikesData });
      rejectShowrooms(new Error('Late showroom error'));
      rejectOffers(new Error('Late offer error'));
    });

    // Verify cleanup prevented post-unmount response processing before state updates
    expect(bikeFilterSpy).not.toHaveBeenCalled();
  });

  it('handles React StrictMode effect replay across all 5 services without stale overwrites', async () => {
    const createStrictModePair = () => {
      let calls = 0;
      let resolveFirst, resolveSecond;
      const firstPromise = new Promise((res) => { resolveFirst = res; });
      const secondPromise = new Promise((res) => { resolveSecond = res; });
      const impl = () => {
        calls++;
        return calls === 1 ? firstPromise : secondPromise;
      };
      return {
        getCalls: () => calls,
        resolveFirst: (val) => resolveFirst(val),
        resolveSecond: (val) => resolveSecond(val),
        impl
      };
    };

    const brandsPair = createStrictModePair();
    const citiesPair = createStrictModePair();
    const bikesPair = createStrictModePair();
    const showroomsPair = createStrictModePair();
    const offersPair = createStrictModePair();

    vi.spyOn(brandServiceModule, 'getBrands').mockImplementation(brandsPair.impl);
    vi.spyOn(cityServiceModule, 'getCities').mockImplementation(citiesPair.impl);
    vi.spyOn(bikeServiceModule, 'getBikes').mockImplementation(bikesPair.impl);
    vi.spyOn(showroomServiceModule, 'getShowrooms').mockImplementation(showroomsPair.impl);
    vi.spyOn(offerServiceModule, 'getOffers').mockImplementation(offersPair.impl);

    render(
      <React.StrictMode>
        <MemoryRouter>
          <AuthProvider>
            <CompareProvider>
              <HomePage />
            </CompareProvider>
          </AuthProvider>
        </MemoryRouter>
      </React.StrictMode>
    );

    // StrictMode executes mount -> cleanup -> remount for all 5 services
    expect(brandsPair.getCalls()).toBeGreaterThanOrEqual(2);
    expect(citiesPair.getCalls()).toBeGreaterThanOrEqual(2);
    expect(bikesPair.getCalls()).toBeGreaterThanOrEqual(2);
    expect(showroomsPair.getCalls()).toBeGreaterThanOrEqual(2);
    expect(offersPair.getCalls()).toBeGreaterThanOrEqual(2);

    // Resolve all 5 second-mount requests FIRST with fresh data
    await act(async () => {
      brandsPair.resolveSecond({
        success: true,
        data: [{ _id: 'b-fresh', name: 'Fresh Brand Division', originCountry: 'India' }]
      });
      citiesPair.resolveSecond({
        success: true,
        data: [{ _id: 'c-fresh', name: 'Fresh Pune City', state: 'Maharashtra', tier: 'Tier 1' }]
      });
      bikesPair.resolveSecond({
        success: true,
        data: [{
          ...mockBikes[0],
          _id: 'bike-fresh',
          name: 'Fresh Xpulse 400',
          slug: 'fresh-xpulse-400',
          brand: { name: 'Fresh Brand Division' }
        }]
      });
      showroomsPair.resolveSecond({
        success: true,
        data: [{
          ...mockShowrooms[0],
          _id: 's-fresh',
          name: 'Fresh Flagship Hub',
          slug: 'fresh-flagship-hub',
          brand: { name: 'Fresh Brand Division' },
          city: { name: 'Fresh Pune City' }
        }]
      });
      offersPair.resolveSecond({
        success: true,
        data: [{
          ...mockOffers[0],
          _id: 'off-fresh',
          title: 'Fresh Monsoon Offer',
          slug: 'fresh-monsoon-offer'
        }]
      });
    });

    await waitFor(() => {
      expect(screen.getAllByText('Fresh Brand Division').length).toBeGreaterThan(0);
      expect(screen.getAllByText('Fresh Pune City').length).toBeGreaterThan(0);
      expect(screen.getByText('Fresh Xpulse 400')).toBeInTheDocument();
      expect(screen.getByText('Fresh Flagship Hub')).toBeInTheDocument();
      expect(screen.getByText('Fresh Monsoon Offer')).toBeInTheDocument();
    });

    // Resolve all 5 first-mount (stale) requests SECOND
    await act(async () => {
      brandsPair.resolveFirst({
        success: true,
        data: [{ _id: 'b-stale', name: 'Stale Brand Division', originCountry: 'India' }]
      });
      citiesPair.resolveFirst({
        success: true,
        data: [{ _id: 'c-stale', name: 'Stale Ghost City', state: 'Nowhere', tier: 'Tier 2' }]
      });
      bikesPair.resolveFirst({
        success: true,
        data: [{
          ...mockBikes[0],
          _id: 'bike-stale',
          name: 'Stale Legacy 100',
          slug: 'stale-legacy-100',
          brand: { name: 'Stale Brand Division' }
        }]
      });
      showroomsPair.resolveFirst({
        success: true,
        data: [{
          ...mockShowrooms[0],
          _id: 's-stale',
          name: 'Stale Legacy Showroom',
          slug: 'stale-legacy-showroom',
          brand: { name: 'Stale Brand Division' },
          city: { name: 'Stale Ghost City' }
        }]
      });
      offersPair.resolveFirst({
        success: true,
        data: [{
          ...mockOffers[0],
          _id: 'off-stale',
          title: 'Stale Expired Offer',
          slug: 'stale-expired-offer'
        }]
      });
    });

    // Fresh data must remain and zero stale entries may appear
    expect(screen.getAllByText('Fresh Brand Division').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Fresh Pune City').length).toBeGreaterThan(0);
    expect(screen.getByText('Fresh Xpulse 400')).toBeInTheDocument();
    expect(screen.getByText('Fresh Flagship Hub')).toBeInTheDocument();
    expect(screen.getByText('Fresh Monsoon Offer')).toBeInTheDocument();

    expect(screen.queryByText('Stale Brand Division')).not.toBeInTheDocument();
    expect(screen.queryByText('Stale Ghost City')).not.toBeInTheDocument();
    expect(screen.queryByText('Stale Legacy 100')).not.toBeInTheDocument();
    expect(screen.queryByText('Stale Legacy Showroom')).not.toBeInTheDocument();
    expect(screen.queryByText('Stale Expired Offer')).not.toBeInTheDocument();
  });

  it('prevents stale first-mount rejections in React StrictMode from triggering error states over fresh data', async () => {
    const createDeferred = () => {
      let calls = 0;
      let resolveFirst, rejectFirst, resolveSecond;
      const firstPromise = new Promise((res, rej) => { resolveFirst = res; rejectFirst = rej; });
      const secondPromise = new Promise((res) => { resolveSecond = res; });
      return {
        impl: () => {
          calls++;
          return calls === 1 ? firstPromise : secondPromise;
        },
        resolveFirst,
        rejectFirst,
        resolveSecond
      };
    };

    const brandsPair = createDeferred();
    const citiesPair = createDeferred();
    const bikesPair = createDeferred();
    const showroomsPair = createDeferred();
    const offersPair = createDeferred();

    vi.spyOn(brandServiceModule, 'getBrands').mockImplementation(brandsPair.impl);
    vi.spyOn(cityServiceModule, 'getCities').mockImplementation(citiesPair.impl);
    vi.spyOn(bikeServiceModule, 'getBikes').mockImplementation(bikesPair.impl);
    vi.spyOn(showroomServiceModule, 'getShowrooms').mockImplementation(showroomsPair.impl);
    vi.spyOn(offerServiceModule, 'getOffers').mockImplementation(offersPair.impl);

    render(
      <React.StrictMode>
        <MemoryRouter>
          <AuthProvider>
            <CompareProvider>
              <HomePage />
            </CompareProvider>
          </AuthProvider>
        </MemoryRouter>
      </React.StrictMode>
    );

    // Resolve fresh second-mount data first
    await act(async () => {
      brandsPair.resolveSecond({ success: true, data: mockBrands });
      citiesPair.resolveSecond({ success: true, data: mockCities });
      bikesPair.resolveSecond({ success: true, data: mockBikes });
      showroomsPair.resolveSecond({ success: true, data: mockShowrooms });
      offersPair.resolveSecond({ success: true, data: mockOffers });
    });

    await waitFor(() => {
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
      expect(screen.getByText('Monsoon Zero Down Payment')).toBeInTheDocument();
    });

    // Reject stale first-mount requests after fresh data succeeded
    await act(async () => {
      brandsPair.rejectFirst(new Error('Stale brands failure'));
      citiesPair.rejectFirst(new Error('Stale cities failure'));
      bikesPair.rejectFirst(new Error('Stale bikes failure'));
      showroomsPair.rejectFirst(new Error('Stale showrooms failure'));
      offersPair.rejectFirst(new Error('Stale offers failure'));
    });

    // Fresh data must remain intact and no error fallback banners may appear
    expect(screen.getAllByText('Hero Premia').length).toBeGreaterThan(0);
    expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Monsoon Zero Down Payment')).toBeInTheDocument();

    expect(screen.queryByText(/Brands currently loading in background/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Cities directory currently loading in background/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Motorcycle catalogue loading in background/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Showroom directory loading in background/i)).not.toBeInTheDocument();
  });
});
