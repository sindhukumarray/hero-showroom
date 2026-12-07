import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useAuth } from './AuthContext';
import * as notificationService from '../services/notificationService';

const NotificationContext = createContext(null);

/**
 * Notification Context Provider
 * Manages customer notification lifecycle, synchronizing unread count and notification states
 * across navigation header, notifications panel, and customer dashboard.
 */
export const NotificationProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: 20, totalPages: 0 });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const isMountedRef = useRef(true);
  const fetchRequestIdRef = useRef(0);
  const unreadRequestIdRef = useRef(0);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      fetchRequestIdRef.current++;
      unreadRequestIdRef.current++;
    };
  }, []);

  /**
   * Fetch unread notification count
   */
  const fetchUnreadCount = useCallback(async () => {
    if (!isAuthenticated) {
      if (isMountedRef.current) setUnreadCount(0);
      return 0;
    }

    const requestId = ++unreadRequestIdRef.current;

    try {
      const res = await notificationService.getUnreadCount();
      if (!isMountedRef.current || requestId !== unreadRequestIdRef.current) return 0;
      const count = res?.data?.unreadCount ?? res?.data?.count ?? 0;
      setUnreadCount(count);
      return count;
    } catch {
      // Graceful fallback without breaking UI
      return 0;
    }
  }, [isAuthenticated]);

  /**
   * Fetch paginated notifications
   */
  const fetchNotifications = useCallback(
    async (params = {}) => {
      if (!isAuthenticated) {
        if (isMountedRef.current) {
          setNotifications([]);
          setUnreadCount(0);
        }
        return [];
      }

      const requestId = ++fetchRequestIdRef.current;

      try {
        if (isMountedRef.current) {
          setIsLoading(true);
          setError(null);
        }
        const res = await notificationService.getNotifications(params);
        if (!isMountedRef.current || requestId !== fetchRequestIdRef.current) return [];

        const items = res?.data || [];
        setNotifications(items);
        if (res?.meta) {
          setMeta(res.meta);
          if (res.meta.unreadCount !== undefined) {
            setUnreadCount(res.meta.unreadCount);
          } else {
            fetchUnreadCount();
          }
        } else {
          fetchUnreadCount();
        }
        return items;
      } catch (err) {
        if (!isMountedRef.current || requestId !== fetchRequestIdRef.current) return [];
        setError(err?.message || 'Failed to load notifications');
        return [];
      } finally {
        if (isMountedRef.current && requestId === fetchRequestIdRef.current) {
          setIsLoading(false);
        }
      }
    },
    [isAuthenticated, fetchUnreadCount]
  );

  /**
   * Convenience refresh helper triggered after customer actions (leads, test rides, reviews).
   * Issues a single fetchNotifications call (which also synchronizes unreadCount via meta).
   */
  const refreshNotifications = useCallback(async () => {
    if (!isAuthenticated) return [];
    return fetchNotifications();
  }, [isAuthenticated, fetchNotifications]);

  /**
   * Mark a single notification as read (optimistic update)
   */
  const markAsRead = useCallback(
    async (notificationId) => {
      if (!notificationId) return;

      const target = notifications.find((n) => n._id === notificationId);
      const shouldDecrement = target ? !target.isRead : true;

      // Optimistic update
      setNotifications((prev) =>
        prev.map((notif) =>
          notif._id === notificationId ? { ...notif, isRead: true } : notif
        )
      );
      if (shouldDecrement) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }

      try {
        await notificationService.markAsRead(notificationId);
      } catch (err) {
        // Rollback / refetch on failure
        if (isMountedRef.current) {
          fetchNotifications();
        }
        throw err;
      }
    },
    [notifications, fetchNotifications]
  );

  /**
   * Mark all notifications as read (optimistic update)
   */
  const markAllAsRead = useCallback(async () => {
    // Optimistic update
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })));
    setUnreadCount(0);

    try {
      await notificationService.markAllAsRead();
    } catch (err) {
      if (isMountedRef.current) {
        fetchNotifications();
      }
      throw err;
    }
  }, [fetchNotifications]);

  /**
   * Delete a notification (optimistic update)
   */
  const deleteNotification = useCallback(
    async (notificationId) => {
      if (!notificationId) return;

      const target = notifications.find((n) => n._id === notificationId);
      const wasUnread = target && !target.isRead;

      // Optimistic deletion
      setNotifications((prev) => prev.filter((n) => n._id !== notificationId));
      if (wasUnread) {
        setUnreadCount((prev) => Math.max(0, prev - 1));
      }

      try {
        await notificationService.deleteNotification(notificationId);
      } catch (err) {
        if (isMountedRef.current) {
          fetchNotifications();
        }
        throw err;
      }
    },
    [notifications, fetchNotifications]
  );

  // Sync state on authentication change with a single request (meta includes unreadCount)
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchNotifications();
    } else {
      fetchRequestIdRef.current++;
      unreadRequestIdRef.current++;
      setNotifications([]);
      setUnreadCount(0);
      setError(null);
      setIsLoading(false);
    }
  }, [isAuthenticated, user, fetchNotifications]);

  const value = {
    notifications,
    unreadCount,
    meta,
    isLoading,
    error,
    fetchNotifications,
    fetchUnreadCount,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

/**
 * Custom hook to consume customer notifications context
 */
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};

/**
 * Optional notification context hook for shared forms rendered inside or outside NotificationProvider
 */
export const useOptionalNotifications = () => {
  return useContext(NotificationContext);
};

export default NotificationContext;
