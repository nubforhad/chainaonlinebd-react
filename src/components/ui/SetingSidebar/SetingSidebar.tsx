import { NavLink } from "react-router-dom";
import {
  Building2,
  Globe,
  GitBranch,
  MonitorSpeaker,
  Mail,
  ShoppingCart,
  KeyRound,
  Bell,
  BellDot,
  Share2,
  Cookie,
  BarChart2,
  Palette,
  Clock,
  SlidersHorizontal,
  DollarSign,
  Tag,
  Layers,
  Receipt,
  FileText,
  ShieldCheck,
  Languages,
  MessageSquare,
  CreditCard,
  LogIn,
  FileKey,
} from "lucide-react";
import Container from "../../../components/ui/Container";
import BreadcrumbTitle from "../../../components/share/BreadcrumbTitle/BreadcrumbTitle";

const navItems = [
  { label: "Company", icon: Building2, path: "company" },
  { label: "Site", icon: Globe, path: "site" },
  { label: "Branches", icon: GitBranch, path: "/branches" },
  { label: "Kiosk Machines", icon: MonitorSpeaker, path: "/kiosk-machines" },
  { label: "Mail", icon: Mail, path: "/mail" },
  { label: "Order Setup", icon: ShoppingCart, path: "/order-setup" },
  { label: "OTP", icon: KeyRound, path: "/otp" },
  { label: "Notification", icon: Bell, path: "/notification" },
  { label: "Notification Alert", icon: BellDot, path: "/notification-alert" },
  { label: "Social Media", icon: Share2, path: "/social-media" },
  { label: "Cookies", icon: Cookie, path: "/cookies" },
  { label: "Analytics", icon: BarChart2, path: "/analytics" },
  { label: "Theme", icon: Palette, path: "/theme" },
  { label: "Time Slots", icon: Clock, path: "/time-slots" },
  { label: "Sliders", icon: SlidersHorizontal, path: "/sliders" },
  { label: "Currencies", icon: DollarSign, path: "/currencies" },
  { label: "Item Categories", icon: Tag, path: "/item-categories" },
  { label: "Item Attributes", icon: Layers, path: "/item-attributes" },
  { label: "Taxes", icon: Receipt, path: "/taxes" },
  { label: "Pages", icon: FileText, path: "/pages" },
  { label: "Role & Permissions", icon: ShieldCheck, path: "/role-permissions" },
  { label: "Languages", icon: Languages, path: "/languages" },
  { label: "Sms Gateway", icon: MessageSquare, path: "/sms-gateway" },
  { label: "Payment Gateway", icon: CreditCard, path: "/payment-gateway" },
  { label: "Social Login", icon: LogIn, path: "/social-login" },
  { label: "Licence", icon: FileKey, path: "/licence" },
];

export default function SetingSidebar() {
  return (
    <div>
      <aside className="w-60 min-h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm">
        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto py-2 px-2">
          {navItems.map(({ label, icon: Icon, path }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 text-sm transition-all duration-150 group
              ${
                isActive
                  ? "bg-pink-50 text-pink-500 font-medium"
                  : "text-gray-500 hover:bg-pink-50 hover:text-gray-800"
              }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={16}
                    className={`flex-shrink-0 transition-colors ${
                      isActive
                        ? "text-pink-500"
                        : "text-gray-400 group-hover:text-gray-600"
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  );
}
