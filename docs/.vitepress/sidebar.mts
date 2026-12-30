import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DefaultTheme } from 'vitepress'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DOCS_ROOT = path.resolve(__dirname, '..')

interface ParsedMeta {
  title?: string
  order?: number
}

function parseMarkdownMeta(filePath: string): ParsedMeta {
  const raw = fs.readFileSync(filePath, 'utf-8')
  const meta: ParsedMeta = {}

  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fmMatch) {
    const fm = fmMatch[1]
    const titleMatch = fm.match(/^title:\s*(.+)$/m)
    if (titleMatch) {
      meta.title = titleMatch[1].trim().replace(/^['"]|['"]$/g, '')
    }
    const orderMatch = fm.match(/^order:\s*(-?\d+)\s*$/m)
    if (orderMatch) {
      meta.order = Number(orderMatch[1])
    }
  }

  if (!meta.title) {
    const h1Match = raw.match(/^#\s+(.+)$/m)
    if (h1Match) {
      meta.title = h1Match[1].trim()
    }
  }

  return meta
}

function humanizeSlug(slug: string): string {
  const cleaned = slug.replace(/^\d+-/, '').replace(/\.md$/, '')
  return cleaned
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

/**
 * Automatically builds the VitePress sidebar for `/notes/` or `/zh/notes/`
 * by scanning category subdirectories and markdown files.
 */
export function generateNotesSidebar(localePrefix: '' | '/zh'): DefaultTheme.SidebarItem[] {
  const notesDir = path.join(DOCS_ROOT, localePrefix ? 'zh/notes' : 'notes')
  if (!fs.existsSync(notesDir)) return []

  const urlBase = `${localePrefix}/notes`
  const overviewLabel = localePrefix === '/zh' ? '知识库总览' : 'Overview'

  const sidebar: DefaultTheme.SidebarItem[] = [
    {
      text: overviewLabel,
      link: `${urlBase}/`,
    },
  ]

  const entries = fs
    .readdirSync(notesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'assets')
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))

  for (const dir of entries) {
    const dirPath = path.join(notesDir, dir.name)
    const indexPath = path.join(dirPath, 'index.md')
    const hasIndex = fs.existsSync(indexPath)
    const categoryMeta = hasIndex ? parseMarkdownMeta(indexPath) : {}
    const categoryTitle = categoryMeta.title || humanizeSlug(dir.name)

    const noteFiles = fs
      .readdirSync(dirPath, { withFileTypes: true })
      .filter((f) => f.isFile() && f.name.endsWith('.md') && f.name !== 'index.md')
      .map((f) => {
        const filePath = path.join(dirPath, f.name)
        const meta = parseMarkdownMeta(filePath)
        const baseName = f.name.replace(/\.md$/, '')
        return {
          text: meta.title || humanizeSlug(baseName),
          link: `${urlBase}/${dir.name}/${baseName}`,
          order: meta.order ?? 999,
          fileName: f.name,
        }
      })
      .sort((a, b) => a.order - b.order || a.fileName.localeCompare(b.fileName, 'en', { numeric: true }))

    const group: DefaultTheme.SidebarItem = {
      text: categoryTitle,
      collapsed: false,
      ...(hasIndex ? { link: `${urlBase}/${dir.name}/` } : {}),
      ...(noteFiles.length > 0
        ? {
            items: noteFiles.map(({ text, link }) => ({ text, link })),
          }
        : {}),
    }

    sidebar.push(group)
  }

  return sidebar
}
