export type FollowTab = "followers" | "following";

export interface GitHubFollowUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: "User" | "Organization" | string;
}