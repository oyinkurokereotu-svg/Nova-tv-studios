"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, PlusCircle, Tv } from "lucide-react";
import { buildEpisodes, type DramaSeries } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function AdminStudioUploaderPage() {
  const { seriesList, addOrUpdateSeries } = useNovaLibrary();

  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("ROMANCE · DRAMA");
  const [tagline, setTagline] = useState("");
  const [synopsis, setSynopsis] = useState("");
  const [totalEpisodes, setTotalEpisodes] = useState<number>(20);
  const [freeEpisodeCount, setFreeEpisodeCount] = useState<number>(5);
  const [seasonPriceUsd, setSeasonPriceUsd] = useState<number>(4.99);
  const [singleEpisodePriceUsd, setSingleEpisodePriceUsd] =
    useState<number>(0.99);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);

  function handleSaveSeries(e: React.FormEvent) {
    e.preventDefault();
    const slug =
      title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || `series-${Date.now()}`;

    const safeTotal = Math.max(2, Math.min(100, totalEpisodes));
    const safeFree = Math.max(1, Math.min(safeTotal - 1, freeEpisodeCount));

    const newSeries: DramaSeries = {
      slug,
      title: title.trim(),
      tagline:
        tagline.trim() ||
        `Watch Episodes 1–${safeFree} free. Unlock all ${safeTotal} episodes instantly.`,
      synopsis:
        synopsis.trim() ||
        `An original ${safeTotal}-episode 9:16 vertical short drama from Nova TV Studios.`,
      genre: genre.trim().toUpperCase(),
      categories: ["Drama", "Romance"],
      year: 2026,
      rating: 9.2,
      status: "NEW RELEASE",
      totalEpisodes: safeTotal,
      releasedEpisodes: safeTotal,
      freeEpisodeCount: safeFree,
      singleEpisodePriceUsd,
      seasonPriceUsd,
      posterGradient: "from-[#1a2c35] via-[#15202b] to-[#0f1720]",
      characters: [],
      episodes: buildEpisodes(safeTotal, safeTotal, safeFree),
    };

    addOrUpdateSeries(newSeries);
    setSavedSlug(slug);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
        CREATOR STUDIO MANAGER
      </p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Create or Configure a Series
      </h1>
      <p className="mt-1 text-xs text-muted">
        Set any episode count per series—10 episodes, 12 episodes, 20 episodes,
        or 50+ episodes—along with how many opening episodes are free and your
        pass price.
      </p>

      <form
        onSubmit={handleSaveSeries}
        className="surface-card mt-5 space-y-4 rounded-2xl p-5 sm:p-6"
      >
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-muted">Series Title</label>
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Midnight Heir"
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs text-muted">Genre</label>
            <input
              required
              type="text"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="ROMANCE · DRAMA"
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        {/* Quick Preset Pills + Custom Number Inputs for Episode Count */}
        <div>
          <label className="block text-xs text-muted">
            Total Episodes for This Series (choose preset or type any number)
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {[10, 12, 15, 20, 30, 40].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTotalEpisodes(preset)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                  totalEpisodes === preset ? "btn-primary" : "btn-secondary"
                }`}
              >
                {preset} Eps
              </button>
            ))}
            <input
              type="number"
              min={2}
              max={100}
              value={totalEpisodes}
              onChange={(e) => setTotalEpisodes(Number(e.target.value) || 10)}
              className="surface-elevated w-24 rounded-xl px-3 py-1.5 text-center font-mono text-xs focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-3">
          <div>
            <label className="block text-xs text-muted">
              Free Preview Episodes (Ep. 1 to N)
            </label>
            <input
              type="number"
              min={1}
              max={Math.max(1, totalEpisodes - 1)}
              value={freeEpisodeCount}
              onChange={(e) => setFreeEpisodeCount(Number(e.target.value) || 5)}
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 font-mono text-xs focus:border-[var(--accent)] focus:outline-none"
            />
            <span className="mt-1 block text-[11px] text-muted">
              Locked: Ep. {freeEpisodeCount + 1}–{totalEpisodes}
            </span>
          </div>

          <div>
            <label className="block text-xs text-muted">
              Full Series Pass ($ USD)
            </label>
            <input
              type="number"
              step="0.01"
              min={0.99}
              value={seasonPriceUsd}
              onChange={(e) =>
                setSeasonPriceUsd(Number(e.target.value) || 4.99)
              }
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 font-mono text-xs focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-muted">
              Single Episode ($ USD)
            </label>
            <input
              type="number"
              step="0.01"
              min={0.5}
              value={singleEpisodePriceUsd}
              onChange={(e) =>
                setSingleEpisodePriceUsd(Number(e.target.value) || 0.99)
              }
              className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 font-mono text-xs focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-muted">
            Hook Tagline (shown in the centered homepage hero)
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            placeholder="One short sentence that hooks viewers right away..."
            className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs text-muted">Synopsis</label>
          <textarea
            rows={2}
            value={synopsis}
            onChange={(e) => setSynopsis(e.target.value)}
            placeholder="Series story summary..."
            className="surface-elevated mt-1.5 w-full rounded-xl px-3.5 py-2.5 text-xs focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold"
        >
          <PlusCircle className="h-4 w-4" />
          <span>
            Publish {totalEpisodes}-Episode Series (Ep. 1–{freeEpisodeCount}{" "}
            Free)
          </span>
        </button>

        {savedSlug && (
          <div className="banner-soft flex items-center justify-between rounded-xl px-4 py-3 text-xs">
            <span className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>Series added with {totalEpisodes} episodes!</span>
            </span>
            <Link
              href={`/series/${savedSlug}`}
              className="font-mono text-xs font-bold text-accent underline"
            >
              OPEN SERIES →
            </Link>
          </div>
        )}
      </form>

      {/* Current Catalog Overview */}
      <section className="surface-card mt-6 rounded-2xl p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold">
          <Tv className="h-4 w-4 text-accent" />
          <span>Active Series &amp; Episode Counts</span>
        </h2>
        <div className="mt-3 space-y-2">
          {seriesList.map((s) => (
            <Link
              key={s.slug}
              href={`/series/${s.slug}`}
              className="surface-elevated flex items-center justify-between rounded-xl px-4 py-2.5 text-xs hover:border-[var(--accent)]"
            >
              <span className="font-semibold">{s.title}</span>
              <span className="font-mono text-[11px] text-muted">
                {s.totalEpisodes} Eps (Ep 1–{s.freeEpisodeCount} Free · $
                {s.seasonPriceUsd.toFixed(2)} Pass)
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
