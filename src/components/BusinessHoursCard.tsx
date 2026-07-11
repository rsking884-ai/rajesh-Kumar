import React, { useState, useEffect } from "react";
import { Clock, Calendar, AlertCircle, Sparkles, MapPin, ArrowRight } from "lucide-react";
import { BUSINESS_HOURS, BUSINESS_INFO } from "../data";
import { DayHours } from "../types";

export default function BusinessHoursCard() {
  const [useSimulation, setUseSimulation] = useState(false);
  const [simDay, setSimDay] = useState("Monday");
  const [simTime, setSimTime] = useState("10:00");

  const [currentIST, setCurrentIST] = useState<Date>(new Date());
  const [status, setStatus] = useState({
    isOpen: false,
    message: "",
    badgeColor: "bg-red-50 text-red-700 border-red-200"
  });

  // Calculate IST Date
  const getISTDate = () => {
    const d = new Date();
    const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
    const istOffset = 5.5 * 3600000; // India is UTC+5:30
    return new Date(utc + istOffset);
  };

  // Run timer
  useEffect(() => {
    setCurrentIST(getISTDate());
    const interval = setInterval(() => {
      setCurrentIST(getISTDate());
    }, 15000); // Update every 15s
    return () => clearInterval(interval);
  }, []);

  // Compute status based on current IST or Simulation
  useEffect(() => {
    let dayName = "";
    let hoursStr = "";
    let minsStr = "";

    if (useSimulation) {
      dayName = simDay;
      const [sh, sm] = simTime.split(":");
      hoursStr = sh;
      minsStr = sm;
    } else {
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      dayName = days[currentIST.getDay()];
      hoursStr = String(currentIST.getHours()).padStart(2, "0");
      minsStr = String(currentIST.getMinutes()).padStart(2, "0");
    }

    const currentMinutes = parseInt(hoursStr) * 60 + parseInt(minsStr);
    const todayHours = BUSINESS_HOURS.find(h => h.day === dayName);

    if (!todayHours) {
      setStatus({
        isOpen: false,
        message: "Status Unavailable",
        badgeColor: "bg-slate-100 text-slate-700 border-slate-200"
      });
      return;
    }

    const [openH, openM] = todayHours.open.split(":").map(Number);
    const [closeH, closeM] = todayHours.close.split(":").map(Number);

    const openMinutes = openH * 60 + openM;
    const closeMinutes = closeH * 60 + closeM;

    const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

    let message = "";
    let badgeColor = "";

    const format12h = (h: number, m: number) => {
      const ampm = h >= 12 ? "PM" : "AM";
      const displayH = h % 12 === 0 ? 12 : h % 12;
      return `${displayH}:${String(m).padStart(2, "0")} ${ampm}`;
    };

    if (isOpen) {
      message = `Open Now • Closes at ${format12h(closeH, closeM)}`;
      badgeColor = "bg-emerald-50 border-emerald-200 text-emerald-800";
    } else {
      // Find when it opens next
      message = `Closed • Opens at ${format12h(openH, openM)} on ${todayHours.day}`;
      badgeColor = "bg-rose-50 border-rose-200 text-rose-800";
    }

    setStatus({
      isOpen,
      message,
      badgeColor
    });
  }, [currentIST, useSimulation, simDay, simTime]);

  const daysList = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  // Helper to format simulation time display
  const currentDayName = useSimulation ? simDay : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][currentIST.getDay()];

  return (
    <section className="py-12 bg-white" id="live-hours">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Hours List */}
          <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="space-y-1">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-accent">
                    Business hours
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                    When to Visit Us
                  </h3>
                </div>
                <div className="p-3 bg-slate-800 rounded-2xl text-brand-accent">
                  <Calendar className="w-6 h-6" />
                </div>
              </div>

              {/* Day rows */}
              <div className="space-y-3 font-sans">
                {BUSINESS_HOURS.map((h) => {
                  const isToday = h.day === currentDayName;
                  return (
                    <div
                      key={h.day}
                      className={`flex justify-between items-center py-2.5 px-4 rounded-xl border transition-all ${
                        isToday
                          ? "bg-slate-800/80 border-amber-500/40 text-white font-medium scale-[1.01]"
                          : "bg-transparent border-transparent text-slate-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isToday && <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />}
                        <span>{h.day}</span>
                        {isToday && (
                          <span className="text-[10px] bg-amber-500/10 text-brand-accent px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                            Today
                          </span>
                        )}
                      </div>
                      <span className={`font-mono text-sm ${isToday ? "text-brand-accent font-semibold" : "text-slate-400"}`}>
                        {h.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Indicator */}
            <div className="border-t border-slate-800 mt-6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs text-slate-400">Current India Store Time (IST)</span>
                <p className="font-mono text-base font-semibold text-slate-100">
                  {useSimulation 
                    ? `Simulated: ${simDay}, ${simTime}` 
                    : currentIST.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit" }) + " IST"
                  }
                </p>
              </div>
              <div className={`px-4 py-2 rounded-full border text-xs font-semibold tracking-wide flex items-center gap-2 shadow-sm ${status.badgeColor}`}>
                <span className={`w-2 h-2 rounded-full ${status.isOpen ? "bg-emerald-600 animate-pulse" : "bg-rose-500"}`} />
                <span>{status.message}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Address, Map visual & simulation sandbox */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Quick directions & Delivery details */}
            <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 text-brand-primary rounded-2xl shrink-0 mt-1">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Our Store Address</h4>
                    <p className="font-sans text-slate-600 text-sm mt-1 leading-relaxed">
                      Shop No. 18, Main Market,<br />
                      Raj Nagar Extension,<br />
                      Ghaziabad, Uttar Pradesh – 201017
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-slate-200/60 pt-4">
                  <div className="p-3 bg-orange-100 text-brand-secondary rounded-2xl shrink-0 mt-1">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg">Fast Delivery Guidelines</h4>
                    <p className="font-sans text-slate-600 text-sm mt-1 leading-relaxed">
                      We offer free, fast, same-day delivery for materials ordered within a <strong className="text-slate-800">10 km radius</strong> of the shop. Perfect for urgent plumbing & electrical fixes!
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={`https://maps.google.com/?q=Shop+No.+18,+Main+Market,+Raj+Nagar+Extension,+Ghaziabad`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-sans font-bold text-sm text-brand-primary hover:text-brand-secondary transition-colors"
                >
                  <span>Get Directions on Google Maps</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Time Simulator sandbox */}
            <div className="bg-amber-50/50 border border-amber-200/50 rounded-3xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-brand-secondary" />
                <h4 className="font-display font-bold text-slate-900 text-base">Store Status Simulator</h4>
              </div>
              <p className="font-sans text-xs text-slate-600 leading-relaxed mb-4">
                Test how the website's live indicators and open/closed warnings adjust dynamically! Check what the store hours are at night, or on Sundays.
              </p>

              <div className="space-y-4">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={useSimulation}
                    onChange={(e) => setUseSimulation(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-brand-secondary focus:ring-brand-secondary accent-brand-secondary cursor-pointer"
                  />
                  <span>Enable Simulation Override</span>
                </label>

                {useSimulation && (
                  <div className="grid grid-cols-2 gap-3 p-3 bg-white border border-amber-200 rounded-2xl animate-fadeIn">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Select Day</span>
                      <select
                        value={simDay}
                        onChange={(e) => setSimDay(e.target.value)}
                        className="w-full text-xs py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-secondary cursor-pointer"
                      >
                        {daysList.map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase">Select Time (24h)</span>
                      <input
                        type="time"
                        value={simTime}
                        onChange={(e) => setSimTime(e.target.value)}
                        className="w-full text-xs py-1.5 px-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-brand-secondary cursor-pointer"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
