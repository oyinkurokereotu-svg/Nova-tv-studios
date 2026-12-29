"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { SERIES_CATALOG, type DramaSeries } from "@/data/series";

interface HistoryEntry {
  slug: string;
  ep: number;
  updatedAt: number;
}

interface NovaLibraryContextValue {
  theme: "night" | "day";
  toggleTheme: () => void;
  seriesList: DramaSeries[];
  addOrUpdateSeries: (series: DramaSeries) => void;
  viewerEmail: string | null;
  signInWithEmail: (email: string) => void;
  signOut: () => void;
  watchlist: string[];
  toggleWatchlist: (slug: string) => void;
  isInWatchlist: (slug: string) => boolean;
  history: HistoryEntry[];
  recordHistory: (slug: string, ep: number) => void;
  unlockedSeries: string[];
  unlockedEpisodes: string[];
  unlockSeries: (slug: string) => void;
  unlockEpisode: (slug: string, ep: number) => void;
  hasAccess: (slug: string, ep: number, isFree: boolean) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const NovaLibraryContext = createContext<NovaLibraryContextValue | null>(null);

export function NovaProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"night" | "day">("night");
  const [seriesList, setSeriesList] = useState<DramaSeries[]>(SERIES_CATALOG);
  const [viewerEmail, setViewerEmail] = useState<string | null>(null);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [unlockedSeries, setUnlockedSeries] = useState<string[]>([]);
  const [unlockedEpisodes, setUnlockedEpisodes] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("novatv_theme");
      if (savedTheme === "day") {
        setTheme("day");
        document.documentElement.classList.add("day-theme");
      }
      const customSeries = localStorage.getItem("novatv_custom_series");
      if (customSeries) {
        const parsed: DramaSeries[] = JSON.parse(customSeries);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = [...SERIES_CATALOG];
          for (const item of parsed) {
            const existingIdx = merged.findIndex((s) => s.slug === item.slug);
            if (existingIdx >= 0) merged[existingIdx] = item;
            else merged.unshift(item);
          }
          setSeriesList(merged);
        }
      }
      const savedEmail = localStorage.getItem("novatv_viewer_email");
      if (savedEmail) setViewerEmail(savedEmail);
      const wl = localStorage.getItem("novatv_watchlist");
      if (wl) setWatchlist(JSON.parse(wl));
      const hist = localStorage.getItem("novatv_history");
      if (hist) setHistory(JSON.parse(hist));
      const us = localStorage.getItem("novatv_unlocked_series");
      if (us) setUnlockedSeries(JSON.parse(us));
      const ue = localStorage.getItem("novatv_unlocked_episodes");
      if (ue) setUnlockedEpisodes(JSON.parse(ue));
    } catch {}
  }, []);

  function addOrUpdateSeries(newSeries: DramaSeries) {
    setSeriesList((prev) => {
      const idx = prev.findIndex((s) => s.slug === newSeries.slug);
      const next =
        idx >= 0
          ? prev.map((s, i) => (i === idx ? newSeries : s))
          : [newSeries, ...prev];
      try {
        localStorage.setItem("novatv_custom_series", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function toggleTheme() {
    setTheme((prev) => {
      const next = prev === "night" ? "day" : "night";
      document.documentElement.classList.toggle("day-theme", next === "day");
      try {
        localStorage.setItem("novatv_theme", next);
      } catch {}
      return next;
    });
  }

  function signInWithEmail(email: string) {
    const clean = email.trim().toLowerCase();
    if (!clean) return;
    setViewerEmail(clean);
    try {
      localStorage.setItem("novatv_viewer_email", clean);
    } catch {}
  }

  function signOut() {
    setViewerEmail(null);
    try {
      localStorage.removeItem("novatv_viewer_email");
    } catch {}
  }

  function toggleWatchlist(slug: string) {
    setWatchlist((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [slug, ...prev];
      try {
        localStorage.setItem("novatv_watchlist", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function isInWatchlist(slug: string) {
    return watchlist.includes(slug);
  }

  function recordHistory(slug: string, ep: number) {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.slug !== slug);
      const next = [{ slug, ep, updatedAt: Date.now() }, ...filtered].slice(0, 20);
      try {
        localStorage.setItem("novatv_history", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function unlockSeries(slug: string) {
    setUnlockedSeries((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        localStorage.setItem("novatv_unlocked_series", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function unlockEpisode(slug: string, ep: number) {
    const key = `${slug}:${ep}`;
    setUnlockedEpisodes((prev) => {
      if (prev.includes(key)) return prev;
      const next = [...prev, key];
      try {
        localStorage.setItem("novatv_unlocked_episodes", JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  function hasAccess(slug: string, ep: number, isFree: boolean) {
    if (isFree) return true;
    if (unlockedSeries.includes(slug)) return true;
    return unlockedEpisodes.includes(`${slug}:${ep}`);
  }

  return (
    <NovaLibraryContext.Provider
      value={{
        theme,
        toggleTheme,
        seriesList,
        addOrUpdateSeries,
        viewerEmail,
        signInWithEmail,
        signOut,
        watchlist,
        toggleWatchlist,
        isInWatchlist,
        history,
        recordHistory,
        unlockedSeries,
        unlockedEpisodes,
        unlockSeries,
        unlockEpisode,
        hasAccess,
        searchOpen,
        setSearchOpen,
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </NovaLibraryContext.Provider>
  );
}

export function useNovaLibrary() {
  const ctx = useContext(NovaLibraryContext);
  if (!ctx) {
    throw new Error("useNovaLibrary must be used within NovaProvider");
  }
  return ctx;
}
