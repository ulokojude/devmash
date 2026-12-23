"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type FollowTab = "followers" | "following";

type GitHubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
  name?: string | null;
};

async function attachNames(users: GitHubUser[]): Promise<GitHubUser[]> {
  const concurrency = 6;
  const result = [...users];
  let index = 0;

  async function worker() {
    while (index < users.length) {
      const current = index++;
      const login = users[current].login;
      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(login)}`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
          }
        );
        if (res.ok) {
          const profile = await res.json();
          result[current] = {
            ...users[current],
            name: profile.name ?? null,
          };
        }
      } catch {
        // Keep original entry if profile lookup fails
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  return result;
}

export default function FollowPage() {
  const [username, setUsername] = useState("ulokojude");
  const [tab, setTab] = useState<FollowTab>("followers");
  const [users, setUsers] = useState<GitHubUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadFollowData() {
      setLoading(true);
      setError("");

      try {
        const cleanUser = username.trim() || "ulokojude";
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUser)}/${tab}?per_page=30`,
          {
            headers: {
              Accept: "application/vnd.github+json",
            },
          }
        );

        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? `GitHub user "${cleanUser}" was not found.`
              : `GitHub API error (${res.status}).`
          );
        }

        const data = (await res.json()) as GitHubUser[];
        const enriched = await attachNames(data);

        if (!cancelled) {
          setUsers(enriched);
        }
      } catch (err) {
        if (!cancelled) {
          setUsers([]);
          setError(
            err instanceof Error ? err.message : "Failed to load follow data."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadFollowData();
    return () => {
      cancelled = true;
    };
  }, [username, tab]);

  return (
    <main className="min-h-dvh w-full bg-black text-white px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header & Tab Switcher */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">@{username}</h1>
            <p className="text-xs text-neutral-500">
              GitHub {tab} in list view on mobile, grid view on desktop
            </p>
          </div>

          <div className="flex w-fit rounded-full border border-neutral-800 bg-[#121212] p-1">
            {(["followers", "following"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`rounded-full px-4 py-1.5 text-sm capitalize transition ${
                  tab === item
                    ? "bg-white font-medium text-black"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Username Switcher */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const nextUser = String(formData.get("username") || "").trim();
            if (nextUser) setUsername(nextUser);
          }}
          className="flex gap-2"
        >
          <input
            name="username"
            defaultValue={username}
            placeholder="Enter GitHub username (e.g. ulokojude)"
            className="w-full rounded-xl border border-neutral-800 bg-[#121212] px-4 py-2.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-neutral-500"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
          >
            Load
          </button>
        </form>

        {/* Error State */}
        {error && (
          <div className="rounded-xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-20 animate-pulse rounded-2xl border border-neutral-800 bg-[#121212]"
              />
            ))}
          </div>
        ) : users.length === 0 ? (
          <p className="py-12 text-center text-sm text-neutral-500">
            No {tab} found for @{username}.
          </p>
        ) : (
          /* List on mobile, grid on desktop */
          <div className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-4">
            {users.map((user) => (
              <div
                key={`${tab}-${user.id}`}
                className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-800 bg-[#121212] p-3.5 transition hover:border-neutral-600"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={user.avatar_url}
                    alt={`${user.login}'s avatar`}
                    loading="lazy"
                    className="h-11 w-11 shrink-0 rounded-full border border-neutral-800 object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">
                      {user.name || user.login}
                    </p>
                    <p className="text-xs text-neutral-500">@{user.login}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Link
                    href={`/${user.login}`}
                    className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1.5 text-xs font-medium text-neutral-200 transition hover:bg-neutral-800"
                  >
                    Profile
                  </Link>
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-black transition hover:bg-neutral-200"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
