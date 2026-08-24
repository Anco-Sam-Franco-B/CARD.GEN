import React from "react";
import {
  Sparkles,
  Zap,
  Palette,
  ShieldCheck,
  Smartphone,
  Share2,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

function WhyCardGen() {
  const reasons = [
    {
      icon: Sparkles,
      title: "AI-Powered Design",
      description:
        "Let intelligent design assistance help you create professional-looking cards without starting from scratch.",
    },
    {
      icon: Zap,
      title: "Create in Seconds",
      description:
        "Skip complicated design workflows. Choose a template, customize it, and have your card ready quickly.",
    },
    {
      icon: Palette,
      title: "Your Design, Your Identity",
      description:
        "Customize colors, typography, images, layouts, and content to create a card that represents you.",
    },
    {
      icon: Smartphone,
      title: "Built for Digital",
      description:
        "Create cards designed to look great across phones, tablets, desktops, and digital platforms.",
    },
    {
      icon: Share2,
      title: "Easy to Share",
      description:
        "Share your digital card with clients, colleagues, friends, and your audience wherever they are.",
    },
    {
      icon: ShieldCheck,
      title: "Secure & Reliable",
      description:
        "Your account, card information, and personal data are handled with modern security practices.",
    },
  ];

  return (
    <section id="why-cardgen" className="relative overflow-hidden py-24">
      {/* Background Effects */}
      <div className="pointer-events-none absolute left-0 top-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
              <Sparkles className="h-4 w-4" />
              Why CARD.GEN?
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              More than just a
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                card generator.
              </span>
            </h2>
          </div>

          <p className="max-w-xl text-lg leading-8 text-slate-400 lg:ml-auto">
            CARD.GEN combines intelligent design, powerful customization, and
            simple sharing into one modern platform built for people who want
            their digital identity to stand out.
          </p>
        </div>

        {/* Main Feature */}
        <div className="mt-16 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-2">
          {/* Visual */}
          <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 p-8 sm:p-12">
            {/* Glow */}
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

            {/* Decorative Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* Card */}
            <div className="absolute left-1/2 top-1/2 w-[80%] max-w-md -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-3xl border border-white/20 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-950 p-6 shadow-2xl shadow-blue-950/60 transition duration-500 hover:rotate-0">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-blue-200">
                    Digital Identity
                  </p>

                  <h3 className="mt-2 text-xl font-black text-white">
                    CARD.GEN
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
              </div>

              <div className="mt-24">
                <p className="text-xl font-bold text-white">
                  Alex Morgan
                </p>

                <p className="mt-1 text-sm text-blue-200">
                  Creative Director
                </p>
              </div>

              <div className="mt-8 flex justify-between text-xs">
                <span className="text-blue-200">
                  alex@example.com
                </span>

                <span className="text-white/60">
                  CARD-001
                </span>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-12">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-500/10">
                <CheckCircle2 className="h-4 w-4 text-green-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  Design complete
                </p>

                <p className="text-sm font-bold text-white">
                  Ready to share
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8 sm:p-12">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Designed for you
            </span>

            <h3 className="mt-4 text-3xl font-black text-white">
              Everything you need to make a lasting impression.
            </h3>

            <p className="mt-5 leading-7 text-slate-400">
              Whether you're building a professional identity, promoting a
              business, networking at an event, or simply sharing your
              information, CARD.GEN makes the process simple.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Professional designs without complex software",
                "Fast AI-assisted card generation",
                "Fully customizable templates",
                "Digital-first responsive designs",
                "Simple sharing and distribution",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-400" />

                  <span className="text-sm text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button className="group mt-9 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
              Start Creating
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Reasons */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <div
                key={reason.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h4 className="mt-5 font-bold text-white">
                  {reason.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyCardGen;