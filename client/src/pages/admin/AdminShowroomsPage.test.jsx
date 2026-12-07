import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminShowroomsPage from './AdminShowroomsPage';
import { adminService } from '../../services';

const mockBrands = [
  { _id: 'brand-1', name: 'Hero Premia' },
  { _id: 'brand-2', name: 'Hero Motocorp' }
];

const mockCities = [
  { _id: 'city-1', name: 'Mumbai', state: 'Maharashtra', tier: 'Tier 1' },
  { _id: 'city-2', name: 'Bengaluru', state: 'Karnataka', tier: 'Tier 1' }
];

const mockShowrooms = [
  {
    _id: 'showroom-1',
    name: 'Hero Premia South Mumbai',
    slug: 'hero-premia-south-mumbai',
    dealerName: 'Apex Mobility LLP',
    showroomType: 'Premia Flagship',
    brand: { _id: 'brand-1', name: 'Hero Premia' },
    city: { _id: 'city-1', name: 'Mumbai', state: 'Maharashtra', tier: 'Tier 1' },
    address: {
      fullAddress: 'Plot 42, Senapati Bapat Marg, Lower Parel, Mumbai 400013',
      street: 'Senapati Bapat Marg',
      area: 'Lower Parel',
      pincode: '400013'
    },
    contact: {
      phone: '+91 98765 43210',
      alternatePhone: '022-24901234',
      email: 'southmumbai@heroshowroom.in',
      website: 'https://dealer.heromotocorp.com'
    },
    location: {
      type: 'Point',
      coordinates: [72.8258, 18.9950] // [longitude, latitude]
    },
    openingHours: {
      displayText: '9:00 AM - 8:00 PM',
      daysOpen: 'Monday to Sunday'
    },
    facilities: ['Test Rides Available', 'Authorized Service'],
    images: {
      exterior: 'https://example.com/exterior.jpg'
    },
    isVerified: true,
    isActive: true
  },
  {
    _id: 'showroom-2',
    name: 'Hero Arena Andheri Hub',
    slug: 'hero-arena-andheri-hub',
    dealerName: 'Metro Wheels Pvt Ltd',
    showroomType: 'Standard Dealership',
    brand: { _id: 'brand-2', name: 'Hero Motocorp' },
    city: { _id: 'city-1', name: 'Mumbai', state: 'Maharashtra', tier: 'Tier 1' },
    address: {
      fullAddress: 'SV Road, Andheri West, Mumbai 400058',
      street: 'SV Road',
      area: 'Andheri West',
      pincode: '400058'
    },
    contact: {
      phone: '+91 98111 22334'
    },
    location: {
      type: 'Point',
      coordinates: [72.8360, 19.1197]
    },
    openingHours: {
      displayText: '10:00 AM - 7:00 PM'
    },
    facilities: ['Test Rides Available'],
    isVerified: false,
    isActive: false
  }
];

