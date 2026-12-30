---
title: 端云协同大模型路由概览
order: 1
---

# 端云协同大模型路由概览

::: important 示例样板笔记
本篇笔记用于演示本站内置的科研写作特性：**LaTeX 数学公式**、**Mermaid 架构流程图**、**代码高亮**、**Markdown 对比表格**与 **Callout 提示框**。
:::

## 1. 研究动机

若将所有用户请求无差别发送到云端大模型，会带来高昂的推理成本与网络传输延迟；反之，若完全依赖端侧小模型（SLM），又会在复杂推理或知识密集型任务上出现显著的质量退化。

**模型路由（Model Routing）**的目标是根据输入查询 $x$ 的难度、风险与延迟需求，动态将其分发至最合适的模型 $m \in \mathcal{M} = \{m_{\text{edge}}, m_{\text{cloud}, 1}, \dots, m_{\text{cloud}, K}\}$。

## 2. 端云协同路由架构

```mermaid
flowchart LR
    Q["用户查询 x"] --> R["轻量级端侧路由器"]
    R -->|"简单 / 低延迟敏感"| E["端侧小模型 SLM"]
    R -->|"复杂 / 高风险"| C["云端大模型 LLM"]
    E -->|"可选置信度校验"| V{"达到阈值?"}
    V -->|"是"| Out["直接返回响应"]
    V -->|"否 (回退云端)"| C
    C --> Out
```

## 3. 成本-质量联合优化建模

给定请求分布 $\mathcal{D}$，路由策略 $\pi(x) \in \mathcal{M}$ 可建模为推理开销（算力、费用或端到端延迟）与期望任务损失之间的加权优化：

$$
\min_{\pi} \; \mathbb{E}_{x \sim \mathcal{D}} \left[ c(\pi(x), x) + \lambda \cdot \mathcal{L}(\pi(x), x) \right]
$$

在端云异构部署场景下，成本项 $c(m, x)$ 可进一步拆解为端侧本地开销与上行传输加云端推理开销：

$$
c(m, x) =
\begin{cases}
c_{\text{edge}}(x), & m = m_{\text{edge}} \\
c_{\text{net}}(x) + c_{\text{cloud}}(m, x), & m \in \mathcal{M}_{\text{cloud}}
\end{cases}
$$

## 4. 主流路由范式对比

| 路由范式 | 决策时机 | 主要优势 | 常见局限 |
| :--- | :--- | :--- | :--- |
| **静态分类/学习型路由** | 解码前 | 对困难查询零端侧冗余开销 | 领域分布漂移时需重新校准 |
| **基于置信度的级联推理** | 端侧生成后 | 可直接利用模型自身不确定性信号 | 回退云端时需先承担端侧延迟 |
| **风险校准混合路由** | 预路由 + 途中校验 | 兼顾延迟 SLO 与最坏情况风险控制 | 需要少量校准数据估计误差界 |

## 5. 最小路由原型（Python）

```python
from dataclasses import dataclass
from typing import Literal

Tier = Literal["edge_slm", "cloud_llm"]

@dataclass
class RouteDecision:
    tier: Tier
    estimated_cost: float
    predicted_error: float

def select_tier(
    edge_cost: float,
    cloud_cost: float,
    p_err_edge: float,
    p_err_cloud: float,
    lam: float = 10.0,
) -> RouteDecision:
    """选择使期望成本 + lambda * 错误率最小化的推理层级。"""
    score_edge = edge_cost + lam * p_err_edge
    score_cloud = cloud_cost + lam * p_err_cloud
    if score_edge <= score_cloud:
        return RouteDecision("edge_slm", edge_cost, p_err_edge)
    return RouteDecision("cloud_llm", cloud_cost, p_err_cloud)
```

::: tip 图片与资料引用
写正式笔记时，建议在对应专栏下新建 `assets/` 子目录存放实验曲线或架构图，并使用 `./assets/xxx.png` 相对路径引用。
:::
