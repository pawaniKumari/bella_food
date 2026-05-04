import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Product } from "../types";
import { formatPrice, cn } from "../lib/utils";
import { useCart } from "../context/CartContext";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative flex flex-col h-full"
    >
      <Link to={`/product/${product.id}`} className={cn(
        "block relative aspect-[4/5] overflow-hidden rounded-[32px] mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500",
        Number(product.id) % 4 === 0 ? "bg-brand-blue/10" : 
        Number(product.id) % 4 === 1 ? "bg-brand-red/5" : 
        Number(product.id) % 4 === 2 ? "bg-brand-green/10" : "bg-brand-yellow/20"
      )}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        
        {/* Quick Add Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          className="absolute bottom-6 right-6 bg-brand-green text-white px-6 py-3 rounded-2xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 uppercase tracking-widest text-[10px] font-bold z-10"
        >
          Yum! Add
        </button>
      </Link>

      <div className="flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/product/${product.id}`} className="hover:text-brand-green transition-colors">
            <h3 className="font-display text-xl leading-tight text-brand-green">{product.name}</h3>
          </Link>
          <span className="text-lg font-bold pt-1 text-brand-red">{formatPrice(product.price)}</span>
        </div>
        <p className="text-[10px] uppercase tracking-widest text-brand-blue font-bold mb-3">{product.category}</p>
        <p className="text-sm text-brand-black/60 line-clamp-2 font-medium leading-relaxed">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
};
