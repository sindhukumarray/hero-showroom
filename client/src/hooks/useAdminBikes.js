import { useState, useEffect, useCallback, useRef } from 'react';
import { adminService } from '../services';

/**
 * Custom hook for managing the administrative bike catalogue,
 * search, multi-field filters, pagination, status toggling, and safe removal.
 */
export const useAdminBikes = () => {
  // Data states
  const [bikes, setBikes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [meta, setMeta] = useState({ page: 1, limit: 12, total: 0, pages: 1 });

  // Filters & Search
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [fuelTypeFilter, setFuelTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [feedback, setFeedback] = useState(null);
  const feedbackTimerRef = useRef(null);

  // Delete Bike Modal State
  const [deleteBikeTarget, setDeleteBikeTarget] = useState(null);
  const [isDeletingBike, setIsDeletingBike] = useState(false);

  const showFeedback = useCallback((type, message) => {
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    setFeedback({ type, message });
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
    }, 4000);
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  // Load Brand Lookup Data
  const loadBrands = useCallback(async () => {
    try {
      const res = await adminService.getBrands({ limit: 100, isActive: 'all' });
      setBrands(res?.data || []);
    } catch (err) {
      console.error('Failed to load brands lookup:', err);
    }
  }, []);

  useEffect(() => {
    loadBrands();
  }, [loadBrands]);

  // Load Bikes
  const loadBikes = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {
        page: currentPage,
        limit: 12,
        sort
      };

      if (search && search.trim() !== '') params.search = search.trim();
      if (brandFilter !== 'all') params.brand = brandFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (fuelTypeFilter !== 'all') params.fuelType = fuelTypeFilter;
      if (statusFilter !== 'all') params.isActive = statusFilter;

      const res = await adminService.getBikes(params);
      setBikes(res?.data || []);
      setMeta(res?.meta || { page: 1, limit: 12, total: res?.data?.length || 0, pages: 1 });
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Failed to load bikes');
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, search, brandFilter, categoryFilter, fuelTypeFilter, statusFilter, sort]);

  useEffect(() => {
    loadBikes();
  }, [loadBikes]);

  // Toggle Bike Active Status
  const handleToggleBikeStatus = async (bike) => {
    const nextStatus = !bike.isActive;
    try {
      await adminService.updateBikeStatus(bike._id, nextStatus);
      setBikes((prev) =>
        prev.map((b) => (b._id === bike._id ? { ...b, isActive: nextStatus } : b))
      );
      showFeedback(
        'success',
        `Bike '${bike.name}' ${nextStatus ? 'activated' : 'deactivated'} successfully.`
      );
    } catch (err) {
      showFeedback(
        'error',
        err?.response?.data?.message || 'Failed to update status.'
      );
    }
  };

  // Delete / Safe-Deactivate Bike
  const handleConfirmDeleteBike = async () => {
    if (!deleteBikeTarget) return;
    setIsDeletingBike(true);
    try {
      const res = await adminService.deleteBike(deleteBikeTarget._id);
      showFeedback(
        'success',
        res?.message || `Bike '${deleteBikeTarget.name}' processed successfully.`
      );
      setDeleteBikeTarget(null);
      await loadBikes();
    } catch (err) {
      showFeedback(
        'error',
        err?.response?.data?.message || 'Failed to delete bike.'
      );
    } finally {
      setIsDeletingBike(false);
    }
  };

  // Summary Metrics (includes pre-existing Phase 1 inactiveCount calculation)
  const activeCount = bikes.filter((b) => b.isActive).length;
  const inactiveCount = bikes.filter((b) => !b.isActive).length;
  const featuredCount = bikes.filter((b) => b.isFeatured).length;
  const totalVariantsCount = bikes.reduce((acc, b) => acc + (b.variantCount || 0), 0);

  return {
    bikes,
    setBikes,
    brands,
    isLoading,
    error,
    meta,
    search,
    setSearch,
    brandFilter,
    setBrandFilter,
    categoryFilter,
    setCategoryFilter,
    fuelTypeFilter,
    setFuelTypeFilter,
    statusFilter,
    setStatusFilter,
    sort,
    setSort,
    currentPage,
    setCurrentPage,
    feedback,
    setFeedback,
    showFeedback,
    deleteBikeTarget,
    setDeleteBikeTarget,
    isDeletingBike,
    loadBikes,
    handleToggleBikeStatus,
    handleConfirmDeleteBike,
    activeCount,
    inactiveCount,
    featuredCount,
    totalVariantsCount
  };
};

export default useAdminBikes;
