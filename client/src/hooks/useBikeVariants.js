import { useState, useCallback } from 'react';
import { adminService } from '../services';

const initialVariantForm = {
  name: '',
  slug: '',
  exShowroomPrice: '',
  colors: [{ name: 'Standard Black', hexCode: '#111111', image: '' }],
  kerbWeightKg: '',
  fuelCapacityLitres: '',
  seatHeightMm: '',
  groundClearanceMm: '',
  keyFeaturesText: '',
  isActive: true
};

/**
 * Custom hook managing bike variants, colorways, technical trims, and CRUD.
 */
export const useBikeVariants = () => {
  const [activeVariantBike, setActiveVariantBike] = useState(null);
  const [variants, setVariants] = useState([]);
  const [isLoadingVariants, setIsLoadingVariants] = useState(false);
  const [variantError, setVariantError] = useState(null);

  const [isVariantFormOpen, setIsVariantFormOpen] = useState(false);
  const [editingVariant, setEditingVariant] = useState(null);
  const [variantFormData, setVariantFormData] = useState(initialVariantForm);
  const [variantFormErrors, setVariantFormErrors] = useState({});
  const [isSubmittingVariant, setIsSubmittingVariant] = useState(false);

  const [deleteVariantTarget, setDeleteVariantTarget] = useState(null);
  const [isDeletingVariant, setIsDeletingVariant] = useState(false);

  const loadVariantsForBike = useCallback(async (bike) => {
    if (!bike) return;
    setIsLoadingVariants(true);
    setVariantError(null);
    try {
      const res = await adminService.getBikeVariants(bike._id, { limit: 100, isActive: 'all' });
      setVariants(res?.data || []);
    } catch (err) {
      setVariantError(err?.response?.data?.message || 'Failed to load bike variants.');
    } finally {
      setIsLoadingVariants(false);
    }
  }, []);

  const handleOpenVariantManagement = (bike) => {
    setActiveVariantBike(bike);
    setIsVariantFormOpen(false);
    setEditingVariant(null);
    loadVariantsForBike(bike);
  };

  const handleCloseVariantManagement = () => {
    if (!isSubmittingVariant && !isDeletingVariant) {
      setActiveVariantBike(null);
      setIsVariantFormOpen(false);
    }
  };

  const handleOpenCreateVariant = () => {
    setEditingVariant(null);
    setVariantFormData({
      ...initialVariantForm,
      colors: [{ name: 'Standard Black', hexCode: '#111111', image: '' }]
    });
    setVariantFormErrors({});
    setIsVariantFormOpen(true);
  };

  const handleOpenEditVariant = (variant) => {
    setEditingVariant(variant);
    setVariantFormData({
      name: variant.name || '',
      slug: variant.slug || '',
      exShowroomPrice: variant.exShowroomPrice ?? '',
      colors: Array.isArray(variant.colors) && variant.colors.length > 0
        ? variant.colors.map((c) => ({
            name: c.name || '',
            hexCode: c.hexCode || '#000000',
            image: c.image || ''
          }))
        : [{ name: 'Standard', hexCode: '#000000', image: '' }],
      kerbWeightKg: variant.keySpecifications?.kerbWeightKg ?? '',
      fuelCapacityLitres: variant.keySpecifications?.fuelCapacityLitres ?? '',
      seatHeightMm: variant.keySpecifications?.seatHeightMm ?? '',
      groundClearanceMm: variant.keySpecifications?.groundClearanceMm ?? '',
      keyFeaturesText: Array.isArray(variant.keyFeatures) ? variant.keyFeatures.join(', ') : '',
      isActive: variant.isActive !== undefined ? Boolean(variant.isActive) : true
    });
    setVariantFormErrors({});
    setIsVariantFormOpen(true);
  };

  const handleCloseVariantForm = () => {
    setIsVariantFormOpen(false);
  };

  const handleAddColorRow = () => {
    setVariantFormData((prev) => ({
      ...prev,
      colors: [...prev.colors, { name: '', hexCode: '#c5221f', image: '' }]
    }));
  };

  const handleRemoveColorRow = (idx) => {
    setVariantFormData((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== idx)
    }));
  };

  const handleColorChange = (idx, field, val) => {
    setVariantFormData((prev) => {
      const nextColors = [...prev.colors];
      nextColors[idx] = { ...nextColors[idx], [field]: val };
      return { ...prev, colors: nextColors };
    });
  };

  const validateVariantForm = () => {
    const errs = {};
    if (!variantFormData.name.trim() || variantFormData.name.trim().length < 2) {
      errs.name = 'Variant name must be at least 2 characters.';
    }
    if (!variantFormData.slug.trim()) {
      errs.slug = 'Variant slug is required.';
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(variantFormData.slug.trim())) {
      errs.slug = 'Slug must contain only lowercase alphanumeric characters and hyphens.';
    }
    if (
      variantFormData.exShowroomPrice === '' ||
      isNaN(Number(variantFormData.exShowroomPrice)) ||
      Number(variantFormData.exShowroomPrice) < 0
    ) {
      errs.exShowroomPrice = 'Valid ex-showroom price is required.';
    }
    return errs;
  };

  const handleSubmitVariant = async (e, onSuccess) => {
    if (e && e.preventDefault) e.preventDefault();
    const errs = validateVariantForm();
    if (Object.keys(errs).length > 0) {
      setVariantFormErrors(errs);
      return;
    }

    setIsSubmittingVariant(true);
    setVariantFormErrors({});

    const featuresArray = variantFormData.keyFeaturesText
      ? variantFormData.keyFeaturesText
          .split(/[\n,]/)
          .map((f) => f.trim())
          .filter(Boolean)
      : [];

    const payload = {
      name: variantFormData.name.trim(),
      slug: variantFormData.slug.trim().toLowerCase(),
      exShowroomPrice: Number(variantFormData.exShowroomPrice),
      colors: variantFormData.colors.filter((c) => c.name.trim() !== ''),
      keySpecifications: {
        kerbWeightKg: Number(variantFormData.kerbWeightKg) || 0,
        fuelCapacityLitres: Number(variantFormData.fuelCapacityLitres) || 0,
        seatHeightMm: Number(variantFormData.seatHeightMm) || 0,
        groundClearanceMm: Number(variantFormData.groundClearanceMm) || 0
      },
      keyFeatures: featuresArray,
      isActive: variantFormData.isActive
    };

    try {
      if (editingVariant) {
        await adminService.updateBikeVariant(activeVariantBike._id, editingVariant._id, payload);
        if (onSuccess) {
          onSuccess('success', `Variant '${payload.name}' updated successfully.`);
        }
      } else {
        await adminService.createBikeVariant(activeVariantBike._id, payload);
        if (onSuccess) {
          onSuccess('success', `Variant '${payload.name}' added to ${activeVariantBike.name}.`);
        }
      }
      setIsVariantFormOpen(false);
      loadVariantsForBike(activeVariantBike);
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Operation failed.';
      setVariantFormErrors({ general: msg });
    } finally {
      setIsSubmittingVariant(false);
    }
  };

  const handleToggleVariantStatus = async (variant, onSuccess) => {
    if (!activeVariantBike) return;
    const nextStatus = !variant.isActive;
    try {
      await adminService.updateBikeVariantStatus(
        activeVariantBike._id,
        variant._id,
        nextStatus
      );
      setVariants((prev) =>
        prev.map((v) => (v._id === variant._id ? { ...v, isActive: nextStatus } : v))
      );
      if (onSuccess) {
        onSuccess('success', `Variant '${variant.name}' ${nextStatus ? 'activated' : 'deactivated'} successfully.`);
      }
    } catch (err) {
      if (onSuccess) {
        onSuccess('error', err?.response?.data?.message || 'Failed to update variant status.');
      }
    }
  };

  const handleConfirmDeleteVariant = async (onSuccess) => {
    if (!deleteVariantTarget || !activeVariantBike) return;
    setIsDeletingVariant(true);
    try {
      const res = await adminService.deleteBikeVariant(
        activeVariantBike._id,
        deleteVariantTarget._id
      );
      if (onSuccess) {
        onSuccess('success', res?.message || `Variant '${deleteVariantTarget.name}' processed successfully.`);
      }
      setDeleteVariantTarget(null);
      loadVariantsForBike(activeVariantBike);
    } catch (err) {
      if (onSuccess) {
        onSuccess('error', err?.response?.data?.message || 'Failed to delete variant.');
      }
    } finally {
      setIsDeletingVariant(false);
    }
  };

  return {
    activeVariantBike,
    setActiveVariantBike,
    variants,
    setVariants,
    isLoadingVariants,
    variantError,
    isVariantFormOpen,
    setIsVariantFormOpen,
    editingVariant,
    variantFormData,
    setVariantFormData,
    variantFormErrors,
    setVariantFormErrors,
    isSubmittingVariant,
    deleteVariantTarget,
    setDeleteVariantTarget,
    isDeletingVariant,
    loadVariantsForBike,
    handleOpenVariantManagement,
    handleCloseVariantManagement,
    handleOpenCreateVariant,
    handleOpenEditVariant,
    handleCloseVariantForm,
    handleAddColorRow,
    handleRemoveColorRow,
    handleColorChange,
    validateVariantForm,
    handleSubmitVariant,
    handleToggleVariantStatus,
    handleConfirmDeleteVariant
  };
};

export default useBikeVariants;
