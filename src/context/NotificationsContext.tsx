"use client";

import { notifications as seedNotifications, type NotificationItem } from "@/data/notifications";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface NotificationsContextValue {
  notifications: NotificationItem[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (id: string) => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);
const STORAGE_KEY = "maghau:notifications";

/**
 * Wraps the static placeholder feed (data/notifications.ts) with
 * read/delete state the user can actually change, persisted to
 * localStorage. Once a real notifications table + realtime channel
 * exists, this becomes a Supabase-backed provider with the same shape.
 */
export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<NotificationItem[]>(seedNotifications);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const savedState: Record<string, { read: boolean; deleted?: boolean }> = JSON.parse(raw);
        setItems(
          seedNotifications
            .filter((n) => !savedState[n.id]?.deleted)
            .map((n) => ({ ...n, read: savedState[n.id]?.read ?? n.read })),
        );
      }
    } catch {
      // fall back to seed data
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((next: NotificationItem[]) => {
    const state: Record<string, { read: boolean; deleted?: boolean }> = {};
    // Record read state for everything, and mark anything missing from
    // `next` (relative to the seed) as deleted.
    seedNotifications.forEach((seed) => {
      const current = next.find((n) => n.id === seed.id);
      state[seed.id] = current ? { read: current.read } : { read: seed.read, deleted: true };
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    persist(items);
  }, [items, hydrated, persist]);

  const markAsRead = useCallback((id: string) => {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllAsRead = useCallback(() => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const deleteNotification = useCallback((id: string) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const unreadCount = useMemo(() => items.filter((n) => !n.read).length, [items]);

  const value = useMemo(
    () => ({ notifications: items, unreadCount, markAsRead, markAllAsRead, deleteNotification }),
    [items, unreadCount, markAsRead, markAllAsRead, deleteNotification],
  );

  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error("useNotifications must be used within a NotificationsProvider");
  return ctx;
}
