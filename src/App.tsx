import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ServicesGrid from "./components/ServicesGrid";
import WhyChooseUs from "./components/WhyChooseUs";
import InteractiveCatalog from "./components/InteractiveCatalog";
import EstimateBuilder from "./components/EstimateBuilder";
import BusinessHoursCard from "./components/BusinessHoursCard";
import Reviews from "./components/Reviews";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

import { Product, EstimateItem } from "./types";
import { BUSINESS_HOURS } from "./data";

export default function App() {
  const [estimateItems, setEstimateItems] = useState<EstimateItem[]>([]);
  const [status, setStatus] = useState({ isOpen: false, text: "Loading hours..." });

  // Load estimate from localStorage if available
  useEffect(() => {
    try {
      const saved = localStorage.getItem("balaji_estimate");
      if (saved) {
        setEstimateItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load estimate from localStorage", e);
    }
  }, []);

  // Update estimate quantity in state and save to localStorage
  const handleUpdateQuantity = (product: Product, quantity: number) => {
    setEstimateItems(prev => {
      let nextItems: EstimateItem[] = [];
      const exists = prev.find(item => item.product.id === product.id);

      if (quantity <= 0) {
        nextItems = prev.filter(item => item.product.id !== product.id);
      } else if (exists) {
        nextItems = prev.map(item => 
          item.product.id === product.id ? { ...item, quantity } : item
        );
      } else {
        nextItems = [...prev, { product, quantity }];
      }

      localStorage.setItem("balaji_estimate", JSON.stringify(nextItems));
      return nextItems;
    });
  };

  const handleClearEstimate = () => {
    setEstimateItems([]);
    localStorage.removeItem("balaji_estimate");
  };

  const handleScrollToEstimate = () => {
    const el = document.getElementById("estimate-builder-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Re-calculate open hours every minute
  useEffect(() => {
    const calculateISTStatus = () => {
      const d = new Date();
      const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
      const istOffset = 5.5 * 3600000;
      const currentIST = new Date(utc + istOffset);

      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const dayName = days[currentIST.getDay()];
      const hoursStr = String(currentIST.getHours()).padStart(2, "0");
      const minsStr = String(currentIST.getMinutes()).padStart(2, "0");

      const currentMinutes = parseInt(hoursStr) * 60 + parseInt(minsStr);
      const todayHours = BUSINESS_HOURS.find(h => h.day === dayName);
      
      if (!todayHours) {
        return { isOpen: false, text: "Closed" };
      }

      const [openH, openM] = todayHours.open.split(":").map(Number);
      const [closeH, closeM] = todayHours.close.split(":").map(Number);

      const openMinutes = openH * 60 + openM;
      const closeMinutes = closeH * 60 + closeM;

      const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

      const format12h = (h: number, m: number) => {
        const ampm = h >= 12 ? "PM" : "AM";
        const displayH = h % 12 === 0 ? 12 : h % 12;
        return `${displayH}:${String(m).padStart(2, "0")} ${ampm}`;
      };

      if (isOpen) {
        return {
          isOpen: true,
          text: `🟢 Open Now • Closes at ${format12h(closeH, closeM)} today`
        };
      } else {
        return {
          isOpen: false,
          text: `🔴 Closed Now • Opens at ${format12h(openH, openM)} on ${todayHours.day}`
        };
      }
    };

    setStatus(calculateISTStatus());
    const interval = setInterval(() => {
      setStatus(calculateISTStatus());
    }, 30000); // 30s update

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between" id="app-root">
      {/* Sticky Top Header */}
      <Header 
        estimateCount={estimateItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onEstimateClick={handleScrollToEstimate}
        isOpenNow={status.isOpen}
        statusText={status.text}
      />

      {/* Main Sections */}
      <main className="flex-1" id="main-content">
        <Hero />
        <ServicesGrid />
        <WhyChooseUs />
        <InteractiveCatalog 
          estimateItems={estimateItems}
          onUpdateQuantity={handleUpdateQuantity}
        />
        <EstimateBuilder 
          estimateItems={estimateItems}
          onUpdateQuantity={handleUpdateQuantity}
          onClearEstimate={handleClearEstimate}
        />
        <BusinessHoursCard />
        <Reviews />
        <ContactSection />
      </main>

      {/* Footer details */}
      <Footer />
    </div>
  );
}

