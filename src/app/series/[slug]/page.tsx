"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Play, Plus, Unlock, Users } from "lucide-react";
import { getSeriesBySlug } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function SeriesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const {
    seriesList,
    isInWatchlist,
    toggleWatchlist,
    hasAccess,
    unlockedSeries,
  } = useNovaLibrary();

  const series =
    seriesList.find((s) => s.slug === slug) ?? getSeriesBySlug(slug);

  if (!series) {
    notFound();
  }

  const saved = isInWatchlist(series.slug);
  const fullUnlocked = unlockedSeries.includes(series.slug);

  return (
    <div className="mx-auto max-w-4xl px-4 pt-4 sm:px-6">
      {/* Series Header Card */}
      <section className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${series.posterGradient} opacity-95`}
        />

        <div className="relative z-10 grid items-center gap-6 md:grid-cols-[180px_1fr]">
          <div
            className={`mx-auto aspect-[2/3] w-40 overflow-hidden rounded-[0.9rem] border border-white/15 bg-gradient-to-b ${series.posterGradient} p-3 shadow-xl md:w-full`}
          >
            <div className="flex h-full flex-col justify-between">
              <span className="rect-accent-tag w-fit px-2 py-0.5 font-mono text-[9px] font-medium uppercase">
                {series.totalEpisodes} EPS
              </span>
              <p className="text-base font-extrabold uppercase leading-tight text-white">
                {series.title}
              </p>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-white/75">
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-[#e01b1b] align-middle" />
              {series.status} · NOVATV ORIGINAL
            </p>

            <h1 className="mt-2 text-3xl font-black uppercase tracking-wide text-white sm:text-4xl">
              {series.title}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="rect-accent-tag inline-block px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                {series.totalEpisodes} EPISODES · EP 1–{series.freeEpisodeCount}{" "}
                FREE
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                {series.genre}
              </span>
            </div>

            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-white/75 sm:text-sm">
              {series.synopsis}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link
                href={`/watch/${series.slug}?ep=1`}
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Start watching · EP01</span>
              </Link>

              {!fullUnlocked && (
                <Link
                  href={`/unlock?series=${series.slug}`}
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  <Unlock className="h-3.5 w-3.5 text-[#e01b1b]" />
                  <span>
                    Unlock Ep. {series.freeEpisodeCount + 1}–
                    {series.totalEpisodes} · ${series.seasonPriceUsd.toFixed(2)}
                  </span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => toggleWatchlist(series.slug)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold ${
                  saved
                    ? "border border-[#e01b1b] bg-[#c10a0a]/25 text-white"
                    : "btn-secondary"
                }`}
              >
                {saved ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>In Watchlist</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    <span>+ My Watchlist</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PLUFFY MINIS 6-COLUMN SQUARE EPISODES GRID + RECTANGULAR ACCENT BAR */}
      <section className="mx-auto mt-8 max-w-[600px]">
        <p className="font-mono text-[11px] leading-relaxed text-white/55">
          Free episodes (Ep. 1–{series.freeEpisodeCount}) are open to everyone.
          Paid episodes unlock with a ${series.singleEpisodePriceUsd.toFixed(2)}{" "}
          episode pass or ${series.seasonPriceUsd.toFixed(2)} full series pass
          (Card, Apple Pay, Google Pay, or PayPal).
        </p>

        <div className="mt-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Episodes</h2>
          <span className="font-mono text-xs uppercase tracking-wider text-white/55">
            {String(series.releasedEpisodes).padStart(2, "0")} /{" "}
            {String(series.totalEpisodes).padStart(2, "0")} RELEASED
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-4 gap-2 sm:grid-cols-6">
          {series.episodes.map((ep) => {
            const isFree = ep.status === "free";
            const isSoon = ep.status === "soon";
            const unlocked = hasAccess(series.slug, ep.number, isFree);

            return (
              <Link
                key={ep.number}
                href={isSoon ? "#" : `/watch/${series.slug}?ep=${ep.number}`}
                className={`group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-lg border bg-white/[0.03] p-2 text-center transition ${
                  isSoon
                    ? "pointer-events-none border-white/10 opacity-40"
                    : unlocked
                    ? "border-white/30 hover:border-[#e01b1b]"
                    : "border-white/15 hover:border-[#e01b1b]"
                }`}
              >
                <span className="text-base font-bold text-white">
                  {ep.number}
                </span>
                <span className="mt-0.5 line-clamp-1 px-1 text-[9px] text-white/55">
                  {ep.title}
                </span>

                {/* Bottom Rectangular Accent Strip under Episode Number/Title */}
                <span
                  className={`absolute inset-x-0 bottom-0 py-0.5 font-mono text-[8px] font-medium uppercase tracking-wider ${
                    isFree || unlocked
                      ? "bg-[#c10a0a] text-white"
                      : "bg-white/[0.07] text-white/45"
                  }`}
                >
                  {isSoon ? "SOON" : isFree ? "FREE" : unlocked ? "OPEN" : "PASS"}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Characters List for This Series */}
      {series.characters && series.characters.length > 0 && (
        <section className="mx-auto mt-10 max-w-[600px] border-t border-white/10 pt-7">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#e01b1b]" />
            <h2 className="text-base font-bold text-white">
              Meet the characters
            </h2>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {series.characters.map((char) => (
              <div
                key={char.name}
                className="surface-card flex items-start gap-3 rounded-2xl p-4"
              >
                <div className="rect-accent-tag flex h-10 w-10 shrink-0 items-center justify-center font-mono text-xs font-bold">
                  {char.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{char.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#ff9ea4]">
                    {char.role}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/60">
                    {char.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
