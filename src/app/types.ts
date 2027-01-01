export type FollowTab = "followers" | "following";

export interface GitHubFollowUser {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  type: "User" | "Organization" | string;
}

export type url_params = {
  tab: string | null;
  user: string | null;
  fol: string | null;
}

export type GitHubProfile = {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  twitter_username: string | null;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  hireable: boolean | null;
  created_at: string;
};

export type AuthFooterParameter = {
  linkText: string ;
  noticeText: string ;
  route: string ;
}

export type AuthHeaderPaameter = {
  pageTitle: string 
}


export type Repo = {
  id: number;
  name: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
};

//

export type GitHubUser = {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
};

export type ApiResponse = {
  followers?: GitHubUser[];
  following?: GitHubUser[];
  error?: string;
};

export type Tab = "followers" | "following";
