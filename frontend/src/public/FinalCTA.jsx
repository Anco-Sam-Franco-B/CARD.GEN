import React from "react";
import {
  ArrowRight,
  Sparkles,
  WandSparkles,
  Check,
  Zap,
} from "lucide-react";

function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-slate-950" />

      {/* Grid */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Glows */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="pointer-events-none absolute left-10 top-10 -z-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="pointer-events-none absolute bottom-0 right-10 -z-10 h-56 w-56 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Main CTA */}
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-blue-600/[0.15] via-slate-900/90 to-cyan-500/[0.08] px-6 py-16 text-center shadow-2xl shadow-blue-950/30 sm:px-12 lg:px-20">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-blue-400/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-cyan-400/10" />

          {/* Badge */}
          <div className="relative inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Create Something Extraordinary
          </div>

          {/* Heading */}
          <h2 className="relative mx-auto mt-7 max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your next connection
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              starts with a card.
            </span>
          </h2>

          {/* Description */}
          <p className="relative mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            Create a professional digital card in minutes. Use AI to generate
            your design, customize it to match your identity, and share it
            anywhere.
          </p>

          {/* Buttons */}
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <button className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-bold text-white shadow-xl shadow-blue-600/25 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-500 sm:w-auto">
              <WandSparkles className="h-5 w-5" />

              Create Your Card

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 font-bold text-slate-200 backdrop-blur-xl transition hover:bg-white/10 hover:text-white sm:w-auto">
              <Zap className="h-4 w-4 text-blue-400" />
              Try AI Generator
            </button>

          </div>

          {/* Benefits */}
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-500">

            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10">
                <Check className="h-3 w-3 text-green-400" />
              </span>
              Free to get started
            </span>

            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10">
                <Check className="h-3 w-3 text-green-400" />
              </span>
              No design skills required
            </span>

            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500/10">
                <Check className="h-3 w-3 text-green-400" />
              </span>
              Create in minutes
            </span>

          </div>
        </div>

        {/* Mini Stats */}
        <div className="mt-8 grid gap-3 sm:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-center backdrop-blur-xl">
            <p className="text-2xl font-black text-white">
              AI
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Powered creation
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-center backdrop-blur-xl">
            <p className="text-2xl font-black text-white">
              QR
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Instant sharing
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-center backdrop-blur-xl">
            <p className="text-2xl font-black text-white">
              1 Card
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Unlimited possibilities
            </p>
          </div>

        </div>

        {/* Small closing statement */}
        <p className="mt-10 text-center text-xs text-slate-600">
          Build your identity. Share your story. Connect with confidence.
        </p>
      </div>
    </section>
  );
}

export default FinalCTA;