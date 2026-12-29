"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  ListVideo,
  Lock,
  Maximize2,
  Play,
  Repeat,
  Share2,
  ShieldCheck,
  Unlock,
  X,
} from "lucide-react";
import type { DramaSeries } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

interface VerticalDramaPlayerProps {
  series: DramaSeries;
  initialEpisodeNumber: number;
}

export function VerticalDramaPlayer({
  series,
  initialEpisodeNumber,
}: VerticalDramaPlayerProps) {
  const {
    hasAccess,
    unlockEpisode,
    unlockSeries,
    recordHistory,
    viewerEmail,
  } = useNovaLibrary();

  const safeInitial = Math.min(
    Math.max(1, initialEpisodeNumber),
    series.episodes.length
  );

  const [activeEpNum, setActiveEpNum] = useState<number>(safeInitial);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const [email, setEmail] = useState(viewerEmail ?? "");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState(false);

  const activeEpisode =
    series.episodes.find((ep) => ep.number === activeEpNum) ??
    series.episodes[0];

  const isFree = activeEpisode.status === "free";
  const isUnlocked = hasAccess(series.slug, activeEpisode.number, isFree);
  const isLocked = !isUnlocked;
  const hasNext = activeEpisode.number < series.releasedEpisodes;
  const bunnyLibraryId = process.env.NEXT_PUBLIC_BUNNY_LIBRARY_ID;

  useEffect(() => {
    recordHistory(series.slug, activeEpNum);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series.slug, activeEpNum]);

  async function handleCheckout(
    plan: "episode" | "season",
    provider: "lemonsqueezy" | "paypal" = "lemonsqueezy"
  ) {
    setLoadingPlan(`${plan}-${provider}`);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          seriesSlug: series.slug,
          seriesTitle: series.title,
          episodeNumber: activeEpisode.number,
          plan,
          provider,
          email: email.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      if (data.demoMode) {
        setStatusMessage(
          "LemonSqueezy keys aren't connected yet. Tap 'Test Unlock' below to preview playback."
        );
      } else {
        setStatusMessage(data.error ?? "Unable to open checkout right now.");
      }
    } catch {
      setStatusMessage("Network error starting checkout.");
    } finally {
      setLoadingPlan(null);
    }
  }

  function handleShare() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2000);
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#060608] px-2 py-3 text-[#f5f5f7] sm:px-4">
      <div className="mb-2.5 flex w-full max-w-[400px] items-center justify-between gap-2">
        <Link
          href={`/series/${series.slug}`}
          className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Episodes</span>
        </Link>

        <div className="flex min-w-0 items-center gap-2">
          <span className="badge-soft rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase">
            EP{String(activeEpisode.number).padStart(2, "0")}
          </span>
          <span className="truncate text-xs font-bold">{series.title}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (document.documentElement.requestFullscreen) {
              document.documentElement.requestFullscreen().catch(() => {});
            }
          }}
          aria-label="Fullscreen"
          className="btn-secondary flex h-8 w-8 items-center justify-center rounded-full"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="relative aspect-[9/16] w-full max-w-[400px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[#111923] shadow-2xl">
        {!isLocked ? (
          <>
            {activeEpisode.bunnyVideoId && bunnyLibraryId ? (
              <iframe
                src={`https://iframe.mediadelivery.net/embed/${bunnyLibraryId}/${activeEpisode.bunnyVideoId}?autoplay=true&preload=true&responsive=true`}
                loading="lazy"
                className="h-full w-full border-0"
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                title={`${series.title} Episode ${activeEpisode.number}`}
              />
            ) : activeEpisode.videoUrl ? (
              <video
                key={activeEpisode.videoUrl}
                src={activeEpisode.videoUrl}
                controls
                playsInline
                autoPlay
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-b ${series.posterGradient} p-5`}
              >
                <div className="flex items-center justify-between pr-12">
                  <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80">
                    {activeEpisode.duration} · 9:16
                  </span>
                </div>

                <div className="my-auto pr-12 text-left">
                  <div className="btn-primary mb-3 flex h-12 w-12 items-center justify-center rounded-full">
                    <Play className="h-5 w-5 fill-current pl-0.5" />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                    EPISODE {String(activeEpisode.number).padStart(2, "0")}
                  </p>
                  <h1 className="mt-1 text-2xl font-extrabold leading-tight">
                    {activeEpisode.title}
                  </h1>
                  <p className="mt-2 text-xs leading-relaxed text-[#b4c3d1]">
                    Attach your Bunny.net video ID in{" "}
                    <code className="rounded bg-black/35 px-1 py-0.5 text-[11px]">
                      src/data/series.ts
                    </code>{" "}
                    to stream your real 9:16 episode here.
                  </p>

                  {activeEpisode.cliffhangerNote && (
                    <div className="banner-soft mt-4 rounded-xl p-3 text-xs">
                      {activeEpisode.cliffhangerNote}
                    </div>
                  )}
                </div>

                <div className="pr-12">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-2/5 rounded-full bg-[var(--accent)]" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#8fa3b8]">
                    <span>0:32 / {activeEpisode.duration}</span>
                    <span>HD</span>
                  </div>
                </div>
              </div>
            )}

            <div className="absolute bottom-16 right-2.5 z-20 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex flex-col items-center gap-1"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur hover:border-[var(--accent)]">
                  <ListVideo className="h-4 w-4" />
                </span>
                <span className="font-mono text-[9px] uppercase text-white/75">
                  EPS
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAutoplay((v) => !v)}
                className="flex flex-col items-center gap-1"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur ${
                    autoplay
                      ? "border-[var(--accent-border)] bg-[var(--accent-soft)] text-accent"
                      : "border-white/10 bg-black/45 text-white/50"
                  }`}
                >
                  <Repeat className="h-4 w-4" />
                </span>
                <span className="font-mono text-[9px] uppercase text-white/75">
                  {autoplay ? "AUTO ON" : "AUTO"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="flex flex-col items-center gap-1"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur hover:border-[var(--accent)]">
                  <Share2 className="h-4 w-4" />
                </span>
                <span className="font-mono text-[9px] uppercase text-white/75">
                  {shareToast ? "COPIED" : "SHARE"}
                </span>
              </button>

              {hasNext && (
                <button
                  type="button"
                  onClick={() => setActiveEpNum(activeEpisode.number + 1)}
                  className="flex flex-col items-center gap-1"
                >
                  <span className="btn-primary flex h-10 w-10 items-center justify-center rounded-full">
                    <ChevronRight className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[9px] uppercase text-white/85">
                    NEXT
                  </span>
                </button>
              )}
            </div>
          </>
        ) : (
          /* K-DRAMA DARK CINEMA PAYWALL OVERLAY */
          <div className="relative flex h-full w-full flex-col justify-between bg-[#0d0d12] p-5">
            <div className="flex items-center justify-between">
              <span className="badge-soft rounded-full px-2.5 py-1 font-mono text-[10px] uppercase">
                EP {String(activeEpisode.number).padStart(2, "0")} · LOCKED
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="btn-secondary rounded-full px-3 py-1 font-mono text-[10px] uppercase"
              >
                Episodes
              </button>
            </div>

            <div className="my-auto text-center">
              <div className="badge-soft mx-auto flex h-12 w-12 items-center justify-center rounded-2xl">
                <Lock className="h-5 w-5" />
              </div>

              <h2 className="mt-3.5 text-xl font-extrabold">
                Unlock to continue watching
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8fa3b8]">
                One-time pass. Stays on your account—no recurring subscription.
              </p>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for receipt & instant access"
                className="mt-4 w-full rounded-xl border border-[var(--border)] bg-[#192431] px-3.5 py-2.5 text-xs text-white placeholder:text-[#6f8396] focus:border-[var(--accent)] focus:outline-none"
              />

              <button
                type="button"
                disabled={loadingPlan !== null}
                onClick={() => handleCheckout("season", "lemonsqueezy")}
                className="btn-primary mt-3 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold disabled:opacity-60"
              >
                <Unlock className="h-4 w-4" />
                <span>
                  {loadingPlan === "season-lemonsqueezy"
                    ? "Opening checkout..."
                    : `Full Series (Ep. ${series.freeEpisodeCount + 1}–${series.totalEpisodes}) — $${series.seasonPriceUsd.toFixed(2)}`}
                </span>
              </button>

              <button
                type="button"
                disabled={loadingPlan !== null}
                onClick={() => handleCheckout("season", "paypal")}
                className="btn-secondary mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold disabled:opacity-60"
              >
                <span>
                  {loadingPlan === "season-paypal"
                    ? "Opening PayPal..."
                    : `Pay with PayPal — $${series.seasonPriceUsd.toFixed(2)}`}
                </span>
              </button>

              <button
                type="button"
                disabled={loadingPlan !== null}
                onClick={() => handleCheckout("episode", "lemonsqueezy")}
                className="btn-secondary mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold disabled:opacity-60"
              >
                <span>
                  {loadingPlan === "episode-lemonsqueezy"
                    ? "Opening checkout..."
                    : `Episode ${activeEpisode.number} Only — $${series.singleEpisodePriceUsd.toFixed(2)}`}
                </span>
              </button>

              <div className="mt-3 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => unlockEpisode(series.slug, activeEpisode.number)}
                  className="rounded-lg border border-[var(--border)] bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-[#8fa3b8] hover:text-white"
                >
                  Test Ep. Unlock
                </button>
                <button
                  type="button"
                  onClick={() => unlockSeries(series.slug)}
                  className="rounded-lg border border-[var(--border)] bg-white/[0.03] px-2.5 py-1.5 text-[10px] text-[#8fa3b8] hover:text-white"
                >
                  Test Series Pass
                </button>
              </div>

              <Link
                href={`/unlock?series=${series.slug}&ep=${activeEpisode.number}`}
                className="mt-3 inline-block font-mono text-[10px] uppercase tracking-wider text-accent hover:underline"
              >
                Manage passes →
              </Link>

              {statusMessage && (
                <p className="mt-2 rounded-xl bg-white/[0.05] p-2 text-[11px] text-white/80">
                  {statusMessage}
                </p>
              )}
            </div>

            <div className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-[#8fa3b8]">
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span>PAYPAL · APPLE PAY · GOOGLE PAY · CARD</span>
            </div>
          </div>
        )}

        {drawerOpen && (
          <div className="absolute inset-x-0 bottom-0 z-30 max-h-[70%] overflow-y-auto rounded-t-3xl border-t border-[var(--border)] bg-[#141d28]/95 p-4 backdrop-blur-xl">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Episodes</p>
                <p className="font-mono text-[10px] uppercase text-[#8fa3b8]">
                  {series.releasedEpisodes} / {series.totalEpisodes} RELEASED
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-white/10 p-1.5 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {series.episodes.map((ep) => {
                const free = ep.status === "free";
                const soon = ep.status === "soon";
                const access = hasAccess(series.slug, ep.number, free);
                const isCurrent = ep.number === activeEpisode.number;

                return (
                  <button
                    key={ep.number}
                    type="button"
                    disabled={soon}
                    onClick={() => {
                      setActiveEpNum(ep.number);
                      setDrawerOpen(false);
                    }}
                    className={`flex flex-col items-center rounded-xl border p-2.5 text-center transition ${
                      isCurrent
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : soon
                        ? "border-white/5 bg-white/[0.02] text-white/30"
                        : "border-white/10 bg-white/[0.04] hover:border-white/25"
                    }`}
                  >
                    <span className="text-sm font-bold">
                      {String(ep.number).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 font-mono text-[8px] uppercase text-[#8fa3b8]">
                      {soon ? "SOON" : free ? "FREE" : access ? "OPEN" : "PASS"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
