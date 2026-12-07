import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ShowroomsPage from './ShowroomsPage';
import { AuthProvider } from '../context/AuthContext';
import * as showroomServiceModule from '../services/showroomService';
import * as brandServiceModule from '../services/brandService';
import * as cityServiceModule from '../services/cityService';

const createDeferred = () => {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

const mockBrands = [{ _id: 'brand-1', name: 'Hero' }];
const mockCities = [
  { _id: 'city-1', name: 'New Delhi' },
  { _id: 'city-2', name: 'Mumbai' }
];

const showroomDelhi = {
  _id: 'sr-1',
  name: 'Hero Premia Connaught Place',
  slug: 'hero-premia-cp',
  showroomType: 'Sales + Service',
  brand: mockBrands[0],
  city: mockCities[0],
  address: { area: 'Connaught Place' },
  ratingSummary: { averageRating: 4.8, totalReviews: 42 },
  isVerified: true
};

const showroomMumbai = {
  _id: 'sr-2',
  name: 'Hero World Andheri',
  slug: 'hero-world-andheri',
  showroomType: 'Sales Only',
  brand: mockBrands[0],
  city: mockCities[1],
  address: { area: 'Andheri West' },
  ratingSummary: { averageRating: 4.5, totalReviews: 18 },
  isVerified: true
};

const renderShowroomsPage = (initialEntries = ['/showrooms']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AuthProvider>
        <ShowroomsPage />
      </AuthProvider>
    </MemoryRouter>
  );
};

describe('ShowroomsPage Component & Async Safety', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(brandServiceModule, 'getBrands').mockResolvedValue({ success: true, data: mockBrands });
    vi.spyOn(cityServiceModule, 'getCities').mockResolvedValue({ success: true, data: mockCities });
  });

  it('prevents stale filter responses from overwriting newer filter results', async () => {
    const initialDeferred = createDeferred();
    const filteredDeferred = createDeferred();

    vi.spyOn(showroomServiceModule, 'getShowrooms')
      .mockReturnValueOnce(initialDeferred.promise)
      .mockReturnValueOnce(filteredDeferred.promise);

    renderShowroomsPage();

    // Change filter while initial request is still pending
    const searchInput = screen.getByPlaceholderText(/search by showroom name/i);
    fireEvent.change(searchInput, { target: { value: 'Andheri' } });
    fireEvent.click(screen.getByRole('button', { name: /^search$/i }));

    // Newer search resolves first
    filteredDeferred.resolve({
      success: true,
      data: [showroomMumbai],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    expect(await screen.findByText('Hero World Andheri')).toBeInTheDocument();
    expect(screen.queryByText('Hero Premia Connaught Place')).not.toBeInTheDocument();

    // Stale initial request resolves late -> must NOT overwrite newer search results
    initialDeferred.resolve({
      success: true,
      data: [showroomDelhi],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    await waitFor(() => {
      expect(screen.getByText('Hero World Andheri')).toBeInTheDocument();
      expect(screen.queryByText('Hero Premia Connaught Place')).not.toBeInTheDocument();
    });
  });

  it('ignores pending showroom/filter promises cleanly after unmount', async () => {
    const brandsDeferred = createDeferred();
    const citiesDeferred = createDeferred();
    const showroomsDeferred = createDeferred();

    vi.spyOn(brandServiceModule, 'getBrands').mockReturnValueOnce(brandsDeferred.promise);
    vi.spyOn(cityServiceModule, 'getCities').mockReturnValueOnce(citiesDeferred.promise);
    vi.spyOn(showroomServiceModule, 'getShowrooms').mockReturnValueOnce(showroomsDeferred.promise);

    const { unmount } = renderShowroomsPage();
    unmount();

    brandsDeferred.resolve({ success: true, data: mockBrands });
    citiesDeferred.resolve({ success: true, data: mockCities });
    showroomsDeferred.resolve({
      success: true,
      data: [showroomDelhi],
      meta: { page: 1, limit: 12, total: 1, pages: 1 }
    });

    await Promise.resolve();
    expect(screen.queryByText('Hero Premia Connaught Place')).not.toBeInTheDocument();
  });
});
