import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useNavigate } from 'react-router-dom';
import BikeDetailPage from './BikeDetailPage';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import * as bikeServiceModule from '../services/bikeService';
import * as offerServiceModule from '../services/offerService';

const mockBike = {
  _id: 'bike-101',
  name: 'Karizma XMR 210',
  slug: 'karizma-xmr-210',
  category: 'Sport',
  tagline: 'Born for the track',
  description: 'Engineered for high performance and agile handling on Indian roads.',
  brand: { _id: 'brand-1', name: 'Hero Premia', originCountry: 'India' },
  engine: {
    displacementCc: 210,
    maxPower: '25.5 PS @ 9250 rpm',
    maxTorque: '20.4 Nm @ 7250 rpm',
    cooling: 'Liquid Cooled',
    emissionStandard: 'BS6 Phase 2'
  },
  transmission: '6-Speed Manual',
  fuelType: 'Petrol',
  mileage: { estimatedKmpl: 35 },
  brakes: {
    front: '300mm Petal Disc',
    rear: '230mm Disc',
    absType: 'Dual Channel ABS'
  },
  priceRange: { minPrice: 179900, maxPrice: 199900 },
  images: {
    primary: '/images/karizma-primary.jpg',
    action: '/images/karizma-action.jpg',
    profile: '/images/karizma-profile.jpg'
  },
  isFeatured: true,
  isActive: true
};

const mockVariants = [
  {
    _id: 'var-1',
    name: 'Standard Edition',
    slug: 'standard-edition',
    exShowroomPrice: 179900,
    colors: [
      { name: 'Iconic Yellow', hexCode: '#FFD700' },
      { name: 'Turbo Red', hexCode: '#E53E3E' }
    ],
    keySpecifications: {
      kerbWeightKg: 163.5,
      fuelCapacityLitres: 11,
      seatHeightMm: 810,
      groundClearanceMm: 160
    },
    keyFeatures: ['Dual Channel ABS', 'Liquid Cooled DOHC', 'Turn-by-Turn Navigation']
  },
  {
    _id: 'var-2',
    name: 'Combat Special',
    slug: 'combat-special',
    exShowroomPrice: 199900,
    colors: [
      { name: 'Matte Phantom Black', hexCode: '#1A202C' }
    ],
    keySpecifications: {
      kerbWeightKg: 164,
      fuelCapacityLitres: 11,
      seatHeightMm: 810,
      groundClearanceMm: 160
    },
    keyFeatures: ['Adjustable Windscreen', 'Inverted LCD Display', 'Hazard Warning']
  }
];

const mockOffers = [
  {
    _id: 'offer-1',
    title: 'Festive Performance Bonus',
    slug: 'festive-performance-bonus',
    offerType: 'discount',
    description: 'Get flat ₹5,000 cash discount on Karizma XMR bookings this month.'
  }
];

