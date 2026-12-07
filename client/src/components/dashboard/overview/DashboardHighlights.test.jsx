import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DashboardHighlights from './DashboardHighlights';

describe('DashboardHighlights Component', () => {
  const mockRide = {
    _id: 'ride-1',
    status: 'confirmed',
    bike: { name: 'Hero Mavrick 440' },
    showroom: { name: 'Hero Premia Mumbai' },
    preferredDate: '2024-04-10T00:00:00.000Z',
    preferredTime: '14:00'
  };

  const mockLead = {
    _id: 'lead-1',
    status: 'new',
    bike: { name: 'Hero Karizma XMR' },
    showroom: { name: 'Hero Arena Andheri' },
    createdAt: '2024-03-01T00:00:00.000Z'
  };

  const mockOffer = {
    _id: 'offer-1',
    title: 'Festive Bonus',
    description: 'Special cashback benefits',
    discountValue: 6000
  };

  it('renders upcoming ride, recent enquiry, and featured offer details when populated', () => {
    const handleTabChange = vi.fn();
    const handleNavigate = vi.fn();

    render(
      <DashboardHighlights
        nextUpcomingRide={mockRide}
        latestLead={mockLead}
        latestOffer={mockOffer}
        onTabChange={handleTabChange}
        onNavigate={handleNavigate}
      />
    );

    expect(screen.getByRole('heading', { level: 2, name: /key activity highlights/i })).toBeInTheDocument();

    expect(screen.getByText('Hero Mavrick 440')).toBeInTheDocument();
    expect(screen.getByText(/showroom: hero premia mumbai/i)).toBeInTheDocument();
    expect(screen.getByText('confirmed')).toBeInTheDocument();

    expect(screen.getByText('Hero Karizma XMR')).toBeInTheDocument();
    expect(screen.getByText(/dealership: hero arena andheri/i)).toBeInTheDocument();
    expect(screen.getByText('new')).toBeInTheDocument();

    expect(screen.getByText('Festive Bonus')).toBeInTheDocument();
    expect(screen.getByText('Special cashback benefits')).toBeInTheDocument();
    expect(screen.getByText(/benefits up to ₹6,000/i)).toBeInTheDocument();
  });

  it('renders fallback messages when activity items are absent', () => {
    const handleNavigate = vi.fn();

    render(
      <DashboardHighlights
        nextUpcomingRide={null}
        latestLead={null}
        latestOffer={null}
        onNavigate={handleNavigate}
      />
    );

    expect(screen.getByText(/you do not have any pending or confirmed test ride bookings/i)).toBeInTheDocument();
    expect(screen.getByText(/no dealership queries or price quotes requested yet/i)).toBeInTheDocument();
    expect(screen.getByText(/explore authorized dealer campaigns and festival benefits/i)).toBeInTheDocument();

    const bookBtn = screen.getByRole('button', { name: /book a test ride/i });
    fireEvent.click(bookBtn);
    expect(handleNavigate).toHaveBeenCalledWith('/bikes');

    const quoteBtn = screen.getByRole('button', { name: /request price quote/i });
    fireEvent.click(quoteBtn);
    expect(handleNavigate).toHaveBeenCalledWith('/bikes');
  });

  it('navigates to respective tabs when action buttons are clicked with active items', () => {
    const handleTabChange = vi.fn();

    render(
      <DashboardHighlights
        nextUpcomingRide={mockRide}
        latestLead={mockLead}
        latestOffer={mockOffer}
        onTabChange={handleTabChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /view test rides/i }));
    expect(handleTabChange).toHaveBeenCalledWith('testRides');

    fireEvent.click(screen.getByRole('button', { name: /view my enquiries/i }));
    expect(handleTabChange).toHaveBeenCalledWith('leads');

    fireEvent.click(screen.getByRole('button', { name: /explore all offers/i }));
    expect(handleTabChange).toHaveBeenCalledWith('offers');
  });
});
