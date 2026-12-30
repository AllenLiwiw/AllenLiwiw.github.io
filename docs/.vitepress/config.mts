import { defineConfig } from 'vitepress'
import { generateNotesSidebar } from './sidebar.mts'

export default defineConfig({
  base: '/',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'author', content: 'Academic Homepage Preview' }],
    ['meta', { name: 'theme-color', content: '#1e3a8a' }],
  ],

  markdown: {
    math: true,
    lineNumbers: false,
    config(md) {
      const defaultFence =
        md.renderer.rules.fence ||
        ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        const token = tokens[idx]
        if (token.info.trim() === 'mermaid') {
          const encoded = encodeURIComponent(token.content)
          return `<MermaidBlock code="${encoded}" />\n`
        }
        return defaultFence(tokens, idx, options, env, self)
      }
    },
  },

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Academic Preview | 学术主页模板',
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' },
    ],
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: {
            translations: {
              button: {
                buttonText: '搜索文档与笔记',
                buttonAriaLabel: '搜索文档与笔记',
              },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清除查询条件',
                backButtonTitle: '关闭搜索',
                noResultsText: '未找到相关内容',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                },
              },
            },
          },
        },
      },
    },
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Academic Preview',
      description: 'Bilingual Academic Homepage & Technical Notes Template Preview',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/' },
          { text: 'Publications', link: '/#publications' },
          { text: 'Notes & Docs', link: '/notes/', activeMatch: '^/notes/' },
        ],
        sidebar: {
          '/notes/': generateNotesSidebar(''),
        },
        outline: {
          level: [2, 3],
          label: 'On this page',
        },
        lastUpdated: {
          text: 'Last updated',
        },
      },
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: '学术主页预览',
      description: '中英双语学术个人主页与技术笔记预览模板',
      themeConfig: {
        nav: [
          { text: '学术主页', link: '/zh/' },
          { text: '论文成果', link: '/zh/#publications' },
          { text: '技术笔记', link: '/zh/notes/', activeMatch: '^/zh/notes/' },
        ],
        sidebar: {
          '/zh/notes/': generateNotesSidebar('/zh'),
        },
        outline: {
          level: [2, 3],
          label: '本页目录',
        },
        lastUpdated: {
          text: '最后更新于',
        },
        docFooter: {
          prev: '上一篇',
          next: '下一篇',
        },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '目录',
        darkModeSwitchLabel: '主题',
        langMenuLabel: '切换语言',
      },
    },
  },
})