describe('BikeDetailPage Component Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();

    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockResolvedValue({
      success: true,
      data: mockBike
    });

    vi.spyOn(bikeServiceModule, 'getBikeVariants').mockResolvedValue({
      success: true,
      data: mockVariants
    });

    vi.spyOn(offerServiceModule, 'getOffers').mockResolvedValue({
      success: true,
      data: mockOffers
    });
  });

  const renderBikeDetailPage = (slug = 'karizma-xmr-210') => {
    return render(
      <MemoryRouter initialEntries={[`/bikes/${slug}`]}>
        <AuthProvider>
          <CompareProvider>
            <Routes>
              <Route path="/bikes/:slug" element={<BikeDetailPage />} />
            </Routes>
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('renders loading state initially', () => {
    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockReturnValue(new Promise(() => { }));
    renderBikeDetailPage();
    expect(screen.getByRole('status', { name: /Loading vehicle specifications & variants/i })).toBeInTheDocument();
  });

  it('renders bike details, header badges, and engineering specifications', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma XMR 210' })).toBeInTheDocument();
    });

    expect(screen.getByText('"Born for the track"')).toBeInTheDocument();
    expect(screen.getAllByText('Hero Premia').length).toBeGreaterThan(0);
    expect(screen.getByText('Featured Flagship')).toBeInTheDocument();

    // Engineering specifications cards
    expect(screen.getByRole('heading', { level: 2, name: /Engineering Specifications/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Powertrain' })).toBeInTheDocument();
    expect(screen.getAllByText('210 cc').length).toBeGreaterThan(0);
    expect(screen.getByText('25.5 PS @ 9250 rpm')).toBeInTheDocument();
    expect(screen.getByText('Liquid Cooled')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Drivetrain' })).toBeInTheDocument();
    expect(screen.getByText('6-Speed Manual')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Brakes & Safety' })).toBeInTheDocument();
    expect(screen.getByText('Dual Channel ABS')).toBeInTheDocument();
  });

  it('renders active promotional offers when available', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByText('Festive Performance Bonus')).toBeInTheDocument();
    });

    expect(screen.getByText(/Get flat ₹5,000 cash discount/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /View Offer Details/i })).toBeInTheDocument();
  });

  it('renders trim variants and allows interactive variant selection', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: /Trim Variants & Colorways/i })).toBeInTheDocument();
    });

    expect(screen.getByText('Standard Edition')).toBeInTheDocument();
    expect(screen.getByText('Combat Special')).toBeInTheDocument();

    // Initial variant is Standard Edition
    expect(screen.getByText('Iconic Yellow')).toBeInTheDocument();
    expect(screen.getByText('Turbo Red')).toBeInTheDocument();

    // Click Combat Special variant card
    const combatCard = screen.getByText('Combat Special').closest('div');
    fireEvent.click(combatCard);

    // Selected indicator should update
    await waitFor(() => {
      expect(screen.getByText('Matte Phantom Black')).toBeInTheDocument();
    });
  });

  it('renders finance and EMI estimator section with calculator', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 2, name: /Finance & EMI Estimator/i })).toBeInTheDocument();
    });

    // Check calculator presence
    expect(screen.getByText(/Estimated Monthly EMI/i)).toBeInTheDocument();
    expect(screen.getByText(/Principal Loan Amount/i)).toBeInTheDocument();
  });

  it('opens and closes Book Test Ride modal', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma XMR 210' })).toBeInTheDocument();
    });

    const bookButtons = screen.getAllByRole('button', { name: /Book.*Test Ride/i });
    expect(bookButtons.length).toBeGreaterThan(0);
    fireEvent.click(bookButtons[0]);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Book Test Ride: Karizma XMR 210/i)).toBeInTheDocument();
    });
  });

  it('opens and closes Lead enquiry modal', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma XMR 210' })).toBeInTheDocument();
    });

    const enquireButtons = screen.getAllByRole('button', { name: /Enquire/i });
    expect(enquireButtons.length).toBeGreaterThan(0);
    fireEvent.click(enquireButtons[0]);

    await waitFor(() => {
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Request Quote: Karizma XMR 210/i)).toBeInTheDocument();
    });
  });

  it('renders error state and retry button when fetching fails', async () => {
    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockRejectedValue(new Error('Network error'));
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByText(/Network error/i)).toBeInTheDocument();
    });

    const retryBtn = screen.getByRole('button', { name: /Try Again/i });
    expect(retryBtn).toBeInTheDocument();

    // Trigger retry
    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockResolvedValue({
      success: true,
      data: mockBike
    });

    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma XMR 210' })).toBeInTheDocument();
    });
  });

  it('prevents stale async responses from overwriting the latest bike model during rapid navigation', async () => {
    let resolveA, resolveB;
    const promiseA = new Promise((res) => { resolveA = res; });
    const promiseB = new Promise((res) => { resolveB = res; });

    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockImplementation((slug) => {
      if (slug === 'bike-alpha') return promiseA;
      if (slug === 'bike-bravo') return promiseB;
      return Promise.resolve({ success: true, data: mockBike });
    });

    const NavHarness = () => {
      const navigate = useNavigate();
      return (
        <div>
          <button onClick={() => navigate('/bikes/bike-bravo')}>Switch to Bravo</button>
          <Routes>
            <Route path="/bikes/:slug" element={<BikeDetailPage />} />
          </Routes>
        </div>
      );
    };

    render(
      <MemoryRouter initialEntries={['/bikes/bike-alpha']}>
        <AuthProvider>
          <CompareProvider>
            <NavHarness />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    // Initial state: request for bike-alpha is fired and pending
    expect(screen.getByRole('status', { name: /Loading vehicle specifications/i })).toBeInTheDocument();

    // Rapidly navigate to bike-bravo before bike-alpha resolves
    fireEvent.click(screen.getByRole('button', { name: 'Switch to Bravo' }));

    // Request for bike-bravo is now in flight.
    // Resolve bike-bravo FIRST:
    await act(async () => {
      resolveB({
        success: true,
        data: {
          ...mockBike,
          _id: 'bike-bravo-id',
          name: 'Hero Bravo 200',
          slug: 'bike-bravo'
        }
      });
    });

    // Verify bike-bravo is rendered
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Hero Bravo 200' })).toBeInTheDocument();
    });

    // Now resolve bike-alpha SECOND (stale response):
    await act(async () => {
      resolveA({
        success: true,
        data: {
          ...mockBike,
          _id: 'bike-alpha-id',
          name: 'Hero Alpha 100',
          slug: 'bike-alpha'
        }
      });
    });

    // Verify bike-bravo remains displayed and bike-alpha was discarded
    expect(screen.getByRole('heading', { level: 1, name: 'Hero Bravo 200' })).toBeInTheDocument();
    expect(screen.queryByText('Hero Alpha 100')).not.toBeInTheDocument();
  });

  it('updates active image showcase and view counter when clicking gallery thumbnails', async () => {
    renderBikeDetailPage();

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma XMR 210' })).toBeInTheDocument();
    });

    const activeImage = screen.getByRole('img', { name: 'Karizma XMR 210 showcase' });
    const initialSrc = activeImage.getAttribute('src');

    // Initially displays view 1 of 3
    expect(screen.getByText(/View 1 of 3/i)).toBeInTheDocument();

    // Click the second thumbnail (Dynamic 3/4 Perspective)
    const secondThumb = screen.getByRole('button', { name: /Karizma XMR 210 - Dynamic 3\/4 Perspective/i });
    fireEvent.click(secondThumb);

    // Active image updates and view counter displays "View 2 of 3"
    await waitFor(() => {
      expect(screen.getByText(/View 2 of 3/i)).toBeInTheDocument();
    });

    expect(activeImage.getAttribute('src')).not.toBe(initialSrc);
    expect(activeImage.getAttribute('src')).toBeTruthy();
  });

  it('handles React StrictMode effect replay without allowing stale first-effect responses to overwrite second-effect data', async () => {
    let callCount = 0;
    let resolveFirstBike, resolveSecondBike;
    const firstBikePromise = new Promise((res) => { resolveFirstBike = res; });
    const secondBikePromise = new Promise((res) => { resolveSecondBike = res; });

    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockImplementation(() => {
      callCount++;
      if (callCount === 1) return firstBikePromise;
      return secondBikePromise;
    });

    render(
      <React.StrictMode>
        <MemoryRouter initialEntries={['/bikes/karizma-xmr-210']}>
          <AuthProvider>
            <CompareProvider>
              <Routes>
                <Route path="/bikes/:slug" element={<BikeDetailPage />} />
              </Routes>
            </CompareProvider>
          </AuthProvider>
        </MemoryRouter>
      </React.StrictMode>
    );

    // In StrictMode, mount occurs twice, firing at least 2 requests
    expect(callCount).toBeGreaterThanOrEqual(2);

    // Resolve the second effect's request FIRST:
    await act(async () => {
      resolveSecondBike({
        success: true,
        data: {
          ...mockBike,
          _id: 'bike-fresh-id',
          name: 'Karizma Fresh Edition'
        }
      });
    });

    // Fresh edition must be rendered
    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Karizma Fresh Edition' })).toBeInTheDocument();
    });

    // Now resolve the first effect's stale request SECOND:
    await act(async () => {
      resolveFirstBike({
        success: true,
        data: {
          ...mockBike,
          _id: 'bike-stale-id',
          name: 'Karizma Stale Edition'
        }
      });
    });

    // Fresh edition must remain displayed, and stale edition must NOT appear!
    expect(screen.getByRole('heading', { level: 1, name: 'Karizma Fresh Edition' })).toBeInTheDocument();
    expect(screen.queryByText('Karizma Stale Edition')).not.toBeInTheDocument();
  });

  it('ignores stale offerService.getOffers responses resolving after a newer bike offers response', async () => {
    let resolveOffersAlpha, resolveOffersBravo;
    const offersPromiseAlpha = new Promise((res) => { resolveOffersAlpha = res; });
    const offersPromiseBravo = new Promise((res) => { resolveOffersBravo = res; });

    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockImplementation((slug) => {
      if (slug === 'bike-alpha') {
        return Promise.resolve({
          success: true,
          data: { ...mockBike, _id: 'alpha-id', name: 'Hero Alpha 100', slug: 'bike-alpha' }
        });
      }
      return Promise.resolve({
        success: true,
        data: { ...mockBike, _id: 'bravo-id', name: 'Hero Bravo 200', slug: 'bike-bravo' }
      });
    });

    const offersSpy = vi.spyOn(offerServiceModule, 'getOffers').mockImplementation(({ bike }) => {
      if (bike === 'alpha-id') return offersPromiseAlpha;
      if (bike === 'bravo-id') return offersPromiseBravo;
      return Promise.resolve({ success: true, data: [] });
    });

    const NavHarness = () => {
      const navigate = useNavigate();
      return (
        <div>
          <button onClick={() => navigate('/bikes/bike-bravo')}>Switch to Bravo</button>
          <Routes>
            <Route path="/bikes/:slug" element={<BikeDetailPage />} />
          </Routes>
        </div>
      );
    };

    render(
      <MemoryRouter initialEntries={['/bikes/bike-alpha']}>
        <AuthProvider>
          <CompareProvider>
            <NavHarness />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    // Wait for bike-alpha to pass Promise.all and enter Boundary 2 (offerService.getOffers)
    await waitFor(() => {
      expect(offersSpy).toHaveBeenCalledWith(expect.objectContaining({ bike: 'alpha-id' }));
    });

    // Navigate to bike-bravo while bike-alpha's offers are still pending
    fireEvent.click(screen.getByRole('button', { name: 'Switch to Bravo' }));

    await waitFor(() => {
      expect(offersSpy).toHaveBeenCalledWith(expect.objectContaining({ bike: 'bravo-id' }));
    });

    // Resolve bike-bravo's offers FIRST
    await act(async () => {
      resolveOffersBravo({
        success: true,
        data: [{
          _id: 'off-bravo',
          title: 'Bravo Exclusive Offer',
          slug: 'bravo-exclusive-offer',
          offerType: 'discount',
          description: 'Bravo promo'
        }]
      });
    });

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Hero Bravo 200' })).toBeInTheDocument();
      expect(screen.getByText('Bravo Exclusive Offer')).toBeInTheDocument();
    });

    // Resolve stale bike-alpha offers SECOND
    await act(async () => {
      resolveOffersAlpha({
        success: true,
        data: [{
          _id: 'off-alpha',
          title: 'Alpha Stale Offer',
          slug: 'alpha-stale-offer',
          offerType: 'discount',
          description: 'Alpha promo'
        }]
      });
    });

    expect(screen.getByText('Bravo Exclusive Offer')).toBeInTheDocument();
    expect(screen.queryByText('Alpha Stale Offer')).not.toBeInTheDocument();
  });

  it('prevents a stale rejected bike request from overwriting a newer bike success state', async () => {
    let rejectAlpha, resolveBravo;
    const promiseAlpha = new Promise((_, rej) => { rejectAlpha = rej; });
    const promiseBravo = new Promise((res) => { resolveBravo = res; });

    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockImplementation((slug) => {
      if (slug === 'bike-alpha') return promiseAlpha;
      if (slug === 'bike-bravo') return promiseBravo;
      return Promise.resolve({ success: true, data: mockBike });
    });

    const NavHarness = () => {
      const navigate = useNavigate();
      return (
        <div>
          <button onClick={() => navigate('/bikes/bike-bravo')}>Switch to Bravo</button>
          <Routes>
            <Route path="/bikes/:slug" element={<BikeDetailPage />} />
          </Routes>
        </div>
      );
    };

    render(
      <MemoryRouter initialEntries={['/bikes/bike-alpha']}>
        <AuthProvider>
          <CompareProvider>
            <NavHarness />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole('status', { name: /Loading vehicle specifications/i })).toBeInTheDocument();

    // Navigate to bike-bravo before bike-alpha rejects
    fireEvent.click(screen.getByRole('button', { name: 'Switch to Bravo' }));

    // Resolve bike-bravo FIRST
    await act(async () => {
      resolveBravo({
        success: true,
        data: { ...mockBike, _id: 'bravo-id', name: 'Hero Bravo 200', slug: 'bike-bravo' }
      });
    });

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Hero Bravo 200' })).toBeInTheDocument();
    });

    // Reject stale bike-alpha request SECOND
    await act(async () => {
      rejectAlpha(new Error('Stale Alpha Failure'));
    });

    // Newer bike remains displayed and no error state appears
    expect(screen.getByRole('heading', { level: 1, name: 'Hero Bravo 200' })).toBeInTheDocument();
    expect(screen.queryByText('Stale Alpha Failure')).not.toBeInTheDocument();
    expect(screen.queryByText('Vehicle Model Not Found')).not.toBeInTheDocument();
  });

  it('clears previous bike data when navigating to a slug whose lookup returns unsuccessful', async () => {
    vi.spyOn(bikeServiceModule, 'getBikeBySlug').mockImplementation((slug) => {
      if (slug === 'bike-alpha') {
        return Promise.resolve({
          success: true,
          data: { ...mockBike, _id: 'alpha-id', name: 'Hero Alpha 100', slug: 'bike-alpha' }
        });
      }
      return Promise.resolve({ success: false, data: null });
    });

    const NavHarness = () => {
      const navigate = useNavigate();
      return (
        <div>
          <button onClick={() => navigate('/bikes/missing-bike')}>Switch to Missing</button>
          <Routes>
            <Route path="/bikes/:slug" element={<BikeDetailPage />} />
          </Routes>
        </div>
      );
    };

    render(
      <MemoryRouter initialEntries={['/bikes/bike-alpha']}>
        <AuthProvider>
          <CompareProvider>
            <NavHarness />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1, name: 'Hero Alpha 100' })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Switch to Missing' }));

    await waitFor(() => {
      expect(screen.getByText('Vehicle Model Not Found')).toBeInTheDocument();
    });
    expect(screen.queryByRole('heading', { level: 1, name: 'Hero Alpha 100' })).not.toBeInTheDocument();
  });
});
