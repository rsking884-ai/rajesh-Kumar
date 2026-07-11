import React from "react";
import { Wrench, Heart } from "lucide-react";
import { BUSINESS_INFO } from "../data";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900 font-sans text-xs print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-slate-900 pb-8">
          {/* Logo brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center text-white">
                <Wrench className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-base text-white tracking-tight leading-none">
                  Shree Balaji
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider mt-0.5">
                  Electricals & Hardware
                </span>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              Your trusted partner for home building, maintenance, and contracting in Raj Nagar Extension, Ghaziabad. Proudly serving for over 15 years with 100% genuine products.
            </p>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">Our Services</h4>
            <ul className="space-y-2 text-slate-500">
              <li>• Home Delivery (within 10 km radius)</li>
              <li>• Electrical Fittings & Safety Inspections</li>
              <li>• CPVC / UPVC Domestic Plumbing supplies</li>
              <li>• Bulk Contractor & Architect orders</li>
              <li>• Full GST Compliant Billing invoicing</li>
            </ul>
          </div>

          {/* Location details */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-slate-200 font-bold uppercase tracking-wider text-[11px]">Store Hours</h4>
            <p className="text-slate-500 leading-relaxed">
              Monday – Saturday: 8:30 AM – 8:30 PM<br />
              (Saturday extended till 9:00 PM)<br />
              Sunday: 9:00 AM – 2:00 PM
            </p>
            <p className="text-slate-600">
              Shop No. 18, Main Market, Raj Nagar Ext., Ghaziabad
            </p>
          </div>
        </div>

        {/* Footer bottom details */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-600">
          <p>© {new Date().getFullYear()} Shree Balaji Electricals & Hardware. All Rights Reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>Website developed for</span>
            <span className="text-slate-500 font-semibold">{BUSINESS_INFO.website}</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
