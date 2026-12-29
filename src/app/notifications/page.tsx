"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Check } from "lucide-react";
import { useNovaLibrary } from "@/components/NovaProvider";

export default function NotificationsPage() {
  const { seriesList } = useNovaLibrary();
  const [markedRead, setMarkedRead] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#e01b1b]" />
          <h1 className="text-2xl font-extrabold text-white">
            Release notifications
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setMarkedRead(true)}
          className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
        >
          <Check className="h-3.5 w-3.5" />
          <span>{markedRead ? "All read" : "Mark all as read"}</span>
        </button>
      </div>

      <div className="mt-5 space-y-3">
        {seriesList.map((s) => (
          <Link
            key={s.slug}
            href={`/series/${s.slug}`}
            className="surface-card flex items-center justify-between rounded-2xl p-4 transition hover:border-white/25"
          >
            <div>
              <div className="flex items-center gap-2">
                {!markedRead && (
                  <span className="h-2 w-2 rounded-full bg-[#e01b1b]" />
                )}
                <p className="text-sm font-bold text-white">{s.title}</p>
              </div>
              <p className="mt-1 text-xs text-white/60">
                {s.totalEpisodes} episodes available · Episodes 1–
                {s.freeEpisodeCount} streaming free now.
              </p>
            </div>
            <span className="rect-accent-tag shrink-0 px-2.5 py-1 font-mono text-[10px] uppercase">
              WATCH
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
