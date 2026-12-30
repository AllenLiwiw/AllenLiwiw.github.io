---
title: 技术笔记与知识库
---

# 技术笔记与知识库

这里是我的个人技术文档与科研笔记沉淀区。内容按五个专题目录组织，左侧目录栏由脚本自动扫描生成，并内置离线全文检索（`Ctrl + K`）、LaTeX 数学公式与 Mermaid 架构图支持。

## 专栏导航

| 专栏 | 主要内容 |
| :--- | :--- |
| [01 · 大模型推理系统](/zh/notes/01-llm-inference/) | `vLLM` / `SGLang` 引擎、KV Cache 管理、Continuous Batching、投机采样 |
| [02 · 模型路由与端云协同](/zh/notes/02-model-routing-edge-cloud/) | 成本-质量路由目标建模、不确定性估计、级联推理与端云卸载调度 |
| [03 · 异构计算与底层加速](/zh/notes/03-heterogeneous-computing/) | GPU/NPU 算力特性、量化部署、CUDA/Triton 算子与通信开销分析 |
| [04 · 论文精读笔记](/zh/notes/04-paper-reading/) | 结构化论文阅读卡片、实验基线对比与可延伸研究问题 |
| [05 · 实验环境与工程实践](/zh/notes/05-engineering-notes/) | 可复现评测脚本、集群工作流、Profiling 技巧与 Linux/Docker 沉淀 |

## 日常维护与写作速查指南（3 步极简工作流）

1. **新增笔记**：直接在 `docs/zh/notes/<对应分类>/`（或英文版 `docs/notes/<对应分类>/`）下新建 `.md` 文件，顶部写上 `title`（可选 `order`），**左侧目录会自动更新**，无需手动修改路由配置。
2. **更新个人信息与论文**：编辑 `docs/.vitepress/data/profile.ts`，一次修改即可同步中英双语首页（`/` 与 `/zh/`）。
3. **一键发布**：执行 `git add . ; git commit -m "docs: add note" ; git push`，GitHub Actions 会在约 30–60 秒内自动完成构建并上线至 `https://<your-username>.github.io/`。

::: tip 本地实时预览
在仓库根目录运行 `npm run docs:dev`，即可实时预览 Markdown 排版、公式与 Mermaid 流程图效果。
:::
