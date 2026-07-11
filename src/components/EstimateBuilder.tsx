import React, { useState } from "react";
import { ClipboardList, Trash2, Send, Copy, Percent, Sparkles, Receipt, FileText, Check, Plus, Minus } from "lucide-react";
import { Product, EstimateItem } from "../types";
import { BUSINESS_INFO } from "../data";

interface EstimateBuilderProps {
  estimateItems: EstimateItem[];
  onUpdateQuantity: (product: Product, quantity: number) => void;
  onClearEstimate: () => void;
}

export default function EstimateBuilder({ estimateItems, onUpdateQuantity, onClearEstimate }: EstimateBuilderProps) {
  const [isContractor, setIsContractor] = useState(false);
  const [reqGST, setReqGST] = useState(false);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientLocation, setClientLocation] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");

  const [copied, setCopied] = useState(false);

  // Totals calculations
  const subtotal = estimateItems.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const contractorDiscount = isContractor ? subtotal * 0.10 : 0; // 10% wholesale discount
  const beforeTax = subtotal - contractorDiscount;
  const gstAmount = reqGST ? beforeTax * 0.18 : 0; // 18% standard GST on electricals/hardware
  const finalTotal = beforeTax + gstAmount;

  const handleCopySummary = () => {
    let summaryText = `*QUOTATION REQUEST - SHREE BALAJI ELECTRICALS & HARDWARE*\n`;
    summaryText += `---------------------------------------------------------\n`;
    summaryText += `*Client Name:* ${clientName || "Valued Customer"}\n`;
    if (clientPhone) summaryText += `*Client Phone:* ${clientPhone}\n`;
    if (clientLocation) summaryText += `*Delivery Site:* ${clientLocation}\n`;
    if (reqGST && companyName) {
      summaryText += `*Business Name:* ${companyName}\n`;
      summaryText += `*GSTIN:* ${gstin}\n`;
    }
    summaryText += `---------------------------------------------------------\n`;
    summaryText += `*Items List:*\n`;

    estimateItems.forEach((item, idx) => {
      const itemTotal = item.product.price * item.quantity;
      summaryText += `${idx + 1}. ${item.product.name} (${item.product.brand})\n`;
      summaryText += `   Qty: ${item.quantity} ${item.product.unit} @ ₹${item.product.price} = ₹${itemTotal}\n`;
    });

    summaryText += `---------------------------------------------------------\n`;
    summaryText += `*Subtotal:* ₹${subtotal.toFixed(2)}\n`;
    if (isContractor) summaryText += `*Contractor Discount (10%):* -₹${contractorDiscount.toFixed(2)}\n`;
    if (reqGST) {
      summaryText += `*CGST (9%) + SGST (9%):* ₹${gstAmount.toFixed(2)}\n`;
    }
    summaryText += `*ESTIMATED TOTAL:* ₹${finalTotal.toFixed(2)}\n`;
    summaryText += `---------------------------------------------------------\n`;
    summaryText += `*Generated via www.balajihardware.in*`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleWhatsAppSend = () => {
    let message = `*QUOTATION REQUEST - SHREE BALAJI ELECTRICALS & HARDWARE*\n\n`;
    message += `*Customer Details:*\n`;
    message += `👤 *Name:* ${clientName || "New Customer"}\n`;
    if (clientPhone) message += `📞 *Phone:* ${clientPhone}\n`;
    if (clientLocation) message += `📍 *Delivery Address:* ${clientLocation}\n`;
    
    if (reqGST) {
      message += `🏢 *Company:* ${companyName || "N/A"}\n`;
      message += `📄 *GSTIN:* ${gstin || "N/A"}\n`;
    }
    
    message += `\n*Requested Materials:*\n`;
    estimateItems.forEach((item, idx) => {
      const itemTotal = item.product.price * item.quantity;
      message += `${idx + 1}. *${item.product.name}* (${item.product.brand})\n`;
      message += `   Qty: *${item.quantity} ${item.product.unit}* × ₹${item.product.price} = *₹${itemTotal}*\n`;
    });

    message += `\n-----------------------------------\n`;
    message += `💰 *Subtotal:* ₹${subtotal.toFixed(0)}\n`;
    if (isContractor) message += `🏷️ *Contractor Discount (10%):* -₹${contractorDiscount.toFixed(0)}\n`;
    if (reqGST) message += `📈 *GST (18%):* ₹${gstAmount.toFixed(0)}\n`;
    message += `⭐ *GRAND TOTAL:* *₹${finalTotal.toFixed(0)}*\n`;
    message += `-----------------------------------\n\n`;
    message += `Please confirm the availability, delivery schedule, and share final details. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const waUrl = `https://wa.me/919876543210?text=${encodedText}`;
    window.open(waUrl, "_blank");
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="py-16 bg-white border-b border-slate-100 print-section" id="estimate-builder-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Print-Only Invoice Header */}
        <div className="hidden print:block mb-8 border-b pb-6 font-sans">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{BUSINESS_INFO.name}</h1>
              <p className="text-xs text-slate-500 mt-1">{BUSINESS_INFO.tagline}</p>
              <p className="text-xs text-slate-600 mt-2 max-w-sm">
                {BUSINESS_INFO.address}
              </p>
              <p className="text-xs text-slate-600">Phone: {BUSINESS_INFO.phone} | Email: {BUSINESS_INFO.email}</p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold uppercase text-slate-800 tracking-wider">ESTIMATE INVOICE</h2>
              <p className="text-xs text-slate-500 mt-1">Date: {new Date().toLocaleDateString("en-IN")}</p>
              <p className="text-xs text-slate-500">Validity: 7 Days</p>
            </div>
          </div>
        </div>

        {/* Normal Visual Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 print:hidden">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-brand-secondary rounded-full border border-amber-200">
            <ClipboardList className="w-4 h-4" />
            <span className="font-semibold text-xs tracking-wider uppercase">Interactive Quote Engine</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Estimate & Quote Builder
          </h2>
          <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
            Specify materials, select quantities, apply wholesale bulk contractor discounts (10%), and instantly send a structured quotation draft to our team over WhatsApp for order booking!
          </p>
        </div>

        {estimateItems.length === 0 ? (
          /* Empty State */
          <div className="max-w-2xl mx-auto bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center space-y-6 print:hidden">
            <div className="w-16 h-16 bg-blue-50 border border-blue-100 text-brand-primary rounded-2xl flex items-center justify-center mx-auto shadow-sm">
              <ClipboardList className="w-8 h-8 stroke-[1.5]" />
            </div>
            <div className="space-y-2">
              <h4 className="font-display font-bold text-slate-900 text-lg">Your Estimate List is Empty</h4>
              <p className="font-sans text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                You haven't added any electrical or hardware products to your estimate yet. Browse our products section above, and click "Add to Estimate" to get started.
              </p>
            </div>
            <button
              onClick={() => {
                const el = document.getElementById("products-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-slate-900 hover:bg-slate-800 text-white font-sans font-semibold px-6 py-3 rounded-xl shadow-md text-xs transition-all active:scale-95 cursor-pointer"
            >
              Browse Materials Catalog
            </button>
          </div>
        ) : (
          /* Main Interactive Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Items details table & client form */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Client Info Card */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm print:shadow-none">
                <h3 className="font-display font-bold text-slate-900 text-lg flex items-center gap-2 border-b border-slate-100 pb-3 print:hidden">
                  <span className="w-1.5 h-6 bg-brand-primary rounded-full" />
                  <span>1. Customer & Delivery Info</span>
                </h3>
                <div className="hidden print:block font-sans text-xs border-b pb-4 mb-4">
                  <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-2">Billing To:</h4>
                  <p><strong>Name:</strong> {clientName || "Valued Customer"}</p>
                  {clientPhone && <p><strong>Phone:</strong> {clientPhone}</p>}
                  {clientLocation && <p><strong>Delivery Location:</strong> {clientLocation}</p>}
                  {reqGST && companyName && (
                    <div className="mt-2 pt-2 border-t border-slate-100">
                      <p><strong>Company:</strong> {companyName}</p>
                      <p><strong>GSTIN:</strong> {gstin}</p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans print:hidden">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Your Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Chandra"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-brand-primary transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600">Phone Number (Optional)</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 XXXXX"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-brand-primary transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-600">Delivery Site Address (Local area)</label>
                    <input
                      type="text"
                      placeholder="e.g. Tower C-404, Raj Nagar Extension, Ghaziabad"
                      value={clientLocation}
                      onChange={(e) => setClientLocation(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-brand-primary transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Items Table Card */}
              <div className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-sm print:border-none print:shadow-none">
                <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 print:hidden">
                  <h3 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-brand-secondary rounded-full" />
                    <span>2. Selected Materials list</span>
                  </h3>
                  <button
                    onClick={onClearEstimate}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 cursor-pointer bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg border border-rose-200/30 transition-all active:scale-95"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All</span>
                  </button>
                </div>

                {/* Estimate Table */}
                <div className="overflow-x-auto font-sans">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider print:bg-slate-50">
                        <th className="py-3 px-5">Material Item</th>
                        <th className="py-3 px-4 text-center">Qty / Unit</th>
                        <th className="py-3 px-4 text-right">Price</th>
                        <th className="py-3 px-5 text-right">Total</th>
                        <th className="py-3 px-4 text-center print:hidden">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-sm font-medium text-slate-700">
                      {estimateItems.map((item) => {
                        const rowTotal = item.product.price * item.quantity;
                        return (
                          <tr key={item.product.id} className="hover:bg-slate-50/40 transition-colors">
                            <td className="py-4.5 px-5">
                              <div className="space-y-0.5">
                                <p className="font-bold text-slate-900">{item.product.name}</p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">Brand: {item.product.brand}</p>
                              </div>
                            </td>
                            <td className="py-4.5 px-4 text-center">
                              {/* Quantity Editor */}
                              <div className="inline-flex items-center bg-slate-50 border border-slate-200 rounded-lg overflow-hidden shrink-0 print:hidden">
                                <button
                                  onClick={() => onUpdateQuantity(item.product, item.quantity - 1)}
                                  className="px-2 py-1 hover:bg-slate-100 text-slate-500 cursor-pointer"
                                  aria-label="Decrease"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 font-mono text-xs font-bold w-6 text-center text-slate-800">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product, item.quantity + 1)}
                                  className="px-2 py-1 hover:bg-slate-100 text-slate-500 cursor-pointer"
                                  aria-label="Increase"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <span className="hidden print:inline font-mono font-bold text-slate-800">
                                {item.quantity} {item.product.unit}
                              </span>
                              <span className="text-[11px] text-slate-400 block mt-1 font-sans print:hidden">
                                in {item.product.unit}
                              </span>
                            </td>
                            <td className="py-4.5 px-4 text-right font-mono text-slate-600">
                              ₹{item.product.price}
                            </td>
                            <td className="py-4.5 px-5 text-right font-mono font-bold text-slate-950">
                              ₹{rowTotal}
                            </td>
                            <td className="py-4.5 px-4 text-center print:hidden">
                              <button
                                onClick={() => onUpdateQuantity(item.product, 0)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                                title="Remove item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Right Column: Pricing breakdown & interactive billing switches */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Toggle controls panel */}
              <div className="bg-white border border-slate-200/60 rounded-3xl p-6 space-y-4 shadow-sm print:hidden">
                <h3 className="font-display font-bold text-slate-900 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-brand-accent rounded-full" />
                  <span>3. Pricing Configurator</span>
                </h3>

                <div className="space-y-4 font-sans">
                  {/* Contractor Mode Switch */}
                  <div className="flex items-start justify-between gap-4 p-3 bg-blue-50/50 border border-blue-100 rounded-2xl">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-brand-primary">
                        <Percent className="w-4.5 h-4.5" />
                        <span className="font-bold text-xs">Contractor Wholesale Discount</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Toggle this if you are a professional contractor placing bulk orders. Applies a flat <strong>10% wholesale discount</strong>!
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={isContractor}
                        onChange={(e) => setIsContractor(e.target.checked)}
                        className="sr-only peer cursor-pointer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  {/* GST Mode Switch */}
                  <div className="flex items-start justify-between gap-4 p-3 bg-amber-50/50 border border-amber-100 rounded-2xl">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-amber-900">
                        <Receipt className="w-4.5 h-4.5 text-brand-secondary" />
                        <span className="font-bold text-xs">GST Tax Billing Invoice</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Require a proper GST business invoice to claim Input Tax Credit? Generates fully tax-compliant <strong>18% GST calculation</strong>.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input
                        type="checkbox"
                        checked={reqGST}
                        onChange={(e) => setReqGST(e.target.checked)}
                        className="sr-only peer cursor-pointer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                    </label>
                  </div>

                  {/* GST Fields */}
                  {reqGST && (
                    <div className="grid grid-cols-1 gap-3 p-3 bg-slate-50 border border-slate-200 rounded-2xl animate-fadeIn">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Registered Company Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Balaji Constructions"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          className="w-full text-xs py-2 px-3 bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">GSTIN Number (15 Digits)</label>
                        <input
                          type="text"
                          placeholder="e.g. 09AAAAA1111A1Z1"
                          maxLength={15}
                          value={gstin}
                          onChange={(e) => setGstin(e.target.value)}
                          className="w-full text-xs py-2 px-3 bg-white border border-slate-200 rounded-lg text-slate-800 uppercase font-mono focus:outline-none focus:ring-1 focus:ring-brand-primary"
                        />
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Bill Details Summary */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
                <div className="border-b border-slate-800 pb-4">
                  <h3 className="font-display font-extrabold text-lg text-slate-100 flex items-center justify-between">
                    <span>Quotation summary</span>
                    <span className="text-xs bg-brand-accent/10 text-brand-accent px-2.5 py-1 rounded-full font-sans font-bold uppercase tracking-wider">
                      Draft Estimate
                    </span>
                  </h3>
                </div>

                {/* Calculation Rows */}
                <div className="space-y-4 font-sans text-sm">
                  <div className="flex justify-between text-slate-300">
                    <span>Item Subtotal ({estimateItems.length} items)</span>
                    <span className="font-mono font-medium">₹{subtotal.toFixed(2)}</span>
                  </div>

                  {isContractor && (
                    <div className="flex justify-between text-emerald-400 font-medium">
                      <span className="flex items-center gap-1.5">
                        <Percent className="w-4 h-4 shrink-0" />
                        <span>Contractor Discount (10%)</span>
                      </span>
                      <span className="font-mono">-₹{contractorDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  {reqGST && (
                    <div className="flex justify-between text-slate-300 border-t border-slate-800/60 pt-3">
                      <div className="space-y-0.5">
                        <span>GST Tax Amount (18%)</span>
                        <p className="text-[10px] text-slate-400">CGST 9% + SGST 9% on ₹{beforeTax.toFixed(0)}</p>
                      </div>
                      <span className="font-mono font-medium">₹{gstAmount.toFixed(2)}</span>
                    </div>
                  )}

                  {/* Grand total */}
                  <div className="border-t-2 border-dashed border-slate-800 pt-5 flex justify-between items-baseline">
                    <span className="font-display font-extrabold text-base text-slate-200">Grand Total</span>
                    <div className="text-right">
                      <span className="font-mono font-black text-3xl text-brand-accent">
                        ₹{finalTotal.toFixed(0)}
                      </span>
                      <span className="block text-[10px] text-slate-400 mt-1">Estimate subject to stock check</span>
                    </div>
                  </div>
                </div>

                {/* Submit Actions */}
                <div className="space-y-3 pt-4 print:hidden">
                  <button
                    onClick={handleWhatsAppSend}
                    className="w-full flex items-center justify-center gap-2.5 bg-green-600 hover:bg-green-500 text-white font-sans font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-green-950/20 hover:shadow-xl transition-all active:scale-98 cursor-pointer text-sm"
                  >
                    <Send className="w-5 h-5 fill-white" />
                    <span>Send Order via WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleCopySummary}
                      className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-sans font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer text-xs"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-green-400" />
                          <span className="text-green-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={handlePrint}
                      className="flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-sans font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer text-xs"
                    >
                      <FileText className="w-4 h-4" />
                      <span>Print / Save PDF</span>
                    </button>
                  </div>
                </div>

                {/* Terms Note */}
                <div className="bg-slate-950/30 border border-slate-800/40 p-4 rounded-2xl text-[10px] text-slate-400 leading-relaxed font-sans">
                  <strong>Notes & Validity:</strong> This quote is dynamically generated for the Main Market branch in Raj Nagar Extension, Ghaziabad. Actual prices may vary slightly at the counter based on exact cable reels and pipe cuts. Fast same-day home delivery is applicable.
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
