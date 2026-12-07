import React, { useState } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FavoritesActivityList from './FavoritesActivityList';
import * as AuthContextModule from '../../context/AuthContext';
import { favoriteService } from '../../services';

const initialFavorites = [
  {
    _id: 'fav-1',
    entityType: 'bike',
    bike: {
      _id: '507f1f77bcf86cd799439011',
      name: 'Karizma XMR 210',
      slug: 'karizma-xmr-210',
      category: 'Sport'
    },
    createdAt: '2024-02-01T10:00:00.000Z'
  },
  {
    _id: 'fav-2',
    entityType: 'showroom',
    showroom: {
      _id: '507f1f77bcf86cd799439012',
      name: 'Hero Premia Connaught Place',
      slug: 'hero-premia-cp',
      address: { area: 'New Delhi' }
    },
    createdAt: '2024-02-02T10:00:00.000Z'
  }
];

const DashboardFavoritesHarness = () => {
  const [items, setItems] = useState(initialFavorites);

  const handleRemoved = (removedFav) => {
    setItems((prev) => prev.filter((item) => item._id !== removedFav._id));
  };

  return (
    <div>
      <div data-testid="favorites-count">{items.length}</div>
      <FavoritesActivityList favorites={items} onRemoved={handleRemoved} />
    </div>
  );
};

describe('FavoritesActivityList Removal Synchronization', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: { _id: 'u1', name: 'Aarav', role: 'customer' },
      isAuthenticated: true,
      isLoading: false
    });
    vi.spyOn(favoriteService, 'checkFavorite').mockResolvedValue({
      success: true,
      data: { favorited: true }
    });
  });

  it('invokes onRemoved only after toggleFavorite succeeds and removes card from list', async () => {
    const toggleSpy = vi.spyOn(favoriteService, 'toggleFavorite').mockResolvedValueOnce({
      success: true,
      data: { favorited: false, favorite: null }
    });

    render(
      <MemoryRouter>
        <DashboardFavoritesHarness />
      </MemoryRouter>
    );

    expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    expect(screen.getByText('Hero Premia Connaught Place')).toBeInTheDocument();
    expect(screen.getByTestId('favorites-count')).toHaveTextContent('2');

    // Wait for initial FavoriteButton status checks to mark both items as favorited
    const removeButtons = await screen.findAllByRole('button', { name: /remove from favorites/i });
    expect(removeButtons).toHaveLength(2);

    fireEvent.click(removeButtons[0]);

    await waitFor(() => {
      expect(toggleSpy).toHaveBeenCalledWith({
        entityType: 'bike',
        entityId: '507f1f77bcf86cd799439011'
      });
      expect(screen.queryByText('Karizma XMR 210')).not.toBeInTheDocument();
      expect(screen.getByTestId('favorites-count')).toHaveTextContent('1');
    });

    expect(screen.getByText('Hero Premia Connaught Place')).toBeInTheDocument();
  });

  it('rolls back heart state and keeps card visible without calling onRemoved when toggleFavorite fails', async () => {
    const onRemovedSpy = vi.fn();
    const toggleSpy = vi
      .spyOn(favoriteService, 'toggleFavorite')
      .mockRejectedValueOnce(new Error('Failed to update favorites'));

    render(
      <MemoryRouter>
        <FavoritesActivityList favorites={[initialFavorites[0]]} onRemoved={onRemovedSpy} />
      </MemoryRouter>
    );

    const removeBtn = await screen.findByRole('button', { name: /remove from favorites/i });
    fireEvent.click(removeBtn);

    await waitFor(() => {
      expect(toggleSpy).toHaveBeenCalledTimes(1);
    });

    // Must roll back to favorited state, preserve card, and NEVER call onRemoved
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /remove from favorites/i })).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });
    expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    expect(onRemovedSpy).not.toHaveBeenCalled();
  });
});
