"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function FollowPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh w-full bg-black text-white px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-4xl h-40 animate-pulse rounded-3xl border border-neutral-800 bg-[#121212]" />
        </main>
      }
    >
      <FollowContent />
    </Suspense>
  );
}

function FollowContent() {
  const searchParams = useSearchParams();

  const initialUsername = (searchParams.get("username") || "ulokojude").trim();
  const initialTab =
    searchParams.get("tab") === "following" ? "following" : "followers";

  const [usernameInput, setUsernameInput] = useState(initialUsername);
  const [activeUsername, setActiveUsername] = useState(initialUsername);
  const [tab, setTab] = useState<"followers" | "following">(initialTab);
  const [users, setUsers] = useState<
    Array<{
      id: number;
      login: string;
      name?: string | null;
      avatar_url: string;
      html_url: string;
      type: string;
    }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Keep state in sync if the user navigates via Followers/Following links on a profile page
  useEffect(() => {
    const nextUser = (searchParams.get("username") || "ulokojude").trim();
    const nextTab =
      searchParams.get("tab") === "following" ? "following" : "followers";

    setUsernameInput(nextUser);
    setActiveUsername(nextUser);
    setTab(nextTab);
  }, [searchParams]);

  useEffect(() => {
    if (!activeUsername) return;
    let cancelled = false;

    async function loadNetwork() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `/api/github/${encodeURIComponent(activeUsername)}/network?tab=${tab}`
        );

        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? `GitHub user "${activeUsername}" was not found.`
              : `Failed to load ${tab} (${res.status}).`
          );
        }

        const data = await res.json();
        if (!cancelled) {
          setUsers(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setUsers([]);
          setError(
            err instanceof Error ? err.message : `Failed to load ${tab}.`
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadNetwork();
    return () => {
      cancelled = true;
    };
  }, [activeUsername, tab]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clean = usernameInput.trim();
    if (!clean) return;
    setActiveUsername(clean);
  }

  // Keep your existing JSX for the header, Followers/Following toggle,
  // form, error banner, and list/grid cards—just bind them to:
  // - usernameInput / handleSubmit
  // - tab ("followers" | "following")
  // - activeUsername
  // - users, loading, error
  return (
    <main className="min-h-dvh w-full bg-black text-white px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">@{activeUsername}</h1>
          <p className="text-sm text-neutral-400">
            GitHub {tab} in list view on mobile, grid view on desktop
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("followers")}
            className={`rounded-full px-4 py-1.5 text-sm ${
              tab === "followers"
                ? "bg-white text-black font-medium"
                : "bg-[#121212] text-neutral-300 border border-neutral-800"
            }`}
          >
            Followers
          </button>
          <button
            type="button"
            onClick={() => setTab("following")}
            className={`rounded-full px-4 py-1.5 text-sm ${
              tab === "following"
                ? "bg-white text-black font-medium"
                : "bg-[#121212] text-neutral-300 border border-neutral-800"
            }`}
          >
            Following
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            className="flex-1 rounded-xl border border-neutral-800 bg-[#121212] px-3.5 py-2 text-sm text-white"
            placeholder="GitHub username"
          />
          <button
            type="submit"
            className="rounded-xl border border-neutral-800 bg-[#121212] px-4 py-2 text-sm text-white hover:border-neutral-600"
          >
            Load
          </button>
        </form>

        {error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-sm text-neutral-400">Loading {tab}...</p>
        ) : users.length === 0 ? (
          <p className="text-sm text-neutral-500">
            No {tab} found for @{activeUsername}.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {users.map((user) => (
              <a
                key={user.id}
                href={`/${encodeURIComponent(user.login)}`}
                className="flex items-center gap-3 rounded-2xl border border-neutral-800 bg-[#121212] p-3.5 transition hover:border-neutral-600"
              >
                <img
                  src={user.avatar_url}
                  alt={`${user.login}'s avatar`}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {user.name || user.login}
                  </p>
                  <p className="truncate text-xs text-neutral-400">
                    @{user.login}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}