import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[40px] p-10 shadow-sm border border-brand-green/20"
      >
        <div className="text-center mb-10">
          <h1 className="text-5xl font-display mb-2 text-brand-green italic">{isLogin ? "Hello Again!" : "Join the Fun!"}</h1>
          <p className="text-brand-black/40 text-sm font-medium">
            {isLogin ? "Ready for some more Italian magic?" : "Create your very own food adventurer profile!"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Super Name</label>
              <div className="relative">
                <User size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-black/30" />
                <input
                  type="text"
                  placeholder="Explorer Name"
                  className="w-full bg-brand-blue/10 border-none h-16 rounded-2xl pl-14 pr-6 focus:ring-2 focus:ring-brand-blue/30 transition-all font-sans text-sm"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Magic Email</label>
            <div className="relative">
              <Mail size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-black/30" />
              <input
                type="email"
                placeholder="hello@babybella.it"
                className="w-full bg-brand-red/5 border-none h-16 rounded-2xl pl-14 pr-6 focus:ring-2 focus:ring-brand-red/20 transition-all font-sans text-sm"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4">Secret Code</label>
            <div className="relative">
              <Lock size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-brand-black/30" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-brand-yellow/10 border-none h-16 rounded-2xl pl-14 pr-6 focus:ring-2 focus:ring-brand-yellow/50 transition-all font-sans text-sm"
                required
              />
            </div>
          </div>

          {isLogin && (
            <div className="text-right">
              <button type="button" className="text-[10px] uppercase tracking-widest font-bold text-brand-red hover:text-brand-black transition-colors">
                Lost your key?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full h-16 bg-brand-green text-white rounded-2xl flex items-center justify-center space-x-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-green/20 mt-4 group"
          >
            <span className="uppercase tracking-[0.2em] text-xs font-bold">{isLogin ? "Hop In!" : "Let's Go!"}</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm text-brand-black/40 font-medium">
            {isLogin ? "New here?" : "Been here before?"}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 text-brand-blue font-bold uppercase tracking-widest text-[10px] border-b-2 border-brand-blue/30 hover:border-brand-blue transition-all"
            >
              {isLogin ? "Join the Family" : "Sign In"}
            </button>
          </p>
        </div>

        {isLogin && (
          <div className="mt-10 pt-10 border-t border-brand-black/5">
             <Link to="/admin" className="block text-center text-[10px] uppercase tracking-[0.4em] font-bold text-brand-black/20 hover:text-brand-green transition-colors">
                Seller Dashboard
             </Link>
          </div>
        )}
      </motion.div>
    </div>
  );
};
