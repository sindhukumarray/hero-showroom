import { useState, useCallback } from 'react';
import { adminService } from '../services';

export const SHOWROOM_TYPES = [
  'Standard Dealership',
  'Premia Flagship',
  'Experience Center',
  'Service Hub'
];

export const slugify = (text) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[\s\W-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

const INITIAL_FORM_DATA = {
  name: '',
  slug: '',
  brand: '',
  city: '',
  dealerName: '',
  showroomType: 'Standard Dealership',
  fullAddress: '',
  street: '',
  area: '',
  pincode: '',
  phone: '',
  alternatePhone: '',
  email: '',
  website: '',
  latitude: '',
  longitude: '',
  openingHoursText: '9:00 AM - 8:00 PM',
  daysOpen: 'Monday to Sunday',
  facilities: 'Test Rides Available, Authorized Service',
  exteriorImage: '',
  isVerified: false,
  isActive: true
};

/**
 * Custom hook for showroom form management, controlled input updates,
 * slug generation, GeoJSON coordinate conversions, validation, and submission.
 */
export const useShowroomForm = () => {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingShowroom, setEditingShowroom] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenCreateModal = useCallback((brands = [], cities = []) => {
    setEditingShowroom(null);
    setFormData({
      ...INITIAL_FORM_DATA,
      brand: brands.length > 0 ? brands[0]._id : '',
      city: cities.length > 0 ? cities[0]._id : ''
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((showroom) => {
    setEditingShowroom(showroom);
    setFormData({
      name: showroom.name || '',
      slug: showroom.slug || '',
      brand: showroom.brand?._id || showroom.brand || '',
      city: showroom.city?._id || showroom.city || '',
      dealerName: showroom.dealerName || '',
      showroomType: showroom.showroomType || 'Standard Dealership',
      fullAddress: showroom.address?.fullAddress || '',
      street: showroom.address?.street || '',
      area: showroom.address?.area || '',
      pincode: showroom.address?.pincode || '',
      phone: showroom.contact?.phone || '',
      alternatePhone: showroom.contact?.alternatePhone || '',
      email: showroom.contact?.email || '',
      website: showroom.contact?.website || '',
      latitude:
        showroom.location?.coordinates && showroom.location.coordinates[1] !== undefined
          ? String(showroom.location.coordinates[1])
          : '',
      longitude:
        showroom.location?.coordinates && showroom.location.coordinates[0] !== undefined
          ? String(showroom.location.coordinates[0])
          : '',
      openingHoursText: showroom.openingHours?.displayText || '9:00 AM - 8:00 PM',
      daysOpen: showroom.openingHours?.daysOpen || 'Monday to Sunday',
      facilities: Array.isArray(showroom.facilities)
        ? showroom.facilities.join(', ')
        : 'Test Rides Available, Authorized Service',
      exteriorImage: showroom.images?.exterior || '',
      isVerified: Boolean(showroom.isVerified),
      isActive: Boolean(showroom.isActive)
    });
    setFormErrors({});
    setIsFormModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsFormModalOpen(false);
  }, []);

  const handleNameChange = useCallback((e) => {
    const newName = e.target.value;
    setFormData((prev) => {
      if (!editingShowroom) {
        return {
          ...prev,
          name: newName,
          slug: slugify(newName)
        };
      }
      return { ...prev, name: newName };
    });
  }, [editingShowroom]);

  const handleFieldChange = useCallback((field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const validateForm = useCallback(() => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = 'Showroom name is required';
    } else if (formData.name.trim().length < 2 || formData.name.trim().length > 150) {
      errs.name = 'Showroom name must be between 2 and 150 characters';
    }

    if (!formData.slug.trim()) {
      errs.slug = 'Slug is required';
    } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(formData.slug.trim())) {
      errs.slug = 'Slug must only contain lowercase alphanumeric characters and single hyphens';
    }

    if (!formData.brand) {
      errs.brand = 'Brand selection is required';
    }

    if (!formData.city) {
      errs.city = 'City selection is required';
    }

    if (!formData.fullAddress.trim()) {
      errs.fullAddress = 'Full address is required';
    } else if (formData.fullAddress.trim().length < 5) {
      errs.fullAddress = 'Full address must be at least 5 characters long';
    }

    if (!formData.phone.trim()) {
      errs.phone = 'Contact phone number is required';
    } else if (formData.phone.trim().length < 7) {
      errs.phone = 'Please provide a valid phone number';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errs.email = 'Please provide a valid email address';
      }
    }

    if (formData.latitude !== '') {
      const lat = Number(formData.latitude);
      if (isNaN(lat) || lat < -90 || lat > 90) {
        errs.latitude = 'Latitude must be a number between -90 and 90';
      }
    }

    if (formData.longitude !== '') {
      const lng = Number(formData.longitude);
      if (isNaN(lng) || lng < -180 || lng > 180) {
        errs.longitude = 'Longitude must be a number between -180 and 180';
      }
    }

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  }, [formData]);

  const handleSubmitForm = useCallback(async (e, callbacks = {}) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!validateForm()) return false;

    try {
      setIsSubmitting(true);

      const parsedFacilities = formData.facilities
        ? formData.facilities
            .split(',')
            .map((f) => f.trim())
            .filter(Boolean)
        : [];

      const payload = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
        brand: formData.brand,
        city: formData.city,
        dealerName: formData.dealerName.trim(),
        showroomType: formData.showroomType,
        address: {
          fullAddress: formData.fullAddress.trim(),
          street: formData.street.trim(),
          area: formData.area.trim(),
          pincode: formData.pincode.trim()
        },
        contact: {
          phone: formData.phone.trim(),
          alternatePhone: formData.alternatePhone.trim(),
          email: formData.email.trim().toLowerCase(),
          website: formData.website.trim()
        },
        openingHours: {
          displayText: formData.openingHoursText.trim() || '9:00 AM - 8:00 PM',
          daysOpen: formData.daysOpen.trim() || 'Monday to Sunday'
        },
        facilities: parsedFacilities,
        images: {
          exterior: formData.exteriorImage.trim(),
          interior: []
        },
        isVerified: formData.isVerified,
        isActive: formData.isActive
      };

      // GeoJSON coordinate ordering [longitude, latitude]
      if (formData.longitude !== '' && formData.latitude !== '') {
        payload.location = {
          type: 'Point',
          coordinates: [Number(formData.longitude), Number(formData.latitude)]
        };
      }

      if (editingShowroom) {
        await adminService.updateShowroom(editingShowroom._id, payload);
        if (callbacks.showFeedback) {
          callbacks.showFeedback('success', `Showroom "${payload.name}" updated successfully.`);
        }
      } else {
        await adminService.createShowroom(payload);
        if (callbacks.showFeedback) {
          callbacks.showFeedback('success', `Showroom "${payload.name}" created successfully.`);
        }
      }

      setIsFormModalOpen(false);
      if (callbacks.onSuccess) {
        await callbacks.onSuccess();
      }
      return true;
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to save showroom.';
      const details = err?.response?.data?.errors;
      const combinedMsg = Array.isArray(details) && details.length > 0 ? `${msg}: ${details.join(', ')}` : msg;
      setFormErrors((prev) => ({ ...prev, general: combinedMsg }));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, editingShowroom, validateForm]);

  return {
    isFormModalOpen,
    editingShowroom,
    formData,
    formErrors,
    isSubmitting,
    handleOpenCreateModal,
    handleOpenEditModal,
    handleCloseModal,
    handleNameChange,
    handleFieldChange,
    handleSubmitForm
  };
};

export default useShowroomForm;
