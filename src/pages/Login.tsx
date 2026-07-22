import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { Mail, Lock, ArrowRight, Loader2 } from "lucide-react";

export const Login: React.FC = () => {
  const { loginUser, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Capture the redirect destination or default home
  const from = (location.state as any)?.from?.pathname || "/";

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all credentials.");
      return;
    }

    setSubmitting(true);
    try {
      await loginUser({ email, password });
      toast.success("Welcome back! Login successful.");
      navigate(from, { replace: true });
    } catch (error: any) {
      console.error("Login failure:", error);
      const errorMsg = error.response?.data?.message || "Invalid email address or password.";
      toast.error(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 max-w-md w-full shadow-sm text-left">
        {/* Branding header */}
        <div className="text-center mb-8">
          <span className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center text-white font-display font-black text-xl shadow-md mx-auto mb-4">
            C
          </span>
          <h1 className="text-2xl font-display font-extrabold text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-sm text-slate-400 mt-1.5">Sign in to unlock checkout and personalized tracker tools.</p>
        </div>

        {/* Form panel */}
        <form onSubmit={handleLoginSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold text-slate-400 uppercase">Password</label>
              <span className="text-xs font-bold text-blue-600 hover:underline cursor-pointer">
                Forgot password?
              </span>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 text-sm outline-hidden font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || loading}
            className="w-full h-12 mt-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                Sign In
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Demo credentials tip */}
        <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 space-y-2 leading-relaxed">
          <p className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Demo credentials for evaluators:</p>
          <div className="flex flex-col gap-1">
            <span>Customer: <code className="font-bold text-slate-800 bg-slate-200/60 px-1 py-0.5 rounded">john@example.com</code></span>
            <span>Pass: <code className="font-bold text-slate-800 bg-slate-200/60 px-1 py-0.5 rounded">UserPassword123</code></span>
          </div>
          <div className="flex flex-col gap-1 border-t border-slate-100 pt-1.5">
            <span>Admin: <code className="font-bold text-slate-800 bg-slate-200/60 px-1 py-0.5 rounded">admin@codealpha.com</code></span>
            <span>Pass: <code className="font-bold text-slate-800 bg-slate-200/60 px-1 py-0.5 rounded">AdminPassword123</code></span>
          </div>
        </div>

        {/* Redirect sign up */}
        <div className="mt-8 pt-5 border-t border-slate-100 text-center text-sm text-slate-500">
          New to CodeAlpha Store?{" "}
          <Link to="/register" className="font-bold text-blue-600 hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Login;
