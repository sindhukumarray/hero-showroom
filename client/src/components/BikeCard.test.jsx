import React from 'react';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BikeCard from './BikeCard';
import { AuthProvider } from '../context/AuthContext';
import { CompareProvider } from '../context/CompareContext';
import { FALLBACK_BIKE_IMAGE } from '../utils/bikeImages';

const mockBike = {
  _id: '507f1f77bcf86cd799439011',
  name: 'Karizma XMR 210',
  slug: 'karizma-xmr-210',
  category: 'Sports',
  tagline: 'Born for the track',
  brand: {
    _id: '507f1f77bcf86cd799439001',
    name: 'Hero Premia'
  },
  engine: {
    displacementCc: 210,
    maxPower: '25.5 PS @ 9250 rpm'
  },
  mileage: {
    estimatedKmpl: 35
  },
  priceRange: {
    minPrice: 179900,
    maxPrice: 199900
  },
  fuelType: 'Petrol'
};

const renderBikeCard = (bike = mockBike) => {
  return render(
    <MemoryRouter>
      <AuthProvider>
        <CompareProvider>
          <BikeCard bike={bike} />
        </CompareProvider>
      </AuthProvider>
    </MemoryRouter>
  );
};

describe('BikeCard Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders bike model name, brand badge, and category', () => {
    renderBikeCard();

    expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Hero Premia')).toBeInTheDocument();
    expect(screen.getByText('Sports')).toBeInTheDocument();
    expect(screen.getByText('Born for the track')).toBeInTheDocument();
  });

  it('displays technical specifications (engine displacement and mileage)', () => {
    renderBikeCard();

    expect(screen.getByText(/Power & Engine/i)).toBeInTheDocument();
    expect(screen.getByText('210 cc')).toBeInTheDocument();
    expect(screen.getByText(/Fuel & Mileage/i)).toBeInTheDocument();
    expect(screen.getByText('35 kmpl')).toBeInTheDocument();
  });

  it('displays formatted ex-showroom price range and label', () => {
    renderBikeCard();

    expect(screen.getByText(/Ex-Showroom Range/i)).toBeInTheDocument();
    // Verify formatted price is present
    expect(screen.getByText(/₹1,79,900/)).toBeInTheDocument();
  });

  it('provides navigation link to the bike details page', () => {
    renderBikeCard();

    const detailsLink = screen.getByRole('link', { name: /details/i });
    expect(detailsLink).toHaveAttribute('href', '/bikes/karizma-xmr-210');
  });

  it('switches to fallback image on image error event', () => {
    renderBikeCard();

    const img = screen.getByRole('img', { name: 'Karizma XMR 210' });
    expect(img).toBeInTheDocument();

    // Trigger image loading failure
    fireEvent.error(img);
    expect(img).toHaveAttribute('src', FALLBACK_BIKE_IMAGE);
  });

  it('returns null gracefully when bike prop is missing', () => {
    const { container } = render(
      <MemoryRouter>
        <BikeCard bike={null} />
      </MemoryRouter>
    );

    expect(container.firstChild).toBeNull();
  });
});
