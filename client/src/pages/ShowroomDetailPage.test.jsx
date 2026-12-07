import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route, useNavigate } from 'react-router-dom';
import ShowroomDetailPage from './ShowroomDetailPage';
import { AuthProvider } from '../context/AuthContext';
import * as showroomServiceModule from '../services/showroomService';
import * as offerServiceModule from '../services/offerService';
import * as reviewServiceModule from '../services/reviewService';

const createDeferred = () => {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
};

const makeShowroom = (id, name, slug) => ({
  _id: id,
  name,
  slug,
  brand: { _id: 'brand-1', name: 'Hero' },
  city: { _id: 'city-1', name: 'Delhi' },
  address: { area: 'Central Area', fullAddress: `${name} Road, Delhi` },
  location: { coordinates: [77.2, 28.6] },
  facilities: ['Parking', 'Express Service'],
  workingHours: { weekdays: '9:30 AM - 7:30 PM' },
  ratingSummary: { averageRating: 4.7, totalReviews: 12 },
  isVerified: true
});

const NavigationHelper = ({ targetSlug }) => {
  const navigate = useNavigate();
  return (
    <button type="button" onClick={() => navigate(`/showrooms/${targetSlug}`)}>
      Go To Target
    </button>
  );
};

describe('ShowroomDetailPage Component & Race Protection', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    vi.spyOn(reviewServiceModule, 'getShowroomReviews').mockResolvedValue({
      success: true,
      data: [],
      meta: { total: 0, page: 1, totalPages: 1 }
    });
  });

  it('prevents stale slug A response from overwriting newer slug B response on rapid navigation', async () => {
    const showroomADeferred = createDeferred();
    const showroomBDeferred = createDeferred();
    const offersBDeferred = createDeferred();

    vi.spyOn(showroomServiceModule, 'getShowroomBySlug')
      .mockImplementation((slug) => {
        if (slug === 'showroom-a') return showroomADeferred.promise;
        if (slug === 'showroom-b') return showroomBDeferred.promise;
        return Promise.resolve({ success: false });
      });

    vi.spyOn(offerServiceModule, 'getOffers').mockReturnValue(offersBDeferred.promise);

    render(
      <MemoryRouter initialEntries={['/showrooms/showroom-a']}>
        <AuthProvider>
          <Routes>
            <Route
              path="/showrooms/:slug"
              element={
                <>
                  <NavigationHelper targetSlug="showroom-b" />
                  <ShowroomDetailPage />
                </>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    // Navigate to showroom-b before showroom-a resolves
    fireEvent.click(screen.getByRole('button', { name: 'Go To Target' }));

    // Resolve showroom-b and its offers first
    showroomBDeferred.resolve({
      success: true,
      data: makeShowroom('sr-b', 'Showroom Bravo', 'showroom-b')
    });
    offersBDeferred.resolve({
      success: true,
      data: [{ _id: 'offer-b', title: 'Bravo Offer', discountValue: 5000 }]
    });

    expect(await screen.findByText('Showroom Bravo')).toBeInTheDocument();

    // Stale showroom-a resolves afterward -> must NOT overwrite Showroom Bravo
    showroomADeferred.resolve({
      success: true,
      data: makeShowroom('sr-a', 'Showroom Alpha', 'showroom-a')
    });

    await waitFor(() => {
      expect(screen.getByText('Showroom Bravo')).toBeInTheDocument();
      expect(screen.queryByText('Showroom Alpha')).not.toBeInTheDocument();
    });
  });

  it('resets previous showroom details and offers cleanly when navigating to a new slug', async () => {
    const secondShowroomDeferred = createDeferred();

    vi.spyOn(showroomServiceModule, 'getShowroomBySlug')
      .mockResolvedValueOnce({
        success: true,
        data: makeShowroom('sr-a', 'Showroom Alpha', 'showroom-a')
      })
      .mockReturnValueOnce(secondShowroomDeferred.promise);

    vi.spyOn(offerServiceModule, 'getOffers').mockResolvedValue({
      success: true,
      data: [{ _id: 'offer-a', title: 'Alpha Exclusive Deal', discountValue: 3000 }]
    });

    render(
      <MemoryRouter initialEntries={['/showrooms/showroom-a']}>
        <AuthProvider>
          <Routes>
            <Route
              path="/showrooms/:slug"
              element={
                <>
                  <NavigationHelper targetSlug="showroom-b" />
                  <ShowroomDetailPage />
                </>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText('Showroom Alpha')).toBeInTheDocument();

    // Navigate to showroom-b while second request is pending
    fireEvent.click(screen.getByRole('button', { name: 'Go To Target' }));

    await waitFor(() => {
      expect(screen.queryByText('Showroom Alpha')).not.toBeInTheDocument();
      expect(screen.queryByText('Alpha Exclusive Deal')).not.toBeInTheDocument();
      expect(screen.getByRole('status', { name: /loading showroom details/i })).toBeInTheDocument();
    });
  });

  it('ignores pending showroom and offer responses cleanly after unmount', async () => {
    const showroomDeferred = createDeferred();
    const offersDeferred = createDeferred();

    vi.spyOn(showroomServiceModule, 'getShowroomBySlug').mockReturnValueOnce(showroomDeferred.promise);
    vi.spyOn(offerServiceModule, 'getOffers').mockReturnValueOnce(offersDeferred.promise);

    const { unmount } = render(
      <MemoryRouter initialEntries={['/showrooms/showroom-a']}>
        <AuthProvider>
          <Routes>
            <Route path="/showrooms/:slug" element={<ShowroomDetailPage />} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    unmount();

    showroomDeferred.resolve({
      success: true,
      data: makeShowroom('sr-a', 'Showroom Alpha', 'showroom-a')
    });
    offersDeferred.resolve({ success: true, data: [] });

    await Promise.resolve();
    expect(screen.queryByText('Showroom Alpha')).not.toBeInTheDocument();
  });
});
