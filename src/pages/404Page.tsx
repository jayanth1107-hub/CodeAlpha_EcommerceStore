import React from "react";
import { Link } from "react-router-dom";
import { AlertCircle, Home, ShoppingBag } from "lucide-react";

export const PageNotFound: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 px-4">
      <div className="bg-white border border-slate-200 rounded-3xl p-10 max-w-md text-center shadow-sm">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="w-9 h-9" />
        </div>

        <h1 className="text-4xl font-display font-black text-slate-900 tracking-tight">404</h1>
        <h2 className="text-xl font-display font-extrabold text-slate-900 mt-2">Page Not Found</h2>
        <p className="text-slate-500 text-sm mt-3 leading-relaxed font-light">
          Sorry, the page you are looking for does not exist or has been moved to another location.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-3.5 justify-center">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-600 font-bold text-sm flex items-center justify-center gap-2 transition-all bg-white"
          >
            <Home className="w-4 h-4" />
            Home Page
          </Link>
          <Link
            to="/products"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer"
          >
            Browse Products
            <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default PageNotFound;
