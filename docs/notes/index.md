---
title: Notes & Knowledge Base
---

# Notes & Knowledge Base

Welcome to my personal technical notebook. Notes are organized into five top-level sections, automatically indexed into the left sidebar with full-text offline search (`Ctrl + K`), LaTeX math, and Mermaid diagrams.

## Sections

| Section | Focus |
| :--- | :--- |
| [01 · LLM Inference Systems](/notes/01-llm-inference/) | Serving engines (`vLLM`, `SGLang`), KV cache management, continuous batching, speculative decoding |
| [02 · Model Routing & Edge-Cloud](/notes/02-model-routing-edge-cloud/) | Cost-quality routing objectives, uncertainty estimation, cascading, edge-cloud offloading |
| [03 · Heterogeneous Computing](/notes/03-heterogeneous-computing/) | GPU/NPU performance modeling, quantization, Triton/CUDA kernels, interconnect bottlenecks |
| [04 · Paper Reading Notes](/notes/04-paper-reading/) | Structured paper summaries, key takeaways, baselines, and open research directions |
| [05 · Engineering & Experiments](/notes/05-engineering-notes/) | Evaluation harnesses, cluster workflows, profiling recipes, Linux/Docker utilities |

## How to Maintain This Site (3-Step Markdown Workflow)

1. **Add a Note**: Create a `.md` file inside any folder under `docs/notes/` (or `docs/zh/notes/` for Chinese). Include a YAML `title` (and optional `order`) in the frontmatter — the sidebar updates automatically with no config edits.
2. **Edit Academic Profile / Publications**: Update `docs/.vitepress/data/profile.ts` to maintain both English (`/`) and Chinese (`/zh/`) homepage content from a single file.
3. **Publish**: Commit and push to `main`. GitHub Actions automatically builds and deploys the site to `https://<your-username>.github.io/`.

::: tip Local Live Preview
Run `npm run docs:dev` in the repository root to preview Markdown edits, LaTeX equations, and Mermaid diagrams with hot reload.
:::
