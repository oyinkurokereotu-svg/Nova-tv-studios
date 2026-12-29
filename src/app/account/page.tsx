"use client";

import Link from "next/link";
import { Bookmark, Clock, KeyRound, Play, PlusCircle } from "lucide-react";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function AccountPage() {
  const { seriesList, viewerEmail, watchlist, history, unlockedSeries } =
    useNovaLibrary();

  return (
    <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
      <p className="font-mono text-[11px] uppercase tracking-widest text-white/55">
        ACCOUNT
      </p>
      <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
        {viewerEmail ? viewerEmail : "Guest viewer"}
      </h1>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="surface-card rounded-2xl p-4">
          <Bookmark className="h-4 w-4 text-[#e01b1b]" />
          <p className="mt-2 text-2xl font-extrabold text-white">
            {watchlist.length}
          </p>
          <p className="font-mono text-[10px] uppercase text-white/55">
            Saved series
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <Clock className="h-4 w-4 text-[#e01b1b]" />
          <p className="mt-2 text-2xl font-extrabold text-white">
            {history.length}
          </p>
          <p className="font-mono text-[10px] uppercase text-white/55">
            Series in history
          </p>
        </div>
        <div className="surface-card rounded-2xl p-4">
          <KeyRound className="h-4 w-4 text-[#e01b1b]" />
          <p className="mt-2 text-2xl font-extrabold text-white">
            {unlockedSeries.length}
          </p>
          <p className="font-mono text-[10px] uppercase text-white/55">
            Unlocked passes
          </p>
        </div>
      </div>

      {/* Pluffy Minis Episode Purchases Card -> Manage purchases */}
      <section className="surface-card mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-white">Episode purchases</h2>
          <p className="mt-1 text-xs text-white/60">
            Sign in, restore unlocked series, or purchase an episode or full
            series pass via PayPal or Card.
          </p>
        </div>
        <Link
          href="/unlock"
          className="btn-primary inline-flex shrink-0 items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
        >
          <span>Manage purchases →</span>
        </Link>
      </section>

      {/* Continue Watching */}
      <section className="surface-card mt-5 rounded-2xl p-5">
        <h2 className="text-base font-bold text-white">Continue watching</h2>
        {history.length === 0 ? (
          <p className="mt-2 text-xs text-white/55">
            Start watching any free episode to save your progress automatically.
          </p>
        ) : (
          <div className="mt-3 space-y-2">
            {history.map((item) => {
              const s = seriesList.find((x) => x.slug === item.slug);
              if (!s) return null;
              return (
                <Link
                  key={item.slug}
                  href={`/watch/${s.slug}?ep=${item.ep}`}
                  className="surface-elevated flex items-center justify-between rounded-xl px-4 py-3 text-xs hover:border-[#e01b1b]"
                >
                  <div>
                    <p className="font-bold text-white">{s.title}</p>
                    <p className="font-mono text-[10px] uppercase text-white/55">
                      Last watched: EP {String(item.ep).padStart(2, "0")}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#ff9ea4]">
                    <Play className="h-3 w-3 fill-current" />
                    RESUME
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Discreet Studio Creator Uploader Link (kept out of public banner) */}
      <section className="surface-card mt-5 flex items-center justify-between rounded-2xl p-4 text-xs">
        <span className="text-white/60">Studio Creator Tools</span>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 font-semibold text-[#ff9ea4] hover:underline"
        >
          <PlusCircle className="h-3.5 w-3.5" />
          <span>Upload / Configure Series →</span>
        </Link>
      </section>
    </div>
  );
}
