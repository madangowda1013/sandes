import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Droplets,
  Mail,
  Lock,
  ArrowRight,
  UserCheck,
  Shield,
  FlaskConical,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const { login, demoLogin, showToast } = useApp();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectParam = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const getRoleHome = (role) => {
    if (redirectParam && role === "citizen") return redirectParam;
    if (role === "admin") return "/admin";
    if (role === "officer") return "/officer";
    return "/citizen";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(email, password);
      setLoading(false);
      if (!res.success) {
        setError(res.error);
        return;
      }
      navigate(getRoleHome(res.user.role));
    }, 300);
  };

  const handleDemo = (role) => {
    const user = demoLogin(role);
    if (user) {
      navigate(getRoleHome(user.role));
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) return;
    setForgotSent(true);
    showToast(`Password reset instructions sent to ${forgotEmail}`, "info");
  };

  return (
    <div className="min-h-screen bg-[#F4F8FB] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Brand & Demo Portal Selector */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#12304A] to-[#0D4A5E] text-white rounded-3xl p-8 flex flex-col justify-between shadow-xl">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#00A6B2] flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-display font-bold text-base">
                  Water Quality
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-[#7ce7f0]">
                  Reporting System
                </span>
              </div>
            </Link>

            <h1 className="mt-8 font-display font-extrabold text-2xl sm:text-3xl leading-tight">
              Centralized Civic Water Governance Portal
            </h1>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Sign in to report drinking water issues, manage village resolutions, or submit
              certified laboratory test results.
            </p>
          </div>

          {/* One-Click Role-Based Demo Logins */}
          <div className="mt-8 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7ce7f0]">
              Quick Role-Based Demo Login
            </p>

            <button
              type="button"
              onClick={() => handleDemo("citizen")}
              className="w-full text-left p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#00A6B2]/30 text-[#7ce7f0] flex items-center justify-center">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">Citizen Demo</p>
                  <p className="text-[11px] text-slate-300">citizen@wqrs.gov.in • Sundarpur</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => handleDemo("admin")}
              className="w-full text-left p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">Panchayat Admin Demo</p>
                  <p className="text-[11px] text-slate-300">admin@wqrs.gov.in • Full Analytics</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => handleDemo("officer")}
              className="w-full text-left p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center">
                  <FlaskConical className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">Water Testing Officer Demo</p>
                  <p className="text-[11px] text-slate-300">officer@wqrs.gov.in • Lab Portal</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Right Login Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-10 shadow-card flex flex-col justify-center">
          <div className="mb-7">
            <h2 className="font-display font-extrabold text-2xl text-[#12304A]">
              Sign in to your account
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Enter your registered credentials or select a demo role on the left.
            </p>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-[#12304A] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@wqrs.gov.in"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00A6B2] focus:ring-2 focus:ring-[#00A6B2]/20 outline-none text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold text-[#12304A]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setForgotOpen(true);
                    setForgotSent(false);
                  }}
                  className="text-xs font-semibold text-[#00A6B2] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password (demo: password123)"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-[#00A6B2] focus:ring-2 focus:ring-[#00A6B2]/20 outline-none text-sm"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#12304A] hover:bg-[#1C4568] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              {loading ? "Signing in..." : "Login to Dashboard"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-7 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
            <span className="text-slate-600">
              New resident in a participating ward?{" "}
              <Link to="/register" className="font-semibold text-[#00A6B2] hover:underline">
                Register here
              </Link>
            </span>
            <Link to="/" className="text-xs font-medium text-slate-500 hover:text-[#12304A]">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#12304A]">
                Reset Your Password
              </h3>
              <button
                onClick={() => setForgotOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {forgotSent ? (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-sm text-slate-700 font-medium">
                  If an account exists for <strong>{forgotEmail}</strong>, a simulated reset link
                  has been dispatched. For demo login, password is{" "}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded">password123</code>.
                </p>
                <button
                  onClick={() => setForgotOpen(false)}
                  className="px-5 py-2 rounded-xl bg-[#12304A] text-white text-sm font-semibold"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <p className="text-sm text-slate-600">
                  Enter your registered email address and we will send password recovery instructions.
                </p>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="resident@wqrs.gov.in"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-[#00A6B2] outline-none"
                  required
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#00A6B2] text-white text-sm font-semibold"
                  >
                    Send Reset Link
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
