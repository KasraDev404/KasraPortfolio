import { cacheLife } from "next/cache";
import { config } from "@/data/config";

// GitHub's unauthenticated API can return 404 for a missing/private repo,
// or 403 when rate-limited. Never let an external API failure break the site.
export async function getGithubStars(): Promise<number> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300 });

  try {
    const res = await fetch(
      `https://api.github.com/repos/${config.githubUsername}/${config.githubRepo}`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 300 },
      },
    );

    if (!res.ok) return 0;

    const data: unknown = await res.json();
    if (
      typeof data === "object" &&
      data !== null &&
      "stargazers_count" in data &&
      typeof data.stargazers_count === "number"
    ) {
      return data.stargazers_count;
    }

    return 0;
  } catch {
    // Network/DNS/API errors should not prevent the portfolio from rendering.
    return 0;
  }
}
