import { NextRequest, NextResponse } from 'next/server';

const GITHUB_GRAPHQL = 'https://api.github.com/graphql';

export async function GET(req: NextRequest) {
  const username = req.nextUrl.searchParams.get('username')?.trim();

  if (!username) {
    return NextResponse.json(
      { error: 'GitHub username is required' },
      { status: 400 }
    );
  }

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json(
      { error: 'GITHUB_TOKEN is not configured on the server' },
      { status: 500 }
    );
  }

  const query = `
    query($username: String!) {
      user(login: $username) {
        name
        login
        avatarUrl
        company
        repositories(
          first: 100
          ownerAffiliations: OWNER
          orderBy: { field: UPDATED_AT, direction: DESC }
        ) {
          nodes {
            stargazerCount
            primaryLanguage {
              name
            }
          }
        }
        contributionsCollection(
          from: "2026-01-01T00:00:00Z"
          to: "2026-12-31T23:59:59Z"
        ) {
          totalCommitContributions
          totalPullRequestContributions
          totalRepositoryContributions
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(GITHUB_GRAPHQL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 }, // Cache each username for 1 hour
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'GitHub API request failed' },
        { status: res.status }
      );
    }

    const json = await res.json();
    const user = json.data?.user;

    if (!user) {
      return NextResponse.json(
        { error: `GitHub user "${username}" not found` },
        { status: 404 }
      );
    }

    const contrib = user.contributionsCollection;

    // 1. Sum total stars & count primary languages across repos
    const langCount: Record<string, number> = {};
    let totalStars = 0;

    for (const repo of user.repositories.nodes ?? []) {
      totalStars += repo.stargazerCount ?? 0;
      const lang = repo.primaryLanguage?.name;
      if (lang) {
        langCount[lang] = (langCount[lang] || 0) + 1;
      }
    }

    const topLanguages = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name]) => name);

    // 2. Calculate longest active streak in 2026
    let longestStreak = 0;
    let currentStreak = 0;

    for (const week of contrib.contributionCalendar.weeks ?? []) {
      for (const day of week.contributionDays ?? []) {
        if (day.contributionCount > 0) {
          currentStreak++;
          if (currentStreak > longestStreak) longestStreak = currentStreak;
        } else {
          currentStreak = 0;
        }
      }
    }

    // 3. Return payload matching GitHubPayload in useWrapStore.ts
    return NextResponse.json({
      name: user.name || user.login,
      handle: `@${user.login}`,
      avatarUrl: user.avatarUrl,
      company: user.company || 'Open Source',
      topLanguages,
      stats: [
        {
          id: 'total',
          label: 'Contributions',
          value: contrib.contributionCalendar.totalContributions.toLocaleString(),
        },
        {
          id: 'commits',
          label: 'Commits',
          value: contrib.totalCommitContributions.toLocaleString(),
        },
        {
          id: 'prs',
          label: 'Pull Requests',
          value: contrib.totalPullRequestContributions.toLocaleString(),
        },
        {
          id: 'streak',
          label: 'Longest Streak',
          value: `${longestStreak}d`,
        },
        {
          id: 'stars',
          label: 'Total Stars',
          value: totalStars.toLocaleString(),
        },
        {
          id: 'repos',
          label: 'Repos Created',
          value: contrib.totalRepositoryContributions.toLocaleString(),
        },
      ],
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Unexpected error while fetching GitHub stats' },
      { status: 500 }
    );
  }
}