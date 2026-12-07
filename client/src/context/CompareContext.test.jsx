import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  CompareProvider,
  useCompare,
  COMPARE_STORAGE_KEY,
  MAX_COMPARE_BIKES
} from './CompareContext';
import ComparePage from '../pages/ComparePage';
import CompareBar from '../components/compare/CompareBar';

const mockBikes = [
  {
    _id: 'bike-1',
    name: 'Karizma XMR 210',
    slug: 'karizma-xmr-210',
    category: 'Sport',
    brand: { name: 'Hero Premia' },
    priceRange: { minPrice: 179900, maxPrice: 199900 }
  },
  {
    _id: 'bike-2',
    name: 'Xpulse 200 4V',
    slug: 'xpulse-200-4v',
    category: 'Adventure',
    brand: { name: 'Hero Motocorp' },
    priceRange: { minPrice: 145000, maxPrice: 155000 }
  },
  {
    _id: 'bike-3',
    name: 'Mavrick 440',
    slug: 'mavrick-440',
    category: 'Cruiser',
    brand: { name: 'Hero Premia' },
    priceRange: { minPrice: 199000, maxPrice: 224000 }
  },
  {
    _id: 'bike-4',
    name: 'Splendor Plus XTEC',
    slug: 'splendor-plus-xtec',
    category: 'Commuter',
    brand: { name: 'Hero Motocorp' },
    priceRange: { minPrice: 79900, maxPrice: 82900 }
  }
];

describe('Compare Context & Comparison Workflow', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const wrapper = ({ children }) => (
    <MemoryRouter>
      <CompareProvider>{children}</CompareProvider>
    </MemoryRouter>
  );

  it('starts with empty comparison list', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    expect(result.current.compareCount).toBe(0);
    expect(result.current.compareBikeIds).toEqual([]);
    expect(result.current.compareBikes).toEqual([]);
    expect(result.current.canCompare).toBe(false);
  });

  it('adds a motorcycle to the comparison list and persists to localStorage', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    act(() => {
      const res = result.current.addBike(mockBikes[0]);
      expect(res.success).toBe(true);
    });

    expect(result.current.compareCount).toBe(1);
    expect(result.current.isInCompare('bike-1')).toBe(true);
    expect(result.current.compareBikeIds).toEqual(['bike-1']);
    expect(JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY))).toEqual(['bike-1']);
  });

  it('removes a motorcycle from comparison and updates storage', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    act(() => {
      result.current.addBike(mockBikes[0]);
    });
    act(() => {
      result.current.addBike(mockBikes[1]);
    });

    expect(result.current.compareCount).toBe(2);

    act(() => {
      result.current.removeBike('bike-1');
    });

    expect(result.current.compareCount).toBe(1);
    expect(result.current.isInCompare('bike-1')).toBe(false);
    expect(result.current.isInCompare('bike-2')).toBe(true);
    expect(JSON.parse(localStorage.getItem(COMPARE_STORAGE_KEY))).toEqual(['bike-2']);
  });

  it('prevents adding duplicate motorcycles', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    act(() => {
      const firstAdd = result.current.addBike(mockBikes[0]);
      expect(firstAdd.success).toBe(true);
    });

    act(() => {
      const duplicateAdd = result.current.addBike(mockBikes[0]);
      expect(duplicateAdd.success).toBe(false);
      expect(duplicateAdd.reason).toBe('already_added');
    });

    expect(result.current.compareCount).toBe(1);
  });

  it('enforces maximum limit of 3 motorcycles', () => {
    const { result } = renderHook(() => useCompare(), { wrapper });

    act(() => {
      expect(result.current.addBike(mockBikes[0]).success).toBe(true);
    });
    act(() => {
      expect(result.current.addBike(mockBikes[1]).success).toBe(true);
    });
    act(() => {
      expect(result.current.addBike(mockBikes[2]).success).toBe(true);
    });

    expect(result.current.compareCount).toBe(MAX_COMPARE_BIKES);

    act(() => {
      const fourthAdd = result.current.addBike(mockBikes[3]);
      expect(fourthAdd.success).toBe(false);
      expect(fourthAdd.reason).toBe('limit_reached');
    });

    expect(result.current.compareCount).toBe(3);
  });

  it('restores initial selected bike IDs from localStorage on mount', () => {
    localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(['bike-1', 'bike-2']));

    const { result } = renderHook(() => useCompare(), { wrapper });

    expect(result.current.compareBikeIds).toEqual(['bike-1', 'bike-2']);
  });

  it('renders CompareEmptyState when comparison list is empty', () => {
    render(
      <MemoryRouter>
        <CompareProvider>
          <ComparePage />
        </CompareProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByText(/no motorcycles selected for comparison/i)
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /browse motorcycle catalogue/i })).toBeInTheDocument();
  });

  it('renders floating CompareBar drawer only when bikes are selected', () => {
    const TestApp = () => {
      const { addBike } = useCompare();
      return (
        <div>
          <button type="button" onClick={() => addBike(mockBikes[0])}>
            Add Test Bike
          </button>
          <CompareBar />
        </div>
      );
    };

    render(
      <MemoryRouter>
        <CompareProvider>
          <TestApp />
        </CompareProvider>
      </MemoryRouter>
    );

    // Initially 0 bikes -> CompareBar is hidden
    expect(screen.queryByRole('region', { name: /motorcycle comparison selection/i })).not.toBeInTheDocument();

    // Add bike -> CompareBar becomes visible
    fireEvent.click(screen.getByRole('button', { name: 'Add Test Bike' }));
    expect(screen.getByRole('region', { name: /motorcycle comparison selection/i })).toBeInTheDocument();
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
  });
});
