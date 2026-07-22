import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { orderService } from "../services/api";
import { ShippingAddress } from "../types";
import { toast } from "react-toastify";
import { CreditCard, Truck, ShieldCheck, ArrowLeft, Loader2 } from "lucide-react";

export const Checkout: React.FC = () => {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const navigate = useNavigate();

  const [shippingForm, setShippingForm] = useState<ShippingAddress>({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [submitting, setSubmitting] = useState(false);

  // If cart is empty on mount, redirect to products page
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const shippingCost = cartTotal > 75 ? 0 : 9.99;
  const taxCost = Number((cartTotal * 0.08).toFixed(2));
  const finalTotal = Number((cartTotal + shippingCost + taxCost).toFixed(2));

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = (): boolean => {
    const { fullName, phone, address, city, state, pincode } = shippingForm;
    if (!fullName.trim() || fullName.trim().length < 3) {
      toast.error("Full Name is required and must be at least 3 characters.");
      return false;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      toast.error("Phone number is required and must be at least 8 digits.");
      return false;
    }
    if (!address.trim() || address.trim().length < 5) {
      toast.error("Complete delivery address is required.");
      return false;
    }
    if (!city.trim()) {
      toast.error("City is required.");
      return false;
    }
    if (!state.trim()) {
      toast.error("State / Province is required.");
      return false;
    }
    if (!pincode.trim() || pincode.trim().length < 4) {
      toast.error("Valid zip/pincode is required.");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const orderPayload = {
        items: cartItems.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        shippingAddress: shippingForm,
        paymentMethod,
      };

      const result = await orderService.createOrder(orderPayload);
      clearCart();
      toast.success("Order placed successfully!");
      // Redirect to success page with order info
      navigate(`/order-success?orderId=${result.order.id}`);
    } catch (error: any) {
      console.error("Order submission failure:", error);
      const errorMsg = error.response?.data?.message || "Something went wrong while placing your order.";
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate("/cart")}
            className="p-3 bg-white rounded-xl border border-slate-200 hover:text-blue-600 transition-colors shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-left">
            <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Checkout</h1>
            <p className="text-sm text-slate-400 mt-1">Provide your delivery options and finalize payment.</p>
          </div>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Forms */}
          <div className="lg:col-span-7 space-y-6">
            {/* Delivery address details */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm text-left">
              <h2 className="text-lg font-display font-extrabold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-blue-600" />
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Recipient's Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={shippingForm.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Contact Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={shippingForm.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. +1 555-0199"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">ZIP / Postal Code</label>
                  <input
                    type="text"
                    name="pincode"
                    value={shippingForm.pincode}
                    onChange={handleInputChange}
                    placeholder="e.g. 10001"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Delivery Address</label>
                  <input
                    type="text"
                    name="address"
                    value={shippingForm.address}
                    onChange={handleInputChange}
                    placeholder="Street Address, Apt, Floor"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    value={shippingForm.city}
                    onChange={handleInputChange}
                    placeholder="New York"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">State / Province</label>
                  <input
                    type="text"
                    name="state"
                    value={shippingForm.state}
                    onChange={handleInputChange}
                    placeholder="NY"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Option */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm text-left">
              <h2 className="text-lg font-display font-extrabold text-slate-900 border-b border-slate-100 pb-3 mb-6 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-blue-600" />
                Select Payment Method
              </h2>

              <div className="space-y-3">
                <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer hover:bg-slate-50 transition-colors ${
                  paymentMethod === "Credit Card" ? "border-blue-500 bg-blue-50/10" : "border-slate-200"
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Credit Card"
                    checked={paymentMethod === "Credit Card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">Credit / Debit Card</p>
                    <p className="text-xs text-slate-400 mt-0.5">Pay securely with Visa, Mastercard, or Amex</p>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer hover:bg-slate-50 transition-colors ${
                  paymentMethod === "PayPal" ? "border-blue-500 bg-blue-50/10" : "border-slate-200"
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="PayPal"
                    checked={paymentMethod === "PayPal"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">PayPal Express</p>
                    <p className="text-xs text-slate-400 mt-0.5">Speedy checkout utilizing your PayPal wallet</p>
                  </div>
                </label>

                <label className={`flex items-center gap-3 p-4 border rounded-2xl cursor-pointer hover:bg-slate-50 transition-colors ${
                  paymentMethod === "Cash on Delivery" ? "border-blue-500 bg-blue-50/10" : "border-slate-200"
                }`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <div className="text-sm">
                    <p className="font-bold text-slate-900">Cash on Delivery (COD)</p>
                    <p className="text-xs text-slate-400 mt-0.5">Pay in cash when the delivery courier arrives</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order Summary and Submission button */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm text-left">
            <h2 className="text-lg font-display font-extrabold text-slate-900 mb-5 pb-3 border-b border-slate-100">Review Your Order</h2>

            {/* List items */}
            <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto no-scrollbar mb-6 pr-1">
              {cartItems.map((item) => (
                <div key={item.product.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shrink-0">
                      <img src={item.product.image} alt={item.product.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-slate-900 line-clamp-1">{item.product.title}</p>
                      <p className="text-xs text-slate-400 mt-0.5 font-semibold">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-display font-bold text-slate-950">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-3.5 text-sm mb-6 border-t border-slate-100 pt-5">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal ({cartCount} items)</span>
                <span className="font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Sales Tax (8%)</span>
                <span className="font-bold text-slate-900">${taxCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Standard Delivery</span>
                {shippingCost === 0 ? (
                  <span className="text-xs text-green-600 font-bold bg-green-50 px-2.5 py-1 rounded-md">Free</span>
                ) : (
                  <span className="font-bold text-slate-900">${shippingCost.toFixed(2)}</span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-end border-t border-slate-100 pt-4 mb-8">
              <span className="font-bold text-slate-900 text-base">Grand Total</span>
              <span className="text-2xl font-display font-black text-blue-600">${finalTotal.toFixed(2)}</span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 text-sm"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing Order...
                </>
              ) : (
                <>
                  Place Secure Order
                </>
              )}
            </button>

            {/* Info footer */}
            <div className="mt-5 flex items-center gap-2 justify-center text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>PCI-Compliant Encryption Standard</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Checkout;
