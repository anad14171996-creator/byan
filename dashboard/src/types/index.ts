export type UserRole = "ADMIN" | "WORKSHOP" | "CLIENT";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vehicle {
  id: string;
  vin: string;
  make: string;
  model: string;
  year: number;
  ownerId: string;
  owner?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface DiagnosticReport {
  id: string;
  dtcCodes: string[];
  status: string;
  timestamp: Date;
  vehicleId: string;
  vehicle?: Vehicle;
  createdAt: Date;
}

export interface DashboardState {
  // Sidebar State
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (isOpen: boolean) => void;

  // User State
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isLoadingUser: boolean;
  setIsLoadingUser: (isLoading: boolean) => void;
}
