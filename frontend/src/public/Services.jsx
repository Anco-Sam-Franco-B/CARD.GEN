import React from "react";
import {
  Sparkles,
  Palette,
  WandSparkles,
  Download,
  Share2,
  LayoutTemplate,
  ArrowRight,
  Check,
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: WandSparkles,
      title: "AI Card Generation",
      description:
        "Generate professional card designs from a simple description using intelligent design assistance.",
      features: [
        "AI-assisted layouts",
        "Smart design suggestions",
        "Fast generation",
      ],
    },
    {
      icon: LayoutTemplate,
      title: "Professional Templates",
      description:
        "Start quickly with professionally designed templates for business, personal, events, and more.",
      features: [
        "Multiple categories",
        "Modern layouts",
        "Ready-to-use designs",
      ],
    },
    {
      icon: Palette,
      title: "Card Customization",
      description:
        "Personalize every important element of your card to match your identity and brand.",
      features: [
        "Colors & typography",
        "Images & logos",
        "Custom content",
      ],
    },
    {
      icon: Download,
      title: "Export & Download",
      description:
        "Turn your finished design into a high-quality file that is ready to use anywhere.",
      features: [
        "High-quality export",
        "Multiple formats",
        "Print-ready designs",
      ],
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description:
        "Share your digital cards with clients, colleagues, friends, or your audience instantly.",
      features: [
        "Shareable links",
        "Digital-friendly",
        "Quick distribution",
      ],
    },
    {
      icon: Sparkles,
      title: "Brand Identity",
      description:
        "Create consistent digital cards that communicate your personal or business identity.",
      features: [
        "Brand-focused designs",
        "Consistent styling",
        "Professional presentation",
      ],
    },
  ];

  return (
    <section id="services" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-500/5 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            What We Offer
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Everything you need to
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              create better cards.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            From AI-powered generation to customization and sharing,
            CARD.GEN provides everything you need to create professional
            digital cards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-blue-950/20"
              >
                {/* Hover Glow */}
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Icon */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Content */}
                <div className="relative mt-6">
                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-400">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3 text-sm text-slate-400"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                          <Check className="h-3 w-3 text-blue-400" />
                        </span>

                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Link */}
                  <button className="group/link mt-7 flex items-center gap-2 text-sm font-bold text-blue-400 transition hover:text-blue-300">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="relative mt-16 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-600/15 via-white/[0.03] to-cyan-500/10 p-8 backdrop-blur-xl sm:p-12">
          {/* Decorative Glow */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
            <div className="max-w-2xl">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <Sparkles className="h-5 w-5 text-blue-400" />

                <span className="text-sm font-semibold text-blue-400">
                  Ready to create?
                </span>
              </div>

              <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                Turn your idea into a professional card.
              </h3>

              <p className="mt-3 text-slate-400">
                Choose a template or let CARD.GEN help you create something
                completely unique.
              </p>
            </div>

            <button className="group flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-xl shadow-blue-600/20 transition hover:bg-blue-500">
              Start Creating
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;