"use client";

import React, { useState } from "react";
import { Gift, ShieldAlert, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

interface BoxTheme {
  id: string;
  name: string;
  desc: string;
  accent: string;
  bg: string;
}

interface BoxSize {
  id: string;
  name: string;
  price: number;
  weight: string;
  sweetLimit: number;
}

interface SweetAssortment {
  id: string;
  name: string;
}

export const FestivalSpecial: React.FC = () => {
  const { addToCart } = useCart();
  
  const [selectedTheme, setSelectedTheme] = useState<string>("diwali");
  const [selectedSize, setSelectedSize] = useState<string>("medium");
  const [selectedSweets, setSelectedSweets] = useState<string[]>([]);
  const [cardMessage, setCardMessage] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const themes: BoxTheme[] = [
    { id: "diwali", name: "Diwali Festival Edition", desc: "Golden-embossed rich royal red box filled with warm celebration vibes.", accent: "border-amber-300 text-amber-600", bg: "bg-amber-50" },
    { id: "wedding", name: "Wedding Shubh Vivah Box", desc: "Luxury velvet pink box decorated with royal golden lace patterns.", accent: "border-rose-300 text-rose-600", bg: "bg-rose-50" },
    { id: "rakhi", name: "Raksha Bandhan Premium", desc: "Elegant blue-gold geometric box showing sibling love and traditions.", accent: "border-indigo-300 text-indigo-600", bg: "bg-indigo-50" },
    { id: "corporate", name: "Classic Corporate Gold", desc: "Sleek, minimalist matte gold textured box for professional gifting.", accent: "border-yellow-400 text-yellow-700", bg: "bg-yellow-50" },
  ];

  const sizes: BoxSize[] = [
    { id: "small", name: "Small Box", price: 400, weight: "500g", sweetLimit: 2 },
    { id: "medium", name: "Medium Box", price: 750, weight: "1kg", sweetLimit: 3 },
    { id: "large", name: "Imperial Box", price: 1400, weight: "2kg", sweetLimit: 4 },
  ];

  const sweetsOption: SweetAssortment[] = [
    { id: "kaju", name: "Kaju Katli" },
    { id: "gulab", name: "Gulab Jamun" },
    { id: "rasgulla", name: "Rasgulla" },
    { id: "sandesh", name: "Gur Sandesh" },
    { id: "kalakand", name: "Kalakand" },
    { id: "ladoo", name: "Motichoor Ladoo" },
  ];

  const currentTheme = themes.find((t) => t.id === selectedTheme) || themes[0];
  const currentSize = sizes.find((s) => s.id === selectedSize) || sizes[1];

  const handleSweetToggle = (sweetName: string) => {
    if (selectedSweets.includes(sweetName)) {
      setSelectedSweets(selectedSweets.filter((s) => s !== sweetName));
    } else {
      if (selectedSweets.length < currentSize.sweetLimit) {
        setSelectedSweets([...selectedSweets, sweetName]);
      }
    }
  };

  const handleAddBoxToCart = () => {
    if (selectedSweets.length === 0) {
      alert("Please select at least 1 sweet to add to your custom box.");
      return;
    }

    const details = `Assortment: ${selectedSweets.join(", ")}; Card: "${cardMessage || "Warm wishes!"}"`;
    
    addToCart({
      id: `giftbox-${selectedTheme}-${selectedSize}-${Date.now()}`,
      name: `${currentTheme.name} (${currentSize.weight})`,
      price: currentSize.price,
      image: "/festival_gift_box.png",
      type: "giftbox",
      details: details,
    });

    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 2000);
  };

  return (
    <section id="festival" className="py-24 bg-[#FCFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-saffron tracking-[0.2em] uppercase block">
            Gifting & Celebrations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2C2520]">
            Festival Special Collection
          </h2>
          <div className="w-16 h-1 bg-saffron mx-auto rounded-full" />
          <p className="text-sm sm:text-base text-[#5A4F46] leading-relaxed">
            Gift your loved ones the taste of purity. Customize your luxury Indian sweet boxes for weddings, corporate occasions, or festivals.
          </p>
        </div>

        {/* Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Box Preview */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#FAF6EE] shadow-xs space-y-6 lg:sticky lg:top-24">
            <div className="relative h-72 md:h-96 w-full rounded-2xl overflow-hidden bg-cream border border-[#FAF6EE] flex items-center justify-center">
              <Image
                src="/festival_gift_box.png"
                alt="Premium Indian Gift Box"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Dynamic Theme Banner overlay */}
              <div className={`absolute bottom-4 left-4 right-4 p-4 rounded-xl shadow-lg border backdrop-blur-md bg-white/95 ${currentTheme.accent}`}>
                <p className="text-[10px] font-bold uppercase tracking-wider">Currently Configured</p>
                <p className="text-sm font-serif font-extrabold text-[#2C2520] mt-0.5">{currentTheme.name}</p>
                <p className="text-[11px] text-[#5A4F46] mt-0.5">{currentTheme.desc}</p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-cream pt-4 text-[#2C2520]">
              <div>
                <p className="text-xs text-[#9E8E81] uppercase font-bold">Total Package Price</p>
                <p className="font-serif text-2xl font-black">₹{currentSize.price}</p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-cream text-[#2C2520] text-xs font-extrabold px-3 py-1 rounded-full border border-cream">
                  Size: {currentSize.name} ({currentSize.weight})
                </span>
              </div>
            </div>
          </div>

          {/* Right: Customization Form */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Choose Box Theme */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-[#2C2520]">
                <Gift className="w-5 h-5 text-saffron" />
                <h3 className="font-serif text-lg font-bold">1. Select Box Style Theme</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-300 ${
                      selectedTheme === theme.id
                        ? "bg-white border-saffron shadow-sm"
                        : "bg-cream/40 border-cream/80 hover:bg-white"
                    }`}
                  >
                    <p className="text-sm font-serif font-bold text-[#2C2520]">{theme.name}</p>
                    <p className="text-xs text-[#5A4F46] mt-1 leading-relaxed">{theme.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Choose Box Size */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#2C2520]">2. Select Box Weight & Size</h3>
              <div className="grid grid-cols-3 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => {
                      setSelectedSize(size.id);
                      setSelectedSweets([]); // reset sweets count
                    }}
                    className={`p-3 rounded-2xl border text-center cursor-pointer transition-all duration-300 ${
                      selectedSize === size.id
                        ? "bg-white border-saffron shadow-sm"
                        : "bg-cream/40 border-cream/80 hover:bg-white"
                    }`}
                  >
                    <p className="text-xs font-bold text-[#2C2520]">{size.name}</p>
                    <p className="text-sm font-serif font-black text-saffron-dark mt-0.5">₹{size.price}</p>
                    <p className="text-[10px] text-[#9E8E81] mt-0.5">{size.weight} weight</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Choose Assorted Sweets */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[#2C2520]">
                <h3 className="font-serif text-lg font-bold">3. Assort Sweets ({selectedSweets.length}/{currentSize.sweetLimit})</h3>
                <span className="text-xs text-[#5A4F46] font-semibold bg-cream px-2 py-0.5 rounded-md">
                  Limit: Choose up to {currentSize.sweetLimit} types
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {sweetsOption.map((sweet) => {
                  const isChecked = selectedSweets.includes(sweet.name);
                  const isLimitReached = selectedSweets.length >= currentSize.sweetLimit;
                  const isDisabled = !isChecked && isLimitReached;

                  return (
                    <button
                      key={sweet.id}
                      onClick={() => handleSweetToggle(sweet.name)}
                      disabled={isDisabled}
                      className={`p-3 rounded-xl border text-center font-sans font-bold text-xs transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
                        isChecked
                          ? "bg-saffron text-white border-saffron"
                          : isDisabled
                          ? "opacity-40 cursor-not-allowed bg-cream/20 border-cream/40 text-[#9E8E81]"
                          : "bg-white border-[#FAF6EE] text-[#5A4F46] hover:bg-cream"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5 shrink-0" />}
                      <span>{sweet.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Greeting Card message */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#2C2520]">4. Personalized Greeting Card</h3>
              <textarea
                placeholder="Write your blessing, festival greetings, or custom message here... (e.g. 'Happy Diwali to the Sharma family! From Bikig')"
                value={cardMessage}
                onChange={(e) => setCardMessage(e.target.value)}
                maxLength={120}
                className="w-full bg-white text-[#2C2520] placeholder-[#9E8E81] border border-[#FAF6EE] focus:border-saffron focus:outline-none rounded-2xl p-4 text-xs font-semibold leading-relaxed shadow-xs min-h-[90px]"
              />
            </div>

            {/* Submit CTA */}
            <button
              onClick={handleAddBoxToCart}
              className={`w-full py-4 rounded-full font-sans font-bold flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer shadow-md ${
                isSuccess
                  ? "bg-emerald-500 text-white"
                  : "bg-saffron hover:bg-saffron-dark text-white"
              }`}
            >
              <Gift className="w-5 h-5" />
              <span>{isSuccess ? "Custom Box Added to Basket!" : "Add Custom Box to Basket"}</span>
            </button>

            <div className="flex items-start space-x-2 bg-rose-50/50 p-4.5 rounded-2xl border border-rose-100 text-[#5A4F46]">
              <ShieldAlert className="w-5 h-5 text-saffron shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed">
                *Note: Festival box orders require 1-2 hours of preparation time. For bulk event packaging (over 20 boxes) or custom corporate logos, please contact us directly using the WhatsApp form below.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
