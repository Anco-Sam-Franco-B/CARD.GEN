import React from "react";
import {
  Users,
  CreditCard,
  LayoutTemplate,
  Star,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Statistics() {
  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Creators",
      description: "Professionals using CARD.GEN",
    },
    {
      icon: CreditCard,
      value: "25K+",
      label: "Cards Created",
      description: "Digital cards generated",
    },
    {
      icon: LayoutTemplate,
      value: "100+",
      label: "Templates",
      description: "Ready-to-use designs",
    },
    {
      icon: Star,
      value: "4.9/5",
      label: "User Rating",
      description: "Average customer rating",
    },
  ];

  return (
    <section className="relative border-y border-white/10 bg-white/[0.02] py-12">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-40 w-[600px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Trust Header */}
        <div className="mb-10 flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <ShieldCheck className="h-5 w-5 text-blue-400" />

              <span className="text-sm font-semibold text-blue-400">
                Trusted by creators
              </span>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Thousands of professionals are already creating with CARD.GEN.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Sparkles className="h-4 w-4 text-blue-400" />
            Built for modern professionals
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group bg-slate-950/80 p-6 text-center transition duration-300 hover:bg-white/[0.04] sm:p-8"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                <p className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>

                <p className="mt-1 font-semibold text-slate-300">
                  {stat.label}
                </p>

                <p className="mt-1 text-xs text-slate-600">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            Secure Platform
          </span>

          <span className="hidden h-4 w-px bg-white/10 sm:block" />

          <span className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-blue-500" />
            Professional Designs
          </span>

          <span className="hidden h-4 w-px bg-white/10 sm:block" />

          <span className="flex items-center gap-2">
            <Star className="h-4 w-4 fill-blue-400 text-blue-400" />
            Highly Rated
          </span>
        </div>
      </div>
    </section>
  );
}

export default Statistics;