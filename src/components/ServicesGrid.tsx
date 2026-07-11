import React from "react";
import { Zap, Droplets, Paintbrush, ShieldCheck, Hammer, Compass, Truck, Briefcase } from "lucide-react";
import { SERVICES } from "../data";

export default function ServicesGrid() {
  // Map icons based on service id
  const getServiceIcon = (id: string) => {
    switch (id) {
      case "elec":
        return <Zap className="w-6 h-6 text-blue-600" />;
      case "plumb":
        return <Droplets className="w-6 h-6 text-emerald-600" />;
      case "paint":
        return <Paintbrush className="w-6 h-6 text-pink-600" />;
      case "powertool":
        return <Compass className="w-6 h-6 text-orange-600" />;
      case "handtool":
        return <Hammer className="w-6 h-6 text-slate-700" />;
      case "pvc":
        return <ShieldCheck className="w-6 h-6 text-sky-600" />;
      case "delivery":
        return <Truck className="w-6 h-6 text-amber-600" />;
      case "bulk":
        return <Briefcase className="w-6 h-6 text-purple-600" />;
      default:
        return <Hammer className="w-6 h-6 text-blue-600" />;
    }
  };

  const getServiceColor = (id: string) => {
    switch (id) {
      case "elec": return "bg-blue-50 border-blue-100";
      case "plumb": return "bg-emerald-50 border-emerald-100";
      case "paint": return "bg-pink-50 border-pink-100";
      case "powertool": return "bg-orange-50 border-orange-100";
      case "handtool": return "bg-slate-50 border-slate-150";
      case "pvc": return "bg-sky-50 border-sky-100";
      case "delivery": return "bg-amber-50 border-amber-100";
      case "bulk": return "bg-purple-50 border-purple-100";
      default: return "bg-slate-50 border-slate-100";
    }
  };

  return (
    <section className="py-16 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
            What We Do
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Our Materials & Services
          </h2>
          <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
            From electrical wires and modular plates to plumbing elbows, high-gloss paints, and pro-grade power tools. We support small residential repairs up to large building contracts.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          {SERVICES.map((serv) => {
            return (
              <div
                key={serv.id}
                className="bg-white border border-slate-200/50 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-blue-100 transition-all flex flex-col items-start gap-4"
              >
                <div className={`p-3.5 rounded-2xl border ${getServiceColor(serv.id)}`}>
                  {getServiceIcon(serv.id)}
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-slate-900 text-base">
                    {serv.name}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed font-medium">
                    {serv.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
