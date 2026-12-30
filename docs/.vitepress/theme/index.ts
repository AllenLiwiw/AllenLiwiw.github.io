import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import AcademicHome from './components/AcademicHome.vue'
import MermaidBlock from './components/MermaidBlock.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AcademicHome', AcademicHome)
    app.component('MermaidBlock', MermaidBlock)
  },
} satisfies Theme
