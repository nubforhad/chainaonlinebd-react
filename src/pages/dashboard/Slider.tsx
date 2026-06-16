import React, { useState, useEffect, useCallback } from "react";

const slides = [
  {
    title: "🍽️ Welcome to FoodDash",
    sub: "আপনার রেস্তোরাঁ ম্যানেজমেন্ট প্ল্যাটফর্ম",
    bg: "from-pink-400 to-pink-500",
  },
  {
    title: "📦 অর্ডার ট্র্যাক করুন",
    sub: "রিয়েল-টাইমে সব অর্ডারের আপডেট পান",
    bg: "from-indigo-400 to-indigo-500",
  },
  {
    title: "💰 বিক্রয় বিশ্লেষণ",
    sub: "প্রতিদিনের সেলস রিপোর্ট এক নজরে দেখুন",
    bg: "from-emerald-400 to-emerald-500",
  },
  {
    title: "👥 কাস্টমার ম্যানেজমেন্ট",
    sub: "টপ কাস্টমারদের ট্র্যাক করুন সহজেই",
    bg: "from-orange-400 to-orange-500",
  },
];

const HeroSlider = () => {
  const [cur, setCur] = useState(0);

  const next = useCallback(() => setCur((c) => (c + 1) % slides.length), []);
  const prev = () => setCur((c) => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <div className="relative overflow-hidden rounded-xl mb-6">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${cur * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`min-w-full h-36 md:h-44 bg-gradient-to-br ${slide.bg} flex flex-col items-center justify-center gap-2 px-6`}
          >
            <p className="text-white text-xl md:text-2xl font-semibold text-center">
              {slide.title}
            </p>
            <p className="text-white/85 text-sm md:text-base text-center">
              {slide.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/45 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/25 hover:bg-white/45 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCur(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === cur ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};