import React, { useState } from "react";
import {
  Menu,
  X,
  Sparkles,
  LayoutDashboard,
  CreditCard,
  Info,
  WandSparkles,
  Layers3,
  Users,
  Plug,
  DollarSign,
  HelpCircle,
  Mail,
  LogIn,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

function NavBar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-2 shadow-2xl shadow-black/20 backdrop-blur-2xl sm:px-5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30 transition duration-300 group-hover:scale-105 group-hover:bg-blue-500">
              <CreditCard className="h-5 w-5 text-white" />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight">
              <span className="text-blue-500">CARD.</span>
              <span className="text-white">GEN</span>
            </h1>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">

            <a
              href="#features"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <Layers3 className="h-4 w-4" />
              Features
            </a>

            <a
              href="#ai-generator"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <WandSparkles className="h-4 w-4" />
              AI Generator
            </a>

            <a
              href="#use-cases"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <Users className="h-4 w-4" />
              Use Cases
            </a>

            <a
              href="#integrations"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <Plug className="h-4 w-4" />
              Integrations
            </a>

            <a
              href="#pricing"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <DollarSign className="h-4 w-4" />
              Pricing
            </a>

            <a
              href="#faq"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-white"
            >
              <HelpCircle className="h-4 w-4" />
              FAQ
            </a>

          </div>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 md:flex">

            <Link
              to="/login"
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-400 transition hover:text-white"
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </Link>

            <Link
              to="/create"
              className="group flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30"
            >
              <Sparkles className="h-4 w-4" />
              Create Card
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="rounded-lg border border-white/10 p-2 text-slate-300 transition hover:bg-white/10 hover:text-white md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            open
              ? "max-h-[700px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-3 border-t border-white/10 pt-3">

            <div className="flex flex-col gap-1">

              <a
                href="#features"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <Layers3 className="h-5 w-5 text-blue-400" />
                Features
              </a>

              <a
                href="#ai-generator"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <WandSparkles className="h-5 w-5 text-blue-400" />
                AI Generator
              </a>

              <a
                href="#use-cases"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <Users className="h-5 w-5 text-blue-400" />
                Use Cases
              </a>

              <a
                href="#integrations"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <Plug className="h-5 w-5 text-blue-400" />
                Integrations
              </a>

              <a
                href="#pricing"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <DollarSign className="h-5 w-5 text-blue-400" />
                Pricing
              </a>

              <a
                href="#faq"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                <HelpCircle className="h-5 w-5 text-blue-400" />
                FAQ
              </a>

              {/* Mobile Actions */}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">

                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In
                </Link>

                <Link
                  to="/create"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  <Sparkles className="h-4 w-4" />
                  Create Card
                </Link>

              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;