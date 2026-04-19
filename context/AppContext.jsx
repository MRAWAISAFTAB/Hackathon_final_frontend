import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI, requestsAPI, notificationsAPI, messagesAPI } from '../api/client';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('helphub_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('helphub_token') || null);
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // ─── Persist token & user ─────────────────────────────────────────────────
  useEffect(() => {
    if (token) localStorage.setItem('helphub_token', token);
    else localStorage.removeItem('helphub_token');
  }, [token]);

  useEffect(() => {
    if (currentUser) localStorage.setItem('helphub_user', JSON.stringify(currentUser));
    else localStorage.removeItem('helphub_user');
  }, [currentUser]);

  // ─── Fetch Requests (public) ──────────────────────────────────────────────
  const fetchRequests = useCallback(async (params = {}) => {
    try {
      const res = await requestsAPI.getAll(params);
      setRequests(res.data);
      return res.data;
    } catch (err) {
      console.error('fetchRequests error:', err.message);
      return [];
    }
  }, []);

  // ─── Fetch Notifications (auth) ───────────────────────────────────────────
  const fetchNotifications = useCallback(async () => {
    if (!token) return;
    try {
      const res = await notificationsAPI.getAll();
      setNotifications(res.data);
    } catch (err) {
      console.error('fetchNotifications error:', err.message);
    }
  }, [token]);

  // ─── Fetch Messages (auth) ────────────────────────────────────────────────
  const fetchMessages = useCallback(async () => {
    if (!token) return;
    try {
      const res = await messagesAPI.getInbox();
      setMessages(res.data);
    } catch (err) {
      console.error('fetchMessages error:', err.message);
    }
  }, [token]);

  // ─── Initial load ─────────────────────────────────────────────────────────
  useEffect(() => {
    fetchRequests();
    if (token) {
      fetchNotifications();
      fetchMessages();
    }
  }, [token, fetchRequests, fetchNotifications, fetchMessages]);

  // ─── Auth Actions ─────────────────────────────────────────────────────────
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await authAPI.login(email, password);
      const { token: newToken, user } = res.data;
      setToken(newToken);
      setCurrentUser(user);
      setLoading(false);
      return { success: true, user };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.response?.data?.error || 'Login failed.' };
    }
  };

  const register = async (name, email, password, role) => {
    setLoading(true);
    try {
      const res = await authAPI.register(name, email, password, role);
      const { token: newToken, user } = res.data;
      setToken(newToken);
      setCurrentUser(user);
      setLoading(false);
      return { success: true, user };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.response?.data?.error || 'Registration failed.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setToken(null);
    setRequests([]);
    setNotifications([]);
    setMessages([]);
  };

  // ─── Request Actions ──────────────────────────────────────────────────────
  const addRequest = async (data) => {
    try {
      const res = await requestsAPI.create(data);
      setRequests(prev => [res.data, ...prev]);
      return { success: true, request: res.data };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to create request.' };
    }
  };

  const updateRequestStatus = async (id, status) => {
    try {
      const res = await requestsAPI.updateStatus(id, status);
      setRequests(prev => prev.map(r => r.id === id ? res.data : r));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Failed to update status.' };
    }
  };

  // ─── Notification Actions ─────────────────────────────────────────────────
  const markNotificationRead = async (id) => {
    await notificationsAPI.markRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: 1 } : n));
  };

  const markAllNotificationsRead = async () => {
    await notificationsAPI.markAllRead();
    setNotifications(prev => prev.map(n => ({ ...n, read: 1 })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      currentUser, token, loading,
      login, register, logout,
      requests, fetchRequests, addRequest, updateRequestStatus,
      notifications, fetchNotifications, markNotificationRead, markAllNotificationsRead, unreadCount,
      messages, fetchMessages,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
