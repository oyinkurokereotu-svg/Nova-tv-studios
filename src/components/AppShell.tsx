"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Compass,
  Heart,
  Home,
  Moon,
  Play,
  Search,
  Sun,
  User,
  X,
} from "lucide-react";
import { STUDIO_CONFIG } from "@/data/series";
import { useNovaLibrary } from "@/components/NovaProvider";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    seriesList,
    watchlist,
    history,
    searchOpen,
    setSearchOpen,
  } = useNovaLibrary();

  const [libraryPopoverOpen, setLibraryPopoverOpen] = useState(false);
  const [libraryTab, setLibraryTab] = useState<"watchlist" | "history">(
    "watchlist"
  );

  const isWatchPage = pathname.startsWith("/watch/");
  const isHomePage = pathname === "/";

  function handleSearchToggle() {
    if (!isHomePage) {
      setSearchOpen(true);
      router.push("/");
    } else {
      setSearchOpen(!searchOpen);
    }
  }

  return (
    <div className="min-h-screen pb-24 md:pb-10">
      {/* PLUFFY MINIS UPPER HEADER: Brand Left + 5 Utility Icons Right + Floating Pill Nav (Home, Explore, Search, Account) */}
      {!isWatchPage && (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0b0d]/90 backdrop-blur-xl">
          <div className="mx-auto max-w-5xl px-4 pb-2.5 pt-3 sm:px-6">
            {/* Row 1: Nova TV Studios Wordmark + 5 Pluffy Utility Icon Buttons */}
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#e01b1b] text-white shadow-sm">
                  <Play className="h-3.5 w-3.5 fill-current pl-0.5" />
                </span>
                <span className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  {STUDIO_CONFIG.studioName}
                </span>
              </Link>

              {/* 5 Square-Rounded Utility Icons: Watchlist, Notifications, Account, Likes/Support, Theme */}
              <div className="relative flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => setLibraryPopoverOpen((v) => !v)}
                  aria-label="Watchlist and history"
                  title="Watchlist & history"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#141518] text-white/85 transition hover:border-[#e01b1b]"
                >
                  <Bookmark className="h-4 w-4" />
                </button>

                <Link
                  href="/notifications"
                  aria-label="Notifications"
                  title="Notifications"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#141518] text-white/85 transition hover:border-[#e01b1b]"
                >
                  <Bell className="h-4 w-4" />
                </Link>

                <Link
                  href="/account"
                  aria-label="Account"
                  title="Account"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#141518] text-white/85 transition hover:border-[#e01b1b]"
                >
                  <User className="h-4 w-4" />
                </Link>

                <Link
                  href="/explore#support"
                  aria-label="Likes and support"
                  title="Support & Likes"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#141518] text-white/85 transition hover:border-[#e01b1b]"
                >
                  <Heart className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Switch theme"
                  title="Switch Day/Night theme"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#141518] text-white/85 transition hover:border-[#e01b1b]"
                >
                  {theme === "night" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </button>

                {/* Watchlist / History Dropdown Popover */}
                {libraryPopoverOpen && (
                  <div className="surface-card absolute right-0 top-11 z-50 w-72 rounded-2xl p-3 shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => setLibraryTab("watchlist")}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            libraryTab === "watchlist"
                              ? "bg-[#e01b1b] text-white"
                              : "text-white/55"
                          }`}
                        >
                          Watchlist ({watchlist.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setLibraryTab("history")}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            libraryTab === "history"
                              ? "bg-[#e01b1b] text-white"
                              : "text-white/55"
                          }`}
                        >
                          History ({history.length})
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLibraryPopoverOpen(false)}
                        className="text-white/55 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 max-h-56 space-y-1.5 overflow-y-auto">
                      {libraryTab === "watchlist" ? (
                        watchlist.length === 0 ? (
                          <p className="py-4 text-center text-xs text-white/50">
                            No saved series yet.
                          </p>
                        ) : (
                          watchlist.map((slug) => {
                            const s = seriesList.find((x) => x.slug === slug);
                            if (!s) return null;
                            return (
                              <Link
                                key={slug}
                                href={`/series/${s.slug}`}
                                onClick={() => setLibraryPopoverOpen(false)}
                                className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs hover:bg-white/10"
                              >
                                <span className="truncate font-semibold">
                                  {s.title}
                                </span>
                                <span className="font-mono text-[10px] text-[#e01b1b]">
                                  OPEN
                                </span>
                              </Link>
                            );
                          })
                        )
                      ) : history.length === 0 ? (
                        <p className="py-4 text-center text-xs text-white/50">
                          No watch history yet.
                        </p>
                      ) : (
                        history.map((item) => {
                          const s = seriesList.find(
                            (x) => x.slug === item.slug
                          );
                          if (!s) return null;
                          return (
                            <Link
                              key={item.slug}
                              href={`/watch/${s.slug}?ep=${item.ep}`}
                              onClick={() => setLibraryPopoverOpen(false)}
                              className="flex items-center justify-between rounded-xl bg-white/[0.04] px-3 py-2 text-xs hover:bg-white/10"
                            >
                              <span className="truncate font-semibold">
                                {s.title}
                              </span>
                              <span className="font-mono text-[10px] text-[#e01b1b]">
                                EP{String(item.ep).padStart(2, "0")}
                              </span>
                            </Link>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Row 2: Back Pill (on subpages) + Desktop Upper Pill Nav (Home, Explore, Search, Account) */}
            <div className="mt-2.5 flex items-center justify-between">
              <div>
                {!isHomePage && (
                  <button
                    type="button"
                    onClick={() => router.back()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141518] px-3.5 py-1 text-xs font-medium text-white/85 hover:border-[#e01b1b]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                )}
              </div>

              <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#141518] p-1 md:flex">
                <Link
                  href="/"
                  className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                    pathname === "/" && !searchOpen
                      ? "bg-[#e01b1b] text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/explore"
                  className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                    pathname === "/explore"
                      ? "bg-[#e01b1b] text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Explore
                </Link>
                <button
                  type="button"
                  onClick={handleSearchToggle}
                  className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                    searchOpen
                      ? "bg-[#e01b1b] text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Search
                </button>
                <Link
                  href="/account"
                  className={`rounded-full px-4 py-1 text-xs font-semibold transition ${
                    pathname === "/account" || pathname === "/unlock"
                      ? "bg-[#e01b1b] text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  Account
                </Link>
              </nav>
            </div>
          </div>
        </header>
      )}

      <main>{children}</main>

      {/* Clean Pluffy Minis Centered Monospace Footer */}
      {!isWatchPage && (
        <footer className="mt-16 border-t border-white/10 py-9 text-center">
          <div className="mx-auto max-w-5xl px-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
              © {new Date().getFullYear()} {STUDIO_CONFIG.studioName} ·{" "}
              {STUDIO_CONFIG.handle}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-5 font-mono text-[11px] uppercase tracking-wider text-white/55">
              <a
                href={STUDIO_CONFIG.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                TikTok
              </a>
              <a
                href={STUDIO_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a
                href={STUDIO_CONFIG.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                YouTube
              </a>
              <Link href="/unlock" className="hover:text-white">
                Manage purchases
              </Link>
            </div>
          </div>
        </footer>
      )}

      {/* Mobile Fixed Floating Bottom Dock: Home, Explore, Search, Account */}
      {!isWatchPage && (
        <nav className="fixed inset-x-4 bottom-3 z-50 md:hidden">
          <div className="surface-card mx-auto grid max-w-sm grid-cols-4 rounded-2xl p-1.5 shadow-2xl backdrop-blur-xl">
            <Link
              href="/"
              className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold ${
                pathname === "/" && !searchOpen
                  ? "bg-[#e01b1b] text-white"
                  : "text-white/55"
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
            <Link
              href="/explore"
              className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold ${
                pathname === "/explore"
                  ? "bg-[#e01b1b] text-white"
                  : "text-white/55"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span>Explore</span>
            </Link>
            <button
              type="button"
              onClick={handleSearchToggle}
              className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold ${
                searchOpen ? "bg-[#e01b1b] text-white" : "text-white/55"
              }`}
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </button>
            <Link
              href="/account"
              className={`flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold ${
                pathname === "/account" || pathname === "/unlock"
                  ? "bg-[#e01b1b] text-white"
                  : "text-white/55"
              }`}
            >
              <User className="h-4 w-4" />
              <span>Account</span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
