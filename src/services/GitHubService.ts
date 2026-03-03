import axios, { AxiosInstance } from "axios";

export interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
}

export interface GitHubRepo {
  name: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export class GitHubService {
  private readonly client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: "https://api.github.com",
      timeout: 10_000,
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "mycli-devtools",
      },
    });
  }

  async getUser(username: string): Promise<GitHubUser> {
    const normalized = username.trim();

    if (!normalized) {
      throw new Error("GitHub username is required.");
    }

    try {
      const response = await this.client.get<GitHubUser>(
        `/users/${encodeURIComponent(normalized)}`,
      );
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new Error(`GitHub user "${normalized}" was not found.`);
      }

      throw error;
    }
  }

  async getRepos(username: string, limit = 5): Promise<GitHubRepo[]> {
    const normalized = username.trim();

    if (!normalized) {
      throw new Error("GitHub username is required.");
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 30) {
      throw new Error("Limit must be an integer between 1 and 30.");
    }

    try {
      const response = await this.client.get<GitHubRepo[]>(
        `/users/${encodeURIComponent(normalized)}/repos`,
        {
          params: {
            sort: "updated",
            per_page: limit,
          },
        },
      );

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        throw new Error(`GitHub user "${normalized}" was not found.`);
      }

      throw error;
    }
  }
}
