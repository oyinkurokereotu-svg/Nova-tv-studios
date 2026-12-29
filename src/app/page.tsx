"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Play, Plus, Search, Star, X } from "lucide-react";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function HomePage() {
  const {
    seriesList,
    isInWatchlist,
    toggleWatchlist,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  } = useNovaLibrary();

  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (seriesList.length <= 1) return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % seriesList.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [seriesList.length]);

  const activeHero = seriesList[heroIndex % seriesList.length] ?? seriesList[0];
  const heroSaved = isInWatchlist(activeHero.slug);

  const filteredSeries = seriesList.filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.genre.toLowerCase().includes(q) ||
      s.synopsis.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6">
      {/* TOP PART: CINEMATIC HERO BANNER (Clean — No nav links inside the banner) */}
      <section className="relative flex min-h-[390px] w-full items-end overflow-hidden rounded-3xl border border-white/10 sm:min-h-[430px]">
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeHero.posterGradient}`}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 72% 35%, rgba(224,27,27,0.34), transparent 52%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0d] via-[#0b0b0d]/45 to-black/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0b0d]/90 via-[#0b0b0d]/35 to-transparent" />

        <div className="relative z-10 w-full p-6 sm:p-9">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
              NOVA TV STUDIOS ORIGINAL
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2.5 text-xs text-white/75">
              <span className="inline-flex items-center gap-1 font-bold text-[#f5b52e]">
                <Star className="h-3.5 w-3.5 fill-current" />
                {activeHero.rating?.toFixed(1) ?? "9.3"}
              </span>
              <span>{activeHero.year ?? 2026}</span>
              <span>·</span>
              <span className="font-mono text-[11px] uppercase">
                {activeHero.genre}
              </span>
            </div>

            <h1 className="mt-2.5 text-3xl font-black uppercase tracking-wide text-white sm:text-5xl">
              {activeHero.title}
            </h1>

            {/* Rectangular Accent Tag Directly Under Title */}
            <div className="mt-3">
              <span className="rect-accent-tag inline-block px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider">
                {activeHero.totalEpisodes} EPISODES OUT NOW · EP 1–
                {activeHero.freeEpisodeCount} FREE
              </span>
            </div>

            <p className="mt-3.5 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              {activeHero.synopsis}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/series/${activeHero.slug}`}
                className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play Show</span>
              </Link>

              <button
                type="button"
                onClick={() => toggleWatchlist(activeHero.slug)}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                  heroSaved
                    ? "border border-[#e01b1b] bg-[#c10a0a]/25 text-white"
                    : "btn-secondary"
                }`}
              >
                {heroSaved ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>In Watchlist</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" />
                    <span>My Watchlist</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-2">
            {seriesList.map((s, idx) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => setHeroIndex(idx)}
                aria-label={`Select ${s.title}`}
                className={`h-1 rounded-full transition-all ${
                  idx === heroIndex ? "w-8 bg-white" : "w-4 bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Inline Search Bar (toggled from Search pill in Pluffy nav) */}
      {searchOpen && (
        <div className="surface-card mt-5 flex items-center gap-2.5 rounded-2xl px-4 py-3">
          <Search className="h-4 w-4 text-white/55" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search series..."
            className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSearchOpen(false);
            }}
            className="text-white/55 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* BOTTOM PART: PLUFFY MINIS "BROWSE SERIES" LAYOUT */}
      <section className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Browse series
          </h2>
          <Link
            href="/explore"
            className="font-mono text-xs uppercase tracking-wider text-white/55 hover:text-white"
          >
            Explore →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {filteredSeries.map((series) => {
            const saved = isInWatchlist(series.slug);
            return (
              <div key={series.slug} className="flex flex-col">
                <Link
                  href={`/series/${series.slug}`}
                  className="group relative aspect-[2/3] w-full overflow-hidden rounded-[0.9rem] border border-white/10 transition hover:border-white/30"
                >
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-b ${series.posterGradient} p-3`}
                  >
                    <span className="rect-accent-tag w-fit px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider">
                      {series.totalEpisodes} EPISODES OUT NOW
                    </span>

                    <div className="my-auto flex h-11 w-11 items-center justify-center self-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                      <Play className="h-4 w-4 fill-current pl-0.5" />
                    </div>

                    <div className="text-center">
                      {series.koreanSubLabel && (
                        <p className="text-xs text-white/50">
                          {series.koreanSubLabel}
                        </p>
                      )}
                      <p className="mt-0.5 text-sm font-extrabold uppercase tracking-wide text-white">
                        {series.title}
                      </p>
                    </div>
                  </div>
                </Link>

                <div className="mt-2.5 flex flex-1 flex-col justify-between">
                  <div>
                    <Link
                      href={`/series/${series.slug}`}
                      className="line-clamp-1 text-sm font-bold text-white hover:underline sm:text-base"
                    >
                      {series.title}
                    </Link>

                    <div className="mt-1.5">
                      <span className="rect-accent-tag inline-block px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                        EP 1–{series.freeEpisodeCount} FREE · $
                        {series.seasonPriceUsd.toFixed(2)} PASS
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-1 font-mono text-[11px] uppercase tracking-wider text-white/55">
                      {series.genre}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWatchlist(series.slug)}
                    className={`mt-3 w-full rounded-full py-2 text-xs font-bold transition ${
                      saved
                        ? "border border-[#e01b1b] bg-[#c10a0a]/25 text-white"
                        : "btn-secondary"
                    }`}
                  >
                    {saved ? "✓ In Watchlist" : "+ My Watchlist"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
