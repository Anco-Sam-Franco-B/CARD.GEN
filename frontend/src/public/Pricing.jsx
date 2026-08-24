import React, { useState } from "react";
import {
  Check,
  Sparkles,
  Zap,
  Crown,
  Building2,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
} from "lucide-react";

function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: "Free",
      icon: Zap,
      description: "For individuals getting started with digital cards.",
      monthly: 0,
      annual: 0,
      button: "Get Started",
      popular: false,
      features: [
        "3 digital cards",
        "Basic templates",
        "Basic customization",
        "QR code generation",
        "Share card by link",
        "CARD.GEN branding",
      ],
    },
    {
      name: "Pro",
      icon: Crown,
      description: "For professionals who want a stronger digital identity.",
      monthly: 9,
      annual: 7,
      button: "Start Pro",
      popular: true,
      features: [
        "Unlimited digital cards",
        "Premium templates",
        "AI card generation",
        "Advanced customization",
        "Custom QR codes",
        "Remove CARD.GEN branding",
        "High-quality exports",
        "Analytics",
        "Priority support",
      ],
    },
    {
      name: "Business",
      icon: Building2,
      description: "For teams and organizations managing multiple cards.",
      monthly: 29,
      annual: 23,
      button: "Start Business",
      popular: false,
      features: [
        "Everything in Pro",
        "Team workspace",
        "Multiple team members",
        "Bulk card generation",
        "Team branding",
        "Advanced analytics",
        "Centralized management",
        "Priority support",
        "Business-ready controls",
      ],
    },
  ];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[150px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Simple Pricing
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Choose the plan that
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              fits your needs.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Start for free and upgrade when you need more powerful tools,
            customization, and collaboration.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur-xl">
            <button
              onClick={() => setAnnual(false)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                !annual
                  ? "bg-white/10 text-white shadow"
                  : "text-slate-500 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setAnnual(true)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                annual
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "text-slate-500 hover:text-white"
              }`}
            >
              Yearly

              <span className="rounded-md bg-green-500/10 px-2 py-0.5 text-[10px] font-bold text-green-400">
                SAVE 22%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">

          {plans.map((plan) => {
            const Icon = plan.icon;
            const price = annual ? plan.annual : plan.monthly;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-3xl border p-7 transition duration-300 ${
                  plan.popular
                    ? "border-blue-500/50 bg-blue-500/[0.06] shadow-2xl shadow-blue-950/30 lg:-translate-y-3"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                    <div className="flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-600 px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20">
                      <Sparkles className="h-3.5 w-3.5" />
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      plan.popular
                        ? "bg-blue-600 text-white"
                        : "bg-white/5 text-blue-400"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {plan.name}
                    </h3>

                    <p className="text-xs text-slate-600">
                      {plan.name === "Free"
                        ? "Start creating"
                        : plan.name === "Pro"
                        ? "For professionals"
                        : "For growing teams"}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-6 min-h-[48px] text-sm leading-6 text-slate-500">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-7 flex items-end gap-1">
                  <span className="text-5xl font-black tracking-tight text-white">
                    ${price}
                  </span>

                  {price > 0 && (
                    <span className="mb-2 text-sm text-slate-600">
                      /month
                    </span>
                  )}
                </div>

                {annual && price > 0 && (
                  <p className="mt-2 text-xs text-green-400">
                    Billed annually
                  </p>
                )}

                {/* CTA */}
                <button
                  className={`group mt-7 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
                    plan.popular
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500"
                      : "border border-white/10 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  {plan.button}

                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Divider */}
                <div className="my-7 h-px bg-white/10" />

                {/* Features */}
                <div className="flex-1">
                  <p className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-600">
                    What's included
                  </p>

                  <ul className="space-y-4">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-slate-400"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10">
                          <Check className="h-3 w-3 text-blue-400" />
                        </span>

                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Trust */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-xs text-slate-600">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-green-500" />
            Secure payments
          </span>

          <span className="hidden h-4 w-px bg-white/10 sm:block" />

          <span className="flex items-center gap-2">
            <Check className="h-4 w-4 text-blue-400" />
            Cancel anytime
          </span>

          <span className="hidden h-4 w-px bg-white/10 sm:block" />

          <span className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-blue-400" />
            No hidden fees
          </span>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-gradient-to-r from-blue-600/[0.08] via-white/[0.02] to-cyan-500/[0.08] p-8 text-center sm:p-10">
          <Sparkles className="mx-auto h-6 w-6 text-blue-400" />

          <h3 className="mt-4 text-2xl font-black text-white">
            Not sure which plan is right for you?
          </h3>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Start with the Free plan. You can upgrade whenever you need more
            cards, advanced features, or team functionality.
          </p>

          <button className="group mt-6 inline-flex items-center gap-2 font-bold text-blue-400 transition hover:text-blue-300">
            Compare all features
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Pricing;