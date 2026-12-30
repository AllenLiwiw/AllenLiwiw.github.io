---
title: 03 · 异构计算与底层加速
---

# 03 · 异构计算与底层加速

记录大模型在异构加速器与多层存储体系下的性能建模与底层优化笔记。

## 规划专题
- 数据中心 GPU、消费级 GPU 与端侧 NPU 算力特性画像
- 量化方案（AWQ、GPTQ、FP8/INT4）与 Kernel 级吞吐对比
- Triton / CUDA 自定义算子开发与调优
- PCIe / NVLink / 网络互连开销对多级协同推理的影响

> 直接在 `docs/zh/notes/03-heterogeneous-computing/` 下新建 `.md` 文件即可自动出现在左侧目录栏。
