import { create } from "zustand";
import { persist } from "zustand/middleware";
import { mockNotifications } from "../data/mockData";

export interface Notification {
  id: string;
  type: "info" | "warning" | "deadline" | "notice";
  title: string;
  message: string;
  date: string;
  read: boolean;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: () => number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  addNotification: (n: Omit<Notification, "id" | "read">) => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: mockNotifications as Notification[],
      unreadCount: () => get().notifications.filter((n) => !n.read).length,
      markAsRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n,
          ),
        })),
      markAllAsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),
      addNotification: (n) =>
        set((state) => ({
          notifications: [
            { ...n, id: Date.now().toString(), read: false },
            ...state.notifications,
          ],
        })),
    }),
    { name: "gst-notifications" },
  ),
);
