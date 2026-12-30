<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
import {
  profile,
  researchSummary,
  researchInterests,
  news,
  publications,
  education,
  featuredNotes,
  type LocaleKey,
} from '../../data/profile'

const props = defineProps<{
  lang: LocaleKey
}>()

const { page } = useData()

const isZh = computed(() => props.lang === 'zh')
const notesBase = computed(() => (isZh.value ? '/zh/notes' : '/notes'))
const switchLangHref = computed(() => (isZh.value ? '/' : '/zh/'))
const switchLangLabel = computed(() => (isZh.value ? 'English' : '简体中文'))

const emailCopied = ref(false)
const openBibtexIndex = ref<number | null>(null)
const copiedBibtexIndex = ref<number | null>(null)

const labels = computed(() =>
  isZh.value
    ? {
        about: '个人简介',
        researchInterests: '研究方向',
        news: '最新动态',
        publications: '论文与预印本',
        templateBadge: '模板示例 — 在 profile.ts 中替换',
        education: '教育背景',
        notes: '技术笔记与知识库',
        browseAllNotes: '浏览全部笔记 →',
        copyEmail: '复制邮箱',
        copied: '已复制',
        copyBibtex: '复制 BibTeX',
        bibtexCopied: 'BibTeX 已复制',
        lastUpdated: '最后更新',
        footerCredit: '基于 VitePress 构建 · 自动部署于 GitHub Pages',
        publicationsHint: '以下条目为排版与 BibTeX 交互演示示例，可在 docs/.vitepress/data/profile.ts 中随时替换。',
      }
    : {
        about: 'About Me',
        researchInterests: 'Research Interests',
        news: 'News',
        publications: 'Publications & Preprints',
        templateBadge: 'Template Example — Edit in profile.ts',
        education: 'Education',
        notes: 'Notes & Knowledge Base',
        browseAllNotes: 'Browse All Notes →',
        copyEmail: 'Copy email',
        copied: 'Copied!',
        copyBibtex: 'Copy BibTeX',
        bibtexCopied: 'Copied!',
        lastUpdated: 'Last updated',
        footerCredit: 'Built with VitePress · Deployed via GitHub Pages',
        publicationsHint: 'Placeholder entries below preview venue badges, author highlighting, and BibTeX drawers. Replace them in docs/.vitepress/data/profile.ts.',
      },
)

const formattedLastUpdated = computed(() => {
  const ts = page.value.lastUpdated
  if (!ts) return ''
  return new Date(ts).toISOString().slice(0, 10)
})

