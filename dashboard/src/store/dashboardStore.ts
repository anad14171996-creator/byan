import { create } from "zustand";
import { DashboardState } from "@/types";

export const useDashboardStore = create<DashboardState>((set) => ({
  // Sidebar State
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),

  // User State
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),
  isLoadingUser: false,
  setIsLoadingUser: (isLoading) => set({ isLoadingUser: isLoading }),
}));
