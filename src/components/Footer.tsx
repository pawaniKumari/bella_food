import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-20 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-display font-bold text-brand-green tracking-tight mb-6 block">
              Baby Bella
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs font-medium">
              Hand-made Italian treats for happy explorers. Made with love, delivered with a smile!
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 opacity-40">Explore</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/catalog" className="hover:text-white transition-colors">Our Collection</Link></li>
              <li><Link to="/catalog?category=Pasta" className="hover:text-white transition-colors">Pasta & Grains</Link></li>
              <li><Link to="/catalog?category=Sauces" className="hover:text-white transition-colors">Sauces & Oils</Link></li>
              <li><Link to="/catalog?category=Kits" className="hover:text-white transition-colors">Cooking Kits</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 opacity-40">Company</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="#" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Artisans</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Wholesale</Link></li>
              <li><Link to="#" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 opacity-40">Newsletter</h4>
            <p className="text-xs text-white/60 mb-4 italic">Join our culinary inner circle for exclusive recipes and launches.</p>
            <form className="flex group">
              <input
                type="email"
                placeholder="email@example.it"
                className="bg-transparent border-b border-white/30 py-2 flex-grow focus:outline-none focus:border-white transition-colors lowercase placeholder:opacity-30"
              />
              <button type="submit" className="border-b border-white/30 py-2 px-4 hover:border-white hover:text-white transition-colors">
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mt-10 pt-4 text-[9px] uppercase tracking-[0.3em] opacity-40">
          <p>© 2024 Baby Bella S.r.l. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors"><Instagram size={14} /></a>
            <a href="#" className="hover:text-white transition-colors"><Facebook size={14} /></a>
            <a href="#" className="hover:text-white transition-colors"><Twitter size={14} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