function isSelfAuthor(author: string): boolean {
  return author === profile.name.en || author === profile.name.zh
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

async function handleCopyEmail() {
  const ok = await copyText(profile.email)
  if (ok) {
    emailCopied.value = true
    window.setTimeout(() => {
      emailCopied.value = false
    }, 1800)
  }
}

function toggleBibtex(idx: number) {
  openBibtexIndex.value = openBibtexIndex.value === idx ? null : idx
}

async function handleCopyBibtex(bibtex: string, idx: number) {
  const ok = await copyText(bibtex)
  if (ok) {
    copiedBibtexIndex.value = idx
    window.setTimeout(() => {
      copiedBibtexIndex.value = null
    }, 1800)
  }
}
</script>

<template>
  <div class="academic-container">
    <!-- Profile Header -->
    <header class="profile-header">
      <div class="avatar-frame">
        <img
          :src="profile.avatar"
          :alt="`${profile.name.en} (${profile.name.zh})`"
          class="avatar-img"
        />
      </div>

      <div class="profile-meta">
        <div class="name-row">
          <h1 class="profile-name">
            {{ profile.name.display[lang] }}
            <span class="profile-name-sub">{{ profile.name.sub[lang] }}</span>
          </h1>
          <a :href="switchLangHref" class="lang-pill" :aria-label="switchLangLabel">
            {{ switchLangLabel }}
          </a>
        </div>

        <p class="profile-role">{{ profile.role[lang] }}</p>
        <p class="profile-affiliation">
          {{ profile.affiliation[lang] }} · {{ profile.location[lang] }}
        </p>

        <div class="email-line">
          <a :href="`mailto:${profile.email}`" class="email-link">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>{{ profile.email }}</span>
          </a>
          <button type="button" class="copy-chip" @click="handleCopyEmail">
            {{ emailCopied ? labels.copied : labels.copyEmail }}
          </button>
        </div>

        <nav class="social-badges" aria-label="Academic Profiles">
          <a
            :href="profile.links.orcid"
            target="_blank"
            rel="noopener noreferrer"
            class="academic-badge badge-orcid"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/>
            </svg>
            <span>ORCID</span>
          </a>

          <a
            :href="profile.links.openreview"
            target="_blank"
            rel="noopener noreferrer"
            class="academic-badge"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span>OpenReview</span>
          </a>

          <a
            :href="profile.links.github"
            target="_blank"
            rel="noopener noreferrer"
            class="academic-badge"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
            </svg>
            <span>GitHub</span>
          </a>
        </nav>
      </div>
    </header>

    <!-- About Me -->
    <section id="about" class="academic-section">
      <h2 class="section-title">{{ labels.about }}</h2>
      <div class="bio-slot vp-doc">
        <slot />
      </div>

      <div class="interests-block">
        <div class="interests-label">{{ labels.researchInterests }}</div>
        <p class="research-summary">{{ researchSummary[lang] }}</p>
        <div class="interest-tags">
          <span v-for="item in researchInterests" :key="item.label.en" class="interest-tag">
            {{ item.label[lang] }}
          </span>
        </div>
      </div>
    </section>

    <!-- News -->
    <section id="news" class="academic-section">
      <h2 class="section-title">{{ labels.news }}</h2>
      <ul class="news-list">
        <li v-for="(item, idx) in news" :key="idx" class="news-item">
          <span class="news-date">{{ item.date }}</span>
          <span class="news-text">{{ item.content[lang] }}</span>
        </li>
      </ul>
    </section>

    <!-- Publications -->
    <section id="publications" class="academic-section">
      <h2 class="section-title">{{ labels.publications }}</h2>
      <p class="section-hint">{{ labels.publicationsHint }}</p>

      <div class="pub-list">
        <article v-for="(pub, idx) in publications" :key="idx" class="pub-card">
          <div class="pub-badges">
            <span class="venue-badge">{{ pub.venue }}</span>
            <span class="year-badge">{{ pub.year }}</span>
            <span v-if="pub.isTemplateExample" class="example-badge">
              {{ labels.templateBadge }}
            </span>
          </div>

          <h3 class="pub-title">{{ pub.title }}</h3>

          <p class="pub-authors">
            <template v-for="(author, aIdx) in pub.authors" :key="author">
              <strong v-if="isSelfAuthor(author)" class="author-self">{{ author }}</strong>
              <span v-else>{{ author }}</span>
              <span v-if="aIdx < pub.authors.length - 1">, </span>
            </template>
          </p>

          <p class="pub-summary">{{ pub.summary[lang] }}</p>

          <div class="pub-actions">
            <a
              v-if="pub.links?.pdf"
              :href="pub.links.pdf"
              class="pub-btn"
              :class="{ 'pub-btn-disabled': pub.links.pdf === '#' }"
              :target="pub.links.pdf === '#' ? undefined : '_blank'"
              :rel="pub.links.pdf === '#' ? undefined : 'noopener noreferrer'"
              @click="pub.links.pdf === '#' && $event.preventDefault()"
            >
              PDF
            </a>
            <a
              v-if="pub.links?.openreview"
              :href="pub.links.openreview"
              target="_blank"
              rel="noopener noreferrer"
              class="pub-btn"
            >
              OpenReview
            </a>
            <a
              v-if="pub.links?.code"
              :href="pub.links.code"
              target="_blank"
              rel="noopener noreferrer"
              class="pub-btn"
            >
              Code
            </a>
            <button
              v-if="pub.bibtex"
              type="button"
              class="pub-btn pub-btn-toggle"
              @click="toggleBibtex(idx)"
            >
              BibTeX
            </button>
          </div>

          <div v-if="pub.bibtex && openBibtexIndex === idx" class="bibtex-drawer">
            <div class="bibtex-header">
              <span>BibTeX</span>
              <button type="button" class="copy-chip" @click="handleCopyBibtex(pub.bibtex, idx)">
                {{ copiedBibtexIndex === idx ? labels.bibtexCopied : labels.copyBibtex }}
              </button>
            </div>
            <pre class="bibtex-code"><code>{{ pub.bibtex }}</code></pre>
          </div>
        </article>
      </div>
    </section>

    <!-- Education -->
    <section id="education" class="academic-section">
      <h2 class="section-title">{{ labels.education }}</h2>
      <div class="edu-list">
        <div v-for="(edu, idx) in education" :key="idx" class="edu-item">
          <div class="edu-header">
            <span class="edu-institution">{{ edu.institution[lang] }}</span>
            <span class="edu-period">{{ edu.period }}</span>
          </div>
          <div class="edu-degree">{{ edu.degree[lang] }}</div>
          <div v-if="edu.detail" class="edu-detail">{{ edu.detail[lang] }}</div>
        </div>
      </div>
    </section>

    <!-- Notes & Knowledge Base -->
    <section id="notes" class="academic-section">
      <div class="section-title-row">
        <h2 class="section-title no-border">{{ labels.notes }}</h2>
        <a :href="`${notesBase}/`" class="browse-link">{{ labels.browseAllNotes }}</a>
      </div>

      <div class="notes-grid">
        <a
          v-for="cat in featuredNotes"
          :key="cat.slug"
          :href="`${notesBase}/${cat.slug}/`"
          class="note-card"
        >
          <span class="note-tag">{{ cat.tag }}</span>
          <h3 class="note-title">{{ cat.title[lang] }}</h3>
          <p class="note-desc">{{ cat.description[lang] }}</p>
        </a>
      </div>
    </section>

    <!-- Footer -->
    <footer class="academic-footer">
      <p>© {{ new Date().getFullYear() }} {{ profile.name.en }} ({{ profile.name.zh }}) · Academic Preview</p>
      <p class="footer-sub">
        {{ labels.footerCredit }}
        <template v-if="formattedLastUpdated">
          · {{ labels.lastUpdated }}: {{ formattedLastUpdated }}
        </template>
      </p>
    </footer>
  </div>
</template>

<style scoped>
.academic-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2.75rem 1.5rem 3.5rem;
  color: var(--vp-c-text-1);
}

