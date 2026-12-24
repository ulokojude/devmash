"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { GitHubProfile } from "../types/type"

function formatJoinDate(isoDate: string) {
  return new Date(isoDate).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

function normalizeUrl(url: string) {
  return url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;
}

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-dvh w-full bg-black text-white px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="h-44 animate-pulse rounded-3xl border border-neutral-800 bg-[#121212]" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border border-neutral-800 bg-[#121212]"
                />
              ))}
            </div>
            <div className="h-40 animate-pulse rounded-3xl border border-neutral-800 bg-[#121212]" />
          </div>
        </main>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

function ProfileContent() {
  const params = useParams<{ username: string }>();
  const username = params?.username ? decodeURIComponent(params.username) : "";

  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    async function loadProfile() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(
          `/api/github/${encodeURIComponent(username)}/network`
        );

        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? `GitHub user "${username}" was not found.`
              : `Failed to load profile (${res.status}).`
          );
        }

        const data = (await res.json()) as GitHubProfile;
        if (!cancelled) {
          setProfile(data);
        }
      } catch (err) {
        if (!cancelled) {
          setProfile(null);
          setError(
            err instanceof Error ? err.message : "Failed to load profile."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return (
    <main className="min-h-dvh w-full bg-black text-white px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <Link
            href="/follow"
            className="rounded-full border border-neutral-800 bg-[#121212] px-4 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-neutral-600 hover:text-white"
          >
            ← Back to Network
          </Link>
          {profile && (
            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-4 py-1.5 text-xs font-medium text-black transition hover:bg-neutral-200"
            >
              Open on GitHub
            </a>
          )}
        </div>

        {/* Error State */}
        {error && (
          <div className="rounded-2xl border border-red-500/30 bg-red-950/40 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Loading Skeleton */}
        {loading ? (
          <div className="space-y-4">
            <div className="h-44 animate-pulse rounded-3xl border border-neutral-800 bg-[#121212]" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="h-24 animate-pulse rounded-2xl border border-neutral-800 bg-[#121212]"
                />
              ))}
            </div>
            <div className="h-40 animate-pulse rounded-3xl border border-neutral-800 bg-[#121212]" />
          </div>
        ) : profile ? (
          <>
            {/* Identity Header Card */}
            <section className="rounded-3xl border border-neutral-800 bg-[#121212] p-6 sm:p-8">
              <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login}'s avatar`}
                  className="h-24 w-24 shrink-0 rounded-full border-2 border-neutral-800 object-cover sm:h-28 sm:w-28"
                />

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-white">
                      {profile.name || profile.login}
                    </h1>
                    {profile.hireable && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                        Available for hire
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-neutral-400">@{profile.login}</p>

                  {profile.bio && (
                    <p className="max-w-xl text-sm leading-relaxed text-neutral-300">
                      {profile.bio}
                    </p>
                  )}

                  <p className="text-xs text-neutral-500">
                    Joined {formatJoinDate(profile.created_at)}
                  </p>
                </div>
              </div>
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              <StatCard
                label="Followers"
                value={profile.followers}
                href={`/follow?username=${encodeURIComponent(profile.login)}&tab=followers`}
              />
              <StatCard
                label="Following"
                value={profile.following}
                href={`/follow?username=${encodeURIComponent(profile.login)}&tab=following`}
              />
              <StatCard label="Repositories" value={profile.public_repos} />
              <StatCard label="Public Gists" value={profile.public_gists} />
            </section>

            {/* Details & Links Card */}
            <section className="rounded-3xl border border-neutral-800 bg-[#121212] p-6">
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-400">
                Profile Details
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem label="Company" value={profile.company} />
                <DetailItem label="Location" value={profile.location} />
                <DetailItem
                  label="Website"
                  value={profile.blog || null}
                  href={profile.blog ? normalizeUrl(profile.blog) : undefined}
                />
                <DetailItem
                  label="X / Twitter"
                  value={
                    profile.twitter_username
                      ? `@${profile.twitter_username}`
                      : null
                  }
                  href={
                    profile.twitter_username
                      ? `https://x.com/${profile.twitter_username}`
                      : undefined
                  }
                />
                <DetailItem
                  label="Email"
                  value={profile.email}
                  href={profile.email ? `mailto:${profile.email}` : undefined}
                />
              </div>
            </section>
          </>
        ) : null}
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href?: string;
}) {
  const content = (
    <div className="rounded-2xl border border-neutral-800 bg-[#121212] p-4 transition hover:border-neutral-600">
      <p className="text-2xl font-bold text-white">
        {value.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-neutral-500">{label}</p>
    </div>
  );

  return href ? <Link href={href}>{content}</Link> : content;
}

function DetailItem({
  label,
  value,
  href,
}: {
  label: string;
  value: string | null;
  href?: string;
}) {
  return (
    <div className="rounded-xl border border-neutral-800/80 bg-black/40 p-3.5">
      <p className="text-[11px] uppercase tracking-wider text-neutral-500">
        {label}
      </p>
      {value ? (
        href ? (
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            className="mt-1 block truncate text-sm text-white underline-offset-2 hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 truncate text-sm text-neutral-200">{value}</p>
        )
      ) : (
        <p className="mt-1 text-sm text-neutral-600">Not provided</p>
      )}
    </div>
  );
}