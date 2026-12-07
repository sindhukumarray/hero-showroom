import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ComparePage from './ComparePage';
import { CompareProvider, COMPARE_STORAGE_KEY } from '../context/CompareContext';
import * as bikeService from '../services/bikeService';

const makeBike = (id, name, slug, overrides = {}) => ({
  _id: id,
  name,
  slug,
  category: 'Sport',
  fuelType: 'Petrol',
  brand: { _id: 'brand-1', name: 'Hero' },
  priceRange: { min: 150000, max: 185000 },
  engineDisplacement: 210,
  mileage: 35,
  power: '25.5 PS',
  torque: '20.4 Nm',
  transmission: '6-Speed',
  weight: 163.5,
  images: [{ url: `https://example.com/${slug}.jpg`, alt: name }],
  isActive: true,
  ...overrides
});

const bike1 = makeBike('bike-1', 'Karizma XMR 210', 'karizma-xmr-210');
const bike2 = makeBike('bike-2', 'Xtreme 160R 4V', 'xtreme-160r-4v', {
  priceRange: { min: 127000, max: 140000 },
  engineDisplacement: 163,
  mileage: 45
});
const bike3 = makeBike('bike-3', 'Mavrick 440', 'mavrick-440', {
  category: 'Cruiser',
  priceRange: { min: 199000, max: 224000 },
  engineDisplacement: 440,
  mileage: 30
});

