import React from "react";
import {
  QrCode,
  Globe,
  Mail,
  Share2,
  Smartphone,
  Contact,
  Link,
  Download,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

function Integrations() {
  const integrations = [
    {
      icon: QrCode,
      name: "QR Codes",
      description:
        "Connect your card to a website, profile, contact details, or any custom destination.",
    },
    {
      icon: Globe,
      name: "Websites",
      description:
        "Add your portfolio, company website, landing page, or personal domain.",
    },
    {
      icon: Mail,
      name: "Email",
      description:
        "Let people contact you instantly through your preferred email address.",
    },
    {
      icon: Share2,
      name: "Social Profiles",
      description:
        "Connect your professional and social profiles directly from your card.",
    },
    {
      icon: Contact,
      name: "Digital Contacts",
      description:
        "Make your contact information easy to save and share with other people.",
    },
    {
      icon: Link,
      name: "Smart Links",
      description:
        "Bring multiple destinations together through one simple digital card.",
    },
    {
      icon: Smartphone,
      name: "Mobile Sharing",
      description:
        "Share your card instantly from your smartphone wherever you are.",
    },
    {
      icon: Download,
      name: "Export & Download",
      description:
        "Download your card for digital use, presentations, printing, and more.",
    },
  ];

  return (
    <section
      id="integrations"
      className="relative overflow-hidden py-24"
    >
      {/* Background */}
      <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-80 w-80 rounded-full bg-cyan-500/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <Sparkles className="h-4 w-4" />
            Integrations
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Connect your card to
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              everything that matters.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Bring your digital identity together in one place and make it
            easier for people to connect with you.
          </p>
        </div>

        {/* Integration Showcase */}
        <div className="mt-16 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left */}
          <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-blue-950/50 to-slate-950 p-8 sm:p-12 lg:border-b-0 lg:border-r">

            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]" />

            <div className="relative flex min-h-[420px] items-center justify-center">

              {/* Central Card */}
              <div className="relative w-full max-w-sm rounded-3xl border border-white/15 bg-slate-900/90 p-6 shadow-2xl shadow-blue-950/50 backdrop-blur-xl">

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Contact className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      Alex Morgan
                    </h3>

                    <p className="text-sm text-slate-500">
                      Software Developer
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-3">

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <Globe className="h-4 w-4 text-blue-400" />

                    <span className="text-xs text-slate-300">
                      alexmorgan.dev
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <Mail className="h-4 w-4 text-blue-400" />

                    <span className="text-xs text-slate-300">
                      alex@example.com
                    </span>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
                    <Share2 className="h-4 w-4 text-blue-400" />

                    <span className="text-xs text-slate-300">
                      Social profiles
                    </span>
                  </div>

                </div>

                {/* QR */}
                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Scan to connect
                    </p>

                    <p className="mt-1 text-[10px] text-slate-600">
                      Instant digital access
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white">
                    <QrCode className="h-9 w-9 text-slate-950" />
                  </div>
                </div>
              </div>

              {/* Floating Icons */}
              <div className="absolute left-0 top-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/90 text-blue-400 shadow-xl backdrop-blur-xl">
                <Globe className="h-5 w-5" />
              </div>

              <div className="absolute bottom-12 right-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/90 text-blue-400 shadow-xl backdrop-blur-xl">
                <QrCode className="h-5 w-5" />
              </div>

              <div className="absolute right-5 top-0 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-slate-900/90 text-blue-400 shadow-xl backdrop-blur-xl">
                <Share2 className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="p-8 sm:p-12">

            <div className="max-w-xl">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
                Everything connected
              </span>

              <h3 className="mt-4 text-3xl font-black text-white">
                Your digital identity, all in one card.
              </h3>

              <p className="mt-5 leading-7 text-slate-400">
                CARD.GEN lets you connect the information your audience needs
                without forcing them to search across different platforms.
              </p>
            </div>

            {/* Integration List */}
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {integrations.map((integration) => {
                const Icon = integration.icon;

                return (
                  <div
                    key={integration.name}
                    className="group rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition duration-300 hover:border-blue-500/30 hover:bg-blue-500/[0.04]"
                  >
                    <div className="flex items-start gap-3">

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition group-hover:bg-blue-600 group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {integration.name}
                        </h4>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          {integration.description}
                        </p>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-green-400" />

              <span className="text-sm text-slate-400">
                One card. Multiple ways to connect.
              </span>
            </div>

            <button className="group mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
              Explore Integrations

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <Globe className="mx-auto h-5 w-5 text-blue-400" />

            <p className="mt-3 text-lg font-black text-white">
              Any Website
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Connect your digital destinations
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <QrCode className="mx-auto h-5 w-5 text-blue-400" />

            <p className="mt-3 text-lg font-black text-white">
              Instant Access
            </p>

            <p className="mt-1 text-xs text-slate-600">
              QR-powered sharing
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center">
            <Share2 className="mx-auto h-5 w-5 text-blue-400" />

            <p className="mt-3 text-lg font-black text-white">
              Easy Sharing
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Share from anywhere
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Integrations;