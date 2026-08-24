import React, { useState } from "react";
import {
  Plus,
  Minus,
  Sparkles,
  HelpCircle,
  ArrowRight,
} from "lucide-react";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What is CARD.GEN?",
      answer:
        "CARD.GEN is a modern digital card creation platform that helps you create professional cards using customizable templates and AI-powered generation. You can personalize your card, add your information, generate QR codes, and share your finished card digitally.",
    },
    {
      question: "How does the AI card generator work?",
      answer:
        "Simply describe the card you want in natural language. For example, you can describe your profession, preferred style, colors, and information. CARD.GEN uses your description to generate a card design that you can preview and customize.",
    },
    {
      question: "Can I customize an AI-generated card?",
      answer:
        "Yes. AI generation is only the starting point. You can customize the generated design, including your name, title, colors, typography, contact information, images, links, QR codes, and other supported elements.",
    },
    {
      question: "Can I create a card without using AI?",
      answer:
        "Absolutely. You can start with one of the available templates and manually customize it. AI is an optional tool designed to make the creation process faster.",
    },
    {
      question: "Can I add a QR code to my card?",
      answer:
        "Yes. You can add QR codes that point to your digital card, website, portfolio, contact information, social profile, or another supported destination.",
    },
    {
      question: "Can I share my card digitally?",
      answer:
        "Yes. Your digital card can be shared using a card link, QR code, or supported sharing options. This makes it easy to send your professional information without exchanging physical cards.",
    },
    {
      question: "Can I download or print my card?",
      answer:
        "Yes, depending on your plan and the available export options. Supported high-quality exports can be used for digital sharing and physical printing.",
    },
    {
      question: "Is there a free plan?",
      answer:
        "Yes. CARD.GEN can offer a Free plan for users who want to create a limited number of cards and explore the core features before upgrading to a paid plan.",
    },
    {
      question: "Can I cancel my subscription?",
      answer:
        "Yes. Paid subscriptions can be cancelled according to the subscription terms. Your access remains available for the applicable billing period, and you can continue using supported features until the subscription ends.",
    },
    {
      question: "Is my information secure?",
      answer:
        "CARD.GEN is designed with security in mind. Account information and card data should be protected using appropriate authentication, authorization, encryption, secure API practices, and other modern security measures.",
    },
    {
      question: "Can businesses create cards for their entire team?",
      answer:
        "Yes. The Business plan can support team-based card management, centralized branding, multiple team members, and bulk card creation for organizations.",
    },
    {
      question: "Do I need design experience?",
      answer:
        "No. CARD.GEN is designed to make professional card creation accessible to everyone. You can start with a template or describe what you want and let AI assist with the initial design.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[450px] w-[750px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-5xl px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 backdrop-blur-xl">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Questions?
            <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              We've got answers.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-400">
            Everything you need to know about creating, customizing, and
            sharing cards with CARD.GEN.
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-14 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-blue-500/30 bg-blue-500/[0.04]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-white/5 text-slate-500"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-bold sm:text-base ${
                        isOpen ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-white/10 px-6 pb-6 pt-5 pl-[4.5rem] sm:px-7 sm:pl-[5.25rem]">
                      <p className="max-w-3xl text-sm leading-7 text-slate-400">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-12 overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-600/[0.08] via-white/[0.02] to-cyan-500/[0.08] p-8 text-center backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10">
              <Sparkles className="h-5 w-5 text-blue-400" />
            </div>

            <h3 className="mt-4 text-2xl font-black text-white">
              Still have questions?
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Our team is here to help you get the most out of CARD.GEN.
            </p>

            <button className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">
              Contact Support

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;