import React from "react";
import { motion } from "motion/react";
import { User, Package, MapPin, CreditCard, LogOut, ChevronRight, Clock, CheckCircle2 } from "lucide-react";
import { MOCK_ORDERS } from "../constants";
import { formatPrice } from "../lib/utils";
import { Link } from "react-router-dom";

export const Account = () => {
  const user = {
    name: "Giuseppe Verdi",
    email: "g.verdi@opera.it",
    joined: "April 2023",
    address: "Via del Corso 123, Roma, 00187, Italy"
  };

  return (
    <div className="min-h-screen pt-40 pb-32">
      <div className="max-w-7xl mx-auto px-10">
        <header className="mb-20">
          <h1 className="text-5xl font-serif mb-4 italic">My Account</h1>
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-brand-olive opacity-80">Welcome home, {user.name}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1 space-y-2">
            {[
              { label: "Journey History", icon: <Package size={18} />, active: true },
              { label: "Personal Profile", icon: <User size={18} /> },
              { label: "Saved Sanctuaries", icon: <MapPin size={18} /> },
              { label: "Payment Methods", icon: <CreditCard size={18} /> },
              { label: "Sign Out", icon: <LogOut size={18} />, danger: true }
            ].map((item, i) => (
              <button
                key={i}
                className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                  item.active 
                    ? "bg-brand-olive text-white shadow-lg" 
                    : item.danger 
                      ? "text-red-500 hover:bg-red-50" 
                      : "text-brand-black/60 hover:bg-brand-olive/5 hover:text-brand-olive"
                }`}
              >
                <div className="flex items-center space-x-4">
                  {item.icon}
                  <span className="text-sm font-medium uppercase tracking-widest">{item.label}</span>
                </div>
                {!item.danger && <ChevronRight size={14} />}
              </button>
            ))}
          </aside>

          {/* Main Content Areas */}
          <div className="lg:col-span-3 space-y-12">
            {/* User Profile Card */}
            <section className="bg-white p-10 rounded-[40px] border border-brand-olive/5 flex flex-col md:flex-row md:items-center space-y-8 md:space-y-0 md:space-x-10 shadow-sm">
              <div className="w-24 h-24 bg-brand-olive rounded-full flex items-center justify-center text-white text-3xl font-serif italic">
                {user.name.charAt(0)}
              </div>
              <div className="flex-grow">
                <h3 className="text-2xl font-serif mb-2">{user.name}</h3>
                <p className="text-sm text-brand-black/40 italic">{user.email}</p>
                <p className="text-[10px] uppercase font-bold tracking-[0.2em] mt-4 opacity-30">Member since {user.joined}</p>
              </div>
              <button className="bg-brand-cream border border-brand-olive/20 px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-brand-olive hover:text-white transition-all">
                Edit Profile
              </button>
            </section>

            {/* Order History */}
            <section className="bg-white rounded-[40px] p-10 shadow-sm border border-brand-olive/5">
              <h3 className="text-3xl font-serif mb-10">Order History</h3>
              <div className="space-y-6">
                {MOCK_ORDERS.map((order) => (
                  <div key={order.id} className="p-8 bg-brand-olive/[0.02] border border-brand-olive/5 rounded-3xl hover:border-brand-olive/20 transition-all group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center space-x-6">
                        <div className="w-14 h-14 bg-brand-olive/10 rounded-2xl flex items-center justify-center text-brand-olive">
                          <Package size={24} />
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Order Ref</p>
                          <p className="font-serif text-lg italic">{order.id}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 flex-grow max-w-xl">
                        <div>
                          <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Date</p>
                          <p className="text-sm italic">{order.date}</p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Value</p>
                          <p className="text-sm font-bold">{formatPrice(order.total)}</p>
                        </div>
                        <div className="hidden lg:block">
                          <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 mb-1">Status</p>
                          <span className={`inline-flex items-center space-x-1 text-[10px] uppercase font-bold tracking-widest ${
                            order.status === 'Delivered' ? 'text-green-600' : 'text-blue-600'
                          }`}>
                            {order.status === 'Delivered' ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                            <span>{order.status}</span>
                          </span>
                        </div>
                      </div>
                      <button className="text-brand-olive hover:text-brand-black transition-colors">
                        <ChevronRight size={24} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
