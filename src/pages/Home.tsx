import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { productService } from "../services/api";
import { ProductCard } from "../components/ProductCard";
import { ArrowRight, Sparkles, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { motion } from "motion/react";

export const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Error loading products", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = [
    { name: "Electronics", desc: "Top gadgets", icon: "💻" },
    { name: "Accessories", desc: "Watches & glasses", icon: "🕶️" },
    { name: "Home & Kitchen", desc: "Mugs & kitchenware", icon: "🏡" },
    { name: "Bags", desc: "Backpacks", icon: "🎒" },
    { name: "Office", desc: "Workspace upgrades", icon: "🖊️" },
    { name: "Apparel", desc: "Comfy clothes", icon: "👕" },
  ];

  // Filtering products for sections
  const featuredProducts = products.filter((p) => p.rating >= 4.7).slice(0, 4);
  const latestProducts = products.slice(0, 4);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section styled as an Oversized Premium Bento Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl overflow-hidden py-16 lg:py-24 px-8 md:px-12 lg:px-16 border border-slate-800 shadow-xl">
          {/* Background Overlay Art */}
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-500 rounded-full blur-[140px] -translate-y-1/2"></div>
            <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-500 rounded-full blur-[110px]"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            <div className="lg:col-span-7 flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-6 border border-blue-500/20"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>INTERNSHIP PORTFOLIO PROJECT</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.1] text-white"
              >
                Elevate Your Daily <br />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Lifestyle & Tech</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-light"
              >
                Explore our handpicked curation of premium electronics, functional accessories, stylish bags, and comforting home essentials. Seamless, secure, and lightning-fast.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
                >
                  Shop the Catalog
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/products?category=Electronics"
                  className="inline-flex items-center px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/10 transition-colors"
                >
                  View Electronics
                </Link>
              </motion.div>
            </div>

            {/* Right Hero Image (Featured Product preview card - Mini Bento Card) */}
            <div className="lg:col-span-5 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative aspect-square w-full max-w-[380px] mx-auto rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900/40 backdrop-blur-md p-6"
              >
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                  alt="Headphones"
                  className="w-full h-2/3 object-cover rounded-2xl shadow-lg border border-slate-800"
                />
                <div className="mt-5 text-left">
                  <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">FEATURED PRODUCT</span>
                  <h3 className="text-lg font-display font-bold text-white mt-1 line-clamp-1">Wireless Noise-Canceling Headphones</h3>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-2xl font-display font-black text-blue-400">$199.99</span>
                    <Link
                      to="/products/prod-1"
                      className="text-xs font-bold px-4 py-2 bg-white text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      View Product
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Badges Section styled as smaller Bento Blocks */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-start gap-4 shadow-xs text-left">
            <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-600 shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-900 text-base">Free Global Shipping</h4>
              <p className="text-slate-500 text-sm mt-1 leading-relaxed">Enjoy free secure shipping on all orders over $75.00.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-start gap-4 shadow-xs text-left">
            <div className="p-3.5 rounded-2xl bg-indigo-50 text-indigo-600 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-900 text-base">Fully Secure Payments</h4>
              <p className="text-slate-500 text-sm mt-1 leading-relaxed">Your payments are fully protected with bank-grade security protocols.</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 flex items-start gap-4 shadow-xs text-left">
            <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-600 shrink-0">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-slate-900 text-base">30-Day Free Returns</h4>
              <p className="text-slate-500 text-sm mt-1 leading-relaxed">Not satisfied? Return any purchase within 30 days, no questions asked.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid (Modular Bento Tiles) */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">Browse by Category</h2>
          <p className="text-slate-500 mt-2 text-base">Find exactly what you are looking for in our collections.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, idx) => {
            // Apply varied bento highlights
            const isAlternate = idx % 3 === 1;
            const isDark = idx % 6 === 4;
            return (
              <button
                key={cat.name}
                onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)}
                className={`flex flex-col items-start justify-between p-6 rounded-3xl border transition-all duration-300 group text-left cursor-pointer h-40 shadow-xs hover:shadow-md hover:scale-[1.02] ${
                  isDark
                    ? "bg-slate-900 border-slate-800 text-white"
                    : isAlternate
                    ? "bg-blue-50 border-blue-100 text-slate-900 hover:border-blue-300"
                    : "bg-white border-slate-200 text-slate-900 hover:border-blue-400"
                }`}
              >
                <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-xs shrink-0 self-end">
                  {cat.icon}
                </div>
                <div>
                  <h3 className={`font-display font-bold text-base ${isDark ? "text-white" : "text-slate-900"}`}>{cat.name}</h3>
                  <p className={`text-xs mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>{cat.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div className="text-left">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">Featured Products</h2>
            <p className="text-slate-500 mt-2 text-base">Handpicked customer favorites highly rated for quality.</p>
          </div>
          <Link
            to="/products?sort=rating-desc"
            className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-sm transition-colors shrink-0"
          >
            View All Favorites
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Latest Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-200/60">
        <div className="flex justify-between items-end mb-10">
          <div className="text-left">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight">New Arrivals</h2>
            <p className="text-slate-500 mt-2 text-base">Keep up with the newest items added to our catalog.</p>
          </div>
          <Link
            to="/products?sort=newest"
            className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-700 font-bold text-sm transition-colors shrink-0"
          >
            See All New Items
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {latestProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
