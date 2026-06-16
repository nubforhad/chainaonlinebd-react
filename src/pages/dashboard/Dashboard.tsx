import React, { useState, useEffect, useRef, useCallback } from "react";

// ─── Slide data ───────────────────────────────────────────────
const slides = [
  { icon: "🍽️", title: "Welcome to FoodDash", sub: "আপনার রেস্তোরাঁ ম্যানেজমেন্ট প্ল্যাটফর্ম", bg: "from-pink-400 to-pink-500" },
  { icon: "📦", title: "অর্ডার ট্র্যাক করুন", sub: "রিয়েল-টাইমে সব অর্ডারের আপডেট পান", bg: "from-indigo-400 to-indigo-500" },
  { icon: "💰", title: "বিক্রয় বিশ্লেষণ", sub: "প্রতিদিনের সেলস রিপোর্ট এক নজরে দেখুন", bg: "from-emerald-400 to-emerald-500" },
  { icon: "👥", title: "কাস্টমার ম্যানেজমেন্ট", sub: "টপ কাস্টমারদের ট্র্যাক করুন সহজেই", bg: "from-orange-400 to-orange-500" },
];

// ─── Category data ────────────────────────────────────────────
const categories = [
  { icon: "🍔", name: "Burgers" },
  { icon: "🍕", name: "Pizza" },
  { icon: "🥗", name: "Salads" },
  { icon: "☕", name: "Beverages" },
  { icon: "🍰", name: "Desserts" },
  { icon: "🥩", name: "Steaks" },
  { icon: "🍜", name: "Noodles" },
  { icon: "🥪", name: "Sandwiches" },
  { icon: "🍣", name: "Sushi" },
  { icon: "🌮", name: "Tacos" },
  { icon: "🍰", name: "Desserts" },
  { icon: "🥩", name: "Steaks" },
  { icon: "🍜", name: "Noodles" },
  { icon: "🥪", name: "Sandwiches" },
  { icon: "🍣", name: "Sushi" },
  { icon: "🌮", name: "Tacos" },
];

// ─── Hero Slider ──────────────────────────────────────────────
const HeroSlider = () => {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(() => setCur((c) => (c + 1) % slides.length), []);
  const prev = () => setCur((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next, paused]);

  return (
    <div
      className="relative overflow-hidden rounded-xl mb-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${cur * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`min-w-full h-40 md:h-48 bg-gradient-to-br ${slide.bg} flex items-center justify-center gap-6 px-6 md:px-10`}
          >
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/20 border-2 border-white/50 flex items-center justify-center text-4xl md:text-5xl flex-shrink-0">
              {slide.icon}
            </div>
            <div className="text-white">
              <p className="text-lg md:text-2xl font-semibold">{slide.title}</p>
              <p className="text-sm md:text-base text-white/85 mt-1">{slide.sub}</p>
            </div>
          </div>
        ))}
      </div>
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/45 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl">‹</button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/45 text-white rounded-full w-8 h-8 flex items-center justify-center text-xl">›</button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCur(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === cur ? "bg-white scale-125" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
};

// ─── Category Slider ──────────────────────────────────────────
const VISIBLE = 13;    
const ITEM_W = 104;   

