import React from "react";
import {
  Sparkles,
  WandSparkles,
  Palette,
  LayoutTemplate,
  QrCode,
  Download,
  Share2,
  Smartphone,
  Layers3,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";

function Features() {
  const features = [
    {
      icon: WandSparkles,
      title: "AI Card Generator",
      description:
        "Describe the card you want and let CARD.GEN help transform your idea into a professional design.",
    },
    {
      icon: LayoutTemplate,
      title: "Professional Templates",
      description:
        "Choose from modern, professionally structured templates and customize them to match your identity.",
    },
    {
      icon: Palette,
      title: "Advanced Customization",
      description:
        "Control colors, typography, images, layouts, backgrounds, and content to make every card unique.",
    },
    {
      icon: QrCode,
      title: "QR Code Integration",
      description:
        "Add QR codes to your cards so people can instantly access websites, profiles, contact information, or links.",
    },
    {
      icon: Download,
      title: "High-Quality Export",
      description:
        "Download your finished designs in high-quality formats suitable for digital sharing and printing.",
    },
    {
      icon: Share2,
      title: "Instant Sharing",
      description:
        "Share your digital card through links and popular communication platforms with minimal effort.",
    },
    {
      icon: Smartphone,
      title: "Mobile Responsive",
      description:
        "Create and preview cards that look great across smartphones, tablets, laptops, and desktop screens.",
    },
    {
      icon: Layers3,
      title: "Multiple Card Styles",
      description:
        "Create different card types and styles for business, personal branding, events, networking, and more.",
    },
    {
      icon: ShieldCheck,
      title: "Secure by Design",
      description:
        "Built with modern security practices to help keep your account and card information protected.",
    },
  ];

  return (
    <section
      id="features"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Powerful Features
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Everything you need to
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              create better cards.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Powerful tools designed to make card creation faster, easier,
            and more professional.
          </p>
        </div>

        {/* Featured Feature */}
        <div className="mt-16 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-2">

          {/* Visual */}
          <div className="relative min-h-[400px] overflow-hidden bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 p-8">

            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:35px_35px]" />

            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[100px]" />

            {/* Mock Card */}
            <div className="absolute left-1/2 top-1/2 w-[75%] max-w-sm -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-3xl border border-white/20 bg-gradient-to-br from-blue-600 to-slate-950 p-7 shadow-2xl shadow-blue-950/60 transition duration-500 hover:rotate-0">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-blue-200">
                    Digital Card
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

              <div className="mt-7 flex items-center justify-between text-xs">
                <span className="text-blue-200">
                  alex@example.com
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                  <QrCode className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            {/* Floating AI Badge */}
            <div className="absolute bottom-8 left-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/10">
                <WandSparkles className="h-4 w-4 text-blue-400" />
              </div>

              <div>
                <p className="text-xs text-slate-500">
                  AI Assistant
                </p>

                <p className="text-sm font-bold text-white">
                  Design generated
                </p>
              </div>
            </div>
          </div>

          {/* Featured Content */}
          <div className="p-8 sm:p-12">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              AI-Powered
            </span>

            <h3 className="mt-4 text-3xl font-black text-white">
              Turn an idea into a professional card.
            </h3>

            <p className="mt-5 leading-7 text-slate-400">
              CARD.GEN combines intelligent assistance with professional
              templates so you can create a polished digital identity
              without spending hours designing from scratch.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Generate designs from simple descriptions",
                "Customize every important card element",
                "Preview your design instantly",
                "Export and share when you're ready",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/10">
                    <Zap className="h-3 w-3 text-blue-400" />
                  </div>

                  <span className="text-sm text-slate-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button className="group mt-9 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
              Try AI Generator

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
              >
                {/* Hover Glow */}
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-blue-500/10 bg-blue-500/[0.04] p-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10">
              <Sparkles className="h-5 w-5 text-blue-400" />
            </div>

            <div>
              <p className="font-bold text-white">
                Ready to create your card?
              </p>

              <p className="text-sm text-slate-500">
                Start with a template or generate one with AI.
              </p>
            </div>
          </div>

          <button className="group flex items-center gap-2 font-bold text-blue-400 transition hover:text-blue-300">
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Features;