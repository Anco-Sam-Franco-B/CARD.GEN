import React, { useState } from "react";
import {
  Sparkles,
  WandSparkles,
  Send,
  RefreshCw,
  Copy,
  Check,
  UserRound,
  Mail,
  Phone,
  Globe,
  QrCode,
  Palette,
  ArrowRight,
  Zap,
} from "lucide-react";

function AIGeneratorDemo() {
  const [prompt, setPrompt] = useState(
    "Create a modern professional business card for a software developer."
  );

  const [generated, setGenerated] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setGenerated(false);

    setTimeout(() => {
      setGenerated(true);
    }, 800);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <section
      id="ai-generator"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <WandSparkles className="h-4 w-4" />
            AI Card Generator
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Describe it.
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}
              Generate it.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Tell CARD.GEN what you want and let AI turn your idea into a
            professional digital card.
          </p>
        </div>

        {/* Generator */}
        <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] shadow-2xl shadow-black/20 backdrop-blur-xl">
          {/* Window Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400/70" />
              <div className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <div className="h-3 w-3 rounded-full bg-green-400/70" />
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-blue-400" />
              CARD.GEN AI
            </div>

            <div className="w-14" />
          </div>

          <div className="grid lg:grid-cols-2">
            {/* AI Prompt */}
            <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-white">
                    Describe your card
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    Tell AI what you want to create.
                  </p>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10">
                  <WandSparkles className="h-4 w-4 text-blue-400" />
                </div>
              </div>

              {/* Prompt Box */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4 transition focus-within:border-blue-500/40 focus-within:ring-2 focus-within:ring-blue-500/10">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={7}
                  placeholder="Describe the card you want..."
                  className="w-full resize-none bg-transparent text-sm leading-6 text-white outline-none placeholder:text-slate-600"
                />

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-slate-600">
                    {prompt.length}/500
                  </span>

                  <button
                    onClick={handleGenerate}
                    className="group flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
                  >
                    <Sparkles className="h-4 w-4" />
                    Generate
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Suggestions */}
              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Try an example
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Minimal business card",
                    "Creative designer",
                    "Tech startup",
                    "Personal portfolio",
                  ].map((example) => (
                    <button
                      key={example}
                      onClick={() => setPrompt(example)}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Info */}
              <div className="mt-7 flex items-start gap-3 rounded-xl border border-blue-500/10 bg-blue-500/5 p-4">
                <Zap className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />

                <p className="text-xs leading-5 text-slate-500">
                  Be specific about your profession, style, colors, and
                  information to get a better result.
                </p>
              </div>
            </div>

            {/* Preview */}
            <div className="relative min-h-[550px] overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950/20 to-slate-950 p-6 sm:p-8">
              {/* Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px]" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-white">
                      Generated Preview
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Your AI-generated card
                    </p>
                  </div>

                  <button
                    onClick={handleCopy}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 transition hover:bg-white/10 hover:text-white"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                {/* Card Preview */}
                <div className="flex min-h-[430px] items-center justify-center">
                  {!generated ? (
                    <div className="text-center">
                      <RefreshCw className="mx-auto h-8 w-8 animate-spin text-blue-400" />

                      <p className="mt-4 text-sm font-semibold text-white">
                        Generating your card...
                      </p>

                      <p className="mt-1 text-xs text-slate-600">
                        AI is creating your design
                      </p>
                    </div>
                  ) : (
                    <div className="group relative w-full max-w-[390px]">
                      {/* Glow */}
                      <div className="absolute -inset-5 rounded-[35px] bg-blue-600/20 blur-3xl transition duration-500 group-hover:bg-blue-600/30" />

                      {/* Card */}
                      <div className="relative overflow-hidden rounded-[28px] border border-white/20 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-950 p-7 shadow-2xl shadow-blue-950/70">
                        {/* Decorative */}
                        <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full border border-white/10" />

                        <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-400/10 blur-2xl" />

                        <div className="relative">
                          {/* Top */}
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-[9px] uppercase tracking-[0.3em] text-blue-200">
                                Digital Identity
                              </p>

                              <h3 className="mt-2 text-2xl font-black text-white">
                                CARD.GEN
                              </h3>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur">
                              <Sparkles className="h-5 w-5 text-white" />
                            </div>
                          </div>

                          {/* Profile */}
                          <div className="mt-20 flex items-center gap-4">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                              <UserRound className="h-7 w-7 text-white" />
                            </div>

                            <div>
                              <h4 className="text-lg font-bold text-white">
                                Alex Morgan
                              </h4>

                              <p className="text-sm text-blue-200">
                                Software Developer
                              </p>
                            </div>
                          </div>

                          {/* Contact */}
                          <div className="mt-8 space-y-2.5">
                            <div className="flex items-center gap-3 text-xs text-blue-100">
                              <Mail className="h-3.5 w-3.5" />
                              alex@example.com
                            </div>

                            <div className="flex items-center gap-3 text-xs text-blue-100">
                              <Phone className="h-3.5 w-3.5" />
                              +250 780 000 000
                            </div>

                            <div className="flex items-center gap-3 text-xs text-blue-100">
                              <Globe className="h-3.5 w-3.5" />
                              alexmorgan.dev
                            </div>
                          </div>

                          {/* Bottom */}
                          <div className="mt-8 flex items-end justify-between border-t border-white/10 pt-5">
                            <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-blue-200">
                              <Palette className="h-3 w-3" />
                              AI Generated
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white">
                              <QrCode className="h-8 w-8 text-slate-950" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Preview Actions */}
                {generated && (
                  <div className="relative flex justify-center gap-3">
                    <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
                      Customize
                    </button>

                    <button className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-blue-500">
                      Use This Design
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Process */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              number: "01",
              title: "Describe",
              text: "Tell AI what kind of card you want.",
            },
            {
              number: "02",
              title: "Generate",
              text: "CARD.GEN creates a professional design.",
            },
            {
              number: "03",
              title: "Customize",
              text: "Make final changes and share your card.",
            },
          ].map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            >
              <span className="text-sm font-black text-blue-500">
                {step.number}
              </span>

              <h3 className="mt-3 font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AIGeneratorDemo;