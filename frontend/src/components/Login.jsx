import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      // Replace with your API request
      await new Promise((resolve) => setTimeout(resolve, 1000));

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-slate-950 px-4">

      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      {/* Main Container */}
      <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 shadow-2xl shadow-black/40 backdrop-blur-2xl lg:grid-cols-2">

        {/* ===================================================== */}
        {/* LEFT SIDE */}
        {/* ===================================================== */}

        <div className="hidden flex-col justify-between border-r border-white/10 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent p-8 lg:flex">

          {/* Logo */}
          <Link
            to="/"
            className="group flex w-fit items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30 transition group-hover:scale-105">
              <CreditCard className="h-5 w-5 text-white" />
            </div>

            <span className="text-2xl font-black">
              <span className="text-blue-500">CARD.</span>
              <span className="text-white">GEN</span>
            </span>
          </Link>

          {/* Summary */}
          <div className="max-w-md">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-400">
              <Sparkles className="h-3.5 w-3.5" />
              Digital Identity Platform
            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white">
              Create a digital card
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                that gets remembered.
              </span>
            </h1>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              Design, customize and share beautiful digital cards powered by
              modern technology and AI.
            </p>

            {/* Benefits */}
            <div className="mt-7 space-y-3">
              {[
                "Create professional digital cards",
                "Customize templates in seconds",
                "Generate designs with AI",
                "Share your card anywhere",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-400" />

                  <span className="text-sm text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-lg font-black text-white">10K+</p>
                <p className="text-[10px] text-slate-500">
                  Cards Created
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-lg font-black text-white">50+</p>
                <p className="text-[10px] text-slate-500">
                  Templates
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-lg font-black text-white">99%</p>
                <p className="text-[10px] text-slate-500">
                  Satisfaction
                </p>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Zap className="h-3.5 w-3.5 text-blue-500" />
            Built for modern professionals and creators.
          </div>
        </div>

        {/* ===================================================== */}
        {/* RIGHT SIDE */}
        {/* ===================================================== */}

        <div className="flex min-h-[620px] flex-col justify-center p-6 sm:p-8 lg:p-10">

          {/* Mobile Logo */}
          <div className="mb-7 flex justify-center lg:hidden">
            <Link
              to="/"
              className="flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                <CreditCard className="h-4 w-4 text-white" />
              </div>

              <span className="text-xl font-black">
                <span className="text-blue-500">CARD.</span>
                <span className="text-white">GEN</span>
              </span>
            </Link>
          </div>

          {/* Header */}
          <div className="mb-6">
            <h2 className="text-2xl font-black text-white">
              Welcome back
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Sign in to continue to your CARD.GEN account.
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-black text-blue-600">
                G
              </span>
              Google
            </button>

            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/[0.07] hover:text-white"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white text-[9px] font-black text-slate-950">
                GH
              </span>
              GitHub
            </button>

          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />

            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-600">
              or email
            </span>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold text-slate-300"
              >
                Email address
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold text-slate-300"
                >
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-white/10 bg-black/20 py-3 pl-10 pr-11 text-sm text-white outline-none transition placeholder:text-slate-700 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-300"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember */}
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                className="h-4 w-4 rounded border-white/20 bg-white/5 text-blue-600 focus:ring-blue-500/20"
              />

              <span className="text-xs text-slate-500">
                Remember me
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Register */}
          <div className="mt-6 border-t border-white/10 pt-5 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-blue-400 hover:text-blue-300"
              >
                Create one
              </Link>
            </p>
          </div>

          {/* Terms */}
          <p className="mt-5 text-center text-[10px] leading-4 text-slate-600">
            By signing in, you agree to our{" "}
            <Link
              to="/terms"
              className="text-slate-500 hover:text-slate-300"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="text-slate-500 hover:text-slate-300"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;