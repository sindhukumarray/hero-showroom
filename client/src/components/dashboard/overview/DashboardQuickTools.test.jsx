import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DashboardQuickTools from './DashboardQuickTools';

describe('DashboardQuickTools Component', () => {
  it('renders all default discovery tools with correct titles and links', () => {
    render(
      <MemoryRouter>
        <DashboardQuickTools />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 2, name: /quick discovery tools/i })).toBeInTheDocument();

    expect(screen.getByText('Explore Bikes')).toBeInTheDocument();
    expect(screen.getByText('Flagship Models')).toBeInTheDocument();

    expect(screen.getByText('Find Showrooms')).toBeInTheDocument();
    expect(screen.getByText('Authorized Hubs')).toBeInTheDocument();

    expect(screen.getByText('Compare Models')).toBeInTheDocument();
    expect(screen.getByText('Spec Matrix')).toBeInTheDocument();

    expect(screen.getByText('Promotional Offers')).toBeInTheDocument();
    expect(screen.getByText('Exclusive Deals')).toBeInTheDocument();

    const bikeLink = screen.getByRole('link', { name: /explore bikes/i });
    expect(bikeLink).toHaveAttribute('href', '/bikes');

    const showroomLink = screen.getByRole('link', { name: /find showrooms/i });
    expect(showroomLink).toHaveAttribute('href', '/showrooms');

    const compareLink = screen.getByRole('link', { name: /compare models/i });
    expect(compareLink).toHaveAttribute('href', '/compare');

    const offersLink = screen.getByRole('link', { name: /promotional offers/i });
    expect(offersLink).toHaveAttribute('href', '/offers');
  });
});
