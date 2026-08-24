import React from "react";
import {
  CreditCard,
  GitBranch,
  Mail,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import {
  FaTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  const productLinks = [
    { name: "Features", href: "#services" },
    { name: "Card Templates", href: "#cards" },
    { name: "Create Card", href: "#cards" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const companyLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const supportLinks = [
    { name: "Help Center", href: "#" },
    { name: "FAQ", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-950">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Newsletter CTA */}
        <div className="border-b border-white/10 py-16">
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-xl text-center lg:text-left">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
                <Sparkles className="h-4 w-4" />
                Stay Updated
              </div>

              <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                Create something
                <span className="text-blue-500"> amazing.</span>
              </h2>

              <p className="mt-3 text-slate-400">
                Get product updates, new templates, design inspiration, and
                CARD.GEN news delivered to your inbox.
              </p>
            </div>

            {/* Newsletter */}
            <form className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-11 pr-4 text-sm text-white outline-none placeholder:text-slate-600 backdrop-blur-xl transition focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              <button
                type="submit"
                className="group flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Subscribe
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>
        </div>

        {/* Main Footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20 transition group-hover:scale-105">
                <CreditCard className="h-5 w-5 text-white" />
              </div>

              <h2 className="text-2xl font-black tracking-tight">
                <span className="text-blue-500">CARD.</span>
                <span className="text-white">GEN</span>
              </h2>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-500">
              Create professional digital cards faster with AI-powered
              generation, modern templates, and powerful customization tools.
            </p>

            {/* Socials */}
            <div className="mt-7 flex items-center gap-2">
              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
              >
                <GitBranch className="h-4 w-4" />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
              >
                <FaTwitter className="h-4 w-4" />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-white"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Product
            </h3>

            <ul className="mt-5 space-y-3">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 transition hover:text-blue-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Company
            </h3>

            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 transition hover:text-blue-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Support
            </h3>

            <ul className="mt-5 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 transition hover:text-blue-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-slate-600">
            © {new Date().getFullYear()} CARD.GEN. All rights reserved.
          </p>

          <div className="flex items-center justify-center gap-6">
            <a
              href="#"
              className="text-xs text-slate-600 transition hover:text-slate-300"
            >
              Privacy
            </a>

            <a
              href="#"
              className="text-xs text-slate-600 transition hover:text-slate-300"
            >
              Terms
            </a>

            <a
              href="#"
              className="text-xs text-slate-600 transition hover:text-slate-300"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;