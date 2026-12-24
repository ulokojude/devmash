import { NextRequest, NextResponse } from "next/server";

type GitHubUser = {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: string;
  name?: string | null;
};

function getGitHubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  return headers;
}

async function attachNames(users: GitHubUser[]): Promise<GitHubUser[]> {
  const headers = getGitHubHeaders();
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
            headers,
            next: { revalidate: 3600 }, // cache profiles for 1 hour
          }
        );
        if (res.ok) {
          const profile = await res.json();
          result[current] = { ...users[current], name: profile.name ?? null };
        }
      } catch {
        // Leave original entry if lookup fails
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  return result;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ username: string }> }
) {
  const { username } = await context.params;
  const tabParam = req.nextUrl.searchParams.get("tab");
  const headers = getGitHubHeaders();

  // 1. If ?tab=followers or ?tab=following is provided, return the network list
  if (tabParam === "followers" || tabParam === "following") {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/${tabParam}?per_page=30`,
      {
        headers,
        next: { revalidate: 300 }, // cache list for 5 minutes
      }
    );

    if (!res.ok) {
      return NextResponse.json(
        { error: `GitHub API error (${res.status}).` },
        { status: res.status }
      );
    }

    const rawUsers = (await res.json()) as GitHubUser[];
    const enrichedUsers = await attachNames(rawUsers);

    return NextResponse.json(enrichedUsers);
  }

  // 2. Otherwise, return the single user profile
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}`,
    {
      headers,
      next: { revalidate: 300 }, // cache profile for 5 minutes
    }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: `GitHub API error (${res.status}).` },
      { status: res.status }
    );
  }

  const profile = await res.json();
  return NextResponse.json(profile);
}