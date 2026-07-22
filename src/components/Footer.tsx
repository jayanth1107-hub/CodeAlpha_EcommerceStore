import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left">
          <div className="md:col-span-1">
            <span className="text-xl font-display font-black tracking-tight text-white flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-base shadow-sm">
                C
              </span>
              CodeAlpha Store
            </span>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed font-light">
              CodeAlpha Full Stack Development Internship e-commerce platform demonstration project. Beautifully crafted with React, Express, and Node.js.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-display font-extrabold text-white tracking-wider uppercase mb-4">Shop</h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/products" className="hover:text-blue-500 transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/products?category=Electronics" className="hover:text-blue-500 transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/products?category=Accessories" className="hover:text-blue-500 transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/products?category=Home%20%26%20Kitchen" className="hover:text-blue-500 transition-colors">
                  Home & Kitchen
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-display font-extrabold text-white tracking-wider uppercase mb-4">Account</h4>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/profile" className="hover:text-blue-500 transition-colors">
                  Profile Details
                </Link>
              </li>
              <li>
                <Link to="/orders" className="hover:text-blue-500 transition-colors">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-blue-500 transition-colors">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-display font-extrabold text-white tracking-wider uppercase mb-4">Developer Info</h4>
            <ul className="space-y-2 text-sm font-medium text-slate-400">
              <li>
                <span className="text-slate-500 font-bold">Internship:</span> CodeAlpha Full Stack
              </li>
              <li>
                <span className="text-slate-500 font-bold">Technologies:</span> MERN Stack
              </li>
              <li>
                <span className="text-slate-500 font-bold">Role-based Access:</span> User & Admin panels
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} CodeAlpha_EcommerceStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
