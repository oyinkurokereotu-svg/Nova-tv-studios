"use client";

import Link from "next/link";
import { Heart, Play, Users } from "lucide-react";
import { STUDIO_CONFIG } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function ExplorePage() {
  const { seriesList } = useNovaLibrary();

  return (
    <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6">
      <div className="flex items-center gap-2">
        <Users className="h-4 w-4 text-[#e01b1b]" />
        <h1 className="text-2xl font-extrabold text-white">Characters</h1>
      </div>
      <p className="mt-1 text-xs text-white/55">
        Meet the cast across every {STUDIO_CONFIG.studioName} original series.
      </p>

      <div className="mt-6 space-y-8">
        {seriesList.map((series) => (
          <section key={series.slug}>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-white">
                  {series.title}
                </h2>
                <span className="rect-accent-tag px-2 py-0.5 font-mono text-[10px] uppercase">
                  {series.totalEpisodes} EPS
                </span>
              </div>
              <Link
                href={`/series/${series.slug}`}
                className="inline-flex items-center gap-1 font-mono text-xs uppercase text-[#ff9ea4] hover:underline"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Open series</span>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {series.characters.map((char) => (
                <div
                  key={char.name}
                  className="surface-card flex items-start gap-3.5 rounded-2xl p-4"
                >
                  <div className="rect-accent-tag flex h-11 w-11 shrink-0 items-center justify-center font-mono text-xs font-bold">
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
        ))}
      </div>

      {/* Likes & Support Independent Storytelling (Pluffy Minis Explore#support style) */}
      <section
        id="support"
        className="surface-card mt-12 rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ff9ea4]">
          <Heart className="h-4 w-4 fill-current text-[#e01b1b]" />
          <span>SUPPORT INDEPENDENT STORYTELLING</span>
        </div>
        <h2 className="mt-2 text-xl font-extrabold text-white">
          Support {STUDIO_CONFIG.studioName}
        </h2>
        <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-white/65 sm:text-sm">
          Follow {STUDIO_CONFIG.handle} on social media or unlock a series pass
          via PayPal, Apple Pay, Google Pay, or Card to directly support new
          episodes.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href="/unlock"
            className="btn-primary rounded-full px-5 py-2.5 text-xs font-bold"
          >
            Manage purchases &amp; passes →
          </Link>
          <a
            href={STUDIO_CONFIG.socials.tiktok}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary rounded-full px-4 py-2.5 text-xs font-semibold"
          >
            TikTok {STUDIO_CONFIG.handle} ↗
          </a>
          <a
            href={STUDIO_CONFIG.socials.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary rounded-full px-4 py-2.5 text-xs font-semibold"
          >
            Instagram ↗
          </a>
        </div>
      </section>
    </div>
  );
}
