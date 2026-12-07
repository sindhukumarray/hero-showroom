import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { bikeService, offerService } from '../services';
import { calculateEmi } from '../utils/emiCalculator';
import { getBikeImageUrl, getBikeGalleryImages } from '../utils/bikeImages';

/**
 * Custom hook to encapsulate bike details, variants, gallery images, offers,
 * and quick EMI calculation for a given motorcycle slug.
 *
 * Implements strict request generation tracking and per-effect closure lifecycle
 * tokens to prevent race conditions during rapid navigation, unmount, and React StrictMode replay.
 *
 * @param {string} slug - Motorcycle URL slug
 * @returns {object} Bike detail state, derived properties, and handlers
 */
export const useBikeDetail = (slug) => {
  const [bike, setBike] = useState(null);
  const [variants, setVariants] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [bikeOffers, setBikeOffers] = useState([]);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [refreshIndex, setRefreshIndex] = useState(0);
  const requestIdRef = useRef(0);

  const fetchBikeData = useCallback(() => {
    setRefreshIndex((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isCurrent = true;
    const currentRequestId = ++requestIdRef.current;

    // Reset stale vehicle data, gallery index, and variant selection synchronously on slug or retry change
    setActiveImageIndex(0);
    setSelectedVariant(null);
    setBike(null);
    setVariants([]);
    setBikeOffers([]);

    if (!slug) {
      setLoading(false);
      setError(null);
      return () => {
        isCurrent = false;
        requestIdRef.current++;
      };
    }

    const runFetch = async () => {
      try {
        setLoading(true);
        setError(null);

        const [bikeRes, variantsRes] = await Promise.all([
          bikeService.getBikeBySlug(slug),
          bikeService.getBikeVariants(slug).catch(() => ({ success: true, data: [] }))
        ]);

        // Boundary 1: Validate effect closure and request generation
        if (!isCurrent || currentRequestId !== requestIdRef.current) return;

        if (bikeRes.success && bikeRes.data) {
          setBike(bikeRes.data);
          const variantList = variantsRes.data || [];
          setVariants(variantList);
          if (variantList.length > 0) {
            setSelectedVariant(variantList[0]);
          } else {
            setSelectedVariant(null);
          }

          // Fetch active promotional offers for this bike model
          try {
            const offersRes = await offerService.getOffers({
              bike: bikeRes.data._id,
              active: 'true',
              limit: 3
            });
            // Boundary 2: Validate effect closure and request generation
            if (!isCurrent || currentRequestId !== requestIdRef.current) return;
            if (offersRes?.success && Array.isArray(offersRes?.data)) {
              setBikeOffers(offersRes.data);
            } else {
              setBikeOffers([]);
            }
          } catch {
            if (!isCurrent || currentRequestId !== requestIdRef.current) return;
            setBikeOffers([]);
          }
        } else {
          setBike(null);
          setVariants([]);
          setSelectedVariant(null);
          setBikeOffers([]);
          setError('Bike model could not be found.');
        }
      } catch (err) {
        if (!isCurrent || currentRequestId !== requestIdRef.current) return;
        setBike(null);
        setVariants([]);
        setSelectedVariant(null);
        setBikeOffers([]);
        setError(err.message || 'Failed to load motorcycle details.');
      } finally {
        if (isCurrent && currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    };

    runFetch();

    return () => {
      isCurrent = false;
      requestIdRef.current++;
    };
  }, [slug, refreshIndex]);

  const gallery = useMemo(() => {
    return getBikeGalleryImages(bike);
  }, [bike]);

  const activeSrc = useMemo(() => {
    return gallery[activeImageIndex] || getBikeImageUrl(bike);
  }, [gallery, activeImageIndex, bike]);

  const currentPrice = useMemo(() => {
    return selectedVariant?.exShowroomPrice || bike?.priceRange?.minPrice || 100000;
  }, [selectedVariant, bike]);

  const quickEmi = useMemo(() => {
    return calculateEmi({
      vehiclePrice: currentPrice,
      downPayment: currentPrice * 0.2,
      annualInterestRate: 8.5,
      tenureMonths: 36
    });
  }, [currentPrice]);

  return {
    bike,
    variants,
    selectedVariant,
    setSelectedVariant,
    bikeOffers,
    activeImageIndex,
    setActiveImageIndex,
    loading,
    error,
    fetchBikeData,
    gallery,
    activeSrc,
    currentPrice,
    quickEmi
  };
};

export default useBikeDetail;
