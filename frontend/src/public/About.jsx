import React from "react";
import {
  Sparkles,
  Palette,
  Zap,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

function About() {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered",
      description:
        "Generate professional card designs quickly with intelligent design assistance.",
    },
    {
      icon: Palette,
      title: "Fully Customizable",
      description:
        "Personalize colors, typography, layouts, images, and content to match your brand.",
    },
    {
      icon: Zap,
      title: "Fast & Simple",
      description:
        "Create polished cards in seconds without needing advanced design experience.",
    },
    {
      icon: ShieldCheck,
      title: "Secure",
      description:
        "Your card data and personal information are protected with modern security practices.",
    },
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            About CARD.GEN
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Design cards
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              without the complexity.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            CARD.GEN is a modern digital card generation platform designed
            to make professional card creation faster, easier, and more
            accessible.
          </p>
        </div>

        {/* Main About Card */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* About Content */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-500">
              Our Mission
            </span>

            <h3 className="mt-4 text-3xl font-bold text-white">
              Turning ideas into professional digital cards.
            </h3>

            <p className="mt-5 leading-7 text-slate-400">
              Creating a professional card should not require hours of
              designing, complicated software, or advanced technical skills.
              CARD.GEN brings the essential design tools into one simple
              platform.
            </p>

            <p className="mt-4 leading-7 text-slate-400">
              Whether you are creating a business card, personal profile,
              event card, or digital identity, CARD.GEN gives you the tools
              to create something that looks professional and represents
              you effectively.
            </p>

            <button className="group mt-8 flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300">
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Stats / Visual */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/20 via-slate-900/50 to-slate-950 p-8 backdrop-blur-xl sm:p-10">
            {/* Decorative circles */}
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-blue-500/10" />
            <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-blue-500/10" />

            <div className="relative">
              <p className="text-sm font-medium text-blue-400">
                Why CARD.GEN?
              </p>

              <h3 className="mt-3 text-3xl font-bold text-white">
                Everything you need to create your identity.
              </h3>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">AI</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Assisted design
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">∞</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Design possibilities
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">1</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Simple platform
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-3xl font-black text-white">24/7</p>
                  <p className="mt-1 text-sm text-slate-400">
                    Available online
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-white/[0.05]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <h4 className="mt-5 font-bold text-white">
                  {feature.title}
                </h4>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;