describe('AdminShowroomsPage Modular Component Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.spyOn(adminService, 'getBrands').mockResolvedValue({
      success: true,
      data: mockBrands
    });

    vi.spyOn(adminService, 'getCities').mockResolvedValue({
      success: true,
      data: mockCities
    });

    vi.spyOn(adminService, 'getShowrooms').mockResolvedValue({
      success: true,
      data: mockShowrooms
    });
  });

  const renderAdminShowroomsPage = () => {
    return render(
      <MemoryRouter>
        <AdminShowroomsPage />
      </MemoryRouter>
    );
  };

  it('renders loading state initially while directory is loading', () => {
    vi.spyOn(adminService, 'getShowrooms').mockImplementation(() => new Promise(() => {}));

    renderAdminShowroomsPage();

    expect(screen.getByRole('status', { name: /loading showroom directory/i })).toBeInTheDocument();
  });

  it('renders showroom list, KPI metric cards, and showroom cards', async () => {
    renderAdminShowroomsPage();

    // Verify header
    expect(await screen.findByText('Showroom & Dealership Management')).toBeInTheDocument();

    // Verify KPI metric counts
    expect(screen.getByText('Total Showrooms')).toBeInTheDocument();
    expect(screen.getByText('Active Outlets')).toBeInTheDocument();
    expect(screen.getByText('Premia Flagships')).toBeInTheDocument();
    expect(screen.getByText('Inactive Outlets')).toBeInTheDocument();

    // Verify showroom items rendered
    expect(screen.getByText('Hero Premia South Mumbai')).toBeInTheDocument();
    expect(screen.getByText('Hero Arena Andheri Hub')).toBeInTheDocument();
    expect(screen.getByText('Dealer: Apex Mobility LLP')).toBeInTheDocument();
  });

  it('renders empty state when no showrooms match query', async () => {
    vi.spyOn(adminService, 'getShowrooms').mockResolvedValue({
      success: true,
      data: []
    });

    renderAdminShowroomsPage();

    expect(await screen.findByText(/no showrooms found/i)).toBeInTheDocument();
  });

  it('renders error alert and retry button when showroom API fails', async () => {
    vi.spyOn(adminService, 'getShowrooms').mockRejectedValue(new Error('Database cluster timeout'));

    renderAdminShowroomsPage();

    expect(await screen.findByText(/error loading showrooms/i)).toBeInTheDocument();
    expect(screen.getByText('Database cluster timeout')).toBeInTheDocument();

    // Click retry
    vi.spyOn(adminService, 'getShowrooms').mockResolvedValue({
      success: true,
      data: mockShowrooms
    });

    fireEvent.click(screen.getByRole('button', { name: /retry/i }));

    expect(await screen.findByText('Hero Premia South Mumbai')).toBeInTheDocument();
  });

  it('handles search input and filter changes triggering queries', async () => {
    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    const searchInput = screen.getByPlaceholderText(/search by name, dealer, area, or address/i);
    fireEvent.change(searchInput, { target: { value: 'Andheri' } });

    await waitFor(() => {
      expect(adminService.getShowrooms).toHaveBeenCalledWith(
        expect.objectContaining({ search: 'Andheri' })
      );
    });

    const brandSelect = screen.getByLabelText(/filter by brand/i);
    fireEvent.change(brandSelect, { target: { value: 'brand-1' } });

    await waitFor(() => {
      expect(adminService.getShowrooms).toHaveBeenCalledWith(
        expect.objectContaining({ brand: 'brand-1' })
      );
    });

    const citySelect = screen.getByLabelText(/filter by city/i);
    fireEvent.change(citySelect, { target: { value: 'city-1' } });

    await waitFor(() => {
      expect(adminService.getShowrooms).toHaveBeenCalledWith(
        expect.objectContaining({ city: 'city-1' })
      );
    });

    const typeSelect = screen.getByLabelText(/filter by showroom type/i);
    fireEvent.change(typeSelect, { target: { value: 'Premia Flagship' } });

    await waitFor(() => {
      expect(adminService.getShowrooms).toHaveBeenCalledWith(
        expect.objectContaining({ showroomType: 'Premia Flagship' })
      );
    });

    // Quick status toggle
    const activeStatusButton = screen.getByRole('button', { name: /^active$/i });
    fireEvent.click(activeStatusButton);

    await waitFor(() => {
      expect(adminService.getShowrooms).toHaveBeenCalledWith(
        expect.objectContaining({ isActive: 'true' })
      );
    });
  });

  it('opens and closes the create showroom modal', async () => {
    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    fireEvent.click(screen.getByRole('button', { name: /add showroom/i }));

    expect(screen.getByRole('heading', { name: /register new showroom outlet/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));

    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: /register new showroom outlet/i })).not.toBeInTheDocument();
    });
  });

  it('validates form inputs before submission in create mode', async () => {
    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    fireEvent.click(screen.getByRole('button', { name: /add showroom/i }));

    const submitButtons = screen.getAllByRole('button', { name: /add showroom/i });
    const modalSubmitBtn = submitButtons.find((btn) => btn.getAttribute('type') === 'submit');
    fireEvent.submit(modalSubmitBtn.closest('form'));

    expect(await screen.findByText('Showroom name is required')).toBeInTheDocument();
  });

  it('submits create showroom form with proper GeoJSON [longitude, latitude] coordinates', async () => {
    const createSpy = vi.spyOn(adminService, 'createShowroom').mockResolvedValue({
      success: true,
      data: { _id: 'showroom-new', name: 'New Test Showroom' }
    });

    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    fireEvent.click(screen.getByRole('button', { name: /add showroom/i }));

    // Fill form
    fireEvent.change(screen.getByPlaceholderText(/e.g. hero premia mumbai south/i), {
      target: { value: 'Hero Downtown Outlet' }
    });

    fireEvent.change(screen.getByPlaceholderText(/plot 42, senapati bapat marg/i), {
      target: { value: '123 Marine Drive, Nariman Point, Mumbai 400021' }
    });

    fireEvent.change(screen.getByPlaceholderText(/\+91 98765 43210/i), {
      target: { value: '+91 91234 56789' }
    });

    fireEvent.change(screen.getByPlaceholderText('18.9950'), {
      target: { value: '18.9220' } // latitude
    });

    fireEvent.change(screen.getByPlaceholderText('72.8258'), {
      target: { value: '72.8347' } // longitude
    });

    const submitButtons = screen.getAllByRole('button', { name: /add showroom/i });
    const modalSubmitBtn = submitButtons.find((btn) => btn.getAttribute('type') === 'submit');
    fireEvent.click(modalSubmitBtn);

    await waitFor(() => {
      expect(createSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          name: 'Hero Downtown Outlet',
          slug: 'hero-downtown-outlet',
          address: expect.objectContaining({
            fullAddress: '123 Marine Drive, Nariman Point, Mumbai 400021'
          }),
          contact: expect.objectContaining({
            phone: '+91 91234 56789'
          }),
          location: {
            type: 'Point',
            coordinates: [72.8347, 18.922] // [longitude, latitude]
          }
        })
      );
    });
  });

  it('prefills edit modal and updates showroom successfully', async () => {
    const updateSpy = vi.spyOn(adminService, 'updateShowroom').mockResolvedValue({
      success: true,
      data: { ...mockShowrooms[0], name: 'Hero Premia South Mumbai Renamed' }
    });

    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    const editButtons = screen.getAllByRole('button', { name: /edit showroom/i });
    fireEvent.click(editButtons[0]);

    expect(await screen.findByRole('heading', { name: /edit showroom: hero premia south mumbai/i })).toBeInTheDocument();

    const nameInput = screen.getByDisplayValue('Hero Premia South Mumbai');
    fireEvent.change(nameInput, { target: { value: 'Hero Premia South Mumbai Renamed' } });

    fireEvent.click(screen.getByRole('button', { name: /update showroom/i }));

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith(
        'showroom-1',
        expect.objectContaining({
          name: 'Hero Premia South Mumbai Renamed'
        })
      );
    });
  });

  it('toggles showroom status between active and inactive', async () => {
    const statusSpy = vi.spyOn(adminService, 'updateShowroomStatus').mockResolvedValue({
      success: true,
      data: { ...mockShowrooms[0], isActive: false }
    });

    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    const deactivateButton = screen.getByRole('button', { name: /^deactivate$/i });
    fireEvent.click(deactivateButton);

    await waitFor(() => {
      expect(statusSpy).toHaveBeenCalledWith('showroom-1', false);
    });

    expect(await screen.findByText(/marked as inactive/i)).toBeInTheDocument();
  });

  it('opens safe delete / deactivation dialog and confirms removal', async () => {
    const deleteSpy = vi.spyOn(adminService, 'deleteShowroom').mockResolvedValue({
      success: true,
      data: { deactivated: true, message: 'Safely deactivated' }
    });

    renderAdminShowroomsPage();

    await screen.findByText('Hero Premia South Mumbai');

    const deleteButtons = screen.getAllByRole('button', { name: /delete or safe deactivate/i });
    fireEvent.click(deleteButtons[0]);

    // Safeguard alert should be in document
    expect(await screen.findByText('Catalogue Integrity Safeguard')).toBeInTheDocument();
    expect(screen.getByText(/safely deactivated/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /confirm safe removal/i }));

    await waitFor(() => {
      expect(deleteSpy).toHaveBeenCalledWith('showroom-1');
    });

    expect(await screen.findByText(/safe protection: "hero premia south mumbai" has linked customer leads/i)).toBeInTheDocument();
  });
});
