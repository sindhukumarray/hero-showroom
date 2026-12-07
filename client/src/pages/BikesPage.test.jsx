import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BikesPage from './BikesPage';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import * as bikeServiceModule from '../services/bikeService';
import * as brandServiceModule from '../services/brandService';

const mockBikes = [
  {
    _id: 'bike-101',
    name: 'Karizma XMR 210',
    slug: 'karizma-xmr-210',
    category: 'Sport',
    tagline: 'Born for the track',
    brand: { _id: 'brand-1', name: 'Hero Premia' },
    engine: { displacementCc: 210, maxPower: '25.5 PS' },
    mileage: { estimatedKmpl: 35 },
    priceRange: { minPrice: 179900, maxPrice: 199900 },
    fuelType: 'Petrol',
    isActive: true
  },
  {
    _id: 'bike-102',
    name: 'Xpulse 200 4V',
    slug: 'xpulse-200-4v',
    category: 'Adventure',
    tagline: 'Make new tracks',
    brand: { _id: 'brand-2', name: 'Hero Motocorp' },
    engine: { displacementCc: 199.6, maxPower: '19.1 PS' },
    mileage: { estimatedKmpl: 40 },
    priceRange: { minPrice: 145000, maxPrice: 155000 },
    fuelType: 'Petrol',
    isActive: true
  }
];

const mockBrands = [
  { _id: 'brand-1', name: 'Hero Premia' },
  { _id: 'brand-2', name: 'Hero Motocorp' }
];

