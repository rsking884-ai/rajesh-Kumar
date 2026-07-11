import React, { useState, useMemo } from "react";
import { Search, Sparkles, Plus, Minus, Check, HelpCircle, Layers, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "../data";
import { Product, EstimateItem } from "../types";

interface InteractiveCatalogProps {
  estimateItems: EstimateItem[];
  onUpdateQuantity: (product: Product, quantity: number) => void;
}

export default function InteractiveCatalog({ estimateItems, onUpdateQuantity }: InteractiveCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>(" ");

  // Trim whitespace
  const trimmedQuery = searchQuery.trim().toLowerCase();

  // Categories list
  const categories = useMemo(() => {
    const cats = new Set(PRODUCTS.map(p => p.category));
    return ["All", ...Array.from(cats)];
  }, []);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(trimmedQuery) ||
                            p.brand.toLowerCase().includes(trimmedQuery) ||
                            p.category.toLowerCase().includes(trimmedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, trimmedQuery]);

  // Helper to get quantity of product in estimate
  const getProductQuantity = (productId: string) => {
    const found = estimateItems.find(item => item.product.id === productId);
    return found ? found.quantity : 0;
  };

  return (
    <section className="py-16 bg-slate-50 border-t border-b border-slate-100" id="products-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-secondary">
              Product Directory
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Genuine Materials, Local Stock
            </h2>
            <p className="font-sans text-slate-600 text-sm sm:text-base leading-relaxed">
              Explore our transparent price list of standard products. Add items directly to your estimate list below to build a WhatsApp-ready order quote with wholesale contractor options.
            </p>
          </div>
          <div className="bg-white px-4 py-3 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-3 self-center md:self-auto shrink-0 font-sans">
            <ShoppingBag className="w-5 h-5 text-brand-primary" />
            <div className="text-left leading-tight">
              <p className="text-xs text-slate-500 font-medium">Estimate Items</p>
              <p className="text-sm font-bold text-slate-800 font-mono">
                {estimateItems.reduce((acc, curr) => acc + curr.quantity, 0)} units
              </p>
            </div>
          </div>
        </div>

        {/* Filter controls bar */}
        <div className="bg-white p-4 rounded-3xl border border-slate-200/50 shadow-md shadow-slate-100/30 space-y-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search products by name, brand, e.g., 'switch', 'drill'..."
                value={searchQuery === " " ? "" : searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-800 font-sans font-medium focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-brand-primary focus:bg-white transition-all"
              />
              {trimmedQuery && (
                <button
                  onClick={() => setSearchQuery(" ")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200/60 px-2 py-1 rounded font-medium"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Helper Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 rounded-2xl border border-amber-200/40 text-amber-900 shrink-0 text-xs font-medium font-sans">
              <Sparkles className="w-4 h-4 text-brand-secondary" />
              <span>Contractor wholesale discounts calculated in estimate!</span>
            </div>
          </div>

          {/* Categories Horizontal scroller */}
          <div className="border-t border-slate-100 pt-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
              {categories.map(cat => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-slate-900 text-white shadow-sm"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/30"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 font-sans">
            {filteredProducts.map(product => {
              const qty = getProductQuantity(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-blue-100/60 transition-all flex flex-col justify-between overflow-hidden group"
                >
                  {/* Card top details */}
                  <div className="p-5 space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                        {product.brand}
                      </span>
                      {product.isPopular && (
                        <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500/10 text-amber-800 border border-amber-500/20 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider animate-pulse">
                          <Sparkles className="w-3 h-3 text-brand-secondary fill-brand-secondary/20" />
                          <span>Popular</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-slate-900 text-base group-hover:text-brand-primary transition-colors line-clamp-1">
                        {product.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium line-clamp-2 min-h-8">
                        {product.description}
                      </p>
                    </div>

                    {/* Meta info block */}
                    <div className="grid grid-cols-2 gap-2 border-t border-slate-50 pt-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">Category</span>
                        <p className="text-xs font-semibold text-slate-700 truncate">{product.category}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase">Status</span>
                        <p className="text-xs font-semibold text-emerald-600 flex items-center justify-end gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>In Stock</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card bottom action & price */}
                  <div className="bg-slate-50/60 px-5 py-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Price</span>
                      <div className="flex items-baseline gap-0.5">
                        <span className="font-sans font-extrabold text-lg text-slate-900">₹{product.price}</span>
                        <span className="text-xs text-slate-500 font-semibold font-sans">/{product.unit}</span>
                      </div>
                    </div>

                    {/* Quantity Selector / Add Button */}
                    <div className="h-10">
                      {qty === 0 ? (
                        <button
                          onClick={() => onUpdateQuantity(product, 1)}
                          className="h-full px-3.5 bg-white hover:bg-slate-900 hover:text-white border border-slate-200 hover:border-slate-900 rounded-xl font-semibold text-xs text-slate-700 transition-all flex items-center gap-1 active:scale-95 cursor-pointer shadow-sm"
                        >
                          <Plus className="w-3.5 h-3.5 shrink-0" />
                          <span>Add to Estimate</span>
                        </button>
                      ) : (
                        <div className="h-full inline-flex items-center bg-slate-900 text-white rounded-xl overflow-hidden shadow-sm border border-slate-900">
                          <button
                            onClick={() => onUpdateQuantity(product, qty - 1)}
                            className="px-2.5 h-full hover:bg-slate-800 transition-colors cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5 text-slate-300" />
                          </button>
                          <span className="px-2 font-mono text-xs font-bold w-7 text-center">
                            {qty}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(product, qty + 1)}
                            className="px-2.5 h-full hover:bg-slate-800 transition-colors cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5 text-slate-300" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 border border-slate-200/50 text-center space-y-4 max-w-md mx-auto shadow-sm">
            <Layers className="w-12 h-12 text-slate-300 mx-auto stroke-[1.5]" />
            <div className="space-y-1">
              <h4 className="font-display font-bold text-slate-900 text-lg">No Products Found</h4>
              <p className="font-sans text-slate-500 text-xs leading-relaxed">
                We couldn't find any products matching <strong className="text-slate-800">"{searchQuery}"</strong> in the {selectedCategory} category. Please try checking your spelling or selection.
              </p>
            </div>
            <button
              onClick={() => { setSelectedCategory("All"); setSearchQuery(" "); }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold text-xs transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
