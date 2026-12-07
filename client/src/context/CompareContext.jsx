import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import * as bikeService from '../services/bikeService';

const CompareContext = createContext(null);

export const MAX_COMPARE_BIKES = 3;
export const MIN_COMPARE_BIKES = 2;
export const COMPARE_STORAGE_KEY = 'hero_compare_bike_ids';

/**
 * Safely read initial bike IDs from localStorage
 * @returns {Array<string>}
 */
const getInitialBikeIds = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(COMPARE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // Validate that each item is a non-empty string, remove duplicates, cap at MAX_COMPARE_BIKES
      const valid = [...new Set(parsed.filter((id) => typeof id === 'string' && id.trim().length > 0))];
      return valid.slice(0, MAX_COMPARE_BIKES);
    }
    return [];
  } catch {
    return [];
  }
};

/**
 * Persist bike IDs to localStorage safely
 * @param {Array<string>} ids
 */
const saveBikeIds = (ids) => {
  if (typeof window === 'undefined') return;
  try {
    if (!ids || ids.length === 0) {
      localStorage.removeItem(COMPARE_STORAGE_KEY);
    } else {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(ids));
    }
  } catch {
    // Graceful fallback for private/restricted storage modes
  }
};

/**
 * Compare Context Provider
 * Manages client-side motorcycle comparison list with localStorage persistence,
 * max-3 limit enforcement, duplicate prevention, and automatic stale ID pruning.
 */
