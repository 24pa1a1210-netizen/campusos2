import { create } from "zustand";
import { LiveAlert, Role, CampusUser } from "@/types";
import { liveAlerts, currentUser } from "@/lib/mock-data";

interface AppState {
  user: CampusUser;
  currentRole: Role;
  isCommandOpen: boolean;
  isNotificationOpen: boolean;
  isLockdownActive: boolean;
  searchQuery: string;
  alerts: LiveAlert[];
  unreadAlertsCount: number;

  setUser: (user: CampusUser) => void;
  setCurrentRole: (role: Role) => void;
  setCommandOpen: (open: boolean) => void;
  setNotificationOpen: (open: boolean) => void;
  setSearchQuery: (query: string) => void;
  toggleLockdown: () => void;
  markAlertAsRead: (id: string) => void;
  clearAllAlerts: () => void;
  addAlert: (alert: LiveAlert) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: currentUser,
  currentRole: "chancellor",
  isCommandOpen: false,
  isNotificationOpen: false,
  isLockdownActive: false,
  searchQuery: "",
  alerts: liveAlerts,
  unreadAlertsCount: liveAlerts.filter((a) => !a.isRead).length,

  setUser: (user) => set({ user }),
  setCurrentRole: (role) => set({ currentRole: role }),
  setCommandOpen: (open) => set({ isCommandOpen: open }),
  setNotificationOpen: (open) => set({ isNotificationOpen: open }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  toggleLockdown: () => set((state) => ({ isLockdownActive: !state.isLockdownActive })),

  markAlertAsRead: (id) =>
    set((state) => {
      const updated = state.alerts.map((a) =>
        a.id === id ? { ...a, isRead: true } : a
      );
      return {
        alerts: updated,
        unreadAlertsCount: updated.filter((a) => !a.isRead).length,
      };
    }),

  clearAllAlerts: () =>
    set({
      alerts: [],
      unreadAlertsCount: 0,
    }),

  addAlert: (alert) =>
    set((state) => {
      const updated = [alert, ...state.alerts];
      return {
        alerts: updated,
        unreadAlertsCount: updated.filter((a) => !a.isRead).length,
      };
    }),
}));
