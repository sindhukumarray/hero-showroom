import { useState, useEffect } from 'react';
import {
  brandService,
  cityService,
  bikeService,
  showroomService,
  offerService
} from '../services';

/**
 * Custom hook for HomePage data orchestration.
 * Manages parallel independent queries for top brands, popular dealer cities,
 * featured motorcycles, authorized showrooms, and active promotional offers.
 *
 * Uses a per-effect closure flag (`isCurrent`) to guarantee React StrictMode
 * safety and prevent unmounted or stale request state updates.
 *
 * @returns {object} Loading states, error states, and entities for each category
 */
export const useHomeData = () => {
  const [brands, setBrands] = useState([]);
  const [brandsLoading, setBrandsLoading] = useState(true);
  const [brandsError, setBrandsError] = useState(null);

  const [cities, setCities] = useState([]);
  const [citiesLoading, setCitiesLoading] = useState(true);
  const [citiesError, setCitiesError] = useState(null);

  const [bikes, setBikes] = useState([]);
  const [bikesLoading, setBikesLoading] = useState(true);
  const [bikesError, setBikesError] = useState(null);

  const [showrooms, setShowrooms] = useState([]);
  const [showroomsLoading, setShowroomsLoading] = useState(true);
  const [showroomsError, setShowroomsError] = useState(null);

  const [offers, setOffers] = useState([]);

  useEffect(() => {
    let isCurrent = true;

    // 1. Fetch Top Brands
    setBrandsLoading(true);
    setBrandsError(null);
    brandService
      .getBrands({ limit: 4 })
      .then((res) => {
        if (!isCurrent) return;
        if (res.success && res.data) setBrands(res.data);
      })
      .catch((err) => {
        if (!isCurrent) return;
        setBrandsError(err.message || 'Failed to load brands');
      })
      .finally(() => {
        if (!isCurrent) return;
        setBrandsLoading(false);
      });

    // 2. Fetch Popular Cities
    setCitiesLoading(true);
    setCitiesError(null);
    cityService
      .getCities({ limit: 6 })
      .then((res) => {
        if (!isCurrent) return;
        if (res.success && res.data) setCities(res.data);
      })
      .catch((err) => {
        if (!isCurrent) return;
        setCitiesError(err.message || 'Failed to load cities');
      })
      .finally(() => {
        if (!isCurrent) return;
        setCitiesLoading(false);
      });

    // 3. Fetch Featured Bikes
    setBikesLoading(true);
    setBikesError(null);
    bikeService
      .getBikes({ limit: 6, sort: 'newest', isActive: 'true' })
      .then((res) => {
        if (!isCurrent) return;
        if (res.success && res.data) {
          const liveBikes = res.data.filter((b) => {
            if (!b || b.isActive === false) return false;
            const slug = (b.slug || '').toLowerCase();
            const name = (b.name || '').toLowerCase();
            return (
              !slug.startsWith('fav-test-bike') &&
              !slug.startsWith('inactive-fav-bike') &&
              !name.includes('test bike')
            );
          });
          setBikes(liveBikes.slice(0, 4));
        }
      })
      .catch((err) => {
        if (!isCurrent) return;
        setBikesError(err.message || 'Failed to load bikes');
      })
      .finally(() => {
        if (!isCurrent) return;
        setBikesLoading(false);
      });

    // 4. Fetch Featured Showrooms
    setShowroomsLoading(true);
    setShowroomsError(null);
    showroomService
      .getShowrooms({ limit: 3, sort: 'newest' })
      .then((res) => {
        if (!isCurrent) return;
        if (res.success && res.data) setShowrooms(res.data);
      })
      .catch((err) => {
        if (!isCurrent) return;
        setShowroomsError(err.message || 'Failed to load showrooms');
      })
      .finally(() => {
        if (!isCurrent) return;
        setShowroomsLoading(false);
      });

    // 5. Fetch Active Promotional Offers
    offerService
      .getOffers({ limit: 3, active: 'true' })
      .then((res) => {
        if (!isCurrent) return;
        if (res.success && Array.isArray(res.data)) setOffers(res.data);
      })
      .catch(() => {
        if (!isCurrent) return;
        setOffers([]);
      });

    return () => {
      // Permanently invalidate all promises dispatched in this effect execution
      isCurrent = false;
    };
  }, []);

  return {
    brands,
    brandsLoading,
    brandsError,
    cities,
    citiesLoading,
    citiesError,
    bikes,
    bikesLoading,
    bikesError,
    showrooms,
    showroomsLoading,
    showroomsError,
    offers
  };
};

export default useHomeData;
