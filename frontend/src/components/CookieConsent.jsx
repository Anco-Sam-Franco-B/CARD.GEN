import React, { useEffect, useState } from "react";
import {
  Cookie,
  ShieldCheck,
  X,
  Check,
} from "lucide-react";

function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [preferences, setPreferences] = useState({
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem("cardgen-cookie-consent");

    if (!consent) {
      setVisible(true);
    }
  }, []);

  const saveConsent = (status) => {
    const consentData = {
      status,
      preferences,
      timestamp: new Date().toISOString(),
    };

    localStorage.setItem(
      "cardgen-cookie-consent",
      JSON.stringify(consentData)
    );

    setVisible(false);
  };

  const acceptAll = () => {
    saveConsent("accepted");
  };

  const rejectAll = () => {
    saveConsent("rejected");
  };

  const savePreferences = () => {
    saveConsent("custom");
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] px-4 pb-4 sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* Main Dialog */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/95 shadow-2xl shadow-black/50 backdrop-blur-2xl">

          {/* Top Glow */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-40 w-40 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative p-5 sm:p-6">

            {/* Header */}
            <div className="flex items-start gap-4">

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 sm:flex">
                <Cookie className="h-5 w-5 text-blue-400" />
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-white">
                    We value your privacy
                  </h2>

                  <button
                    type="button"
                    onClick={rejectAll}
                    className="rounded-lg p-1.5 text-slate-500 transition hover:bg-white/5 hover:text-white"
                    aria-label="Close cookie dialog"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  CARD.GEN uses cookies to keep the platform secure,
                  remember your preferences, improve your experience,
                  and understand how our website is used.
                </p>

                <button
                  type="button"
                  onClick={() => setShowSettings(!showSettings)}
                  className="mt-2 text-xs font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  {showSettings
                    ? "Hide cookie settings"
                    : "Customize cookies"}
                </button>
              </div>
            </div>

            {/* Settings */}
            {showSettings && (
              <div className="mt-5 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">

                {/* Necessary */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Necessary cookies
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Required for authentication, security, and basic
                        functionality.
                      </p>
                    </div>

                    <div className="flex h-6 w-10 shrink-0 items-center justify-end rounded-full bg-blue-600 px-1">
                      <div className="h-4 w-4 rounded-full bg-white" />
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-blue-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Always active
                  </div>
                </div>

                {/* Analytics */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Analytics cookies
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Help us understand usage and improve CARD.GEN.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          analytics: !prev.analytics,
                        }))
                      }
                      className={`flex h-6 w-10 shrink-0 items-center rounded-full px-1 transition ${
                        preferences.analytics
                          ? "justify-end bg-blue-600"
                          : "justify-start bg-slate-700"
                      }`}
                    >
                      <div className="h-4 w-4 rounded-full bg-white shadow" />
                    </button>
                  </div>
                </div>

                {/* Marketing */}
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:col-span-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Marketing cookies
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Used to personalize content and measure marketing
                        campaigns.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setPreferences((prev) => ({
                          ...prev,
                          marketing: !prev.marketing,
                        }))
                      }
                      className={`flex h-6 w-10 shrink-0 items-center rounded-full px-1 transition ${
                        preferences.marketing
                          ? "justify-end bg-blue-600"
                          : "justify-start bg-slate-700"
                      }`}
                    >
                      <div className="h-4 w-4 rounded-full bg-white shadow" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="mt-5 flex flex-col-reverse gap-2 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-end">

              <button
                type="button"
                onClick={rejectAll}
                className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                Reject
              </button>

              {showSettings && (
                <button
                  type="button"
                  onClick={savePreferences}
                  className="flex items-center justify-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-5 py-2.5 text-sm font-semibold text-blue-400 transition hover:bg-blue-500/20"
                >
                  <Check className="h-4 w-4" />
                  Save Preferences
                </button>
              )}

              <button
                type="button"
                onClick={acceptAll}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Accept All
              </button>
            </div>

            {/* Privacy Link */}
            <div className="mt-3 text-right">
              <a
                href="/privacy"
                className="text-[11px] text-slate-600 transition hover:text-slate-400"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;