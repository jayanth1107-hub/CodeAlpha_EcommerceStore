import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Product } from "../types";
import { productService } from "../services/api";
import { ProductCard } from "../components/ProductCard";
import { Search, Filter, ArrowUpDown, RefreshCw } from "lucide-react";

export const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Read search & filters from URL
  const activeCategory = searchParams.get("category") || "All";
  const activeSearch = searchParams.get("search") || "";
  const activeSort = searchParams.get("sort") || "newest";

  const categories = ["All", "Electronics", "Accessories", "Home & Kitchen", "Bags", "Office", "Apparel"];

  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      try {
        const data = await productService.getProducts({
          category: activeCategory,
          search: activeSearch,
          sort: activeSort,
        });
        setProducts(data);
      } catch (err) {
        console.error("Error loading product catalog", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, [activeCategory, activeSearch, activeSort]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      if (value) {
        prev.set("search", value);
      } else {
        prev.delete("search");
      }
      return prev;
    });
  };

  const handleCategorySelect = (category: string) => {
    setSearchParams((prev) => {
      if (category && category !== "All") {
        prev.set("category", category);
      } else {
        prev.delete("category");
      }
      return prev;
    });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      prev.set("sort", value);
      return prev;
    });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 text-left">
          <div>
            <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">The Store Catalog</h1>
            <p className="text-sm text-slate-500 mt-1">
              Showing {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>
        </div>

        {/* Filters and Controls Bar (Bento styled panel) */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                value={activeSearch}
                onChange={handleSearchChange}
                placeholder="Search products..."
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm outline-hidden font-medium"
              />
            </div>

            {/* Sorting */}
            <div className="lg:col-span-3 flex items-center gap-2">
              <ArrowUpDown className="text-slate-400 w-5 h-5 shrink-0" />
              <select
                value={activeSort}
                onChange={handleSortChange}
                className="w-full py-3 px-3.5 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden cursor-pointer font-medium"
              >
                <option value="newest">Sort by: Newest Arrivals</option>
                <option value="price-asc">Sort by: Price (Low to High)</option>
                <option value="price-desc">Sort by: Price (High to Low)</option>
                <option value="rating-desc">Sort by: Customer Rating</option>
              </select>
            </div>

            {/* Categories (Horizontal Flow) */}
            <div className="lg:col-span-5 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth py-1">
              <Filter className="text-slate-400 w-5 h-5 shrink-0" />
              <div className="flex gap-1.5 shrink-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      activeCategory === cat
                        ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Filter Badges */}
          {(activeCategory !== "All" || activeSearch !== "") && (
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100 text-xs">
              <span className="text-slate-500 font-bold">Active Filters:</span>
              {activeCategory !== "All" && (
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-bold">
                  Category: {activeCategory}
                </span>
              )}
              {activeSearch !== "" && (
                <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-bold">
                  Search: "{activeSearch}"
                </span>
              )}
              <button
                onClick={clearFilters}
                className="text-blue-600 hover:text-blue-700 font-bold transition-colors ml-auto flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Product Grid Results */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm animate-pulse">
                <div className="pt-[100%] bg-slate-100"></div>
                <div className="p-6 space-y-3">
                  <div className="h-5 bg-slate-100 rounded-lg w-3/4"></div>
                  <div className="h-4 bg-slate-100 rounded-lg w-1/2"></div>
                  <div className="h-4 bg-slate-100 rounded-lg w-5/6"></div>
                  <div className="h-10 bg-slate-100 rounded-xl w-full pt-2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-xl font-display font-extrabold text-slate-900">No products matched your parameters</h2>
            <p className="text-slate-500 mt-2 max-w-sm mx-auto text-sm leading-relaxed">
              Try adjusting your query, clearing filters, or checking back later for brand new inventory.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-xs"
            >
              Clear Search & Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
export default Products;
