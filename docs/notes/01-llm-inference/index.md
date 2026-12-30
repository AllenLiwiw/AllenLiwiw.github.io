---
title: 01 · LLM Inference Systems
---

# 01 · LLM Inference Systems

Notes on large language model serving engines, memory optimization, and decoding acceleration.

## Planned Topics
- Prefill vs. decode phases and roofline bottleneck analysis
- PagedAttention, KV cache quantization, and prefix caching (`vLLM` / `SGLang`)
- Continuous batching, chunked prefill, and prefill-decode disaggregation
- Speculative decoding and acceptance-rate trade-offs

> Drop any `.md` file into `docs/notes/01-llm-inference/` to list it here automatically in the sidebar.