/* Header */
.profile-header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--vp-c-divider);
}

.avatar-frame {
  flex-shrink: 0;
  width: 136px;
  height: 136px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);
  background-color: var(--vp-c-bg-soft);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.profile-meta {
  flex: 1;
  min-width: 0;
}

.name-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.profile-name {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.02em;
  font-family: Georgia, 'Times New Roman', var(--vp-font-family-base);
}

.profile-name-sub {
  margin-left: 0.55rem;
  font-size: 1.25rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.lang-pill {
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-brand-1);
  text-decoration: none;
  transition: border-color 0.2s, background-color 0.2s;
}

.lang-pill:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.profile-role {
  margin: 0.45rem 0 0.15rem;
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.profile-affiliation {
  margin: 0;
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
}

.email-line {
  margin-top: 0.65rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.email-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.email-link:hover {
  color: var(--vp-c-brand-1);
}

.copy-chip {
  font-size: 0.72rem;
  font-weight: 500;
  padding: 0.16rem 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.copy-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.social-badges {
  margin-top: 0.85rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.academic-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.32rem 0.75rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.82rem;
  font-weight: 500;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s, transform 0.15s;
}

.academic-badge:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  transform: translateY(-1px);
}

.badge-orcid svg {
  color: #a6ce39;
}

/* Sections */
.academic-section {
  margin-top: 2.35rem;
}

.section-title-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 0.45rem;
  margin-bottom: 1.15rem;
}

.section-title {
  margin: 0 0 1.05rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.section-title.no-border {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.section-hint {
  margin: -0.35rem 0 1rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-3);
}

.bio-slot :deep(p) {
  margin: 0 0 0.85rem;
  line-height: 1.72;
  font-size: 0.98rem;
  color: var(--vp-c-text-1);
}

.interests-block {
  margin-top: 1.1rem;
  padding: 1rem 1.15rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.interests-label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--vp-c-brand-1);
  margin-bottom: 0.35rem;
}

.research-summary {
  margin: 0 0 0.75rem;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.interest-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.interest-tag {
  font-size: 0.82rem;
  font-weight: 500;
  padding: 0.22rem 0.65rem;
  border-radius: 999px;
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
}

/* News */
.news-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.news-item {
  display: flex;
  align-items: baseline;
  gap: 0.85rem;
  font-size: 0.94rem;
  line-height: 1.55;
}

.news-date {
  flex-shrink: 0;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.14rem 0.5rem;
  border-radius: 6px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.news-text {
  color: var(--vp-c-text-1);
}

/* Publications */
.pub-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.pub-card {
  padding: 1.15rem 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  transition: border-color 0.2s;
}

.pub-card:hover {
  border-color: var(--vp-c-brand-1);
}

.pub-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.55rem;
}

.venue-badge,
.year-badge,
.example-badge {
  font-size: 0.74rem;
  font-weight: 600;
  padding: 0.14rem 0.55rem;
  border-radius: 6px;
}

.venue-badge {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.year-badge {
  background-color: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
}

.example-badge {
  background-color: rgba(217, 119, 6, 0.12);
  color: #b45309;
  border: 1px dashed rgba(217, 119, 6, 0.45);
}

.dark .example-badge {
  color: #fbbf24;
  border-color: rgba(251, 191, 36, 0.45);
}

.pub-title {
  margin: 0 0 0.35rem;
  font-size: 1.06rem;
  font-weight: 650;
  line-height: 1.4;
}

.pub-authors {
  margin: 0 0 0.45rem;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.author-self {
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.pub-summary {
  margin: 0 0 0.8rem;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.pub-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.pub-btn {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.65rem;
  border-radius: 6px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 0.78rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.pub-btn:hover:not(.pub-btn-disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.pub-btn-disabled {
  opacity: 0.55;
  cursor: default;
}

.bibtex-drawer {
  margin-top: 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg);
  overflow: hidden;
}

.bibtex-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.75rem;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.bibtex-code {
  margin: 0;
  padding: 0.75rem;
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  line-height: 1.5;
  overflow-x: auto;
  color: var(--vp-c-text-1);
}

/* Education */
.edu-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.edu-item {
  padding: 0.95rem 1.15rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.edu-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.edu-institution {
  font-weight: 650;
  font-size: 1rem;
}

.edu-period {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
}

.edu-degree {
  margin-top: 0.25rem;
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.edu-detail {
  margin-top: 0.25rem;
  font-size: 0.86rem;
  color: var(--vp-c-text-2);
}

/* Notes Grid */
.browse-link {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.browse-link:hover {
  text-decoration: underline;
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 0.9rem;
}

.note-card {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1.1rem;
  border-radius: 12px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.2s, transform 0.15s;
}

.note-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.note-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.note-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.note-desc {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

/* Footer */
.academic-footer {
  margin-top: 3rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
  font-size: 0.84rem;
  color: var(--vp-c-text-2);
}

.academic-footer p {
  margin: 0.2rem 0;
}

.footer-sub {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
}

/* Mobile */
@media (max-width: 640px) {
  .academic-container {
    padding: 1.75rem 1.1rem 2.75rem;
  }

  .profile-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.25rem;
  }

  .avatar-frame {
    width: 112px;
    height: 112px;
  }

  .profile-name {
    font-size: 1.65rem;
  }

  .news-item {
    flex-direction: column;
    gap: 0.25rem;
  }
}
</style>
