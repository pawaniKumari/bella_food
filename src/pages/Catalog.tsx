import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, ChevronDown, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "../constants";
import { Category } from "../types";
import { ProductCard } from "../components/ProductCard";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

const CATEGORIES: Category[] = ["Pasta", "Sauces", "Cheeses", "Kits"];

export const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") as Category | null;
  
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(categoryParam || "All");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100]);
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("All");
    }
  }, [categoryParam]);

  const allOrigins = Array.from(new Set(PRODUCTS.map(p => p.origin)));
  const allDietary = Array.from(new Set(PRODUCTS.flatMap(p => p.dietary || [])));

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    const matchesOrigin = selectedOrigins.length === 0 || selectedOrigins.includes(p.origin);
    const matchesDietary = selectedDietary.length === 0 || selectedDietary.every(d => p.dietary?.includes(d));
    
    return matchesCategory && matchesPrice && matchesOrigin && matchesDietary;
  });

  const handleCategoryChange = (cat: Category | "All") => {
    setSelectedCategory(cat);
    searchParams.set("category", cat);
    if (cat === "All") searchParams.delete("category");
    setSearchParams(searchParams);
  };

  const toggleOrigin = (origin: string) => {
    setSelectedOrigins(prev => prev.includes(origin) ? prev.filter(o => o !== origin) : [...prev, origin]);
  };

  const toggleDietary = (diet: string) => {
    setSelectedDietary(prev => prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]);
  };

  return (
    <div className="min-h-screen pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-10">
        <header className="mb-8 rounded-[40px] bg-brand-blue h-64 relative overflow-hidden flex items-center px-12 text-white lg:px-20 shadow-xl shadow-brand-blue/20">
          <div className="relative z-10">
            <h1 className="text-5xl font-display mb-4 italic">Our Yummy Shop</h1>
            <p className="text-white/80 max-w-md text-sm font-medium leading-relaxed mb-8">
              Discover the most colorful and delicious treats from Italy! Hand-made just for you.
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="bg-white/20 backdrop-blur-sm border border-white/30 px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold hover:bg-white hover:text-brand-blue transition-all"
              >
                {showFilters ? "Hide Fun Filters" : "Filter Fun"}
              </button>
            </div>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 flex items-center justify-center">
            <ShoppingBag size={180} className="text-white/10" />
          </div>
        </header>

        {/* Global Filters Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-10 mb-12 bg-white rounded-[40px] border border-brand-olive/5 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40 italic">Price Range</h4>
                  <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    step="5"
                    value={priceRange[1]} 
                    onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                    className="w-full h-2 bg-brand-blue/20 rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />
                  <div className="flex justify-between mt-2 text-[10px] font-bold opacity-30">
                    <span>€0</span>
                    <span>€100</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40 italic">Region</h4>
                  <div className="flex flex-wrap gap-2">
                    {allOrigins.map((origin, i) => (
                      <button
                        key={origin}
                        onClick={() => toggleOrigin(origin)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-[10px] uppercase font-bold border transition-all",
                          selectedOrigins.includes(origin) 
                            ? "bg-brand-red text-white border-brand-red shadow-lg active:scale-95" 
                            : "bg-transparent border-brand-black/5 text-brand-black/40 hover:border-brand-blue"
                        )}
                      >
                        {origin}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6 opacity-40 italic">Special Stuff</h4>
                  <div className="flex flex-wrap gap-2">
                    {allDietary.map((diet, i) => (
                      <button
                        key={diet}
                        onClick={() => toggleDietary(diet)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-[10px] uppercase font-bold border transition-all",
                          selectedDietary.includes(diet) 
                            ? "bg-brand-green text-white border-brand-green shadow-lg active:scale-95" 
                            : "bg-transparent border-brand-black/5 text-brand-black/40 hover:border-brand-red"
                        )}
                      >
                        {diet}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories Bar */}
        <div className="flex items-center justify-between border-b border-brand-olive/10 pb-8 mb-12">
          <div className="flex items-center space-x-6 overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            <button
              onClick={() => handleCategoryChange("All")}
              className={cn(
                "text-sm uppercase tracking-widest font-bold whitespace-nowrap pb-2 border-b-4 transition-all px-4",
                selectedCategory === "All" ? "border-brand-red text-brand-red" : "border-transparent text-brand-black/40 hover:text-brand-black"
              )}
            >
              All
            </button>
            {CATEGORIES.map((cat, i) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  "text-sm uppercase tracking-widest font-bold whitespace-nowrap pb-2 border-b-4 transition-all px-4",
                  selectedCategory === cat 
                    ? [ "border-brand-green text-brand-green", "border-brand-blue text-brand-blue", "border-brand-red text-brand-red", "border-brand-yellow text-brand-black" ][i % 4]
                    : "border-transparent text-brand-black/40 hover:text-brand-black"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-8">
            <button 
              onClick={() => handleCategoryChange("All")}
              className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-olive hover:text-brand-black transition-colors"
            >
              View All
            </button>
            <div className="h-4 w-[1px] bg-brand-olive/10" />
            <div className="relative group">
              <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">
                <span>Sort By</span>
                <ChevronDown size={12} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters Bar (Placeholder) */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="p-8 bg-white rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-8">
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-40">Price Range</h4>
                    <div className="space-y-2">
                       {["Under €15", "€15 - €30", "Over €30"].map(range => (
                         <label key={range} className="flex items-center space-x-2 text-sm text-brand-black/60 cursor-pointer hover:text-brand-olive">
                            <input type="checkbox" className="accent-brand-olive" />
                            <span>{range}</span>
                         </label>
                       ))}
                    </div>
                 </div>
                 <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 opacity-40">Region</h4>
                    <div className="space-y-2">
                       {["Amalfi", "Puglia", "Tuscany", "Sicily"].map(region => (
                         <label key={region} className="flex items-center space-x-2 text-sm text-brand-black/60 cursor-pointer hover:text-brand-olive">
                            <input type="checkbox" className="accent-brand-olive" />
                            <span>{region}</span>
                         </label>
                       ))}
                    </div>
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-40 text-center">
            <p className="font-serif text-2xl italic opacity-40">No treasures found in this category.</p>
            <button 
              onClick={() => handleCategoryChange("All")}
              className="mt-6 border-b border-brand-black text-xs uppercase tracking-widest font-bold"
            >
              See everything
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
