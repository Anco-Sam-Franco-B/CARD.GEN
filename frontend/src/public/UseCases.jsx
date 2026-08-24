import React from "react";
import {
  BriefcaseBusiness,
  UserRound,
  CalendarDays,
  Store,
  Users,
  GraduationCap,
  ArrowRight,
  Sparkles,
  Check,
} from "lucide-react";

function UseCases() {
  const useCases = [
    {
      icon: BriefcaseBusiness,
      title: "Business Professionals",
      description:
        "Create polished business cards that help you introduce yourself, your role, and your company professionally.",
      features: ["Business identity", "Contact information", "Professional branding"],
      accent: "from-blue-600/20 to-blue-950/20",
    },
    {
      icon: UserRound,
      title: "Personal Branding",
      description:
        "Build a digital identity that represents your skills, personality, portfolio, and professional presence.",
      features: ["Personal profile", "Portfolio links", "Social profiles"],
      accent: "from-cyan-600/20 to-cyan-950/20",
    },
    {
      icon: Store,
      title: "Small Businesses",
      description:
        "Give your business a professional digital presence with cards your customers can easily access and share.",
      features: ["Business details", "Location & contacts", "QR code"],
      accent: "from-indigo-600/20 to-indigo-950/20",
    },
    {
      icon: CalendarDays,
      title: "Events & Networking",
      description:
        "Create event-specific cards for conferences, meetups, networking sessions, and professional gatherings.",
      features: ["Event identity", "Speaker profiles", "Quick sharing"],
      accent: "from-violet-600/20 to-violet-950/20",
    },
    {
      icon: GraduationCap,
      title: "Students & Graduates",
      description:
        "Create a professional digital card to showcase education, skills, projects, and career information.",
      features: ["Education", "Skills & projects", "Career profile"],
      accent: "from-sky-600/20 to-sky-950/20",
    },
    {
      icon: Users,
      title: "Teams & Organizations",
      description:
        "Create consistent cards for employees, teams, organizations, and communities using a unified visual identity.",
      features: ["Team branding", "Employee profiles", "Consistent design"],
      accent: "from-blue-500/20 to-slate-950/20",
    },
  ];

  return (
    <section id="use-cases" className="relative overflow-hidden py-24">
      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Built For Everyone
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            One platform.
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Endless possibilities.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Whether you're building a career, growing a business, or attending
            an event, CARD.GEN helps you create the right card for the moment.
          </p>
        </div>

        {/* Use Case Grid */}
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;

            return (
              <article
                key={useCase.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-blue-950/20"
              >
                {/* Card Gradient */}
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${useCase.accent} opacity-0 transition duration-500 group-hover:opacity-100`}
                />

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">
                  {useCase.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  {useCase.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                  {useCase.features.map((feature) => (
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

                {/* Learn More */}
                <button className="group/link mt-7 flex items-center gap-2 text-sm font-bold text-blue-400 transition hover:text-blue-300">
                  Explore
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </button>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-white/[0.03] to-cyan-500/10 p-8 backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <p className="text-sm font-semibold text-blue-400">
                Your identity. Your card. Your way.
              </p>

              <h3 className="mt-2 text-2xl font-black text-white">
                What will you create with CARD.GEN?
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Start from a template or create something completely unique.
              </p>
            </div>

            <button className="group flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
              Create Your Card
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UseCases;