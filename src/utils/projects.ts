import { getCollection, type CollectionEntry } from 'astro:content';
import snapshotData from '@/data/github-snapshot.json';

export type ProjectEntry = CollectionEntry<'projects'>;

export const PROJECT_CATEGORIES = [
  'Sistemas & CLI',
  'AgTech & IA',
  'Mobile & Desktop',
  'Web & Dados',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface GitHubRepoSnapshot {
  fullName: string;
  private: false;
  description: string | null;
  stars: number;
  forks: number;
  language: string | null;
  topics: string[];
  pushedAt: string | null;
  updatedAt: string | null;
  homepage: string | null;
  htmlUrl: string;
  latestRelease: {
    tag: string;
    url: string;
    publishedAt: string | null;
  } | null;
}

interface SnapshotFile {
  syncedAt: string | null;
  repositories: Record<string, GitHubRepoSnapshot>;
}

const snapshot = snapshotData as SnapshotFile;

export interface EnrichedProject {
  entry: ProjectEntry;
  primaryLanguage: string | null;
  totalStars: number;
  lastPushedAt: string | null;
  repoSnapshots: GitHubRepoSnapshot[];
  githubUrl: string | null;
  releaseUrl: string | null;
  releaseTag: string | null;
}

export function getSnapshotSyncedAt(): string | null {
  return snapshot.syncedAt ?? null;
}

export function mergeProjectWithGitHub(entry: ProjectEntry): EnrichedProject {
  const isPublic = entry.data.visibility === 'public';
  const repoSnapshots: GitHubRepoSnapshot[] = isPublic
    ? entry.data.repos
        .map((name) => snapshot.repositories?.[name])
        .filter((item): item is GitHubRepoSnapshot => Boolean(item && item.private === false))
    : [];

  const totalStars = repoSnapshots.reduce((sum, repo) => sum + (repo.stars ?? 0), 0);

  const pushedDates = repoSnapshots
    .map((repo) => repo.pushedAt)
    .filter((d): d is string => Boolean(d))
    .sort((a, b) => b.localeCompare(a));

  const primaryLanguage =
    repoSnapshots.find((repo) => Boolean(repo.language))?.language ?? null;

  const firstRelease = repoSnapshots.find((repo) => Boolean(repo.latestRelease))?.latestRelease;

  const githubUrl = isPublic
    ? entry.data.links?.github ?? repoSnapshots[0]?.htmlUrl ?? null
    : null;

  const releaseUrl = isPublic
    ? entry.data.links?.release ?? firstRelease?.url ?? null
    : null;

  return {
    entry,
    primaryLanguage,
    totalStars,
    lastPushedAt: pushedDates[0] ?? null,
    repoSnapshots,
    githubUrl,
    releaseUrl,
    releaseTag: isPublic ? firstRelease?.tag ?? null : null,
  };
}

export async function getSortedProjects(): Promise<EnrichedProject[]> {
  const entries = await getCollection('projects');
  return entries
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year)
    .map(mergeProjectWithGitHub);
}

export async function getFeaturedProjects(): Promise<EnrichedProject[]> {
  const all = await getSortedProjects();
  return all.filter((item) => item.entry.data.featured);
}

export const STATUS_LABEL: Record<ProjectEntry['data']['status'], string> = {
  active: 'Em desenvolvimento',
  maintained: 'Mantido',
  completed: 'Concluído',
};
