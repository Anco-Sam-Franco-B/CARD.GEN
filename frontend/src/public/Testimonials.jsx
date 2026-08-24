import React from "react";
import { Quote, Star, Sparkles } from "lucide-react";

function Testimonials() {
  const testimonials = [
    {
      name: "Alex Morgan",
      role: "Creative Director",
      avatar: "AM",
      rating: 5,
      text: "CARD.GEN completely changed how I create professional cards. The interface is simple, the designs look premium, and I can create something great in minutes.",
    },
    {
      name: "Sarah Williams",
      role: "Product Designer",
      avatar: "SW",
      rating: 5,
      text: "I love how easy it is to customize everything. I don't need to open a complicated design application anymore just to create a professional digital card.",
    },
    {
      name: "Daniel Kim",
      role: "Entrepreneur",
      avatar: "DK",
      rating: 5,
      text: "The templates are excellent and the AI-assisted generation makes the whole process incredibly fast. CARD.GEN is now part of my everyday workflow.",
    },
  ];

  return (
    <section className="relative overflow-hidden py-24" id="testimonials">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[450px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Customer Stories
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Loved by people who
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              create with purpose.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            See why creators, professionals, and businesses choose CARD.GEN
            to build their digital identity.
          </p>
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.05] hover:shadow-2xl hover:shadow-blue-950/30"
            >
              {/* Quote Icon */}
              <div className="absolute right-6 top-6 opacity-10 transition duration-500 group-hover:opacity-20">
                <Quote className="h-16 w-16 text-blue-400" />
              </div>

              {/* Stars */}
              <div className="relative flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, index) => (
                  <Star
                    key={index}
                    className="h-4 w-4 fill-blue-400 text-blue-400"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="relative mt-6 text-[15px] leading-7 text-slate-300">
                "{testimonial.text}"
              </blockquote>

              {/* User */}
              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-blue-500/20">
                  {testimonial.avatar}
                </div>

                <div>
                  <h3 className="font-bold text-white">
                    {testimonial.name}
                  </h3>

                  <p className="mt-0.5 text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>

              {/* Bottom Glow */}
              <div className="absolute -bottom-20 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />
            </article>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-14 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["AM", "SW", "DK", "JM", "LK"].map((avatar) => (
                <div
                  key={avatar}
                  className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-gradient-to-br from-blue-500 to-cyan-500 text-[10px] font-bold text-white"
                >
                  {avatar}
                </div>
              ))}
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                1,000+ creators
              </p>
              <p className="text-xs text-slate-500">
                already creating with CARD.GEN
              </p>
            </div>
          </div>

          <div className="hidden h-8 w-px bg-white/10 sm:block" />

          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-1 sm:justify-start">
              <span className="text-lg font-black text-white">4.9</span>

              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-4 w-4 fill-blue-400 text-blue-400"
                />
              ))}
            </div>

            <p className="text-xs text-slate-500">
              Average customer rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;