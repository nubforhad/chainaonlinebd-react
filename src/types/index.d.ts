export interface NavbarProps {
  sidebarOpen: boolean;
  branchDropdown: boolean;
  setBranchDropdown: (open: boolean) => void;
  languageDropdown: boolean;
  setLanguageDropdown: (open: boolean) => void;
  profileDropdown: boolean;
  setProfileDropdown: (open: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
}

export interface DashboardContentProps {
  overviewCards: {
    title: string;
    value: string;
    icon: string;
    color: string;
  }[];

  orderStats: {
    label: string;
    value: number;
    icon: string;
    color: string;
  }[];

  featuredItems: {
    name: string;
    image: string;
  }[];

  topCustomers: {
    name: string;
    orders: string;
  }[];
}
