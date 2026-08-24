import React from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  MessageSquare,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 -z-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-cyan-500/5 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <MessageSquare className="h-4 w-4" />
            Get In Touch
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Let's talk about
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              your next card.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Have a question, feedback, or need help creating your card?
            Send us a message and we'll get back to you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact Information */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-600/15 via-white/[0.03] to-slate-950 p-8 backdrop-blur-xl sm:p-10">
            {/* Decorative Circle */}
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-blue-500/10" />

            <div className="relative">
              <Sparkles className="h-8 w-8 text-blue-400" />

              <h3 className="mt-6 text-2xl font-bold text-white">
                Contact CARD.GEN
              </h3>

              <p className="mt-3 leading-7 text-slate-400">
                We're here to help you get the most out of CARD.GEN. Reach
                out through any of the channels below.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Mail className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <a
                      href="mailto:hello@cardgen.com"
                      className="mt-1 block font-semibold text-white transition hover:text-blue-400"
                    >
                      hello@cardgen.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Phone className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <a
                      href="tel:+250780000000"
                      className="mt-1 block font-semibold text-white transition hover:text-blue-400"
                    >
                      +250 780 000 000
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="mt-1 font-semibold text-white">
                      Kigali, Rwanda
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                    <Clock className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Availability</p>
                    <p className="mt-1 font-semibold text-white">
                      Monday – Friday
                    </p>
                    <p className="text-sm text-slate-500">
                      8:00 AM – 5:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-10">
            <form className="space-y-6">
              {/* Name + Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  type="text"
                  placeholder="How can we help?"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows="6"
                  placeholder="Tell us how we can help..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition focus:border-blue-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-blue-500/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 hover:shadow-blue-500/30"
              >
                Send Message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center text-xs text-slate-600">
                We typically respond within 24 hours.
              </p>
            </form>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:flex-row">
          <div>
            <p className="font-bold text-white">
              Ready to create your card?
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Start designing your professional card today.
            </p>
          </div>

          <button className="group flex items-center gap-2 font-semibold text-blue-400 transition hover:text-blue-300">
            Create a Card
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;