const createDeferred = () => {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

const renderComparePage = () => {
  return render(
    <MemoryRouter initialEntries={['/compare']}>
      <CompareProvider>
        <ComparePage />
      </CompareProvider>
    </MemoryRouter>
  );
};

describe('ComparePage Integration & Stability', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('handles 1 saved bike in localStorage after refresh without crashing', async () => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['bike-1']));
    const deferred = createDeferred();
    vi.spyOn(bikeService, 'getBikes').mockReturnValueOnce(deferred.promise);

    renderComparePage();

    // Should display loading skeleton first instead of crashing on undefined bike entries
    expect(screen.getByRole('status', { name: /loading content/i })).toBeInTheDocument();

    deferred.resolve({
      success: true,
      data: [bike1],
      meta: { page: 1, pages: 1, total: 1 }
    });

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText(/1 motorcycle currently selected/i)).toBeInTheDocument();
    expect(screen.getByText(/add at least one more motorcycle to unlock side-by-side comparison/i)).toBeInTheDocument();
  });

  it('renders 2-bike and 3-bike comparisons and persists removals to localStorage', async () => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['bike-1', 'bike-2', 'bike-3']));
    vi.spyOn(bikeService, 'getBikes').mockResolvedValue({
      success: true,
      data: [bike1, bike2, bike3],
      meta: { page: 1, pages: 1, total: 3 }
    });

    renderComparePage();

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Xtreme 160R 4V')).toBeInTheDocument();
    expect(screen.getByText('Mavrick 440')).toBeInTheDocument();

    // Remove the 3rd bike -> drops to 2-bike comparison
    const removeMavrickBtn = screen.getByRole('button', { name: /remove mavrick 440 from comparison/i });
    fireEvent.click(removeMavrickBtn);

    await waitFor(() => {
      expect(screen.queryByText('Mavrick 440')).not.toBeInTheDocument();
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
      expect(screen.getByText('Xtreme 160R 4V')).toBeInTheDocument();
    });

    expect(JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY))).toEqual(['bike-1', 'bike-2']);
  });

  it('prunes missing/deleted bikes when all pages are checked, while preserving >100-item multi-page bikes', async () => {
    // 1 deleted ID + 1 valid bike located on page 2
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['deleted-bike-id', 'bike-page-2']));
    const bikePage2 = makeBike('bike-page-2', 'Xpulse 200 4V', 'xpulse-200-4v');

    const getBikesSpy = vi
      .spyOn(bikeService, 'getBikes')
      .mockResolvedValueOnce({
        success: true,
        data: [bike1, bike2],
        meta: { page: 1, pages: 2, total: 105 }
      })
      .mockResolvedValueOnce({
        success: true,
        data: [bikePage2],
        meta: { page: 2, pages: 2, total: 105 }
      });

    renderComparePage();

    expect(await screen.findByText('Xpulse 200 4V')).toBeInTheDocument();
    expect(getBikesSpy).toHaveBeenCalledTimes(2);
    expect(getBikesSpy).toHaveBeenNthCalledWith(1, { limit: 100, page: 1, isActive: 'true' });
    expect(getBikesSpy).toHaveBeenNthCalledWith(2, { limit: 100, page: 2, isActive: 'true' });

    // Only missing deleted-bike-id should be pruned; page-2 bike stays persisted
    await waitFor(() => {
      expect(JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY))).toEqual(['bike-page-2']);
    });
  });

  it('retries comparison load cleanly without passing MouseEvent to getBikes/loadCompareBikes', async () => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['bike-1', 'bike-2']));
    const getBikesSpy = vi
      .spyOn(bikeService, 'getBikes')
      .mockRejectedValueOnce(new Error('Temporary network outage'))
      .mockResolvedValueOnce({
        success: true,
        data: [bike1, bike2],
        meta: { page: 1, pages: 1, total: 2 }
      });

    renderComparePage();

    expect(await screen.findByText(/comparison data unavailable/i)).toBeInTheDocument();
    expect(screen.getByText(/temporary network outage/i)).toBeInTheDocument();
    const retryButton = screen.getByRole('button', { name: /retry loading/i });
    fireEvent.click(retryButton);

    expect(await screen.findByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Xtreme 160R 4V')).toBeInTheDocument();
    expect(getBikesSpy).toHaveBeenCalledTimes(2);
    expect(getBikesSpy).toHaveBeenNthCalledWith(2, { limit: 100, page: 1, isActive: 'true' });
  });

  it('prevents in-flight loadCompareBikes from overwriting removeBike or clearCompare mutations', async () => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['bike-1', 'bike-2']));
    const deferredLoad = createDeferred();
    const refreshDeferred = createDeferred();

    vi.spyOn(bikeService, 'getBikes')
      .mockReturnValueOnce(deferredLoad.promise)
      .mockReturnValueOnce(refreshDeferred.promise);

    // Custom harness combining ComparePage + direct mutation controls during loading
    const TestHarness = () => {
      const [showControls] = React.useState(true);
      return (
        <div>
          {showControls && <ComparePageWithMutationControls />}
        </div>
      );
    };

    const { useCompare } = await import('../context/CompareContext');
    const ComparePageWithMutationControls = () => {
      const { removeBike, clearCompare } = useCompare();
      return (
        <>
          <button type="button" onClick={() => removeBike('bike-1')}>
            Mutate Remove Bike 1
          </button>
          <button type="button" onClick={clearCompare}>
            Mutate Clear All
          </button>
          <ComparePage />
        </>
      );
    };

    render(
      <MemoryRouter initialEntries={['/compare']}>
        <CompareProvider>
          <TestHarness />
        </CompareProvider>
      </MemoryRouter>
    );

    // While initial load is still in-flight, remove bike-1
    fireEvent.click(screen.getByRole('button', { name: 'Mutate Remove Bike 1' }));

    // Resolve stale initial load containing both bike-1 and bike-2
    deferredLoad.resolve({
      success: true,
      data: [bike1, bike2],
      meta: { page: 1, pages: 1, total: 2 }
    });

    await waitFor(() => {
      expect(screen.queryByText('Karizma XMR 210')).not.toBeInTheDocument();
      expect(screen.getByText('Xtreme 160R 4V')).toBeInTheDocument();
    });
    expect(JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY))).toEqual(['bike-2']);

    // Also verify clearCompare during an in-flight load
    fireEvent.click(screen.getByRole('button', { name: 'Mutate Clear All' }));
    refreshDeferred.resolve({
      success: true,
      data: [bike2],
      meta: { page: 1, pages: 1, total: 1 }
    });

    await waitFor(() => {
      expect(screen.getByText(/no motorcycles selected for comparison/i)).toBeInTheDocument();
    });
    expect(localStorage.getItem(COMPARE_STORAGE_KEY)).toBeNull();
  });
});
