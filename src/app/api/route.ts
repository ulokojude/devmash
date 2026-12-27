import { NextResponse } from "next/server";

const BASE_URL = "https://api.github.com";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username")?.trim();

  if (!username) {
    return NextResponse.json(
      { error: "The username query parameter is required." },
      { status: 400 }
    );
  }

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "DevMash",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const encodedUsername = encodeURIComponent(username);

  const endpoints = {
    following: `${BASE_URL}/users/${encodedUsername}/following`,
    users: `${BASE_URL}/users`,
    followers: `${BASE_URL}/users/${encodedUsername}/followers`,
    starred: `${BASE_URL}/users/${encodedUsername}/starred`,
    repos: `${BASE_URL}/users/${encodedUsername}/repos`,
  };

  try {
    const entries = await Promise.all(
      Object.entries(endpoints).map(async ([key, url]) => {
        const response = await fetch(url, { headers });

        if (!response.ok) {
          throw new Error(
            `GitHub request failed for ${key}: ${response.status} ${response.statusText}`
          );
        }

        return [key, await response.json()] as const;
      })
    );

    return NextResponse.json(Object.fromEntries(entries));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to fetch GitHub data.",
      },
      { status: 502 }
    );
  }
}