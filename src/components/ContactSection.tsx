import React, { useState } from "react";
import { Phone, MessageSquare, Mail, MapPin, ChevronDown, ChevronUp, Facebook, Instagram, Youtube, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { BUSINESS_INFO, FAQS } from "../data";

export default function ContactSection() {
  const [openFaq, setOpenFaq] = useState<string | null>("faq-1");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Send via WhatsApp message as well!
    const text = `*NEW WEBSITE INQUIRY - SHREE BALAJI ELECTRICALS*\n\n` +
                 `👤 *Name:* ${name}\n` +
                 `📞 *Phone:* ${phone || "Not provided"}\n` +
                 `💬 *Inquiry:* ${message}`;
                 
    const encoded = encodeURIComponent(text);
    const waUrl = `https://wa.me/919876543210?text=${encoded}`;
    window.open(waUrl, "_blank");

    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section className="py-16 bg-white border-b border-slate-100" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact details grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: FAQs Accordion */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
                Got Questions?
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h3>
              <p className="font-sans text-slate-500 text-xs sm:text-sm">
                Everything you need to know about delivery boundaries, payment options, and contractor ordering.
              </p>
            </div>

            {/* FAQs List */}
            <div className="space-y-3 font-sans">
              {FAQS.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                      isOpen
                        ? "bg-slate-50/50 border-blue-200 shadow-sm"
                        : "bg-white border-slate-200/50"
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-slate-800 hover:text-brand-primary cursor-pointer transition-colors"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-brand-primary shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4.5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-fadeIn">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact info & Quick WhatsApp Form */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-full blur-2xl pointer-events-none" />

              <div className="space-y-6 relative z-10">
                <div className="space-y-2">
                  <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-accent">
                    Inquire Instantly
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    Get a Quote or Ask Questions
                  </h3>
                </div>

                {/* Direct info list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 font-sans">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-800 rounded-2xl flex items-center gap-3 transition-colors group"
                  >
                    <div className="p-2.5 bg-slate-900 text-brand-accent rounded-xl group-hover:scale-105 transition-transform">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Call Shop</span>
                      <p className="text-xs sm:text-sm font-semibold">{BUSINESS_INFO.phone}</p>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/919876543210`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-800 rounded-2xl flex items-center gap-3 transition-colors group"
                  >
                    <div className="p-2.5 bg-slate-900 text-green-400 rounded-xl group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">WhatsApp</span>
                      <p className="text-xs sm:text-sm font-semibold">{BUSINESS_INFO.whatsapp}</p>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="p-4 bg-slate-800/60 hover:bg-slate-800 border border-slate-800 rounded-2xl flex items-center gap-3 transition-colors group sm:col-span-2"
                  >
                    <div className="p-2.5 bg-slate-900 text-blue-400 rounded-xl group-hover:scale-105 transition-transform">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Business Email</span>
                      <p className="text-xs sm:text-sm font-semibold">{BUSINESS_INFO.email}</p>
                    </div>
                  </a>
                </div>

                {/* Form or Confirmation */}
                {submitted ? (
                  <div className="p-6 bg-slate-800/80 border border-emerald-500/30 rounded-2xl text-center space-y-2 animate-fadeIn">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                    <h4 className="font-display font-bold text-slate-100 text-sm">Message Prepared!</h4>
                    <p className="font-sans text-slate-400 text-xs">
                      We have compiled your enquiry and opened WhatsApp to send it directly to our desk. We'll reply shortly!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSendMessage} className="space-y-3 pt-2 font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-300 uppercase">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Amit Verma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-accent"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-300 uppercase">Phone Number</label>
                        <input
                          type="tel"
                          placeholder="e.g. +91 98765 XXXXX"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700/60 rounded-xl py-2 px-3 text-white focus:outline-none focus:border-brand-accent"
                        />
                      </div>
                    </div>
                    <div className="space-y-1 text-xs">
                      <label className="text-[10px] font-bold text-slate-300 uppercase">Message Inquiries</label>
                      <textarea
                        required
                        rows={2.5}
                        placeholder="e.g. Do you have Finolex 2.5sq mm wire bundles in stock today? I need 4 rolls."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700/60 rounded-xl p-3 text-white text-xs focus:outline-none focus:border-brand-accent leading-relaxed"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-white hover:bg-brand-accent text-slate-900 font-bold py-2.5 px-4 rounded-xl text-xs transition-all active:scale-95 cursor-pointer"
                    >
                      <Send className="w-4 h-4 fill-slate-900 text-slate-900" />
                      <span>Inquire via WhatsApp</span>
                    </button>
                  </form>
                )}

                {/* Social links dock */}
                <div className="border-t border-slate-800/80 pt-4 flex items-center justify-between gap-4 font-sans text-xs text-slate-400">
                  <span>Connect with us:</span>
                  <div className="flex items-center gap-3">
                    <a
                      href={BUSINESS_INFO.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg transition-all"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a
                      href={BUSINESS_INFO.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-slate-800 hover:bg-pink-600 hover:text-white rounded-lg transition-all"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href={BUSINESS_INFO.socials.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-slate-800 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                      aria-label="Youtube"
                    >
                      <Youtube className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
