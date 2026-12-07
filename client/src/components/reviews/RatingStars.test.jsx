import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import RatingStars from './RatingStars';

describe('RatingStars Component', () => {
  it('renders readonly rating correctly with accessible role="img"', () => {
    render(<RatingStars value={4} readonly label="Overall score" />);

    const imgRole = screen.getByRole('img', { name: 'Overall score: 4 out of 5 stars' });
    expect(imgRole).toBeInTheDocument();
  });

  it('renders interactive radio group with accessible attributes', () => {
    const handleChange = vi.fn();
    render(<RatingStars value={3} onChange={handleChange} label="Customer Satisfaction" />);

    const radioGroup = screen.getByRole('radiogroup', { name: 'Customer Satisfaction' });
    expect(radioGroup).toBeInTheDocument();

    const stars = screen.getAllByRole('radio');
    expect(stars).toHaveLength(5);
    expect(stars[2]).toHaveAttribute('aria-checked', 'true');
    expect(stars[0]).toHaveAttribute('aria-checked', 'false');
  });

  it('triggers onChange callback when a star is clicked', () => {
    const handleChange = vi.fn();
    render(<RatingStars value={2} onChange={handleChange} />);

    const stars = screen.getAllByRole('radio');
    fireEvent.click(stars[4]); // Click 5th star

    expect(handleChange).toHaveBeenCalledWith(5);
  });

  it('shows rating label feedback on hover and focus', () => {
    const handleChange = vi.fn();
    render(<RatingStars value={0} onChange={handleChange} />);

    const stars = screen.getAllByRole('radio');
    fireEvent.mouseEnter(stars[3]); // Hover 4th star (Very Good)

    expect(screen.getByText('Very Good')).toBeInTheDocument();

    fireEvent.mouseLeave(stars[3]);
    expect(screen.queryByText('Very Good')).not.toBeInTheDocument();
  });
});