export const CompareProvider = ({ children }) => {
  const initialBikeIds = useMemo(() => getInitialBikeIds(), []);

  const [selectedBikeIds, setSelectedBikeIds] = useState(initialBikeIds);
  const [compareBikes, setCompareBikes] = useState([]);
  const [isLoading, setIsLoading] = useState(() => initialBikeIds.length > 0);
  const [error, setError] = useState(null);

  const selectedBikeIdsRef = useRef(initialBikeIds);
  const compareBikesRef = useRef([]);
  const requestIdRef = useRef(0);
  const isMountedRef = useRef(true);

  useEffect(() => {
    compareBikesRef.current = compareBikes;
  }, [compareBikes]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      requestIdRef.current++;
    };
  }, []);

  /**
   * Fetch and resolve full bike details for the selected bike IDs.
   * Handles pagination past 100 items, concurrent mutations, stale IDs, and API errors safely.
   */
  const loadCompareBikes = useCallback(async (idsArg) => {
    const idsToLoad = Array.isArray(idsArg) ? idsArg : selectedBikeIdsRef.current;

    if (!idsToLoad || idsToLoad.length === 0) {
      requestIdRef.current++;
      if (isMountedRef.current) {
        setCompareBikes([]);
        setIsLoading(false);
        setError(null);
      }
      return [];
    }

    const currentRequestId = ++requestIdRef.current;

    try {
      if (isMountedRef.current) {
        setIsLoading(true);
        setError(null);
      }

      // Paginate through active catalogue until all requested IDs are found or all pages are checked
      const catalogueById = new Map();
      let page = 1;
      let totalPages = 1;
      let allPagesChecked = false;

      while (page <= totalPages) {
        const res = await bikeService.getBikes({ limit: 100, page, isActive: 'true' });

        if (!isMountedRef.current || currentRequestId !== requestIdRef.current) {
          return [];
        }

        const pageItems = res?.data || [];
        for (const bike of pageItems) {
          if (!bike || bike.isActive === false || !bike._id) continue;
          const slug = (bike.slug || '').toLowerCase();
          const name = (bike.name || '').toLowerCase();
          if (
            !slug.startsWith('fav-test-bike') &&
            !slug.startsWith('inactive-fav-bike') &&
            !name.includes('test bike')
          ) {
            catalogueById.set(String(bike._id), bike);
          }
        }

        const reportedPages = Number(res?.meta?.pages);
        totalPages = Number.isFinite(reportedPages) && reportedPages >= 1 ? reportedPages : page;

        const latestNeededIds = selectedBikeIdsRef.current;
        const allFound = latestNeededIds.every((id) => catalogueById.has(id));
        if (allFound || pageItems.length === 0 || page >= totalPages) {
          allPagesChecked = page >= totalPages || pageItems.length === 0;
          break;
        }

        page += 1;
      }

      if (!isMountedRef.current || currentRequestId !== requestIdRef.current) {
        return [];
      }

      // Reconcile against the latest user-selected IDs (preserving mid-flight addBike/removeBike/clearCompare)
      const latestIds = selectedBikeIdsRef.current;
      const existingById = new Map(
        compareBikesRef.current
          .filter((b) => b && b._id)
          .map((b) => [String(b._id), b])
      );

      const matchedBikes = [];
      const validIds = [];

      for (const id of latestIds) {
        const found = catalogueById.get(id) || existingById.get(id);
        if (found) {
          matchedBikes.push(found);
          validIds.push(id);
        }
      }

      // Only prune missing IDs if the entire active catalogue was verified without truncation
      if (allPagesChecked && validIds.length !== latestIds.length) {
        selectedBikeIdsRef.current = validIds;
        setSelectedBikeIds(validIds);
        saveBikeIds(validIds);
      }

      setCompareBikes(matchedBikes);
      return matchedBikes;
    } catch (err) {
      if (!isMountedRef.current || currentRequestId !== requestIdRef.current) {
        return [];
      }
      setError(err?.message || 'Failed to load comparison vehicle details.');
      return [];
    } finally {
      if (isMountedRef.current && currentRequestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  // Load bike objects on initial mount if IDs exist in localStorage
  useEffect(() => {
    if (selectedBikeIdsRef.current.length > 0) {
      loadCompareBikes(selectedBikeIdsRef.current);
    }
  }, [loadCompareBikes]);

  /**
   * Checks whether a bike is currently selected for comparison
   * @param {string} bikeId
   * @returns {boolean}
   */
  const isInCompare = useCallback(
    (bikeId) => {
      if (!bikeId) return false;
      return selectedBikeIds.includes(String(bikeId));
    },
    [selectedBikeIds]
  );

  /**
   * Adds a bike to the comparison list.
   * Enforces max-3 limit and prevents duplicates.
   * @param {object} bike
   * @returns {{ success: boolean, reason?: string, message?: string }}
   */
  const addBike = useCallback((bike) => {
    if (!bike || !bike._id) {
      return { success: false, reason: 'invalid_bike', message: 'Invalid motorcycle data.' };
    }

    const id = String(bike._id);
    const currentIds = selectedBikeIdsRef.current;

    // Duplicate prevention
    if (currentIds.includes(id)) {
      return {
        success: false,
        reason: 'already_added',
        message: `${bike.name || 'Motorcycle'} is already in your comparison list.`
      };
    }

    // Max 3 limit enforcement
    if (currentIds.length >= MAX_COMPARE_BIKES) {
      return {
        success: false,
        reason: 'limit_reached',
        message: `You can compare a maximum of ${MAX_COMPARE_BIKES} motorcycles at a time. Remove one to add another.`
      };
    }

    const nextIds = [...currentIds, id];
    selectedBikeIdsRef.current = nextIds;
    setSelectedBikeIds(nextIds);
    saveBikeIds(nextIds);

    // Update in-memory bike objects list
    setCompareBikes((prev) => {
      if (prev.some((b) => String(b._id) === id)) return prev;
      return [...prev, bike];
    });

    return { success: true };
  }, []);

  /**
   * Removes a bike from the comparison list by ID.
   * @param {string} bikeId
   */
  const removeBike = useCallback((bikeId) => {
    if (!bikeId) return;
    const id = String(bikeId);

    const nextIds = selectedBikeIdsRef.current.filter((item) => item !== id);
    selectedBikeIdsRef.current = nextIds;
    setSelectedBikeIds(nextIds);
    saveBikeIds(nextIds);

    if (nextIds.length === 0) {
      // Cancel any in-flight hydration when list becomes empty
      requestIdRef.current++;
      setIsLoading(false);
    }

    setCompareBikes((prev) => prev.filter((b) => String(b._id) !== id));
  }, []);

  /**
   * Toggles a bike in or out of the comparison list.
   * @param {object} bike
   * @returns {{ success: boolean, action: 'added' | 'removed' | 'error', reason?: string, message?: string }}
   */
  const toggleBike = useCallback(
    (bike) => {
      if (!bike || !bike._id) {
        return { success: false, action: 'error', reason: 'invalid_bike', message: 'Invalid motorcycle data.' };
      }

      const id = String(bike._id);
      if (selectedBikeIdsRef.current.includes(id)) {
        removeBike(id);
        return { success: true, action: 'removed' };
      } else {
        const res = addBike(bike);
        return { ...res, action: 'added' };
      }
    },
    [addBike, removeBike]
  );

  /**
   * Clears all selected bikes from comparison.
   */
  const clearCompare = useCallback(() => {
    requestIdRef.current++;
    selectedBikeIdsRef.current = [];
    setSelectedBikeIds([]);
    setCompareBikes([]);
    setIsLoading(false);
    saveBikeIds([]);
    setError(null);
  }, []);

  const value = useMemo(
    () => ({
      compareBikeIds: selectedBikeIds,
      compareBikes,
      compareCount: selectedBikeIds.length,
      isFull: selectedBikeIds.length >= MAX_COMPARE_BIKES,
      canCompare: selectedBikeIds.length >= MIN_COMPARE_BIKES,
      maxAllowed: MAX_COMPARE_BIKES,
      minRequired: MIN_COMPARE_BIKES,
      isLoading,
      error,
      isInCompare,
      addBike,
      removeBike,
      toggleBike,
      clearCompare,
      reloadCompareBikes: loadCompareBikes
    }),
    [
      selectedBikeIds,
      compareBikes,
      isLoading,
      error,
      isInCompare,
      addBike,
      removeBike,
      toggleBike,
      clearCompare,
      loadCompareBikes
    ]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
};

/**
 * Custom hook to consume the Compare context.
 * @returns {object}
 */
export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return context;
};

export default CompareContext;
