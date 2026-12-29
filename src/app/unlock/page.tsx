"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, LogOut, ShieldCheck, Unlock } from "lucide-react";
import { STUDIO_CONFIG } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

function UnlockPageContent() {
  const searchParams = useSearchParams();
  const {
    seriesList,
    viewerEmail,
    signInWithEmail,
    signOut,
    unlockedSeries,
    unlockedEpisodes,
    unlockSeries,
    unlockEpisode,
  } = useNovaLibrary();

  const initialSeries = searchParams.get("series") ?? seriesList[0].slug;
  const [emailInput, setEmailInput] = useState(viewerEmail ?? "");
  const [selectedSlug, setSelectedSlug] = useState(
    seriesList.some((s) => s.slug === initialSeries)
      ? initialSeries
      : seriesList[0].slug
  );

  const selectedSeries =
    seriesList.find((s) => s.slug === selectedSlug) ?? seriesList[0];

  const firstPaidEp = selectedSeries.freeEpisodeCount + 1;
  const initialEp = Number(searchParams.get("ep") ?? firstPaidEp) || firstPaidEp;
  const [selectedEp, setSelectedEp] = useState(initialEp);
  const [status, setStatus] = useState<string | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const paidEpisodes = selectedSeries.episodes.filter(
    (e) => e.status === "paid"
  );

  async function handlePurchase(
    plan: "season" | "episode",
    provider: "lemonsqueezy" | "paypal" = "lemonsqueezy"
  ) {
    const activeEmail = viewerEmail ?? emailInput.trim();
    if (activeEmail && !viewerEmail) {
      signInWithEmail(activeEmail);
    }

    setLoadingPlan(`${plan}-${provider}`);
    setStatus(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seriesSlug: selectedSeries.slug,
          seriesTitle: selectedSeries.title,
          episodeNumber: selectedEp,
          plan,
          provider,
          email: activeEmail || undefined,
        }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      setStatus(
        "Live payment keys aren't connected yet. Use 'Test unlock' below to preview instant account unlocking."
      );
    } catch {
      setStatus("Could not reach checkout right now.");
    } finally {
      setLoadingPlan(null);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
      {/* Exact Pluffy Minis Manage Purchases Breadcrumb & Heading */}
      <div className="text-xs text-white/55">
        <Link href="/account" className="underline hover:text-white">
          Account
        </Link>{" "}
        / Episode purchases
      </div>

      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
        Manage purchases
      </h1>

      {/* Pluffy Warm Availability Banner */}
      <div className="mt-5 rounded-2xl border border-[#d4b27a]/30 bg-[#d4b27a]/10 px-4 py-3 text-xs text-[#e2c693]">
        One-time passes active · PayPal, Apple Pay, Google Pay &amp; Card
        supported
      </div>

      {/* Card 1: Your purchases (Pluffy Minis exact layout) */}
      <section className="surface-card mt-5 rounded-2xl p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">Your purchases</h2>
            <p className="mt-1 text-xs text-white/60">
              {viewerEmail
                ? `Signed in as ${viewerEmail}. Your unlocked episodes stay synced to your account.`
                : "Sign in with the same email you use for Account."}
            </p>
          </div>
          {viewerEmail && (
            <button
              type="button"
              onClick={signOut}
              className="btn-secondary inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          )}
        </div>

        {!viewerEmail && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (emailInput.trim()) signInWithEmail(emailInput);
            }}
            className="mt-4 flex flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="you@example.com"
              className="surface-elevated flex-1 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-white/35 focus:border-[#e01b1b] focus:outline-none"
            />
            <button
              type="submit"
              className="btn-secondary inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold"
            >
              Sign in with Email
            </button>
          </form>
        )}

        {(unlockedSeries.length > 0 || unlockedEpisodes.length > 0) && (
          <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
            {unlockedSeries.map((slug) => {
              const s = seriesList.find((x) => x.slug === slug);
              if (!s) return null;
              return (
                <Link
                  key={slug}
                  href={`/watch/${s.slug}?ep=${s.freeEpisodeCount + 1}`}
                  className="surface-elevated flex items-center justify-between rounded-xl px-4 py-3 text-xs font-semibold hover:border-[#e01b1b]"
                >
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>
                      {s.title} — All {s.totalEpisodes} Episodes Unlocked
                    </span>
                  </span>
                  <span className="rect-accent-tag px-2 py-0.5 font-mono text-[10px]">
                    WATCH →
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Card 2: Episode purchases (Pluffy Minis exact layout + PayPal & Card) */}
      <section className="surface-card mt-5 rounded-2xl p-6">
        <h2 className="text-lg font-bold text-white">Episode purchases</h2>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-white/60">
              Choose a series
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => {
                const nextSlug = e.target.value;
                setSelectedSlug(nextSlug);
                const nextSeries = seriesList.find((s) => s.slug === nextSlug);
                if (nextSeries) {
                  setSelectedEp(nextSeries.freeEpisodeCount + 1);
                }
              }}
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-3 text-xs font-medium text-white focus:border-[#e01b1b] focus:outline-none"
            >
              {seriesList.map((s) => (
                <option
                  key={s.slug}
                  value={s.slug}
                  className="bg-[#141518] text-white"
                >
                  {s.title} ({s.totalEpisodes} episodes · Ep 1–
                  {s.freeEpisodeCount} free)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-white/60">
              Single episode option
            </label>
            <select
              value={selectedEp}
              onChange={(e) => setSelectedEp(Number(e.target.value))}
              disabled={paidEpisodes.length === 0}
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-3 text-xs font-medium text-white focus:border-[#e01b1b] focus:outline-none disabled:opacity-50"
            >
              {paidEpisodes.length === 0 ? (
                <option>All released episodes are free</option>
              ) : (
                paidEpisodes.map((ep) => (
                  <option
                    key={ep.number}
                    value={ep.number}
                    className="bg-[#141518] text-white"
                  >
                    Episode {ep.number}: {ep.title}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* Muted Lavender Info Pill (Exact Pluffy Manage Purchases note) */}
        <div className="mt-4 rounded-xl border border-[#8b76b9]/25 bg-[#8b76b9]/10 px-4 py-3 text-xs text-[#cec3e8]">
          One-time purchase. Your unlock stays on your account. No subscriptions
          or recurring payments.
        </div>

        {/* Primary Full Series Pass + PayPal Option */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={loadingPlan !== null}
            onClick={() => handlePurchase("season", "lemonsqueezy")}
            className="btn-primary flex flex-col items-center justify-center rounded-xl px-4 py-3.5 text-center disabled:opacity-60"
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-bold">
              <Unlock className="h-4 w-4" />
              <span>
                Full series pass — ${selectedSeries.seasonPriceUsd.toFixed(2)}
              </span>
            </span>
            <span className="mt-0.5 text-[11px] opacity-85">
              Unlocks Ep. {selectedSeries.freeEpisodeCount + 1}–
              {selectedSeries.totalEpisodes} (Card / Apple Pay / Google Pay)
            </span>
          </button>

          <button
            type="button"
            disabled={loadingPlan !== null}
            onClick={() => handlePurchase("season", "paypal")}
            className="btn-secondary flex flex-col items-center justify-center rounded-xl px-4 py-3.5 text-center disabled:opacity-60"
          >
            <span className="text-sm font-bold text-white">
              Pay with PayPal — ${selectedSeries.seasonPriceUsd.toFixed(2)}
            </span>
            <span className="mt-0.5 text-[11px] text-white/60">
              Unlocks all {selectedSeries.totalEpisodes} episodes via PayPal
            </span>
          </button>
        </div>

        <button
          type="button"
          disabled={loadingPlan !== null || paidEpisodes.length === 0}
          onClick={() => handlePurchase("episode", "lemonsqueezy")}
          className="btn-secondary mt-3 flex w-full items-center justify-center rounded-xl px-4 py-3 text-xs font-semibold disabled:opacity-50"
        >
          Or unlock Episode {selectedEp} only — $
          {selectedSeries.singleEpisodePriceUsd.toFixed(2)} (Card / PayPal /
          Apple Pay)
        </button>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs">
          <span className="text-white/55">Test unlock preview:</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                unlockEpisode(selectedSeries.slug, selectedEp);
                setStatus(`Test unlock active for Episode ${selectedEp}.`);
              }}
              className="btn-secondary rounded-lg px-3 py-1.5 text-[11px]"
            >
              Test single ep
            </button>
            <button
              type="button"
              onClick={() => {
                unlockSeries(selectedSeries.slug);
                setStatus(
                  `Test unlock active for all ${selectedSeries.totalEpisodes} episodes of ${selectedSeries.title}.`
                );
              }}
              className="btn-secondary rounded-lg px-3 py-1.5 text-[11px]"
            >
              Test full series
            </button>
          </div>
        </div>

        {status && (
          <p className="mt-3 rounded-xl border border-[#e01b1b]/40 bg-[#c10a0a]/20 px-3.5 py-2.5 text-xs text-white">
            {status}
          </p>
        )}

        <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/55">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p>
            Payment is processed on LemonSqueezy&apos;s hosted checkout (PayPal,
            Apple Pay, Google Pay &amp; Card). If purchased content cannot be
            accessed, contact{" "}
            <a
              href={`mailto:${STUDIO_CONFIG.supportEmail}`}
              className="underline hover:text-white"
            >
              purchase support
            </a>{" "}
            within 7 days to request a refund.
          </p>
        </div>
      </section>
    </div>
  );
}

export default function UnlockPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 pt-8 text-xs text-white/55">
          Loading purchases...
        </div>
      }
    >
      <UnlockPageContent />
    </Suspense>
  );
}
