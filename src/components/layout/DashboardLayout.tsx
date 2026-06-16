import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  Store,
  Globe,
  Bookmark,
  ChevronDown,
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  Calendar,
  Gift,
  Bell,
  X,
} from "lucide-react";
import logo from "../../assets/images/logo.png";

const overviewCards = [
  { title: "Total Sales", value: "৳1842.80", icon: "💰", gradient: "from-[hsl(var(--dashboard-gradient-pink))] to-[hsl(var(--primary))]" },
  { title: "Total Orders", value: "6", icon: "📦", gradient: "from-[hsl(var(--dashboard-gradient-indigo))] to-[hsl(var(--secondary))]" },
  { title: "Total Customers", value: "3", icon: "👥", gradient: "from-[hsl(var(--dashboard-gradient-blue))] to-[hsl(var(--secondary))]" },
  { title: "Total Menu Items", value: "24", icon: "🍽️", gradient: "from-[hsl(var(--dashboard-gradient-purple))] to-[hsl(var(--accent))]" },
];

const orderStats = [
  { label: "Total Orders", value: 0, icon: "📊" },
  { label: "Pending", value: 0, icon: "⏳" },
  { label: "Accept", value: 0, icon: "✅" },
  { label: "Preparing", value: 0, icon: "👨‍🍳" },
  { label: "Prepared", value: 0, icon: "✨" },
  { label: "Out For Delivery", value: 0, icon: "🚚" },
  { label: "Delivered", value: 0, icon: "🎉" },
  { label: "Canceled", value: 0, icon: "❌" },
  { label: "Returned", value: 0, icon: "↩️" },
  { label: "Rejected", value: 0, icon: "🚫" },
];

const featuredItems = [
  { name: "Beef With Mix Vegetables", image: "🥩" },
  { name: "Steak Sandwich", image: "🥪" },
  { name: "Espresso", image: "☕" },
  { name: "Chai Latte", image: "🍵" },
  { name: "Baked Potato", image: "🥔" },
  { name: "Steak", image: "🥩" },
  { name: "American BBQ Double", image: "🍔" },
  { name: "Homemade Lemonade", image: "🍋" },
];

const popularItems = [
  { name: "Flame-Grill-Burgers", category: "Flame Grill Burgers", price: "৳20.00", image: "🍔" },
  { name: "Steak", category: "Appetizers", price: "৳20.00", image: "🥩" },
  { name: "Chicken Noodles Soup", category: "Zeep Soups", price: "৳120.00", image: "🍜" },
  { name: "Beef With Mix Vegetables", category: "Beef Entrees", price: "৳170.00", image: "🥩" },
  { name: "BBQ Pulled Pork", category: "Sandwich From The Grill", price: "৳180.00", image: "🥪" },
  { name: "Mojito", category: "Beverages", price: "৳50.00", image: "🍹" },
];

