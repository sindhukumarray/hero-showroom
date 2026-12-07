import { useState, useEffect, useCallback, useRef } from 'react';
import { adminService } from '../services';

/**
 * Custom hook for managing showroom catalogue, filters, metrics, status toggling, and safe removal.
 */
export const useAdminShowrooms = () => {
  const [showrooms, setShowrooms] = useState([]);
  const [brands, setBrands] = useState([]);
  const [cities, setCities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Feedback Notification
  const [feedback, setFeedback] = useState(null);
  const feedbackTimerRef = useRef(null);

  // Delete / Safe-Deactivate Confirmation
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const showFeedback = useCallback((type, message) => {
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current);
    }
    setFeedback({ type, message });
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  // Load Brand and City Lookups
  const loadLookups = useCallback(async () => {
    try {
      const [brandsRes, citiesRes] = await Promise.all([
        adminService.getBrands({ limit: 100 }),
        adminService.getCities({ limit: 100 })
      ]);
      setBrands(brandsRes?.data || []);
      setCities(citiesRes?.data || []);
    } catch (err) {
      console.error('Failed to load brand/city lookup options:', err);
    }
  }, []);

  // Fetch Showrooms
  const fetchShowrooms = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const params = { limit: 100 };
      if (search.trim()) params.search = search.trim();
      if (brandFilter !== 'all') params.brand = brandFilter;
      if (cityFilter !== 'all') params.city = cityFilter;
      if (typeFilter !== 'all') params.showroomType = typeFilter;
      if (statusFilter !== 'all') params.isActive = statusFilter;

      const res = await adminService.getShowrooms(params);
      setShowrooms(res?.data || []);
    } catch (err) {
      setError(err?.message || 'Failed to load showroom directory.');
    } finally {
      setIsLoading(false);
    }
  }, [search, brandFilter, cityFilter, typeFilter, statusFilter]);

  useEffect(() => {
    loadLookups();
  }, [loadLookups]);

  useEffect(() => {
    fetchShowrooms();
  }, [fetchShowrooms]);

  // Toggle showroom active status
  const handleToggleStatus = async (showroom) => {
    const targetStatus = !showroom.isActive;
    try {
      await adminService.updateShowroomStatus(showroom._id, targetStatus);
      showFeedback(
        'success',
        `Showroom "${showroom.name}" marked as ${targetStatus ? 'Active' : 'Inactive'}.`
      );
      setShowrooms((prev) =>
        prev.map((s) => (s._id === showroom._id ? { ...s, isActive: targetStatus } : s))
      );
    } catch (err) {
      showFeedback('error', err?.message || 'Failed to update showroom status.');
    }
  };

  // Safe delete or deactivation
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      setIsDeleting(true);
      const res = await adminService.deleteShowroom(deleteTarget._id);
      const data = res?.data;

      if (data?.deactivated) {
        showFeedback(
          'success',
          `Safe Protection: "${deleteTarget.name}" has linked customer leads, test rides, or reviews and has been safely deactivated instead of permanently deleted.`
        );
      } else {
        showFeedback('success', `Showroom "${deleteTarget.name}" permanently removed.`);
      }

      setDeleteTarget(null);
      await fetchShowrooms();
    } catch (err) {
      showFeedback('error', err?.message || 'Failed to delete showroom.');
    } finally {
      setIsDeleting(false);
    }
  };

  // KPI Metrics
  const totalCount = showrooms.length;
  const activeCount = showrooms.filter((s) => s.isActive).length;
  const flagshipCount = showrooms.filter((s) => s.showroomType === 'Premia Flagship').length;
  const inactiveCount = totalCount - activeCount;

  return {
    showrooms,
    brands,
    cities,
    isLoading,
    error,
    search,
    setSearch,
    brandFilter,
    setBrandFilter,
    cityFilter,
    setCityFilter,
    typeFilter,
    setTypeFilter,
    statusFilter,
    setStatusFilter,
    feedback,
    setFeedback,
    showFeedback,
    deleteTarget,
    setDeleteTarget,
    isDeleting,
    handleToggleStatus,
    handleConfirmDelete,
    fetchShowrooms,
    totalCount,
    activeCount,
    flagshipCount,
    inactiveCount
  };
};

export default useAdminShowrooms;
