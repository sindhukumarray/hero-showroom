import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminBikesPage from './AdminBikesPage';
import { adminService } from '../../services';

const mockBrands = [
  { _id: 'brand-1', name: 'Hero MotoCorp' },
  { _id: 'brand-2', name: 'Hero Premia' }
];

const mockBikes = [
  {
    _id: 'bike-1',
    name: 'Splendor Plus XTEC',
    slug: 'splendor-plus-xtec',
    brand: { _id: 'brand-1', name: 'Hero MotoCorp' },
    category: 'Commuter',
    tagline: 'Desh Ki Dhadkan',
    description: 'Reliable commuter motorcycle.',
    priceRange: { minPrice: 75000, maxPrice: 85000, currency: 'INR' },
    engine: {
      displacementCc: 97.2,
      maxPower: '8.02 PS @ 8000 rpm',
      maxTorque: '8.05 Nm @ 6000 rpm',
      cooling: 'Air Cooled',
      emissionStandard: 'BS6 Phase 2'
    },
    fuelType: 'Petrol',
    transmission: '4 Speed Constant Mesh',
    mileage: { estimatedKmpl: 65, certifiedRangeKm: 0 },
    brakes: { front: 'Disc', rear: 'Drum', absType: 'Single Channel ABS' },
    images: {
      heroImage: 'https://example.com/splendor.jpg',
      gallery: ['https://example.com/gallery1.jpg']
    },
    isFeatured: true,
    isActive: true,
    variantCount: 2
  },
  {
    _id: 'bike-2',
    name: 'Karizma XMR 210',
    slug: 'karizma-xmr-210',
    brand: { _id: 'brand-2', name: 'Hero Premia' },
    category: 'Sport',
    tagline: 'The Legend Returns',
    description: 'Flagship supersport motorcycle.',
    priceRange: { minPrice: 180000, maxPrice: 200000, currency: 'INR' },
    engine: {
      displacementCc: 210,
      maxPower: '25.5 PS @ 9250 rpm',
      maxTorque: '20.4 Nm @ 7250 rpm',
      cooling: 'Liquid Cooled',
      emissionStandard: 'BS6 Phase 2'
    },
    fuelType: 'Petrol',
    transmission: '6 Speed Manual',
    mileage: { estimatedKmpl: 35, certifiedRangeKm: 0 },
    brakes: { front: 'Disc', rear: 'Disc', absType: 'Dual Channel ABS' },
    images: { heroImage: '', gallery: [] },
    isFeatured: false,
    isActive: false,
    variantCount: 1
  }
];

const mockVariants = [
  {
    _id: 'variant-1',
    name: 'Self Start Drum Alloy',
    slug: 'self-start-drum-alloy',
    exShowroomPrice: 78000,
    colors: [{ name: 'Black Red', hexCode: '#c5221f', image: '' }],
    keySpecifications: {
      kerbWeightKg: 112,
      fuelCapacityLitres: 9.8,
      seatHeightMm: 785,
      groundClearanceMm: 165
    },
    keyFeatures: ['i3S Technology', 'Digital Speedometer'],
    isActive: true
  },
  {
    _id: 'variant-2',
    name: 'Self Start Disc Alloy',
    slug: 'self-start-disc-alloy',
    exShowroomPrice: 82000,
    colors: [{ name: 'Canvas Black', hexCode: '#111111', image: '' }],
    keySpecifications: {
      kerbWeightKg: 114,
      fuelCapacityLitres: 9.8,
      seatHeightMm: 785,
      groundClearanceMm: 165
    },
    keyFeatures: ['Front Disc', 'i3S Technology'],
    isActive: false
  }
];