const CategorySlider = () => {
  const [pos, setPos] = useState(0);
  const [active, setActive] = useState(0);
  const dirRef = useRef(1);
  const maxPos = categories.length - VISIBLE;

  const goNext = () => setPos((p) => Math.min(p + 1, maxPos));
  const goPrev = () => setPos((p) => Math.max(p - 1, 0));

  // auto scroll — left→right→left bounce
  useEffect(() => {
    const t = setInterval(() => {
      setPos((p) => {
        if (p >= maxPos) dirRef.current = -1;
        if (p <= 0) dirRef.current = 1;
        return p + dirRef.current;
      });
    }, 2500);
    return () => clearInterval(t);
  }, [maxPos]);

  return (
    <div className="mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Categories</h2>
        <div className="flex gap-2">
          <button
            onClick={goPrev}
            disabled={pos === 0}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 transition"
          >
            ‹
          </button>
          <button
            onClick={goNext}
            disabled={pos === maxPos}
            className="w-8 h-8 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-30 transition"
          >
            ›
          </button>
        </div>
      </div>

      {/* Track */}
      <div className="overflow-hidden">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${pos * ITEM_W}px)` }}
        >
          {categories.map((cat, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              className="flex flex-col items-center gap-2 cursor-pointer flex-shrink-0 w-20"
            >
              {/* Rounded image / icon */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl border-2 transition-all duration-200
                  ${active === i
                    ? "border-pink-500 scale-105 bg-pink-50"
                    : "border-gray-200 bg-gray-100 hover:border-pink-400 hover:scale-105"
                  }`}
              >
                {cat.icon}
              </div>
              {/* Name */}
              <span
                className={`text-xs text-center leading-tight transition-colors ${
                  active === i ? "text-pink-500 font-medium" : "text-gray-500"
                }`}
              >
                {cat.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard ────────────────────────────────────────────────
const Dashboard = () => {
  const overviewCards = [
    { title: "Total Sales", value: "৳1842.805", icon: "💰", color: "from-pink-400 to-pink-500" },
    { title: "Total Orders", value: "6", icon: "📦", color: "from-indigo-400 to-indigo-500" },
    { title: "Total Customers", value: "3", icon: "👥", color: "from-blue-400 to-blue-500" },
    { title: "Total Menu Items", value: "24", icon: "🍽️", color: "from-purple-400 to-purple-500" },
  ];

  const orderStats = [
    { label: "Total Orders", value: 0, icon: "📊", color: "bg-pink-100" },
    { label: "Pending", value: 0, icon: "⏳", color: "bg-orange-100" },
    { label: "Accept", value: 0, icon: "✅", color: "bg-green-100" },
    { label: "Preparing", value: 0, icon: "👨‍🍳", color: "bg-blue-100" },
    { label: "Prepared", value: 0, icon: "✨", color: "bg-purple-100" },
    { label: "Out For Delivery", value: 0, icon: "🚚", color: "bg-cyan-100" },
    { label: "Delivered", value: 0, icon: "🎉", color: "bg-indigo-100" },
    { label: "Canceled", value: 0, icon: "❌", color: "bg-red-100" },
    { label: "Returned", value: 0, icon: "↩️", color: "bg-gray-100" },
    { label: "Rejected", value: 0, icon: "🚫", color: "bg-rose-100" },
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

  const topCustomers = [
    { name: "Walking Customer", orders: "2 Orders" },
    { name: "Guest User", orders: "0 Orders" },
    { name: "Test", orders: "0 Orders" },
  ];

  return (
    <>
      <main className="flex-1 custom-scrollbar">

        {/* ✅ Hero Slider */}
        <HeroSlider />

        {/* ✅ Category Slider */}
        <CategorySlider />

        {/* Greeting */}
        <div className="mb-6 mt-2 md:mt-0">
          <h1 className="text-2xl md:text-3xl text-pink-500 font-semibold leading-10 capitalize">
            Good Morning!
          </h1>
          <p className="text-sm md:text-base text-gray-600">John Doe</p>
        </div>

        {/* Overview Cards */}
        <div className="mb-8">
          <h2 className="text-lg md:text-xl font-semibold mb-4">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {overviewCards.map((card, idx) => (
              <div key={idx} className={`bg-gradient-to-br ${card.color} rounded-xl p-4 md:p-6 text-white flex items-center gap-4`}>
                <div className="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-white shadow-sm bg-white shrink-0">
                  <span className="text-2xl md:text-3xl leading-none flex items-center justify-center">{card.icon}</span>
                </div>
                <div>
                  <div className="text-xs md:text-lg opacity-90">{card.title}</div>
                  <div className="text-xl md:text-2xl font-bold">{card.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Statistics */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-2">
            <h2 className="text-lg md:text-xl font-semibold">Order Statistics</h2>
            <span className="text-xs md:text-sm text-gray-500">04/01/2026 - 04/01/2026</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4">
            {orderStats.map((stat, idx) => (
              <div key={idx} className={`${stat.color} rounded-lg p-3 md:p-4 flex items-center gap-3 mb-2`}>
                <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white shadow-sm bg-white shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xs md:text-sm text-gray-800">{stat.label}</div>
                  <div className="text-lg md:text-2xl font-bold text-gray-800">{stat.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sales and Orders Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-8">
          <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
            <h3 className="font-semibold mb-4 text-sm md:text-base">Sales Summary</h3>
            <div className="flex gap-4 md:gap-8 mb-4">
              <div>
                <div className="text-xs md:text-sm text-gray-500">Total Sales</div>
                <div className="text-lg md:text-2xl font-bold">৳0.00</div>
              </div>
              <div>
                <div className="text-xs md:text-sm text-gray-500">Avg. Sales Per Day</div>
                <div className="text-lg md:text-2xl font-bold">৳0.00</div>
              </div>
            </div>
            <div className="h-24 md:h-32 bg-gradient-to-r from-pink-100 to-pink-50 rounded"></div>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
            <h3 className="font-semibold mb-4 text-sm md:text-base">Orders Summary</h3>
            <div className="flex items-center justify-center h-32 md:h-40">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">0</div>
                <div className="text-sm md:text-base text-gray-500">Total</div>
              </div>
            </div>
            <div className="space-y-2">
              {[["bg-pink-200", "Delivered"], ["bg-blue-200", "Returned"], ["bg-purple-200", "Canceled"], ["bg-red-200", "Rejected"]].map(([color, label]) => (
                <div key={label} className="flex items-center gap-2">
                  <div className={`flex-1 ${color} h-2 rounded`}></div>
                  <span className="text-xs md:text-sm">{label} (0%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Customers & Featured Items */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
            <h3 className="font-semibold mb-4 text-sm md:text-base">Top Customers</h3>
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {topCustomers.map((customer, idx) => (
                <div key={idx} className="text-center">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-teal-400 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-xl md:text-2xl">👤</div>
                  <div className="text-xs md:text-sm font-medium truncate">{customer.name}</div>
                  <div className="bg-teal-500 text-white text-xs px-2 md:px-3 py-1 rounded mt-2">{customer.orders}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 md:p-6 border border-gray-200">
            <h3 className="font-semibold mb-4 text-sm md:text-base">Featured Items</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
              {featuredItems.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="bg-gray-100 rounded-lg p-3 md:p-4 mb-2 aspect-square flex items-center justify-center text-2xl md:text-4xl">{item.image}</div>
                  <div className="text-xs truncate">{item.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>
    </>
  );
};

export default Dashboard;