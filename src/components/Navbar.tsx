import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, User, Menu, X, Search } from "lucide-react";
import { useCart } from "../context/CartContext";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const location = useLocation();

  const navLinks = [
    { name: "Shop All", path: "/catalog" },
    { name: "Pasta", path: "/catalog?category=Pasta" },
    { name: "Sauces", path: "/catalog?category=Sauces" },
    { name: "Kits", path: "/catalog?category=Kits" },
  ];

  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-brand-green/5">
      <div className="max-w-7xl mx-auto px-10 flex items-center justify-between h-20">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-3xl font-display font-bold text-brand-green tracking-tight">
            Baby Bella
          </Link>
          {!isAdmin && (
            <div className="hidden lg:flex gap-8 text-[12px] uppercase tracking-[0.2em] font-bold">
              {navLinks.map((link, i) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "transition-all hover:scale-110",
                    i % 4 === 0 ? "hover:text-brand-green" : 
                    i % 4 === 1 ? "hover:text-brand-red" : 
                    i % 4 === 2 ? "hover:text-brand-blue" : "hover:text-brand-yellow text-brand-black",
                    location.pathname === link.path && "border-b-2 border-brand-green text-brand-green"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <div className="relative hidden sm:flex items-center">
            <Search className="absolute left-3 text-brand-black opacity-30" size={18} />
            <input 
              type="text" 
              placeholder="Search treats..." 
              className="bg-brand-blue/10 border-none rounded-2xl pl-10 pr-4 py-2 text-xs font-bold focus:ring-2 focus:ring-brand-blue/40 w-48 transition-all focus:w-64 placeholder:text-brand-black/20"
            />
          </div>
          <Link to="/auth" className="text-xs uppercase tracking-widest font-bold text-brand-black hover:text-brand-blue transition-colors">
            Join / Login
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative text-brand-black hover:text-brand-green transition-transform hover:scale-110"
          >
            <ShoppingBag size={22} strokeWidth={2.5} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-red text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-lg shadow-brand-red/20">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-cream border-b border-brand-olive/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-serif text-brand-black hover:text-brand-olive transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-brand-olive/5">
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className="block text-sm uppercase tracking-widest text-brand-olive font-bold"
                >
                  Seller Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
