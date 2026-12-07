import { useState } from 'react';
import { adminService } from '../services';
import { slugify } from '../components/admin/bikes/constants';

const initialBikeForm = {
  name: '',
  slug: '',
  brand: '',
  category: 'Commuter',
  tagline: '',
  description: '',
  minPrice: '',
  maxPrice: '',
  fuelType: 'Petrol',
  transmission: 'Manual',
  displacementCc: '',
  maxPower: '',
  maxTorque: '',
  cooling: 'Air Cooled',
  emissionStandard: 'BS6 Phase 2',
  estimatedKmpl: '',
  certifiedRangeKm: '',
  frontBrake: 'Disc',
  rearBrake: 'Drum',
  absType: 'Single Channel ABS',
  heroImage: '',
  galleryText: '',
  isFeatured: false,
  isActive: true
};

/**
 * Custom hook managing bike create/edit modal form state, validation, and submission.
 */
export const useBikeForm = () => {
  const [isBikeModalOpen, setIsBikeModalOpen] = useState(false);
  const [editingBike, setEditingBike] = useState(null);
  const [bikeFormData, setBikeFormData] = useState(initialBikeForm);
  const [bikeFormErrors, setBikeFormErrors] = useState({});
  const [isSubmittingBike, setIsSubmittingBike] = useState(false);
  const [bikeFormTab, setBikeFormTab] = useState('basic');

  const handleOpenCreateBike = (brands = []) => {
    setEditingBike(null);
    setBikeFormData({
      ...initialBikeForm,
      brand: brands.length > 0 ? brands[0]._id : ''
    });
    setBikeFormErrors({});
    setBikeFormTab('basic');
    setIsBikeModalOpen(true);
  };

  const handleOpenEditBike = (bike) => {
    setEditingBike(bike);
    setBikeFormData({
      name: bike.name || '',
      slug: bike.slug || '',
      brand: bike.brand?._id || bike.brand || '',
      category: bike.category || 'Commuter',
      tagline: bike.tagline || '',
      description: bike.description || '',
      minPrice: bike.priceRange?.minPrice ?? '',
      maxPrice: bike.priceRange?.maxPrice ?? '',
      fuelType: bike.fuelType || 'Petrol',
      transmission: bike.transmission || 'Manual',
      displacementCc: bike.engine?.displacementCc ?? '',
      maxPower: bike.engine?.maxPower || '',
      maxTorque: bike.engine?.maxTorque || '',
      cooling: bike.engine?.cooling || 'Air Cooled',
      emissionStandard: bike.engine?.emissionStandard || 'BS6 Phase 2',
      estimatedKmpl: bike.mileage?.estimatedKmpl ?? '',
      certifiedRangeKm: bike.mileage?.certifiedRangeKm ?? '',
      frontBrake: bike.brakes?.front || 'Disc',
      rearBrake: bike.brakes?.rear || 'Drum',
      absType: bike.brakes?.absType || 'Single Channel ABS',
      heroImage: bike.images?.heroImage || '',
      galleryText: Array.isArray(bike.images?.gallery) ? bike.images.gallery.join('\n') : '',
      isFeatured: Boolean(bike.isFeatured),
      isActive: bike.isActive !== undefined ? Boolean(bike.isActive) : true
    });
    setBikeFormErrors({});
    setBikeFormTab('basic');
    setIsBikeModalOpen(true);
  };

  const handleCloseBikeModal = () => {
    if (!isSubmittingBike) {
      setIsBikeModalOpen(false);
    }
  };

  const validateBikeForm = () => {
    const errs = {};
    if (!bikeFormData.name.trim() || bikeFormData.name.trim().length < 2) {
      errs.name = 'Bike model name must be at least 2 characters.';
    }
    if (!bikeFormData.slug.trim()) {
      errs.slug = 'URL slug is required.';
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(bikeFormData.slug.trim())) {
      errs.slug = 'Slug must contain only lowercase alphanumeric characters and single hyphens.';
    }
    if (!bikeFormData.brand) {
      errs.brand = 'Brand selection is required.';
    }
    if (!bikeFormData.category) {
      errs.category = 'Category selection is required.';
    }
    if (bikeFormData.minPrice === '' || isNaN(Number(bikeFormData.minPrice)) || Number(bikeFormData.minPrice) < 0) {
      errs.minPrice = 'Valid minimum ex-showroom price is required.';
    }
    if (bikeFormData.maxPrice === '' || isNaN(Number(bikeFormData.maxPrice)) || Number(bikeFormData.maxPrice) < 0) {
      errs.maxPrice = 'Valid maximum ex-showroom price is required.';
    }
    if (
      !errs.minPrice &&
      !errs.maxPrice &&
      Number(bikeFormData.minPrice) > Number(bikeFormData.maxPrice)
    ) {
      errs.maxPrice = 'Max price cannot be less than Min price.';
    }
    return errs;
  };

  const handleSubmitBike = async (e, onSuccess) => {
    if (e && e.preventDefault) e.preventDefault();
    const errs = validateBikeForm();
    if (Object.keys(errs).length > 0) {
      setBikeFormErrors(errs);
      return;
    }

    setIsSubmittingBike(true);
    setBikeFormErrors({});

    const galleryArray = bikeFormData.galleryText
      ? bikeFormData.galleryText
          .split(/[\n,]/)
          .map((url) => url.trim())
          .filter(Boolean)
      : [];

    const payload = {
      name: bikeFormData.name.trim(),
      slug: bikeFormData.slug.trim().toLowerCase(),
      brand: bikeFormData.brand,
      category: bikeFormData.category,
      tagline: bikeFormData.tagline.trim(),
      description: bikeFormData.description.trim(),
      priceRange: {
        minPrice: Number(bikeFormData.minPrice),
        maxPrice: Number(bikeFormData.maxPrice),
        currency: 'INR'
      },
      fuelType: bikeFormData.fuelType,
      transmission: bikeFormData.transmission.trim(),
      engine: {
        displacementCc: Number(bikeFormData.displacementCc) || 0,
        maxPower: bikeFormData.maxPower.trim(),
        maxTorque: bikeFormData.maxTorque.trim(),
        cooling: bikeFormData.cooling,
        emissionStandard: bikeFormData.emissionStandard.trim()
      },
      mileage: {
        estimatedKmpl: Number(bikeFormData.estimatedKmpl) || 0,
        certifiedRangeKm: Number(bikeFormData.certifiedRangeKm) || 0
      },
      brakes: {
        front: bikeFormData.frontBrake,
        rear: bikeFormData.rearBrake,
        absType: bikeFormData.absType
      },
      images: {
        heroImage: bikeFormData.heroImage.trim(),
        gallery: galleryArray
      },
      isFeatured: bikeFormData.isFeatured,
      isActive: bikeFormData.isActive
    };

    try {
      if (editingBike) {
        await adminService.updateBike(editingBike._id, payload);
        if (onSuccess) {
          onSuccess('success', `Bike '${payload.name}' updated successfully.`);
        }
      } else {
        await adminService.createBike(payload);
        if (onSuccess) {
          onSuccess('success', `Bike '${payload.name}' added to catalogue.`);
        }
      }
      setIsBikeModalOpen(false);
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Operation failed.';
      setBikeFormErrors({ general: msg });
    } finally {
      setIsSubmittingBike(false);
    }
  };

  return {
    isBikeModalOpen,
    setIsBikeModalOpen,
    editingBike,
    bikeFormData,
    setBikeFormData,
    bikeFormErrors,
    setBikeFormErrors,
    isSubmittingBike,
    bikeFormTab,
    setBikeFormTab,
    handleOpenCreateBike,
    handleOpenEditBike,
    handleCloseBikeModal,
    validateBikeForm,
    handleSubmitBike,
    slugify
  };
};

export default useBikeForm;
