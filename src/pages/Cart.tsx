import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Trash2, ShoppingBag, ArrowRight, ArrowLeft, Minus, Plus } from "lucide-react";

export const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  const shippingCost = cartTotal > 75 || cartTotal === 0 ? 0 : 9.99;
  const taxCost = Number((cartTotal * 0.08).toFixed(2));
  const finalTotal = Number((cartTotal + shippingCost + taxCost).toFixed(2));

  if (cartItems.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 px-4">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md text-center shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-display font-extrabold text-slate-900">Your cart is empty</h2>
          <p className="text-slate-500 text-sm mt-3 leading-relaxed font-light">
            Looks like you haven't added any premium gadgets or lifestyle products to your cart yet. Let's fill it up!
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-lg hover:shadow-blue-500/20 cursor-pointer"
          >
            Start Shopping
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-display font-black text-slate-900 mb-8 tracking-tight text-left">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-white rounded-3xl border border-slate-200 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
              >
                {/* Product Detail info */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left">
                    <Link
                      to={`/products/${item.product.id}`}
                      className="font-display font-bold text-slate-900 hover:text-blue-600 transition-colors line-clamp-1 text-base"
                    >
                      {item.product.title}
                    </Link>
                    <p className="text-xs text-slate-400 mt-1 font-semibold">{item.product.category}</p>
                    <p className="text-sm font-black text-slate-950 mt-1">${item.product.price.toFixed(2)}</p>
                  </div>
                </div>

                {/* Actions: Quantities and Deletion */}
                <div className="flex items-center justify-between sm:justify-end gap-6">
                  {/* Qty Selector */}
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden h-9 w-28 bg-white">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="flex-1 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-bold cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="flex-1 text-center text-sm font-bold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="flex-1 h-full flex items-center justify-center hover:bg-slate-50 text-slate-500 font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Line total price */}
                  <span className="font-display font-bold text-slate-950 text-base w-20 text-right hidden sm:inline">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>

                  {/* Delete Trigger */}
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-lg transition-colors cursor-pointer"
                    title="Remove from cart"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Back action */}
            <div className="flex pt-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Cart Pricing summary bar (Bento Card Panel) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm text-left">
            <h2 className="text-lg font-display font-extrabold text-slate-900 mb-5 pb-3 border-b border-slate-100">Order Summary</h2>

            <div className="space-y-3.5 text-sm mb-6">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Estimated Tax (8%)</span>
                <span className="font-bold text-slate-900">${taxCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Shipping Fee</span>
                {shippingCost === 0 ? (
                  <span className="text-xs text-green-600 font-bold bg-green-50 px-2.5 py-1 rounded-md">Free</span>
                ) : (
                  <span className="font-bold text-slate-900">${shippingCost.toFixed(2)}</span>
                )}
              </div>

              {shippingCost > 0 && (
                <p className="text-xs text-amber-700 font-medium bg-amber-50 rounded-xl p-3 mt-2 text-left">
                  Tip: Add <span className="font-bold">${(75 - cartTotal).toFixed(2)}</span> more to your cart to unlock FREE standard shipping!
                </p>
              )}
            </div>

            <div className="flex justify-between items-end border-t border-slate-100 pt-4 mb-8">
              <span className="font-bold text-slate-900 text-base">Total Cost</span>
              <span className="text-2xl font-display font-black text-blue-600">${finalTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Cart;
