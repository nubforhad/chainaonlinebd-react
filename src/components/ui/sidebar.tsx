import {
  LayoutDashboard,
  Package,
  UtensilsCrossed,
  ShoppingCart,
  ClipboardList,
  Globe,
  TableProperties,
  ChefHat,
  Monitor,
  CalendarDays,
  AlertCircle,
  Ticket,
  Tag,
  MonitorCog,
} from "lucide-react";
import { NavLink } from "react-router-dom";

interface NavItem {
  icon?: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  path: string;
  children?: NavItem[];
}

interface NavGroup {
  groupLabel?: string;
  items: NavItem[];
}

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

// Helper to convert label to path
const labelToPath = (label: string): string => {
  return `/${label.toLowerCase().replace(/\s+/g, "-")}`;
};

const navGroups: NavGroup[] = [
  {
    items: [
      { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
      { icon: Package, label: "Items", path: "items" },
      { icon: UtensilsCrossed, label: "Dining Tables", path: "dining-tables" },
    ],
  },
  {
    groupLabel: "POS & ORDERS",
    items: [
      { icon: ShoppingCart, label: "POS", path: "pos" },
      { icon: ClipboardList, label: "POS Orders", path: "pos-orders" },
      { icon: Globe, label: "Online Orders", path: "online-orders" },
      { icon: TableProperties, label: "Table Orders", path: "table-orders" },
      { icon: ChefHat, label: "K.D.S", path: "kds" },
      { icon: Monitor, label: "O.S.S", path: "oss" },
    ],
  },
  {
    groupLabel: "SCHEDULE",
    items: [
      { icon: CalendarDays, label: "Schedules", path: "schedules" },
      {
        icon: AlertCircle,
        label: "Failed Schedules",
        path: "failed-schedules",
      },
    ],
  },
  {
    groupLabel: "PROMO",
    items: [
      { icon: Ticket, label: "Coupons", path: "coupons" },
      { icon: Tag, label: "Offers", path: "offers" },
    ],
  },
  {
    groupLabel: "SETUP",
    items: [
      {
        icon: MonitorCog,
        label: "Settings",
        path: "settings",
        // এখানে চাইল্ড আইটেমগুলো ডিফাইন করুন
        children: [
          { label: "Company", path: "settings/company" },
          { label: "Site", path: "settings/site" },
        ],
      },
    ],
  },
];

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  return (
    <div
      className={`
        fixed md:static inset-y-0 left-0 z-50 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        ${sidebarOpen ? "w-64 md:w-64" : "w-0 md:w-0"}
        transition-all duration-300 bg-white overflow-hidden
        pt-16 md:pt-0
      `}
    >
      <nav className="px-4 py-6 h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {navGroups.map((group, groupIdx) => (
          <div key={groupIdx} className={groupIdx !== 0 ? "mt-4" : ""}>
            {group.groupLabel && (
              <p className="px-4 pt-2 pb-1 text-xs font-semibold tracking-widest text-gray-400 uppercase">
                {group.groupLabel}
              </p>
            )}

            <div className="space-y-1">
              {group.items.map((item, idx) => (
                <NavLink
                  key={idx}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-pink-50 text-pink-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`
                  }
                  end={item.path === "/dashboard"}
                >
                  {/* লুপের ভেতর বা যেখানে আইকন দেখাচ্ছেন */}
                  {item.icon ? (
                    <item.icon size={20} className="mr-2" />
                  ) : (
                    <div className="w-5" /> // আইকন না থাকলে সমপরিমাণ স্পেস রাখা (অপশনাল)
                  )}
                  <span className="text-sm font-medium">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
