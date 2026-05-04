import React, { useState } from "react";
import { 
  ShoppingBag, 
  Users, 
  BarChart3, 
  Package, 
  AlertTriangle, 
  CheckCircle2, 
  Clock,
  ExternalLink,
  Plus,
  Search,
  Filter,
  MoreVertical,
  Edit3,
  Trash2,
  X,
  Image as ImageIcon,
  ChevronRight
} from "lucide-react";
import { MOCK_ORDERS, PRODUCTS, CATEGORIES } from "../constants";
import { formatPrice } from "../lib/utils";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "products" | "orders">("overview");
  const [isLaunchModalOpen, setIsLaunchModalOpen] = useState(false);
  
  const stats = [
    { label: "Total Orders", value: "142", trend: "+12.5%", icon: <ShoppingBag size={20} />, color: "bg-brand-green/10 text-brand-green" },
    { label: "Net Revenue", value: "€3,240.00", trend: "+5.2%", icon: <BarChart3 size={20} />, color: "bg-brand-red/10 text-brand-red" },
    { label: "Store Visitors", value: "842", trend: "+8.0%", icon: <Users size={20} />, color: "bg-brand-blue/20 text-brand-blue" },
    { label: "Active Alerts", value: "3", trend: "Critical", icon: <AlertTriangle size={20} />, color: "bg-brand-yellow text-brand-black", critical: true },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-6 md:space-y-0">
          <div>
            <h1 className="text-6xl font-display mb-4 italic text-brand-green">Seller Central</h1>
            <div className="flex items-center gap-6">
              <p className="text-[12px] uppercase tracking-[0.3em] font-bold text-brand-black/40">Connected as Artisans S.r.l.</p>
              <div className="h-4 w-[1px] bg-brand-black/10" />
              <div className="flex bg-brand-blue/10 p-1 rounded-2xl">
                {(["overview", "products", "orders"] as const).map((tab, i) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-6 py-2 rounded-xl text-[10px] uppercase tracking-widest font-bold transition-all",
                      activeTab === tab 
                        ? [ "bg-brand-green text-white shadow-md", "bg-brand-red text-white shadow-md", "bg-brand-blue text-white shadow-md" ][i]
                        : "text-brand-black/40 hover:text-brand-black"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button 
            onClick={() => setIsLaunchModalOpen(true)}
            className="bg-brand-red text-white px-8 py-5 rounded-2xl flex items-center space-x-3 hover:scale-105 transition-all shadow-xl shadow-brand-red/20 text-[10px] uppercase tracking-widest font-bold group"
          >
            <Plus size={20} strokeWidth={3} className="group-hover:rotate-90 transition-transform duration-300" />
            <span>Launch New Product</span>
          </button>
        </header>

        {/* Launch Product Modal */}
        <AnimatePresence>
          {isLaunchModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsLaunchModalOpen(false)}
                className="absolute inset-0 bg-brand-black/40 backdrop-blur-sm" 
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden"
              >
                <div className="p-8 border-b border-brand-black/5 flex justify-between items-center text-brand-green">
                  <h2 className="text-3xl font-display italic">Launch a New Treat</h2>
                  <button 
                    onClick={() => setIsLaunchModalOpen(false)}
                    className="p-2 hover:bg-brand-red/10 hover:text-brand-red rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <form className="p-10 space-y-8 max-h-[70vh] overflow-y-auto scrollbar-hide">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 text-brand-black">Treat Name</label>
                      <input 
                        type="text" 
                        placeholder="e.g., Rainbow Bowtie Pasta"
                        className="w-full bg-brand-cream border-2 border-transparent h-14 rounded-2xl px-6 focus:border-brand-green focus:bg-white transition-all text-sm font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 text-brand-black">Price (€)</label>
                      <input 
                        type="number" 
                        placeholder="12.00"
                        className="w-full bg-brand-cream border-2 border-transparent h-14 rounded-2xl px-6 focus:border-brand-red focus:bg-white transition-all text-sm font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 text-brand-black">Fun Description</label>
                    <textarea 
                      placeholder="Tell a yummy story about this treat..."
                      rows={3}
                      className="w-full bg-brand-cream border-2 border-transparent rounded-3xl p-6 focus:border-brand-blue focus:bg-white transition-all text-sm font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 text-brand-black">Category</label>
                      <select className="w-full bg-brand-cream border-2 border-transparent h-14 rounded-2xl px-6 focus:border-brand-yellow appearance-none cursor-pointer font-bold text-sm">
                        {CATEGORIES.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40 ml-4 text-brand-black">Stock Units</label>
                      <input 
                        type="number" 
                        placeholder="50"
                        className="w-full bg-brand-cream border-2 border-transparent h-14 rounded-2xl px-6 focus:border-brand-green focus:bg-white transition-all text-sm font-bold"
                      />
                    </div>
                  </div>

                  <div className="p-8 border-4 border-dashed border-brand-blue/20 rounded-3xl bg-brand-blue/5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-brand-blue/10 transition-colors group">
                    <div className="w-16 h-16 rounded-full bg-brand-blue/20 flex items-center justify-center text-brand-blue mb-4 group-hover:scale-110 transition-transform">
                      <ImageIcon size={32} />
                    </div>
                    <p className="text-sm font-bold text-brand-blue">Click to add a pretty picture</p>
                    <p className="text-[10px] uppercase tracking-widest opacity-40 mt-2">Perfect for big bright photos!</p>
                  </div>
                </form>

                <div className="p-8 bg-brand-cream border-t border-brand-black/5 flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setIsLaunchModalOpen(false)}
                    className="flex-1 py-4 text-[10px] uppercase tracking-widest font-bold text-brand-black/40 hover:text-brand-black transition-colors"
                  >
                    Cancel
                  </button>
                  <button className="flex-[2] bg-brand-green text-white py-4 rounded-2xl flex items-center justify-center space-x-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-green/20">
                    <span className="uppercase tracking-[0.2em] text-xs font-bold font-sans">Submit to Shop</span>
                    <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {activeTab === "overview" && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[32px] border border-brand-green/10 flex flex-col justify-between h-48 hover:scale-[1.02] transition-transform group shadow-sm">
                  <div className="flex justify-between items-start">
                    <div className={cn(
                      "p-3 rounded-2xl",
                      stat.color
                    )}>
                      {stat.icon}
                    </div>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-full",
                      stat.critical ? 'bg-brand-red/10 text-brand-red' : 'bg-green-50 text-green-600'
                    )}>
                      {stat.trend}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest font-bold opacity-30 mb-1">{stat.label}</p>
                    <span className="text-3xl font-serif italic">{stat.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Activity */}
              <div className="lg:col-span-2 bg-white rounded-[40px] p-10 border border-brand-olive/10">
                <div className="flex justify-between items-center mb-10">
                  <h3 className="text-3xl font-serif">Latest Transactions</h3>
                  <button className="text-[10px] uppercase tracking-widest font-bold opacity-40 hover:opacity-100 transition-opacity">View Explorer</button>
                </div>
                <div className="space-y-6">
                  {MOCK_ORDERS.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-6 rounded-3xl border border-brand-olive/5 hover:border-brand-olive/20 transition-all bg-brand-cream/50">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-brand-olive/10 flex items-center justify-center text-brand-olive font-serif italic text-xl">
                          {order.customerName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-serif text-lg leading-tight">{order.customerName}</p>
                          <p className="text-[10px] uppercase tracking-widest opacity-30 mt-1">{order.id} — {order.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-lg mb-1">{formatPrice(order.total)}</p>
                        <span className={cn(
                          "text-[9px] uppercase tracking-widest font-bold px-2 py-1 rounded-full",
                          order.status === 'Delivered' ? 'bg-green-50 text-green-600' : 'bg-brand-blue/20 text-brand-olive'
                        )}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Inventory Control */}
              <div className="bg-brand-blue rounded-[40px] p-10 text-white shadow-2xl shadow-brand-blue/20">
                <div className="flex items-center gap-3 mb-8">
                  <Package size={24} className="opacity-60" />
                  <h3 className="text-2xl font-display italic tracking-wide">Stock Tracker</h3>
                </div>
                <div className="space-y-6">
                  {PRODUCTS.filter(p => p.inventory < 20).map((product, i) => (
                    <div key={product.id} className="p-5 rounded-3xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-sm font-bold pr-4">{product.name}</h4>
                        <span className={cn(
                          "text-[9px] px-2 py-1 rounded-full font-bold uppercase",
                          i % 2 === 0 ? "bg-brand-red text-white" : "bg-brand-yellow text-brand-black"
                        )}>{product.inventory < 10 ? 'Urgent' : 'Low'}</span>
                      </div>
                      <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full",
                            product.inventory < 10 ? "bg-brand-red" : "bg-brand-yellow"
                          )}
                          style={{ width: `${(product.inventory / 50) * 100}%` }}
                        />
                      </div>
                      <p className="text-[10px] mt-3 opacity-80 uppercase font-bold tracking-widest">{product.inventory} pieces left</p>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-10 py-4 rounded-2xl bg-white text-brand-blue text-[10px] uppercase tracking-widest font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-black/10">
                  Refill All Stock
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white border border-brand-olive/10 rounded-[40px] overflow-hidden">
              <div className="p-8 border-b border-brand-olive/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="relative flex-grow max-w-md">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-olive/30" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search collection..." 
                    className="w-full pl-12 pr-6 py-3 rounded-full bg-brand-cream border border-brand-olive/5 focus:outline-none focus:border-brand-olive transition-colors text-sm"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-full border border-brand-olive/10 text-[10px] uppercase tracking-widest font-bold opacity-60 hover:opacity-100 transition-opacity">
                    <Filter size={14} />
                    <span>Filter</span>
                  </button>
                  <div className="h-6 w-[1px] bg-brand-olive/10" />
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-30">{PRODUCTS.length} items</p>
                </div>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-widest font-bold opacity-30 bg-brand-cream border-b border-brand-olive/10">
                    <th className="px-8 py-5">Product</th>
                    <th className="px-8 py-5">Region</th>
                    <th className="px-8 py-5">Price</th>
                    <th className="px-8 py-5">Stock</th>
                    <th className="px-8 py-5">Sales</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {PRODUCTS.map((p) => (
                    <tr key={p.id} className="border-b last:border-0 border-brand-olive/5 hover:bg-brand-cream/50 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-12 rounded-xl object-cover shrink-0" referrerPolicy="no-referrer" />
                          <div>
                            <p className="font-serif text-lg leading-tight">{p.name}</p>
                            <p className="text-[10px] uppercase tracking-widest opacity-30 mt-1">{p.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6 italic opacity-60">{p.origin}</td>
                      <td className="px-8 py-6 font-medium">{formatPrice(p.price)}</td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-2 h-2 rounded-full",
                            p.inventory < 10 ? 'bg-brand-red shadow-[0_0_8px_#FB4141]' : 'bg-brand-olive'
                          )} />
                          <span className={cn(
                            "font-bold",
                            p.inventory < 10 ? 'text-brand-red' : 'text-brand-black/60'
                          )}>{p.inventory}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 font-medium">42</td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-brand-olive/10 rounded-lg text-brand-olive transition-colors">
                            <Edit3 size={16} />
                          </button>
                          <button className="p-2 hover:bg-brand-red/10 rounded-lg text-brand-red transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {activeTab === "orders" && (
           <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 py-20 text-center">
             <ShoppingBag size={48} className="mx-auto text-brand-olive/20 mb-6" />
             <h3 className="text-2xl font-serif mb-2">Order Management Module</h3>
             <p className="text-sm opacity-40 italic">Coming soon: Advanced order processing and shipping labels.</p>
           </div>
        )}
      </div>
    </div>
  );
};
