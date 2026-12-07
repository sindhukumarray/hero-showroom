import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CompareBikeItem from './CompareBikeItem';

const mockBike = {
  _id: 'bike-101',
  name: 'Splendor Plus XTEC',
  category: 'Commuter',
  priceRange: {
    minPrice: 79900
  },
  images: [{ url: 'https://example.com/splendor.png', isPrimary: true }]
};

describe('CompareBikeItem Component', () => {
  it('renders vehicle name, category, and starting price', () => {
    render(<CompareBikeItem bike={mockBike} onRemove={vi.fn()} />);

    expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    expect(screen.getByText('Commuter')).toBeInTheDocument();
    expect(screen.getByText('₹79,900')).toBeInTheDocument();
  });

  it('triggers onRemove callback with bike ID when remove button is clicked', () => {
    const handleRemove = vi.fn();
    render(<CompareBikeItem bike={mockBike} onRemove={handleRemove} />);

    const removeBtn = screen.getByRole('button', {
      name: /remove splendor plus xtec from comparison/i
    });
    fireEvent.click(removeBtn);

    expect(handleRemove).toHaveBeenCalledWith('bike-101');
  });

  it('renders fallback icon when image loading fails', () => {
    render(<CompareBikeItem bike={mockBike} onRemove={vi.fn()} />);

    const img = screen.getByRole('img');
    fireEvent.error(img);

    // After image error, img should be unmounted and fallback icon shown
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('renders null safely when bike prop is missing', () => {
    const { container } = render(<CompareBikeItem bike={null} onRemove={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });
});
