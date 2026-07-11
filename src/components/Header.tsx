import React, { useState } from "react";
import { Wrench, Phone, MessageSquare, Menu, X, ClipboardList, Clock } from "lucide-react";
import { BUSINESS_INFO } from "../data";

interface HeaderProps {
  estimateCount: number;
  onEstimateClick: () => void;
  isOpenNow: boolean;
  statusText: string;
}

export default function Header({ estimateCount, onEstimateClick, isOpenNow, statusText }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Products", href: "#products" },
    { name: "Estimate Builder", href: "#estimate-builder" },
    { name: "Why Choose Us", href: "#why-choose-us" },
    { name: "Reviews", href: "#reviews" },
    { name: "FAQs", href: "#faqs" },
    { name: "Contact", href: "#contact" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm" id="header-root">
      {/* Top micro-bar */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-brand-accent" />
              <span className="font-mono text-[11px] sm:text-xs">
                {statusText}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-1 hover:text-brand-accent transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a 
              href={`https://wa.me/919876543210?text=Hi%20Shree%20Balaji%20Electricals,%20I'm%20interested%20in%20some%20products.`} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-1 hover:text-green-400 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Brand */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-11 h-11 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-900/10 transition-transform group-hover:scale-105">
            <Wrench className="w-5.5 h-5.5 text-white stroke-[2.2]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight leading-none group-hover:text-brand-primary transition-colors">
              Shree Balaji
            </span>
            <span className="font-sans font-medium text-[10px] sm:text-xs uppercase text-slate-500 tracking-widest mt-1">
              Electricals & Hardware
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="px-3.5 py-2 rounded-lg font-sans font-medium text-[14px] text-slate-600 hover:text-brand-primary hover:bg-slate-50 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions Button */}
        <div className="flex items-center gap-2">
          {/* Estimate Builder Cart Indicator */}
          <button
            onClick={onEstimateClick}
            id="cart-trigger-btn"
            className="relative flex items-center gap-2 bg-amber-50 hover:bg-amber-100 border border-amber-200/60 text-amber-900 px-4 py-2.5 rounded-xl font-medium font-sans text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <ClipboardList className="w-4.5 h-4.5 text-brand-secondary" />
            <span className="hidden sm:inline">My Estimate</span>
            {estimateCount > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 bg-brand-secondary text-white text-[11px] font-bold font-mono w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                {estimateCount}
              </span>
            ) : (
              <span className="text-amber-700/60 font-mono text-xs">(0)</span>
            )}
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl lg:hidden cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-xl py-4 px-4 flex flex-col gap-1.5 animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="px-4 py-3 rounded-xl font-sans font-semibold text-slate-700 hover:bg-slate-50 hover:text-brand-primary transition-colors flex items-center justify-between"
            >
              <span>{link.name}</span>
              <span className="text-slate-300">→</span>
            </a>
          ))}
          <div className="border-t border-slate-100 mt-2 pt-4 flex flex-col gap-2">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center justify-center gap-2 bg-brand-primary hover:bg-blue-950 text-white font-sans font-semibold py-3 rounded-xl shadow-md text-sm transition-all"
            >
              <Phone className="w-4 h-4" />
              <span>Call +91 98765 43210</span>
            </a>
            <a
              href={`https://wa.me/919876543210?text=Hi%20Shree%20Balaji%20Electricals,%20I'm%20interested%20in%20some%20products.`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-sans font-semibold py-3 rounded-xl shadow-md text-sm transition-all"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Message</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
