import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";

export const OrderSuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId") || "N/A";

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 px-4">
      <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 max-w-lg text-center shadow-sm">
        <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10" />
        </div>

        <h1 className="text-3xl font-display font-black text-slate-900 tracking-tight">Order Placed Successfully!</h1>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed font-light">
          Thank you for shopping with CodeAlpha Store. Your order is being processed and will ship shortly.
        </p>

        {/* Order Details Panel */}
        <div className="my-8 p-5 bg-slate-50 border border-slate-200 rounded-2xl inline-block w-full max-w-sm text-left">
          <div className="flex justify-between items-center text-xs mb-1.5">
            <span className="text-slate-400 font-bold uppercase tracking-wider">ORDER NUMBER</span>
            <span className="text-green-600 font-bold bg-green-50 px-2.5 py-1 rounded-md">CONFIRMED</span>
          </div>
          <p className="font-mono text-sm font-bold text-slate-900 break-all select-all">{orderId}</p>
          <div className="mt-3.5 border-t border-slate-200 pt-3 text-xs text-slate-400 text-center font-medium">
            A shipping invoice has been sent to your registered email account.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/orders"
            className="px-6 py-3 rounded-xl border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-600 font-bold text-sm transition-all bg-white"
          >
            Track My Orders
          </Link>
          <Link
            to="/products"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
          >
            Continue Shopping
            <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default OrderSuccessPage;
