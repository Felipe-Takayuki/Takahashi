#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = resolve(__dirname, '..');
const PROJECTS_DIR = join(ROOT_DIR, 'src', 'content', 'projects');
const SNAPSHOT_PATH = join(ROOT_DIR, 'src', 'data', 'github-snapshot.json');

function runGh(args) {
  try {
    return execFileSync('gh', args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trim();
  } catch (err) {
    const stderr = err?.stderr ? String(err.stderr).trim() : err.message;
    throw new Error(`Falha ao executar "gh ${args.join(' ')}": ${stderr}`);
  }
}

function extractFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return '';
  return match[1];
}

function parseScalar(raw, key) {
  const re = new RegExp(`^${key}:\\s*(.+)$`, 'm');
  const match = raw.match(re);
  if (!match) return null;
  return match[1].trim().replace(/^['"]|['"]$/g, '');
}

function parseReposArray(raw) {
  // Suporta lista inline `repos: ["owner/repo", ...]` ou multilinha YAML.
  const inlineMatch = raw.match(/^repos:\s*\[(.*)\]\s*$/m);
  if (inlineMatch) {
    const inner = inlineMatch[1].trim();
    if (!inner) return [];
    return inner
      .split(',')
      .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean);
  }

  const blockMatch = raw.match(/^repos:\s*\r?\n((?:\s+-\s+.*\r?\n?)*)/m);
  if (!blockMatch) return [];
  return blockMatch[1]
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*-\s*/, '').trim().replace(/^['"]|['"]$/g, ''))
    .filter(Boolean);
}

function collectPublicRepos() {
  if (!existsSync(PROJECTS_DIR)) {
    throw new Error(`Diretório de projetos não encontrado: ${PROJECTS_DIR}`);
  }

  const files = readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const repoSet = new Set();

  for (const file of files) {
    const content = readFileSync(join(PROJECTS_DIR, file), 'utf8');
    const fm = extractFrontmatter(content);
    const visibility = parseScalar(fm, 'visibility');
    if (visibility !== 'public') {
      continue;
    }

    const repos = parseReposArray(fm);
    for (const repo of repos) {
      if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) {
        throw new Error(`Repositório inválido "${repo}" em ${file}`);
      }
      repoSet.add(repo);
    }
  }

  return Array.from(repoSet).sort((a, b) => a.localeCompare(b));
}

function fetchLatestRelease(repo) {
  try {
    const out = runGh(['api', `repos/${repo}/releases/latest`]);
    const data = JSON.parse(out);
    if (!data?.tag_name) return null;
    return {
      tag: data.tag_name,
      url: data.html_url,
      publishedAt: data.published_at ?? null,
    };
  } catch {
    return null;
  }
}

function main() {
  // 1. Validar gh CLI autenticado
  runGh(['auth', 'status']);

  // 2. Coletar apenas repositórios declarados em projetos com visibility: public
  const repos = collectPublicRepos();
  if (repos.length === 0) {
    console.warn('Nenhum repositório público encontrado em src/content/projects/*.md.');
  }

  const syncedAt = new Date().toISOString();
  const repositories = {};

  for (const repo of repos) {
    const raw = runGh(['api', `repos/${repo}`]);
    const data = JSON.parse(raw);

    // Trava de segurança explícita: nunca persistir metadados de repositório privado
    if (data.private !== false) {
      throw new Error(
        `ABORTADO: o repositório "${repo}" retornou private=${data.private}. Apenas repositórios públicos (private: false) são permitidos.`
      );
    }

    const latestRelease = fetchLatestRelease(repo);

    repositories[repo] = {
      fullName: data.full_name,
      private: false,
      description: data.description ?? null,
      stars: Number(data.stargazers_count ?? 0),
      forks: Number(data.forks_count ?? 0),
      language: data.language ?? null,
      topics: Array.isArray(data.topics) ? [...data.topics].sort() : [],
      pushedAt: data.pushed_at ?? null,
      updatedAt: data.updated_at ?? null,
      homepage: data.homepage || null,
      htmlUrl: data.html_url,
      latestRelease,
    };
  }

  const snapshot = {
    syncedAt,
    repositories,
  };

  // Escrita atômica via arquivo temporário para não corromper snapshot anterior em caso de falha
  mkdirSync(dirname(SNAPSHOT_PATH), { recursive: true });
  const tmpPath = `${SNAPSHOT_PATH}.tmp`;
  writeFileSync(tmpPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  renameSync(tmpPath, SNAPSHOT_PATH);

  console.log(`Snapshot sincronizado com sucesso (${repos.length} repositórios públicos) -> ${SNAPSHOT_PATH}`);
}

try {
  main();
} catch (err) {
  console.error(`[sync:gh] Erro: ${err.message}`);
  process.exit(1);
}
