"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { ENROLMENT_CONDITIONS } from "@/lib/terms";

export default function AcceptTermsPage() {
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAccept = async () => {
    if (!agreed) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/accept-terms", { method: "POST" });
      if (res.status === 401) {
        window.location.href = "/login";
        return;
      }
      if (!res.ok) throw new Error("failed");
      window.location.href = "/auth/role-redirect";
    } catch {
      setLoading(false);
      setError("We could not record your acceptance. Please try again.");
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-20"
      style={{ backgroundColor: "var(--paper)" }}
    >
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link href="/" aria-label="Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="MRCPI-OBGYN Unlocked" className="h-16 w-auto mx-auto mb-6" />
          </Link>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: "rgba(21,176,151,0.08)", color: "var(--teal)" }}
          >
            <ShieldCheck size={26} />
          </div>
          <h1 className="font-serif font-semibold text-2xl" style={{ color: "var(--navy)" }}>
            Enrolment Conditions
          </h1>
          <p className="text-sm mt-2" style={{ color: "rgba(26,26,26,0.55)" }}>
            Please review and accept the conditions below to finish your registration.
          </p>
        </div>

        <div
          className="rounded-2xl border bg-white p-8 shadow-sm space-y-5"
          style={{ borderColor: "rgba(15,76,92,0.15)" }}
        >
          {error && (
            <div
              className="flex items-start gap-2.5 rounded-lg px-4 py-3 text-sm"
              style={{
                backgroundColor: "rgba(200,50,50,0.06)",
                color: "rgba(160,30,30,0.9)",
                border: "1px solid rgba(200,50,50,0.15)",
              }}
            >
              <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
              {error}
            </div>
          )}

          <ul className="space-y-3">
            {ENROLMENT_CONDITIONS.map((c) => (
              <li key={c.title} className="text-sm leading-relaxed" style={{ color: "rgba(26,26,26,0.7)" }}>
                <strong style={{ color: "var(--navy)" }}>{c.title}.</strong> {c.body}
              </li>
            ))}
          </ul>

          <label htmlFor="accept-agree" className="flex items-start gap-2.5 cursor-pointer">
            <input
              id="accept-agree"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer"
              style={{ accentColor: "var(--navy)" }}
            />
            <span className="text-sm leading-relaxed" style={{ color: "rgba(26,26,26,0.75)" }}>
              I have read and agree to the Enrolment Conditions above and the{" "}
              <Link href="/terms-of-use#enrolment" target="_blank" className="font-semibold underline" style={{ color: "var(--teal)" }}>
                Terms of Use
              </Link>.
            </span>
          </label>

          <button
            onClick={handleAccept}
            disabled={!agreed || loading}
            className="w-full py-3.5 rounded-lg font-semibold text-sm transition-all hover:opacity-90 disabled:opacity-60"
            style={{ backgroundColor: "var(--navy)", color: "white" }}
          >
            {loading ? "Saving…" : "Accept and Continue"}
          </button>

          <button
            onClick={handleSignOut}
            className="w-full text-center text-sm"
            style={{ color: "rgba(26,26,26,0.5)" }}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
