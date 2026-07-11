import React from "react";
import { motion } from "motion/react";
import { ShoppingBag, ChevronRight, Award, ShieldCheck, Zap, Truck, Users, Activity, Layers } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function Hero() {
  const stats = [
    { label: "Years in Business", value: BUSINESS_INFO.stats.yearsInBusiness, suffix: "+", icon: Award, desc: "Trusted expertise since 2011", color: "text-blue-600 bg-blue-50" },
    { label: "Happy Customers", value: BUSINESS_INFO.stats.happyCustomers, icon: Users, desc: "Local homeowners & contractors", color: "text-orange-600 bg-orange-50" },
    { label: "Products in Stock", value: BUSINESS_INFO.stats.productsAvailable, icon: Layers, desc: "Quality electricals, tools, paints", color: "text-amber-600 bg-amber-50" },
    { label: "Daily Visitors", value: BUSINESS_INFO.stats.dailyVisitors, icon: Activity, desc: "Serving the Raj Nagar Extension", color: "text-emerald-600 bg-emerald-50" }
  ];

  const handleCTA = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 sm:py-24 border-b border-gray-100" id="hero-root">
      {/* Background visual details */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200/50 text-brand-primary"
            >
              <ShieldCheck className="w-4.5 h-4.5 text-brand-primary" />
              <span className="font-sans font-semibold text-xs uppercase tracking-wider">
                100% Genuine Branded Products Only
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1] sm:leading-none"
              >
                <span className="block text-slate-950">Shree Balaji</span>
                <span className="block bg-gradient-to-r from-brand-primary to-brand-secondary bg-clip-text text-transparent">
                  Electricals & Hardware
                </span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-display font-semibold text-lg sm:text-xl text-brand-secondary tracking-wide"
              >
                {BUSINESS_INFO.tagline}
              </motion.p>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-sans text-slate-600 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed"
              >
                {BUSINESS_INFO.description}
              </motion.p>
            </div>

            {/* CTA Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => handleCTA("products-section")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-sans font-semibold px-7 py-4 rounded-xl shadow-lg transition-all active:scale-98 cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5 text-brand-accent" />
                <span>Explore Products</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => handleCTA("estimate-builder-section")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 font-sans font-semibold px-7 py-4 rounded-xl shadow-sm transition-all active:scale-98 cursor-pointer"
              >
                <span>WhatsApp Quote Generator</span>
              </button>
            </motion.div>

            {/* Quick feature guarantees */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6 border-t border-slate-200/60 pt-6 max-w-lg mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center gap-2">
                <Truck className="w-4.5 h-4.5 text-brand-secondary shrink-0" />
                <span className="font-sans font-semibold text-xs text-slate-700">Same-Day local Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4.5 h-4.5 text-brand-accent shrink-0 fill-brand-accent/20" />
                <span className="font-sans font-semibold text-xs text-slate-700">Genuine Branded Supplies</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <ShieldCheck className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                <span className="font-sans font-semibold text-xs text-slate-700">GST Invoice Available</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visuals (Bento Cards showing key values or metrics) */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative z-10 grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 * idx + 0.3 }}
                    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-md shadow-slate-100/50 flex flex-col justify-between hover:border-blue-100 hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-sans font-bold text-xs uppercase tracking-wider text-slate-500">
                        {stat.label}
                      </span>
                      <div className={`p-2 rounded-xl ${stat.color}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <div className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight leading-none">
                        {stat.value}{stat.suffix}
                      </div>
                      <p className="font-sans text-xs text-slate-500 mt-2 font-medium leading-relaxed">
                        {stat.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            
            {/* Visual glow backdrop for stats */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-orange-500/5 filter blur-2xl rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
