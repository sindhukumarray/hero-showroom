import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import DashboardOverviewMetrics from './DashboardOverviewMetrics';

describe('DashboardOverviewMetrics Component', () => {
  it('renders all 6 summary metric cards with accurate titles and counts', () => {
    const handleTabChange = vi.fn();

    render(
      <DashboardOverviewMetrics
        leads={[{ _id: '1' }, { _id: '2' }]}
        testRides={[{ _id: '1' }]}
        offers={[{ _id: '1' }, { _id: '2' }, { _id: '3' }]}
        favorites={[{ _id: '1' }]}
        reviews={[{ _id: '1' }, { _id: '2' }]}
        notifications={[{ _id: '1' }, { _id: '2' }, { _id: '3' }, { _id: '4' }]}
        unreadCount={2}
        activityLoading={false}
        onTabChange={handleTabChange}
      />
    );

    expect(screen.getByRole('heading', { level: 2, name: /activity overview/i })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'My Leads' })).toBeInTheDocument();
    expect(screen.getByText('2 Active')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'Test Rides' })).toBeInTheDocument();
    expect(screen.getByText('1 Scheduled')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'Live Offers' })).toBeInTheDocument();
    expect(screen.getByText('3 Live')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'Wishlist' })).toBeInTheDocument();
    expect(screen.getByText('1 Saved')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'My Reviews' })).toBeInTheDocument();
    expect(screen.getByText('2 Given')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getByText('2 Unread')).toBeInTheDocument();
  });

  it('handles zero activity counts with fallback badges', () => {
    render(
      <DashboardOverviewMetrics
        leads={[]}
        testRides={[]}
        offers={[]}
        favorites={[]}
        reviews={[]}
        notifications={[]}
        unreadCount={0}
        activityLoading={false}
      />
    );

    expect(screen.getByText('0 Active')).toBeInTheDocument();
    expect(screen.getByText('0 Booked')).toBeInTheDocument();
    expect(screen.getByText('No Offers')).toBeInTheDocument();
    expect(screen.getByText('0 Saved')).toBeInTheDocument();
    expect(screen.getByText('0 Given')).toBeInTheDocument();
    expect(screen.getByText('Up to date')).toBeInTheDocument();
  });

  it('triggers onTabChange with correct tab identifiers when cards are clicked', () => {
    const handleTabChange = vi.fn();

    render(
      <DashboardOverviewMetrics
        leads={[{ _id: '1' }]}
        testRides={[{ _id: '1' }]}
        offers={[{ _id: '1' }]}
        favorites={[{ _id: '1' }]}
        reviews={[{ _id: '1' }]}
        notifications={[{ _id: '1' }]}
        onTabChange={handleTabChange}
      />
    );

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'My Leads' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('leads');

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'Test Rides' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('testRides');

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'Live Offers' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('offers');

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'Wishlist' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('favorites');

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'My Reviews' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('reviews');

    fireEvent.click(screen.getByRole('heading', { level: 3, name: 'Notifications' }).closest('div'));
    expect(handleTabChange).toHaveBeenCalledWith('notifications');
  });
});