describe('AdminBikesPage Modular Component Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.spyOn(adminService, 'getBrands').mockResolvedValue({
      success: true,
      data: mockBrands
    });

    vi.spyOn(adminService, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: mockBikes.length, pages: 1 }
    });

    vi.spyOn(adminService, 'createBike').mockResolvedValue({
      success: true,
      data: { _id: 'bike-new', name: 'Hero Xtreme 160R' }
    });

    vi.spyOn(adminService, 'updateBike').mockResolvedValue({
      success: true,
      data: { ...mockBikes[0], name: 'Splendor Plus XTEC Updated' }
    });

    vi.spyOn(adminService, 'updateBikeStatus').mockResolvedValue({
      success: true,
      data: { ...mockBikes[0], isActive: false }
    });

    vi.spyOn(adminService, 'deleteBike').mockResolvedValue({
      success: true,
      message: 'Bike Splendor Plus XTEC processed successfully.'
    });

    vi.spyOn(adminService, 'getBikeVariants').mockResolvedValue({
      success: true,
      data: mockVariants
    });

    vi.spyOn(adminService, 'createBikeVariant').mockResolvedValue({
      success: true,
      data: { _id: 'var-new', name: 'Hero XTEC Stealth' }
    });

    vi.spyOn(adminService, 'updateBikeVariant').mockResolvedValue({
      success: true,
      data: { ...mockVariants[0], name: 'Self Start Drum Alloy Pro' }
    });

    vi.spyOn(adminService, 'updateBikeVariantStatus').mockResolvedValue({
      success: true,
      data: { ...mockVariants[0], isActive: false }
    });

    vi.spyOn(adminService, 'deleteBikeVariant').mockResolvedValue({
      success: true,
      message: 'Variant Self Start Drum Alloy processed successfully.'
    });
  });

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <AdminBikesPage />
      </MemoryRouter>
    );

  it('renders motorcycle catalogue, header, and summary KPI metrics', async () => {
    renderComponent();

    // Verify header
    expect(screen.getByText('Bike Catalogue Management')).toBeInTheDocument();
    expect(
      screen.getByText(/manage motorcycle models, pricing tiers, specifications, and trims/i)
    ).toBeInTheDocument();

    // Verify bike cards
    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
      expect(screen.getByText('Karizma XMR 210')).toBeInTheDocument();
    });

    // Verify KPI metrics cards
    expect(screen.getByText('Total Models')).toBeInTheDocument();
    expect(screen.getByText('Active Models')).toBeInTheDocument();
    expect(screen.getByText('Featured Models')).toBeInTheDocument();
    expect(screen.getByText('Archived Models')).toBeInTheDocument();
    expect(screen.getByText('Page Variants')).toBeInTheDocument();

    // Total Models: 2, Active: 1, Featured: 1, Archived: 1, Page Variants: 3 (2 + 1)
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders loading state when initial data is being fetched', async () => {
    vi.spyOn(adminService, 'getBikes').mockReturnValue(new Promise(() => {}));
    renderComponent();

    expect(screen.getByRole('status', { name: /loading bike catalogue/i })).toBeInTheDocument();
  });

  it('renders error state and retries on failure', async () => {
    vi.spyOn(adminService, 'getBikes').mockRejectedValueOnce(
      new Error('Failed to load bike catalogue from server')
    );
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Failed to load bike catalogue from server')).toBeInTheDocument();
    });

    const retryBtn = screen.getByRole('button', { name: /retry/i });
    expect(retryBtn).toBeInTheDocument();

    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });
  });

  it('renders empty state when no bikes are returned', async () => {
    vi.spyOn(adminService, 'getBikes').mockResolvedValue({
      success: true,
      data: [],
      meta: { page: 1, limit: 12, total: 0, pages: 1 }
    });
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('No bikes found')).toBeInTheDocument();
      expect(
        screen.getByText(/try adjusting your search criteria or add a new motorcycle model/i)
      ).toBeInTheDocument();
    });
  });

  it('filters bikes by search keyword, category, brand, and status', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    // Search input
    const searchInput = screen.getByPlaceholderText(/search by bike name, slug, tagline/i);
    fireEvent.change(searchInput, { target: { value: 'Splendor' } });

    await waitFor(() => {
      expect(adminService.getBikes).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'Splendor' })
      );
    });

    // Category filter
    const categorySelect = screen.getByRole('combobox', { name: /filter by category/i });
    fireEvent.change(categorySelect, { target: { value: 'Sport' } });

    await waitFor(() => {
      expect(adminService.getBikes).toHaveBeenCalledWith(
        expect.objectContaining({ category: 'Sport' })
      );
    });

    // Brand filter
    const brandSelect = screen.getByRole('combobox', { name: /filter by brand/i });
    fireEvent.change(brandSelect, { target: { value: 'brand-1' } });

    await waitFor(() => {
      expect(adminService.getBikes).toHaveBeenCalledWith(
        expect.objectContaining({ brand: 'brand-1' })
      );
    });

    // Status quick button: Inactive
    const inactivePill = screen.getByRole('button', { name: /^inactive$/i });
    fireEvent.click(inactivePill);

    await waitFor(() => {
      expect(adminService.getBikes).toHaveBeenCalledWith(
        expect.objectContaining({ isActive: 'false' })
      );
    });

    // Clear filters button
    const clearFiltersBtn = screen.getByRole('button', { name: /clear filters/i });
    expect(clearFiltersBtn).toBeInTheDocument();
    fireEvent.click(clearFiltersBtn);

    await waitFor(() => {
      expect(searchInput.value).toBe('');
      expect(categorySelect.value).toBe('all');
      expect(brandSelect.value).toBe('all');
    });
  });

  it('handles catalogue pagination controls and page transitions', async () => {
    vi.spyOn(adminService, 'getBikes').mockResolvedValue({
      success: true,
      data: mockBikes,
      meta: { page: 1, limit: 12, total: 24, pages: 2 }
    });
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText(/showing page/i)).toBeInTheDocument();
      expect(screen.getByText('24')).toBeInTheDocument();
    });

    const prevBtn = screen.getByRole('button', { name: /previous/i });
    const nextBtn = screen.getByRole('button', { name: /next/i });

    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeEnabled();

    fireEvent.click(nextBtn);

    await waitFor(() => {
      expect(adminService.getBikes).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2 })
      );
    });
  });

  it('opens create bike modal, switches tabs, validates inputs, and submits new bike', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const addBikeBtn = screen.getByRole('button', { name: /^add new bike$/i });
    fireEvent.click(addBikeBtn);

    // Modal opens
    expect(screen.getByRole('dialog', { name: /add new bike model/i })).toBeInTheDocument();

    // Check tab navigation buttons
    expect(screen.getByRole('button', { name: /basic info & pricing/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^engine$/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /specs & brakes/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /images & media/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /visibility & status/i })).toBeInTheDocument();

    // Tab 1: Fill Basic Info
    const nameInput = screen.getByPlaceholderText(/e\.g\. hero splendor plus xtec/i);
    fireEvent.change(nameInput, { target: { value: 'Hero Xtreme 160R' } });

    const slugInput = screen.getByPlaceholderText(/e\.g\. hero-splendor-plus-xtec/i);
    expect(slugInput.value).toBe('hero-xtreme-160r');

    const minPriceInput = screen.getByPlaceholderText(/e\.g\. 75000/i);
    fireEvent.change(minPriceInput, { target: { value: '120000' } });

    const maxPriceInput = screen.getByPlaceholderText(/e\.g\. 85000/i);
    fireEvent.change(maxPriceInput, { target: { value: '135000' } });

    // Switch to Engine tab
    const engineTabBtn = screen.getByRole('button', { name: /^engine$/i });
    fireEvent.click(engineTabBtn);
    const displacementInput = screen.getByPlaceholderText(/e\.g\. 97\.2/i);
    fireEvent.change(displacementInput, { target: { value: '163' } });

    // Switch to Media tab
    const mediaTabBtn = screen.getByRole('button', { name: /images & media/i });
    fireEvent.click(mediaTabBtn);
    const heroImageInput = screen.getByPlaceholderText(/https:\/\/images\.example\.com\/bikes\/hero-splendor\.jpg/i);
    fireEvent.change(heroImageInput, { target: { value: 'https://example.com/xtreme.jpg' } });

    // Switch to Visibility & Status tab
    const statusTabBtn = screen.getByRole('button', { name: /visibility & status/i });
    fireEvent.click(statusTabBtn);
    const featuredCheckbox = screen.getByLabelText(/featured on home \/ top of catalogue/i);
    fireEvent.click(featuredCheckbox);
    expect(featuredCheckbox).toBeChecked();

    // Submit form via persistent submit button
    const submitBtn = screen.getByRole('button', { name: /create bike model/i });
    fireEvent.submit(submitBtn.closest('form'));

    await waitFor(() => {
      expect(adminService.createBike).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Hero Xtreme 160R',
          slug: 'hero-xtreme-160r',
          priceRange: expect.objectContaining({
            minPrice: 120000,
            maxPrice: 135000
          }),
          isFeatured: true
        })
      );
    });

    // Feedback toast displayed
    await waitFor(() => {
      expect(screen.getByText(/bike 'hero xtreme 160r' added to catalogue\./i)).toBeInTheDocument();
    });
  });

  it('opens edit bike modal with prepopulated bike details and submits update', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const editBtns = screen.getAllByRole('button', { name: /edit bike model/i });
    fireEvent.click(editBtns[0]);

    // Modal title indicates editing
    expect(screen.getByRole('dialog', { name: /edit bike: splendor plus xtec/i })).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText(/e\.g\. hero splendor plus xtec/i);
    expect(nameInput.value).toBe('Splendor Plus XTEC');

    fireEvent.change(nameInput, { target: { value: 'Splendor Plus XTEC Updated' } });

    const submitBtn = screen.getByRole('button', { name: /update bike model/i });
    fireEvent.submit(submitBtn.closest('form'));

    await waitFor(() => {
      expect(adminService.updateBike).toHaveBeenCalledWith(
        'bike-1',
        expect.objectContaining({
          name: 'Splendor Plus XTEC Updated'
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText(/bike 'splendor plus xtec updated' updated successfully\./i)).toBeInTheDocument();
    });
  });

  it('toggles bike active status', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    // Bike 1 is active, so card shows 'Deactivate' button
    const deactivateBtn = screen.getByRole('button', { name: /^deactivate$/i });
    fireEvent.click(deactivateBtn);

    await waitFor(() => {
      expect(adminService.updateBikeStatus).toHaveBeenCalledWith('bike-1', false);
    });

    await waitFor(() => {
      expect(screen.getByText(/bike 'splendor plus xtec' deactivated successfully\./i)).toBeInTheDocument();
    });
  });

  it('opens safe-deactivate bike modal and confirms deletion', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const deleteBtns = screen.getAllByRole('button', { name: /delete or deactivate bike model/i });
    fireEvent.click(deleteBtns[0]);

    // Delete modal opens
    expect(screen.getByRole('dialog', { name: /delete or safe-deactivate bike model/i })).toBeInTheDocument();
    expect(screen.getByText(/safety guard active/i)).toBeInTheDocument();
    expect(screen.getByText(/are you sure you want to proceed with removing/i)).toBeInTheDocument();

    const confirmBtn = screen.getByRole('button', { name: /confirm remove/i });
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(adminService.deleteBike).toHaveBeenCalledWith('bike-1');
    });

    await waitFor(() => {
      expect(screen.getByText(/bike splendor plus xtec processed successfully\./i)).toBeInTheDocument();
    });
  });

  it('opens variant management modal and loads variants', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    // Modal opens
    await waitFor(() => {
      expect(screen.getByRole('dialog', { name: /variants: splendor plus xtec/i })).toBeInTheDocument();
      expect(adminService.getBikeVariants).toHaveBeenCalledWith('bike-1', expect.anything());
    });

    // Variants rendered
    expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    expect(screen.getByText('Self Start Disc Alloy')).toBeInTheDocument();
    expect(screen.getByText('₹78,000')).toBeInTheDocument();
    expect(screen.getByText('₹82,000')).toBeInTheDocument();
  });

  it('adds, updates, and removes color swatches while preserving minimum required color row', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    });

    const addVariantBtn = screen.getByRole('button', { name: /add variant trim/i });
    fireEvent.click(addVariantBtn);

    // Initial state: exactly 1 color row
    let colorNameInputs = screen.getAllByPlaceholderText(/color name/i);
    expect(colorNameInputs).toHaveLength(1);
    expect(colorNameInputs[0].value).toBe('Standard Black');

    // Minimum required row constraint: remove button is not displayed when only 1 row exists
    expect(screen.queryByTitle('Remove Color')).not.toBeInTheDocument();

    // 1. Add color swatch
    const addColorBtn = screen.getByRole('button', { name: /add color/i });
    fireEvent.click(addColorBtn);

    colorNameInputs = screen.getAllByPlaceholderText(/color name/i);
    expect(colorNameInputs).toHaveLength(2);

    // 2. Update second color swatch name and hex
    const colorHexInputs = screen.getAllByTitle('Choose Color Hex');
    fireEvent.change(colorNameInputs[1], { target: { value: 'Matte Nexus Blue' } });
    fireEvent.change(colorHexInputs[1], { target: { value: '#0033aa' } });

    expect(colorNameInputs[1].value).toBe('Matte Nexus Blue');
    expect(colorHexInputs[1].value).toBe('#0033aa');

    // 3. Remove second color swatch
    const removeButtons = screen.getAllByTitle('Remove Color');
    expect(removeButtons).toHaveLength(2);
    fireEvent.click(removeButtons[1]);

    // Preserves the single remaining row, remove button disappears
    colorNameInputs = screen.getAllByPlaceholderText(/color name/i);
    expect(colorNameInputs).toHaveLength(1);
    expect(screen.queryByTitle('Remove Color')).not.toBeInTheDocument();
  });

  it('handles invalid color validation and submission behavior', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    });

    const addVariantBtn = screen.getByRole('button', { name: /add variant trim/i });
    fireEvent.click(addVariantBtn);

    // Provide invalid variant name (too short)
    const nameInput = screen.getByPlaceholderText(/e\.g\. self start drum alloy wheel bs6/i);
    fireEvent.change(nameInput, { target: { value: 'A' } });

    const submitBtn = screen.getByRole('button', { name: /create variant/i });
    fireEvent.submit(submitBtn.closest('form'));

    // Validation prevents API submission
    expect(screen.getByText(/variant name must be at least 2 characters/i)).toBeInTheDocument();
    expect(adminService.createBikeVariant).not.toHaveBeenCalled();

    // Now supply valid variant name and price, but clear color name
    fireEvent.change(nameInput, { target: { value: 'Valid Trim Edition' } });
    const priceInput = screen.getByPlaceholderText(/e\.g\. 78000/i);
    fireEvent.change(priceInput, { target: { value: '85000' } });

    const colorNameInput = screen.getByPlaceholderText(/color name/i);
    fireEvent.change(colorNameInput, { target: { value: '   ' } }); // empty / whitespace color name

    fireEvent.submit(submitBtn.closest('form'));

    // Empty color entries are filtered out before payload submission
    await waitFor(() => {
      expect(adminService.createBikeVariant).toHaveBeenCalledWith(
        'bike-1',
        expect.objectContaining({
          name: 'Valid Trim Edition',
          colors: []
        })
      );
    });
  });

  it('edits an existing bike variant and verifies the update payload', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    });

    // Click edit on the first variant
    const editVariantBtns = screen.getAllByTitle('Edit Variant');
    fireEvent.click(editVariantBtns[0]);

    // Verifies edit mode and prepopulation
    expect(screen.getByText('Edit Variant: Self Start Drum Alloy')).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText(/e\.g\. self start drum alloy wheel bs6/i);
    expect(nameInput.value).toBe('Self Start Drum Alloy');

    const priceInput = screen.getByPlaceholderText(/e\.g\. 78000/i);
    expect(priceInput.value).toBe('78000');

    // Edit fields
    fireEvent.change(nameInput, { target: { value: 'Self Start Drum Alloy Pro' } });
    fireEvent.change(priceInput, { target: { value: '79500' } });

    const submitBtn = screen.getByRole('button', { name: /update variant/i });
    fireEvent.submit(submitBtn.closest('form'));

    await waitFor(() => {
      expect(adminService.updateBikeVariant).toHaveBeenCalledWith(
        'bike-1',
        'variant-1',
        expect.objectContaining({
          name: 'Self Start Drum Alloy Pro',
          exShowroomPrice: 79500
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText(/variant 'self start drum alloy pro' updated successfully\./i)).toBeInTheDocument();
    });
  });

  it('creates a new variant trim with dynamic colors', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    });

    const addVariantBtn = screen.getByRole('button', { name: /add variant trim/i });
    fireEvent.click(addVariantBtn);

    // Form appears
    expect(screen.getByText('New Variant Trim')).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText(/e\.g\. self start drum alloy wheel bs6/i);
    fireEvent.change(nameInput, { target: { value: 'Hero XTEC Stealth' } });

    const priceInput = screen.getByPlaceholderText(/e\.g\. 78000/i);
    fireEvent.change(priceInput, { target: { value: '88000' } });

    // Dynamic color row
    const addColorBtn = screen.getByRole('button', { name: /add color/i });
    fireEvent.click(addColorBtn);

    const submitBtn = screen.getByRole('button', { name: /create variant/i });
    fireEvent.submit(submitBtn.closest('form'));

    await waitFor(() => {
      expect(adminService.createBikeVariant).toHaveBeenCalledWith(
        'bike-1',
        expect.objectContaining({
          name: 'Hero XTEC Stealth',
          slug: 'hero-xtec-stealth',
          exShowroomPrice: 88000
        })
      );
    });

    await waitFor(() => {
      expect(screen.getByText(/variant 'hero xtec stealth' added to splendor plus xtec\./i)).toBeInTheDocument();
    });
  });

  it('toggles variant active status and confirms variant deletion', async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.getByText('Splendor Plus XTEC')).toBeInTheDocument();
    });

    const manageVariantsBtns = screen.getAllByRole('button', { name: /manage variants/i });
    fireEvent.click(manageVariantsBtns[0]);

    await waitFor(() => {
      expect(screen.getByText('Self Start Drum Alloy')).toBeInTheDocument();
    });

    // Toggle variant status
    const deactivateVariantBtn = screen.getByTitle('Deactivate Variant');
    fireEvent.click(deactivateVariantBtn);

    await waitFor(() => {
      expect(adminService.updateBikeVariantStatus).toHaveBeenCalledWith('bike-1', 'variant-1', false);
    });

    // Delete variant
    const deleteVariantBtn = screen.getAllByTitle('Delete Variant')[0];
    fireEvent.click(deleteVariantBtn);

    // With useId fix on Modal, getByRole('dialog', { name: ... }) resolves unambiguously
    expect(screen.getByRole('dialog', { name: /delete or safe-deactivate variant/i })).toBeInTheDocument();
    expect(screen.getByText(/confirm removal of variant/i)).toBeInTheDocument();

    const confirmDeleteBtn = screen.getByRole('button', { name: /confirm remove/i });
    fireEvent.click(confirmDeleteBtn);

    await waitFor(() => {
      expect(adminService.deleteBikeVariant).toHaveBeenCalledWith('bike-1', 'variant-1');
    });

    await waitFor(() => {
      expect(screen.getByText(/variant self start drum alloy processed successfully\./i)).toBeInTheDocument();
    });
  });
});
