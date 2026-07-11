import React from "react";
import { Sparkles, Calendar, ThumbsUp, Truck, ShieldCheck, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "15+ Years of Trust",
      desc: "Serving local Ghaziabad homeowners, builders, and electricians since 2011 with unparalleled expert product guidance.",
      icon: Calendar,
      color: "bg-blue-50 border-blue-100 text-blue-600"
    },
    {
      title: "100% Genuine Brands",
      desc: "Direct authorized supplies of Crompton, Finolex, Havells, Supreme, Astral, Taparia, Bosch, and Asian Paints.",
      icon: ShieldCheck,
      color: "bg-emerald-50 border-emerald-100 text-emerald-600"
    },
    {
      title: "Affordable Pricing",
      desc: "Get honest, competitive pricing with special contractor rates and bulk discounts for all construction projects.",
      icon: ThumbsUp,
      color: "bg-amber-50 border-amber-100 text-amber-600"
    },
    {
      title: "Friendly Service",
      desc: "Our store staff is highly trained and friendly, helping you find exactly the right socket size or paint shade.",
      icon: Heart,
      color: "bg-pink-50 border-pink-100 text-pink-600"
    },
    {
      title: "Same-Day Local Delivery",
      desc: "Order materials on call or WhatsApp and get same-day delivery directly to your site within a 10 km radius.",
      icon: Truck,
      color: "bg-orange-50 border-orange-100 text-orange-600"
    },
    {
      title: "Full GST Billing",
      desc: "Receive structured, tax-compliant GST invoices on all electricals & hardware purchases to claim your input tax credits.",
      icon: Sparkles,
      color: "bg-purple-50 border-purple-100 text-purple-600"
    }
  ];

  return (
    <section className="py-16 bg-white" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-secondary">
            Our Guarantees
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Why Choose Shree Balaji?
          </h2>
          <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
            We are more than just a store — we are Raj Nagar Extension's most reliable hardware and electrical supply partner.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
          {points.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/50 border border-slate-200/50 rounded-3xl p-6.5 shadow-sm hover:shadow-md hover:bg-white hover:border-blue-100 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`p-3 rounded-2xl border ${pt.color}`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-base">
                    {pt.title}
                  </h4>
                </div>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed font-medium">
                  {pt.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