const topCustomers = [
  { name: "Walking Customer", orders: "2 Orders" },
  { name: "Guest User", orders: "0 Orders" },
  { name: "Masud Sardar", orders: "0 Orders" },
];

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Package, label: "Items" },
  { icon: Users, label: "Dining Tables" },
  { icon: ShoppingCart, label: "POS" },
  { icon: ShoppingCart, label: "POS Orders" },
  { icon: ShoppingCart, label: "Online Orders" },
  { icon: ShoppingCart, label: "Table Orders" },
  { icon: Calendar, label: "Schedules" },
  { icon: Gift, label: "Coupons" },
  { icon: Bell, label: "Offers" },
];

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [branchDropdown, setBranchDropdown] = useState(false);
  const [languageDropdown, setLanguageDropdown] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);

  const branchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const handler = (e) => {
  //     if (branchRef.current && !branchRef.current.contains(e.target)) setBranchDropdown(false);
  //     if (langRef.current && !langRef.current.contains(e.target)) setLanguageDropdown(false);
  //     if (profileRef.current && !profileRef.current.contains(e.target)) setProfileDropdown(false);
  //   };
  //   document.addEventListener("mousedown", handler);
  //   return () => document.removeEventListener("mousedown", handler);
  // }, []);

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* ====================== NAVBAR ====================== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border shadow-sm">
        {/* Top Row */}
        <div className="flex items-center justify-between px-3 py-2 md:px-6 md:py-3">
          <div className="flex-shrink-0">
            <img src={logo} alt="Mom Made" className="h-10 md:h-12 w-auto" />
          </div>

          <div className="flex items-center gap-1 md:gap-3">
            {/* Branch Dropdown - Desktop */}
            <div ref={branchRef} className="relative hidden md:block">
              <button
                onClick={() => setBranchDropdown(!branchDropdown)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm"
              >
                <Store className="w-4 h-4 text-muted-foreground" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Branch</p>
                  <p className="text-xs font-semibold text-foreground">Mirpur-1 (Main)</p>
                </div>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </button>
              {branchDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Mirpur-1 (Main)</button>
                </div>
              )}
            </div>

            {/* Language Dropdown - Desktop */}
            <div ref={langRef} className="relative hidden md:block">
              <button
                onClick={() => setLanguageDropdown(!languageDropdown)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors text-sm"
              >
                <Globe className="w-4 h-4 text-muted-foreground" />
                <span className="text-foreground text-xs">English</span>
                <ChevronDown className="w-3 h-3 text-muted-foreground" />
              </button>
              {languageDropdown && (
                <div className="absolute right-0 mt-2 w-36 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">English</button>
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">বাংলা</button>
                </div>
              )}
            </div>

            {/* Bookmark - Desktop */}
            <button className="p-2 rounded-lg hover:bg-muted transition-colors hidden md:flex">
              <Bookmark className="w-4 h-4 text-muted-foreground" />
            </button>

            {/* Hamburger Menu - ALL devices */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 bg-primary/10 rounded-lg hover:bg-primary/20 transition-colors"
            >
              <Menu className="w-5 h-5 text-primary" />
            </button>

            {/* Profile */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setProfileDropdown(!profileDropdown)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-primary/20 flex items-center justify-center text-lg">👤</div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs text-muted-foreground">Hello</p>
                  <p className="text-sm font-semibold text-foreground">Manager</p>
                </div>
                <ChevronDown className="w-3 h-3 text-muted-foreground hidden sm:block" />
              </button>
              {profileDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-card rounded-xl shadow-xl border border-border z-50 overflow-hidden">
                  <div className="p-4 border-b border-border bg-muted/50 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl mb-2">👤</div>
                    <p className="font-bold text-foreground">John Doe</p>
                    <p className="text-xs text-muted-foreground">admin@example.com</p>
                    <p className="text-xs text-muted-foreground">+8801234567890</p>
                    <p className="text-sm font-bold text-primary mt-1">৳11.20</p>
                  </div>
                  <div className="py-2">
                    <button className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted text-foreground">✏️ Edit Profile</button>
                    <button className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted text-foreground">🔒 Change Password</button>
                    <button className="w-full text-left px-4 py-2.5 text-sm hover:bg-muted text-destructive">🚪 Logout</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row - Mobile only */}
        <div className="flex items-center justify-between px-3 py-2 border-t border-border md:hidden">
          <div className="relative">
            <button
              onClick={() => setBranchDropdown(!branchDropdown)}
              className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-muted transition-colors text-sm"
            >
              <Store className="w-4 h-4 text-primary" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground">Branch</p>
                <p className="text-xs font-semibold text-foreground">Mirpur-1 (Main)</p>
              </div>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </button>
            {branchDropdown && (
              <div className="absolute left-0 mt-2 w-48 bg-card rounded-lg shadow-lg border border-border py-1 z-50">
                <button className="w-full text-left px-4 py-2 text-sm hover:bg-muted text-foreground">Mirpur-1 (Main)</button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setLanguageDropdown(!languageDropdown)} className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Globe className="w-5 h-5 text-primary" />
            </button>
            <button className="p-2 rounded-lg hover:bg-muted transition-colors">
              <Bookmark className="w-5 h-5 text-primary" />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay - Mobile only */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-foreground/30 z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ====================== SIDEBAR ====================== */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 bg-card border-r border-border shadow-lg transition-all duration-300 w-60 pt-28 md:pt-[72px] md:w-56 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 md:hidden">
          <span className="font-semibold text-foreground">Menu</span>
          <button onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 px-3 overflow-y-auto max-h-[calc(100vh-120px)]">
          {navItems.map((item, idx) => (
            <button
              key={idx}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ====================== MAIN CONTENT ====================== */}
      <main
        className={`pt-28 md:pt-[72px] min-h-screen transition-all duration-300 ${
          sidebarOpen ? "md:ml-56" : "md:ml-0"
        }`}
      >
        <div className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-primary">Good Morning!</h1>
            <p className="text-sm ">John Doe</p>
          </div>

          {/* Overview Cards */}
          <section>
            <h2 className="text-base font-bold text-foreground mb-3">Overview</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {overviewCards.map((card, idx) => (
                <div key={idx} className={`bg-gradient-to-br ${card.gradient} rounded-xl p-4 text-primary-foreground shadow-md`}>
                  <div className="text-2xl mb-2">{card.icon}</div>
                  <p className="text-xs opacity-90">{card.title}</p>
                  <p className="text-xl font-bold mt-1">{card.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Order Statistics */}
          <section className="bg-card rounded-xl border border-border p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
              <h2 className="text-base font-bold text-foreground">Order Statistics</h2>
              <span className="text-xs text-muted-foreground">04/01/2026 - 04/01/2026</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {orderStats.map((stat, idx) => (
                <div key={idx} className="bg-muted rounded-lg p-3 text-center">
                  <p className="text-xl mb-1">{stat.icon}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-bold text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sales & Orders Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl border border-border p-4">
              <h2 className="text-base font-bold text-foreground mb-4">Sales Summary</h2>
              <div className="flex gap-4 mb-4">
                <div className="bg-muted rounded-lg p-3 flex-1 text-center">
                  <p className="text-xs text-muted-foreground">Total Sales</p>
                  <p className="text-lg font-bold text-foreground">৳0.00</p>
                </div>
                <div className="bg-muted rounded-lg p-3 flex-1 text-center">
                  <p className="text-xs text-muted-foreground">Avg. Sales Per Day</p>
                  <p className="text-lg font-bold text-foreground">৳0.00</p>
                </div>
              </div>
              <div className="h-32 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">📊 Chart Placeholder</div>
            </div>
            <div className="bg-card rounded-xl border border-border p-4">
              <h2 className="text-base font-bold text-foreground mb-4">Orders Summary</h2>
              <div className="flex items-center justify-center mb-4">
                <div className="w-24 h-24 rounded-full border-4 border-muted flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-foreground">0</span>
                  <span className="text-[10px] text-muted-foreground">Total</span>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { label: "Delivered", pct: "0%", color: "bg-green-500" },
                  { label: "Returned", pct: "0%", color: "bg-yellow-500" },
                  { label: "Canceled", pct: "0%", color: "bg-red-500" },
                  { label: "Rejected", pct: "0%", color: "bg-destructive" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <div className={`w-3 h-3 rounded-full ${item.color}`} />
                    <span className="text-muted-foreground">{item.label} ({item.pct})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-card rounded-xl border border-border p-4">
              <h2 className="text-base font-bold text-foreground mb-3">Top Customers</h2>
              <div className="space-y-3">
                {topCustomers.map((customer, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-2 bg-muted rounded-lg">
                    <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-lg">👤</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{customer.name}</p>
                    </div>
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium whitespace-nowrap">{customer.orders}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-4">
              <h2 className="text-base font-bold text-foreground mb-3">Featured Items</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {featuredItems.map((item, idx) => (
                  <div key={idx} className="bg-muted rounded-lg p-3 text-center">
                    <div className="text-3xl mb-2">{item.image}</div>
                    <p className="text-xs text-muted-foreground truncate">{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Most Popular Items */}
          <section className="bg-card rounded-xl border border-border p-4">
            <h2 className="text-base font-bold text-foreground mb-3">Most Popular Items</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {popularItems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                  <div className="text-3xl flex-shrink-0">{item.image}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.category}</p>
                    <p className="text-sm font-bold text-primary mt-0.5">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
