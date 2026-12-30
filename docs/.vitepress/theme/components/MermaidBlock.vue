<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{
  code: string
}>()

const { isDark } = useData()
const svgContent = ref('')
const renderError = ref('')
const uniqueId = `mermaid-${Math.random().toString(36).slice(2, 10)}`

async function renderDiagram() {
  if (typeof window === 'undefined') return
  try {
    renderError.value = ''
    const mermaid = (await import('mermaid')).default
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'loose',
      theme: isDark.value ? 'dark' : 'neutral',
      fontFamily: 'var(--vp-font-family-base)',
    })
    const decoded = decodeURIComponent(props.code)
    const { svg } = await mermaid.render(`${uniqueId}-${Date.now()}`, decoded)
    svgContent.value = svg
  } catch (err) {
    renderError.value = err instanceof Error ? err.message : String(err)
  }
}

onMounted(renderDiagram)
watch(isDark, renderDiagram)
</script>

<template>
  <div class="mermaid-wrapper">
    <div v-if="renderError" class="mermaid-error">
      <strong>Mermaid render error:</strong> {{ renderError }}
    </div>
    <div v-else-if="svgContent" class="mermaid-svg" v-html="svgContent" />
    <div v-else class="mermaid-loading">Rendering diagram...</div>
  </div>
</template>

<style scoped>
.mermaid-wrapper {
  margin: 1.25rem 0;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background-color: var(--vp-c-bg-soft);
  overflow-x: auto;
  text-align: center;
}

.mermaid-svg :deep(svg) {
  max-width: 100%;
  height: auto;
  margin: 0 auto;
}

.mermaid-loading {
  font-size: 0.875rem;
  color: var(--vp-c-text-3);
  padding: 0.5rem 0;
}

.mermaid-error {
  text-align: left;
  font-size: 0.875rem;
  color: var(--vp-c-danger-1);
}
</style>
