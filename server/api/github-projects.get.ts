interface GitHubRepo {
  name: string
  description: string | null
  html_url: string
  language: string | null
  topics: string[]
  fork: boolean
  archived: boolean
  size: number
  pushed_at: string
}

interface Project {
  year: string
  title: string
  description: string
  tags: string[]
  link: string
  repo: string
}

const GITHUB_USER = 'Rith0068'
const EXCLUDED = new Set(['Rith0068', 'sothearith-is-portfolio', 'to-do-list-by-opencode'])
const ACRONYMS = new Set(['ai', 'api', 'ui', 'ux', 'css', 'html', 'php', 'js', 'ts', 'crm', 'sql', 'http'])
const TTL = 60 * 60 * 1000

let cache: { at: number; data: Project[] } = { at: 0, data: [] }

function prettify(name: string) {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) =>
      ACRONYMS.has(word.toLowerCase())
        ? word.toUpperCase()
        : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(' ')
}

export default defineEventHandler(async () => {
  if (Date.now() - cache.at < TTL) return cache.data

  try {
    const repos = await $fetch<GitHubRepo[]>(`https://api.github.com/users/${GITHUB_USER}/repos`, {
      query: { per_page: 100, sort: 'pushed' },
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'sothearith-portfolio',
      },
    })

    const data = repos
      .filter((repo) => !repo.fork && !repo.archived && repo.size > 0 && !EXCLUDED.has(repo.name))
      .map((repo) => {
        const title = prettify(repo.name)
        const language = repo.language ?? 'software'
        return {
          year: String(new Date(repo.pushed_at).getFullYear()),
          title,
          description:
            repo.description ??
            `Open-source ${language} project by Koem SoTheaRith — browse the full source and README on GitHub.`,
          tags: [repo.language, ...repo.topics].filter((tag): tag is string => Boolean(tag)),
          link: repo.html_url,
          repo: repo.name,
        }
      })

    cache = { at: Date.now(), data }
    return data
  } catch {
    return cache.data
  }
})