describe('BikesPage Production Component Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();

    vi.spyOn(brandServiceModule, 'getBrands').mockResolvedValue({
      success: true,
      data: mockBrands
    });
  });

  const renderBikesPage = (initialEntry = '/bikes') => {
    return render(
      <MemoryRouter initialEntries={[initialEntry]}>
        <AuthProvider>
          <CompareProvider>
            <BikesPage />
          </CompareProvider>
        </AuthProvider>
      </MemoryRouter>
    );
  };

  it('renders loading skeleton while catalogue is loading', () => {
    // Return pending promise
    vi.spyOn(bikeServiceModule, 'getBikes').mockImplementation(() => new Promise(() => {}));

    renderBikesPage();

    expect(screen.getByRole('heading', { name: /flagship motorcycle catalogue/i })).toBeInTheDocument();
    expect(screen.getByRole('status', { name: /loading content/i })).toBeInTheDocument();
  });

  it('renders bike catalogue cards with details and specs', async () => {
    vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: 2, pages: 1 }
    });

    renderBikesPage();

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Xpulse 200 4V')).toBeInTheDocument();
    expect(screen.getByText('Born for the track')).toBeInTheDocument();
    expect(screen.getByText('210 cc')).toBeInTheDocument();
    expect(screen.getByText('35 kmpl')).toBeInTheDocument();
    expect(screen.getAllByText('Hero Premia').length).toBeGreaterThanOrEqual(1);
  });

  it('renders empty state when no motorcycles match search criteria', async () => {
    vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: [],
      meta: { page: 1, limit: 12, total: 0, pages: 1 }
    });

    renderBikesPage();

    expect(await screen.findByText('No motorcycles match your criteria')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /clear all filters/i })).toBeInTheDocument();
  });

  it('renders error state when bike service API fails and allows retry', async () => {
    const getBikesSpy = vi
      .spyOn(bikeServiceModule, 'getBikes')
      .mockRejectedValueOnce(new Error('Network connectivity failure'))
      .mockResolvedValueOnce({
        success: true,
        data: mockBikes,
        meta: { page: 1, limit: 12, total: 2, pages: 1 }
      });

    renderBikesPage();

    expect(await screen.findByText('Could Not Load Catalogue')).toBeInTheDocument();
    expect(screen.getByText('Network connectivity failure')).toBeInTheDocument();

    const retryBtn = screen.getByRole('button', { name: /retry catalogue/i });
    fireEvent.click(retryBtn);

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(getBikesSpy).toHaveBeenCalledTimes(2);
  });

  it('filters catalogue by search term submission', async () => {
    const getBikesSpy = vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: [mockBikes[0]],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    renderBikesPage();

    const searchInput = screen.getByPlaceholderText(/search by bike model name/i);
    fireEvent.change(searchInput, { target: { value: 'Karizma' } });

    const searchBtn = screen.getByRole('button', { name: /^search$/i });
    fireEvent.click(searchBtn);

    await waitFor(() => {
      expect(getBikesSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          search: 'Karizma'
        })
      );
    });
  });

  it('filters catalogue when category chip is clicked', async () => {
    const getBikesSpy = vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: [mockBikes[0]],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    renderBikesPage();

    const sportChip = screen.getByRole('button', { name: 'Sport' });
    fireEvent.click(sportChip);

    await waitFor(() => {
      expect(getBikesSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          category: 'Sport'
        })
      );
    });
  });

  it('renders pagination controls and navigates to next page', async () => {
    const getBikesSpy = vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: 24, pages: 2 }
    });

    renderBikesPage();

    const pageIndicators = await screen.findAllByText('Page 1 of 2');
    expect(pageIndicators.length).toBeGreaterThanOrEqual(1);

    const nextBtn = screen.getByRole('button', { name: /next/i });
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);

    await waitFor(() => {
      expect(getBikesSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          page: 2
        })
      );
    });
  });

  it('supports compare interaction from bike catalogue card', async () => {
    vi.spyOn(bikeServiceModule, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: 2, pages: 1 }
    });

    renderBikesPage();

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();

    // Find Compare button for Karizma
    const compareBtn = screen.getByRole('button', {
      name: /add karizma xmr 210 to comparison/i
    });
    expect(compareBtn).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getAllByText('Add to Compare').length).toBeGreaterThanOrEqual(1);

    // Click to add to comparison
    fireEvent.click(compareBtn);

    // Verify button state transitions to selected / "In Compare"
    await waitFor(() => {
      expect(
        screen.getByRole('button', {
          name: /remove karizma xmr 210 from comparison/i
        })
      ).toBeInTheDocument();
      expect(screen.getByText('In Compare')).toBeInTheDocument();
    });

    // Click again to remove from comparison
    const activeCompareBtn = screen.getByRole('button', {
      name: /remove karizma xmr 210 from comparison/i
    });
    fireEvent.click(activeCompareBtn);

    await waitFor(() => {
      expect(
        screen.getByRole('button', {
          name: /add karizma xmr 210 to comparison/i
        })
      ).toBeInTheDocument();
    });
  });

  it('prevents stale filter responses from overwriting newer filter results (out-of-order resolution)', async () => {
    const createDeferred = () => {
      let resolve;
      let reject;
      const promise = new Promise((res, rej) => {
        resolve = res;
        reject = rej;
      });
      return { promise, resolve, reject };
    };

    const initialDeferred = createDeferred();
    const sportDeferred = createDeferred();

    vi.spyOn(bikeServiceModule, 'getBikes')
      .mockReturnValueOnce(initialDeferred.promise)
      .mockReturnValueOnce(sportDeferred.promise);

    renderBikesPage();

    // Before initial completes, user selects Sport filter
    fireEvent.click(screen.getByRole('button', { name: 'Sport' }));

    // Newer request (Sport) resolves first
    sportDeferred.resolve({
      success: true,
      data: [mockBikes[0]],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.queryByText('Splendor Plus XTEC')).not.toBeInTheDocument();

    // Stale initial request resolves later with Splendor Plus -> must NOT overwrite Sport results
    initialDeferred.resolve({
      success: true,
      data: [mockBikes[1]],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    await waitFor(() => {
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
      expect(screen.queryByText('Splendor Plus XTEC')).not.toBeInTheDocument();
    });
  });

  it('safely ignores pending requests after unmount without corrupting state', async () => {
    const createDeferred = () => {
      let resolve;
      const promise = new Promise((res) => {
        resolve = res;
      });
      return { promise, resolve };
    };

    const deferredBrands = createDeferred();
    const deferredBikes = createDeferred();

    vi.spyOn(brandServiceModule, 'getBrands').mockReturnValueOnce(deferredBrands.promise);
    vi.spyOn(bikeServiceModule, 'getBikes').mockReturnValueOnce(deferredBikes.promise);

    const { unmount } = renderBikesPage();
    unmount();

    deferredBrands.resolve({ success: true, data: mockBrands });
    deferredBikes.resolve({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: 2, pages: 1 }
    });

    await Promise.resolve();
    expect(screen.queryByText('Karizma XMR 210')).not.toBeInTheDocument();
  });
});
