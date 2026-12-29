"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

type Tab = "followers" | "following";

type GitHubUser = {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
};

type ApiResponse = {
  followers?: GitHubUser[];
  following?: GitHubUser[];
  error?: string;
};

export default function FollowPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl p-6 text-white">Loading...</main>}>
      <FollowList />
    </Suspense>
  );
}

function FollowList() {
  const searchParams = useSearchParams();
  const username = searchParams.get("username")?.trim() ?? "";

  const [tab, setTab] = useState<Tab>("followers");
  const [users, setUsers] = useState<GitHubUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username) return;

    let cancelled = false;

    async function loadUsers() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `/api?username=${encodeURIComponent(username)}`
        );
        const data: ApiResponse = await response.json();

        if (!response.ok) {
          throw new Error(data.error || `Request failed (${response.status}).`);
        }

        if (!cancelled) {
          setUsers(data[tab] ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          setUsers([]);
          setError(err instanceof Error ? err.message : "Could not load users.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadUsers();
    return () => {
      cancelled = true;
    };
  }, [username, tab]);

  return (
    <main className="min-h-dvh bg-black px-4 py-8 text-white sm:px-6">
      <section className="mx-auto max-w-5xl space-y-6">
        <header>
          <h1 className="text-2xl font-bold">
            {username ? `@${username}` : "GitHub follows"}
          </h1>
          <p className="mt-1 text-sm text-neutral-400">
            Browse followers and following.
          </p>
        </header>

        <nav className="flex gap-2" aria-label="Follow list">
          {(["followers", "following"] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className={`rounded-full px-4 py-2 text-sm capitalize ${
                tab === item
                  ? "bg-white font-medium text-black"
                  : "border border-neutral-800 bg-neutral-900 text-neutral-300"
              }`}
            >
              {item}
            </button>
          ))}
        </nav>

        {!username ? (
          <p className="text-neutral-400">
            Add a username to the URL, like <code>/follow?username=vercel</code>.
          </p>
        ) : loading ? (
          <p className="text-neutral-400">Loading {tab}...</p>
        ) : error ? (
          <p role="alert" className="text-red-400">{error}</p>
        ) : users.length === 0 ? (
          <p className="text-neutral-400">No {tab} found.</p>
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <li key={user.id}>
                <a
                // the below link is meant to view the usera profile
                // adding follow page as experimental for going through
                // the whole network
                  href={`devmash.vercel.app/follow?username=${user.html_url}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-950 p-4 transition hover:border-neutral-600"
                >
                  <Image
                    width={48}
                    height={48}
                    src={user.avatar_url}
                    alt={user.avatar_url ? `${user.login}'s avatar` : "User avatar"}
                    loading="lazy"
                    className="h-12 w-12 rounded-full"
                  />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">
                      {user.name || user.login}
                    </span>
                    <span className="block truncate text-sm text-neutral-400">
                      @{user.login}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}