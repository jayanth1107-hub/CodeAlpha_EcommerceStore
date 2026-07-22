import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { productService } from "../services/api";
import { useCart } from "../context/CartContext";
import { ProductCard } from "../components/ProductCard";
import { ShoppingCart, Star, ArrowLeft, ShieldCheck, Heart, RefreshCw, AlertCircle } from "lucide-react";
import { toast } from "react-toastify";
import { motion } from "motion/react";

export const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const prod = await productService.getProductById(id);
        setProduct(prod);

        // Fetch related products (same category)
        const allProducts = await productService.getProducts({ category: prod.category });
        setRelatedProducts(allProducts.filter((p) => p.id !== prod.id).slice(0, 4));
        setQuantity(1); // Reset qty
      } catch (err: any) {
        console.error("Failed to fetch product details", err);
        setError("Product not found or has been removed.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleQtyChange = (val: number) => {
    if (!product) return;
    const nextQty = quantity + val;
    if (nextQty >= 1 && nextQty <= product.stock) {
      setQuantity(nextQty);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    if (product.stock <= 0) {
      toast.error("This item is currently out of stock.");
      return;
    }
    addToCart(product, quantity);
    toast.success(`Successfully added ${quantity}x '${product.title}' to your cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium text-sm">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-md text-center shadow-xs">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900">Unable to load product</h2>
          <p className="text-gray-500 text-sm mt-2">{error || "This product is unavailable."}</p>
          <button
            onClick={() => navigate("/products")}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-left">
        {/* Back Link */}
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 font-bold text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalog
        </Link>

        {/* Product Spec Grid (A massive, detailed Bento card) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl border border-slate-200 p-8 md:p-12 shadow-sm mb-16">
          {/* Left: Image Container */}
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-200">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right: Specifications Panel */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Category Breadcrumb */}
              <span className="inline-block bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-3">
                {product.category}
              </span>

              {/* Title */}
              <h1 className="text-3xl font-display font-extrabold text-slate-900 mb-2 leading-tight">
                {product.title}
              </h1>

              {/* Ratings & Stars */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className={`w-4 h-4 fill-current ${
                        index < Math.floor(product.rating) ? "text-amber-400" : "text-slate-200"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-slate-700 font-bold">{product.rating}</span>
                <span className="text-slate-300">|</span>
                <span className="text-xs text-green-600 font-bold bg-green-50 px-2.5 py-1 rounded-md">
                  Verified Seller
                </span>
              </div>

              {/* Pricing Card */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 mb-6 flex flex-col gap-1">
                <span className="text-xs text-slate-400 uppercase font-bold">Special Price</span>
                <span className="text-3xl font-display font-black text-slate-900">${product.price.toFixed(2)}</span>
              </div>

              {/* Stock Status Indicator */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-sm text-slate-500 font-bold">Availability:</span>
                {product.stock <= 0 ? (
                  <span className="text-xs text-red-600 font-bold bg-red-50 px-3 py-1 rounded-full">
                    Out of Stock
                  </span>
                ) : product.stock < 5 ? (
                  <span className="text-xs text-amber-600 font-bold bg-amber-50 px-3 py-1 rounded-full">
                    Only {product.stock} items left in stock!
                  </span>
                ) : (
                  <span className="text-xs text-green-600 font-bold bg-green-50 px-3 py-1 rounded-full">
                    In Stock ({product.stock} available)
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Product Description
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-light">{product.description}</p>
              </div>
            </div>

            <div>
              {/* Quantity Selector & ATC Actions */}
              {product.stock > 0 && (
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex items-center border border-slate-200 rounded-xl h-12 overflow-hidden w-full sm:w-32 shrink-0 bg-white shadow-2xs">
                    <button
                      onClick={() => handleQtyChange(-1)}
                      disabled={quantity <= 1}
                      className="flex-1 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 disabled:opacity-40 cursor-pointer font-bold"
                    >
                      -
                    </button>
                    <span className="flex-1 h-full flex items-center justify-center font-bold text-slate-900">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQtyChange(1)}
                      disabled={quantity >= product.stock}
                      className="flex-1 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 disabled:opacity-40 cursor-pointer font-bold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer text-sm"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              )}

              {/* Fast Features list */}
              <div className="border-t border-slate-100 pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <span>100% Genuine Certified Goods</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <RefreshCw className="w-5 h-5 text-blue-500" />
                  <span>Secure PCI-Compliant Payments</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="text-left">
            <h2 className="text-2xl font-display font-extrabold text-slate-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
export default ProductDetails;
