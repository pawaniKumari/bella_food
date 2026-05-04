import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";
import { PRODUCTS } from "../constants";
import { ProductCard } from "../components/ProductCard";

export const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Background"
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-black/20" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-brand-cream">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block text-[10px] uppercase tracking-[0.4em] font-bold mb-6 text-brand-black bg-brand-yellow px-4 py-1.5 rounded-full shadow-sm">
              Fun & Artisanal Pasta
            </span>
            <h1 className="text-6xl md:text-8xl font-display leading-[1.1] mb-8 text-white">
              The Yummy <br /> Side Of <span className="text-brand-yellow font-bold italic">Italia!</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium mb-10 max-w-lg leading-relaxed">
              Super-secret recipes, colorful shapes, and the best noodles for little foodies!
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link
                to="/catalog"
                className="bg-brand-red text-white px-8 py-5 rounded-2xl flex items-center justify-center space-x-2 hover:scale-105 transition-all group shadow-xl shadow-brand-red/20"
              >
                <span className="uppercase tracking-[0.2em] text-xs font-bold">Discover Treats</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/catalog?category=Kits"
                className="bg-brand-blue text-brand-black px-8 py-5 rounded-2xl flex items-center justify-center space-x-2 hover:scale-105 transition-all shadow-xl shadow-brand-blue/20"
              >
                <span className="uppercase tracking-[0.2em] text-xs font-bold text-white">Fun Kits</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center space-y-2 opacity-50">
           <span className="text-[10px] uppercase tracking-widest text-brand-cream">Scroll</span>
           <div className="w-[1px] h-10 bg-brand-cream" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-brand-yellow/30 rounded-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-square">
             <img 
               src="https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80&w=800" 
               alt="Aged Cheese" 
               className="w-full h-full object-cover rounded-[50px] rotate-3 hover:rotate-0 transition-transform duration-500"
               referrerPolicy="no-referrer"
             />
             <div className="absolute -bottom-10 -right-10 bg-brand-green text-white p-10 rounded-3xl max-w-[280px] hidden md:block shadow-2xl">
                <p className="font-display text-2xl italic leading-tight">"The best meals are played with!"</p>
                <p className="mt-4 text-[10px] uppercase tracking-[0.2em] opacity-60">— Nonna Isabella</p>
             </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display leading-tight text-brand-green">Made With Love & Giggles</h2>
            <p className="text-brand-black/60 leading-relaxed font-medium">
              We make food that’s as fun to look at as it is to eat! Every noodle shape is hand-stamped and every sauce is filled with sun-grown veggies.
            </p>
            <div className="grid grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-brand-red">
                   <h4 className="font-display text-2xl mb-2 text-brand-red">No Artificials</h4>
                   <p className="text-xs text-brand-black/50 tracking-wide font-medium">Just natural goodness from the sun.</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-sm border-b-4 border-brand-blue">
                   <h4 className="font-display text-2xl mb-2 text-brand-blue">Kid-Tested</h4>
                   <p className="text-xs text-brand-black/50 tracking-wide font-medium">Approved by the pickiest eaters in Italy!</p>
                </div>
            </div>
            <Link to="#" className="inline-block bg-brand-green text-white px-8 py-3 rounded-full uppercase tracking-[0.2em] text-[10px] font-bold hover:scale-105 transition-transform shadow-lg shadow-brand-green/20">
              Our Fun Process
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-red mb-3 block">From the Kitchen</span>
            <h2 className="text-4xl md:text-5xl font-display">Special Favorites</h2>
          </div>
          <Link to="/catalog" className="text-sm font-bold border-b-2 border-brand-blue text-brand-blue pb-1 hover:text-brand-red hover:border-brand-red transition-all uppercase tracking-widest hidden sm:block">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Quote / Testimonial Box */}
      <section className="bg-brand-olive/5 py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full opacity-[0.03] text-[20rem] font-serif pointer-events-none select-none italic transform -translate-y-1/2 -translate-x-12">
          Gusto
        </div>
        <div className="max-w-3xl mx-auto px-4 text-center">
           <div className="flex justify-center space-x-1 mb-8 text-brand-olive">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
           </div>
           <blockquote className="text-2xl md:text-4xl font-serif italic leading-relaxed mb-10">
            "The Tagliatelle al Limone is a revelation. It tastes like a sunny morning in Sorrento. Truly the finest pasta we've ever imported."
           </blockquote>
           <div className="text-sm">
              <p className="font-bold uppercase tracking-[0.2em]">Luca Vercelli</p>
              <p className="text-brand-black/40 italic">Michelin Star Sommelier</p>
           </div>
        </div>
      </section>

      {/* Join the Kitchen CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="relative h-[500px] rounded-[40px] overflow-hidden flex items-center justify-center text-center text-brand-cream">
            <img 
               src="https://images.unsplash.com/photo-1495144402655-2599c9c7256a?auto=format&fit=crop&q=80&w=1500" 
               alt="Cooking together" 
               className="absolute inset-0 w-full h-full object-cover"
               referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-black/40 backdrop-blur-[2px]" />
            <div className="relative z-10 max-w-xl space-y-6">
               <h2 className="text-4xl md:text-6xl font-serif">A Little Piece <br /> of Italy, Delivered.</h2>
               <p className="text-brand-cream/80 font-light italic mb-8">Join the many who have transformed their home kitchen into an artisanal workshop.</p>
               <Link
                to="/catalog"
                className="inline-flex bg-brand-cream text-brand-black px-10 py-5 rounded-full items-center justify-center space-x-2 hover:bg-brand-olive hover:text-brand-cream transition-all group shadow-xl"
              >
                <span className="uppercase tracking-[0.2em] text-xs font-bold">Start Your Journey</span>
              </Link>
            </div>
         </div>
      </section>
    </div>
  );
};
