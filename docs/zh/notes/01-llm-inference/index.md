---
title: 01 · 大模型推理系统
---

# 01 · 大模型推理系统

记录大语言模型服务引擎、显存优化与解码加速相关的原理分析与源码笔记。

## 规划专题
- Prefill / Decode 阶段划分与 Roofline 瓶颈建模
- PagedAttention、KV Cache 量化与前缀复用（`vLLM` / `SGLang`）
- Continuous Batching、Chunked Prefill 与 PD 分离架构
- 投机采样（Speculative Decoding）与接受率权衡分析

> 直接在 `docs/zh/notes/01-llm-inference/` 下新建 `.md` 文件即可自动出现在左侧目录栏。
