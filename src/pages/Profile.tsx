import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { User, LogOut, LayoutDashboard, ShoppingBag, Calendar, Mail, ShieldAlert } from "lucide-react";
import { toast } from "react-toastify";

export const Profile: React.FC = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    toast.success("Successfully logged out.");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-display font-black text-slate-900 mb-8 tracking-tight text-left">My Profile</h1>

        <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-sm text-left">
          {/* Top Avatar section */}
          <div className="flex flex-col sm:flex-row items-center gap-6 pb-8 border-b border-slate-100">
            <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl flex items-center justify-center text-3xl font-display font-black shadow-inner">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-display font-extrabold text-slate-900">{user.name}</h2>
              <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                {user.role === "admin" ? (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Administrator Account
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    Standard Shopper
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Account information details */}
          <div className="py-8 space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Address</p>
                <p className="font-bold text-slate-800 mt-0.5">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl text-slate-500 shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Member Since</p>
                <p className="font-bold text-slate-800 mt-0.5">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }) : "N/A"}
                </p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-100 justify-end">
            <Link
              to="/orders"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:text-blue-600 hover:border-blue-600 transition-colors cursor-pointer bg-white"
            >
              <ShoppingBag className="w-4 h-4" />
              My Orders
            </Link>

            {user.role === "admin" && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-all cursor-pointer"
              >
                <LayoutDashboard className="w-4 h-4" />
                Admin Dashboard
              </Link>
            )}

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white font-bold text-sm transition-colors cursor-pointer ml-auto sm:ml-0"
            >
              <LogOut className="w-4 h-4" />
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
