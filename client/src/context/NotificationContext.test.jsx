import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NotificationProvider, useNotifications } from './NotificationContext';
import * as AuthContextModule from './AuthContext';
import * as notificationService from '../services/notificationService';
import * as leadService from '../services/leadService';
import * as testRideService from '../services/testRideService';
import * as reviewService from '../services/reviewService';
import LeadForm from '../components/leads/LeadForm';
import TestRideForm from '../components/testRides/TestRideForm';
import ReviewForm from '../components/reviews/ReviewForm';

const sampleBike = { _id: '507f1f77bcf86cd799439021', name: 'Karizma XMR 210' };
const sampleShowroom = { _id: '507f1f77bcf86cd799439022', name: 'Hero Premia Delhi' };

const NotificationCounter = () => {
  const { unreadCount, notifications, markAsRead } = useNotifications();
  return (
    <div>
      <div data-testid="unread-count">{unreadCount}</div>
      <div data-testid="notif-total">{notifications.length}</div>
      {notifications[0] && (
        <button type="button" onClick={() => markAsRead(notifications[0]._id)}>
          Mark First Read
        </button>
      )}
    </div>
  );
};

describe('NotificationContext & Action Refresh Synchronization', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: { _id: 'u1', name: 'Rahul Verma', email: 'rahul@example.com', role: 'customer' },
      isAuthenticated: true,
      isLoading: false
    });
  });

  it('loads notifications on auth without redundant parallel unread-count call and handles markAsRead without double-decrement', async () => {
    const getNotifsSpy = vi.spyOn(notificationService, 'getNotifications').mockResolvedValue({
      success: true,
      data: [
        { _id: 'n1', title: 'Lead Submitted', message: 'Saved', isRead: false },
        { _id: 'n2', title: 'Old Alert', message: 'Read', isRead: true }
      ],
      meta: { total: 2, page: 1, limit: 20, totalPages: 1, unreadCount: 1 }
    });
    const getUnreadSpy = vi.spyOn(notificationService, 'getUnreadCount').mockResolvedValue({
      success: true,
      data: { unreadCount: 1 }
    });
    vi.spyOn(notificationService, 'markAsRead').mockResolvedValue({ success: true });

    render(
      <MemoryRouter>
        <NotificationProvider>
          <NotificationCounter />
        </NotificationProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('unread-count')).toHaveTextContent('1');
      expect(screen.getByTestId('notif-total')).toHaveTextContent('2');
    });
    expect(getNotifsSpy).toHaveBeenCalledTimes(1);
    expect(getUnreadSpy).not.toHaveBeenCalled();

    // Mark first unread notification as read twice; unread count must stop at 0
    const markBtn = screen.getByRole('button', { name: 'Mark First Read' });
    fireEvent.click(markBtn);
    await waitFor(() => {
      expect(screen.getByTestId('unread-count')).toHaveTextContent('0');
    });
    fireEvent.click(markBtn);
    expect(screen.getByTestId('unread-count')).toHaveTextContent('0');
  });

  it('refreshes notifications after successful LeadForm submission, but NOT after failed submission', async () => {
    const getNotifsSpy = vi
      .spyOn(notificationService, 'getNotifications')
      .mockResolvedValueOnce({
        success: true,
        data: [],
        meta: { total: 0, page: 1, limit: 20, totalPages: 1, unreadCount: 0 }
      })
      .mockResolvedValueOnce({
        success: true,
        data: [{ _id: 'n-lead', title: 'Enquiry Received', isRead: false }],
        meta: { total: 1, page: 1, limit: 20, totalPages: 1, unreadCount: 1 }
      });

    const createLeadSpy = vi
      .spyOn(leadService, 'createLead')
      .mockRejectedValueOnce(new Error('Validation rejected'))
      .mockResolvedValueOnce({
        success: true,
        data: { _id: 'lead-1', status: 'new', bike: sampleBike, showroom: sampleShowroom }
      });

    render(
      <MemoryRouter>
        <NotificationProvider>
          <NotificationCounter />
          <LeadForm bike={sampleBike} showroom={sampleShowroom} />
        </NotificationProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(getNotifsSpy).toHaveBeenCalledTimes(1));

    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Rahul Verma' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'rahul@example.com' } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '9876543210' } });

    // 1. Failed submit -> no refresh
    fireEvent.click(screen.getByRole('button', { name: /submit enquiry/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Validation rejected');
    expect(createLeadSpy).toHaveBeenCalledTimes(1);
    expect(getNotifsSpy).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('unread-count')).toHaveTextContent('0');

    // 2. Successful submit -> triggers refreshNotifications()
    fireEvent.click(screen.getByRole('button', { name: /submit enquiry/i }));
    expect(await screen.findByText(/enquiry received!/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(getNotifsSpy).toHaveBeenCalledTimes(2);
      expect(screen.getByTestId('unread-count')).toHaveTextContent('1');
    });
  });

  it('refreshes notifications after successful TestRideForm submission, but NOT after failed submission', async () => {
    const getNotifsSpy = vi
      .spyOn(notificationService, 'getNotifications')
      .mockResolvedValueOnce({
        success: true,
        data: [],
        meta: { total: 0, page: 1, limit: 20, totalPages: 1, unreadCount: 0 }
      })
      .mockResolvedValueOnce({
        success: true,
        data: [{ _id: 'n-ride', title: 'Test Ride Requested', isRead: false }],
        meta: { total: 1, page: 1, limit: 20, totalPages: 1, unreadCount: 1 }
      });

    const createRideSpy = vi
      .spyOn(testRideService, 'createTestRide')
      .mockRejectedValueOnce(new Error('Slot unavailable'))
      .mockResolvedValueOnce({
        success: true,
        data: { _id: 'ride-1', status: 'requested', bike: sampleBike, showroom: sampleShowroom }
      });

    render(
      <MemoryRouter>
        <NotificationProvider>
          <NotificationCounter />
          <TestRideForm bike={sampleBike} showroom={sampleShowroom} />
        </NotificationProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(getNotifsSpy).toHaveBeenCalledTimes(1));

    const futureDate = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0];
    fireEvent.change(screen.getByLabelText(/preferred date/i), { target: { value: futureDate } });
    fireEvent.change(screen.getByLabelText(/rider name/i), { target: { value: 'Rahul Verma' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'rahul@example.com' } });
    fireEvent.change(screen.getByLabelText(/phone number/i), { target: { value: '9876543210' } });

    // 1. Failed submit -> no refresh
    fireEvent.click(screen.getByRole('button', { name: /request test ride/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Slot unavailable');
    expect(createRideSpy).toHaveBeenCalledTimes(1);
    expect(getNotifsSpy).toHaveBeenCalledTimes(1);

    // 2. Successful submit -> refreshes notifications
    fireEvent.click(screen.getByRole('button', { name: /request test ride/i }));
    expect(await screen.findByText(/test ride requested!/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(getNotifsSpy).toHaveBeenCalledTimes(2);
      expect(screen.getByTestId('unread-count')).toHaveTextContent('1');
    });
  });

  it('refreshes notifications after successful ReviewForm submission, but NOT after failed submission', async () => {
    const getNotifsSpy = vi
      .spyOn(notificationService, 'getNotifications')
      .mockResolvedValueOnce({
        success: true,
        data: [],
        meta: { total: 0, page: 1, limit: 20, totalPages: 1, unreadCount: 0 }
      })
      .mockResolvedValueOnce({
        success: true,
        data: [{ _id: 'n-review', title: 'Review Submitted', isRead: false }],
        meta: { total: 1, page: 1, limit: 20, totalPages: 1, unreadCount: 1 }
      });

    const createReviewSpy = vi
      .spyOn(reviewService, 'createReview')
      .mockRejectedValueOnce({ statusCode: 409, message: 'Duplicate review' })
      .mockResolvedValueOnce({
        success: true,
        data: { _id: 'rev-1', rating: 5 }
      });

    const onSuccessSpy = vi.fn();

    render(
      <MemoryRouter>
        <NotificationProvider>
          <NotificationCounter />
          <ReviewForm showroomId={sampleShowroom._id} onSuccess={onSuccessSpy} />
        </NotificationProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(getNotifsSpy).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('radio', { name: /5 stars/i }));
    fireEvent.change(screen.getByLabelText(/review title/i), { target: { value: 'Great dealership' } });
    fireEvent.change(screen.getByLabelText(/^review\b/i, { selector: 'textarea' }), { target: { value: 'Smooth test ride and transparent pricing.' } });

    // 1. Failed submit (409 conflict) -> no refresh
    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/already submitted a review/i);
    expect(createReviewSpy).toHaveBeenCalledTimes(1);
    expect(getNotifsSpy).toHaveBeenCalledTimes(1);

    // 2. Successful submit -> refreshes notifications
    fireEvent.click(screen.getByRole('button', { name: /submit review/i }));
    await waitFor(() => {
      expect(onSuccessSpy).toHaveBeenCalledTimes(1);
      expect(getNotifsSpy).toHaveBeenCalledTimes(2);
      expect(screen.getByTestId('unread-count')).toHaveTextContent('1');
    });
  });

  it('preserves full path, search, and hash in LeadForm and TestRideForm login redirect links', () => {
    vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });

    const targetEntry = '/bikes/karizma-xmr?variant=base#finance';
    const expectedHref = `/login?redirect=${encodeURIComponent(targetEntry)}`;

    render(
      <MemoryRouter initialEntries={[targetEntry]}>
        <NotificationProvider>
          <LeadForm bike={sampleBike} showroom={sampleShowroom} />
          <TestRideForm bike={sampleBike} showroom={sampleShowroom} />
        </NotificationProvider>
      </MemoryRouter>
    );

    const leadLoginLink = screen.getByRole('link', { name: /sign in to enquire/i });
    const rideLoginLink = screen.getByRole('link', { name: /sign in to book test ride/i });

    expect(leadLoginLink).toHaveAttribute('href', expectedHref);
    expect(rideLoginLink).toHaveAttribute('href', expectedHref);
  });
});
