import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Star, Eye } from "lucide-react";
import { toast } from "react-toastify";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigating when clicking Add to Cart
    if (product.stock <= 0) {
      toast.error(`'${product.title}' is out of stock!`);
      return;
    }
    addToCart(product, 1);
    toast.success(`Added '${product.title}' to cart!`, {
      position: "bottom-right",
      autoClose: 2000,
    });
  };

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md flex flex-col h-full group"
      id={`product-card-${product.id}`}
    >
      {/* Product Image Panel */}
      <div className="relative pt-[100%] bg-slate-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />

        {/* Badges / Overlay */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
          <span className="bg-white/90 backdrop-blur-xs text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-xs border border-slate-200/50">
            {product.category}
          </span>
          {product.stock <= 0 ? (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-xs">
              Out of Stock
            </span>
          ) : product.stock < 5 ? (
            <span className="bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
              Only {product.stock} Left
            </span>
          ) : null}
        </div>

        {/* Hover Quick View Link */}
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-25">
          <Link
            to={`/products/${product.id}`}
            className="p-3 bg-white text-slate-900 rounded-full hover:bg-blue-600 hover:text-white transition-colors shadow-lg"
            title="View Details"
          >
            <Eye className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-6 flex flex-col flex-grow">
        <Link
          to={`/products/${product.id}`}
          className="text-slate-900 font-display font-bold text-lg hover:text-blue-600 transition-colors line-clamp-1 mb-1"
        >
          {product.title}
        </Link>

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-3.5 h-3.5 fill-current ${
                  index < Math.floor(product.rating) ? "text-amber-400" : "text-slate-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-slate-500 font-medium">({product.rating})</span>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-grow leading-relaxed">
          {product.description}
        </p>

        {/* Price & Action Row */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <span className="text-xl font-display font-black text-slate-900">${product.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            className={`flex items-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              product.stock <= 0
                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                : "bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white shadow-xs"
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
