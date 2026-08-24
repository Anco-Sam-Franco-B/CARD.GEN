import React from "react";
import { ArrowRight, Sparkles, CreditCard, ShieldCheck, Zap } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20" id="home">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
              <Sparkles className="h-4 w-4" />
              AI-Powered Card Generation
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Create
              <span className="block bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Beautiful Cards
              </span>
              in Seconds.
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-slate-400 lg:mx-0">
              Design professional digital cards effortlessly with CARD.GEN.
              Generate, customize, and share stunning cards without complex
              design tools.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">
              <button className="group flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30">
                <Sparkles className="h-5 w-5" />
                Create Your Card
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-bold text-slate-200 backdrop-blur-xl transition hover:bg-white/10">
                Explore Cards
              </button>
            </div>

            {/* Features */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-slate-400 lg:justify-start">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-blue-400" />
                Fast & Easy
              </div>

              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-blue-400" />
                Secure
              </div>

              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-blue-400" />
                Fully Customizable
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative flex items-center justify-center">
            {/* Glow */}
            <div className="absolute h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

            {/* Floating Card */}
            <div className="relative w-full max-w-md rotate-2 rounded-3xl border border-white/20 bg-white/10 p-1 shadow-2xl shadow-blue-950/50 backdrop-blur-xl transition duration-500 hover:rotate-0">
              <div className="relative overflow-hidden rounded-[20px] bg-gradient-to-br from-blue-600 via-blue-700 to-slate-950 p-8">
                {/* Decorative circles */}
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-16 h-48 w-48 rounded-full border border-white/10" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-200">
                        Digital Card
                      </p>

                      <h3 className="mt-2 text-2xl font-black text-white">
                        CARD.GEN
                      </h3>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
                      <CreditCard className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <div className="mt-20">
                    <p className="text-sm text-blue-200">
                      Designed for
                    </p>

                    <p className="mt-1 text-xl font-bold text-white">
                      Creative Professionals
                    </p>
                  </div>

                  <div className="mt-8 flex items-end justify-between">
                    <div>
                      <p className="text-xs text-blue-200">CARD ID</p>
                      <p className="mt-1 font-mono text-sm text-white">
                        CG-2026-001
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-blue-200">STATUS</p>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-white">
                        <span className="h-2 w-2 rounded-full bg-green-400" />
                        Active
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-5 -left-2 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10">
                  <Sparkles className="h-4 w-4 text-green-400" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Generated
                  </p>
                  <p className="text-sm font-bold text-white">
                    In seconds
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -right-2 -top-5 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-0">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
                  <Zap className="h-4 w-4 text-blue-400" />
                </div>

                <div>
                  <p className="text-xs text-slate-500">
                    Design
                  </p>
                  <p className="text-sm font-bold text-white">
                    AI Powered
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;