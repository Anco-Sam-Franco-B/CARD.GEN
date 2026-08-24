import React, { useState } from "react";
import {
  ArrowRight,
  CreditCard,
  Sparkles,
  Eye,
  Plus,
} from "lucide-react";

function Cards() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Business", "Personal", "Event"];

  const cards = [
    {
      id: 1,
      category: "Business",
      title: "Executive",
      description: "Clean professional business identity.",
      gradient: "from-slate-900 via-blue-900 to-blue-600",
      accent: "blue",
      name: "Alex Morgan",
      role: "Creative Director",
      company: "NEXORA",
    },
    {
      id: 2,
      category: "Personal",
      title: "Minimal",
      description: "Simple and elegant personal profile.",
      gradient: "from-slate-950 via-slate-800 to-slate-600",
      accent: "slate",
      name: "Jordan Smith",
      role: "Software Engineer",
      company: "CARD.GEN",
    },
    {
      id: 3,
      category: "Event",
      title: "Conference",
      description: "Modern card design for special events.",
      gradient: "from-purple-950 via-blue-900 to-indigo-600",
      accent: "purple",
      name: "Tech Summit",
      role: "2026 Conference",
      company: "CARD.GEN",
    },
    {
      id: 4,
      category: "Business",
      title: "Modern",
      description: "Bold design for modern professionals.",
      gradient: "from-cyan-950 via-blue-900 to-cyan-600",
      accent: "cyan",
      name: "Sarah Williams",
      role: "Product Designer",
      company: "STUDIO X",
    },
    {
      id: 5,
      category: "Personal",
      title: "Elegant",
      description: "A refined design for your personal brand.",
      gradient: "from-zinc-950 via-zinc-800 to-neutral-600",
      accent: "white",
      name: "Michael Lee",
      role: "Photographer",
      company: "ML STUDIO",
    },
    {
      id: 6,
      category: "Event",
      title: "Celebration",
      description: "Create memorable cards for special moments.",
      gradient: "from-rose-950 via-purple-900 to-pink-600",
      accent: "pink",
      name: "Summer Gala",
      role: "August 2026",
      company: "CARD.GEN",
    },
  ];

  const filteredCards =
    activeCategory === "All"
      ? cards
      : cards.filter((card) => card.category === activeCategory);

  return (
    <section id="cards" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
              <CreditCard className="h-4 w-4" />
              Card Collection
            </div>

            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Explore our
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                card designs.
              </span>
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-400">
              Start with a professionally designed template and customize it
              to create a card that represents you.
            </p>
          </div>

          {/* Create Button */}
          <button className="group flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
            <Plus className="h-5 w-5" />
            Create Card
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Categories */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                  : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-950/30"
            >
              {/* Card Preview */}
              <div
                className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient} p-6`}
              >
                {/* Decorative Elements */}
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border border-white/10 transition duration-700 group-hover:scale-125" />

                <div className="absolute -bottom-20 -left-10 h-44 w-44 rounded-full border border-white/10" />

                <div className="relative flex h-full flex-col justify-between">
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-white/60">
                        Digital Card
                      </p>

                      <p className="mt-1 text-sm font-black tracking-tight text-white">
                        CARD.GEN
                      </p>
                    </div>

                    <CreditCard className="h-5 w-5 text-white/70" />
                  </div>

                  {/* Bottom */}
                  <div>
                    <p className="text-lg font-bold text-white">
                      {card.name}
                    </p>

                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-xs text-white/60">
                        {card.role}
                      </p>

                      <p className="text-[10px] font-bold text-white/50">
                        {card.company}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                  <button className="flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                    <Eye className="h-4 w-4" />
                    Preview
                  </button>
                </div>
              </div>

              {/* Card Info */}
              <div className="px-3 pb-2 pt-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-white">
                      {card.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {card.description}
                    </p>
                  </div>

                  <span className="rounded-lg bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-slate-400">
                    {card.category}
                  </span>
                </div>

                <button className="group/button mt-4 flex items-center gap-2 text-sm font-semibold text-blue-400 transition hover:text-blue-300">
                  Use Template
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/10 via-white/[0.03] to-cyan-500/10 p-8 text-center backdrop-blur-xl sm:p-12">
          <Sparkles className="mx-auto h-8 w-8 text-blue-400" />

          <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
            Don't see what you're looking for?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-slate-400">
            Create your own unique card from scratch and make it completely
            yours.
          </p>

          <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-slate-950 transition hover:bg-blue-50">
            Start Creating
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Cards;