---
title: Edge-Cloud LLM Routing Overview
order: 1
---

# Edge-Cloud LLM Routing Overview

::: important Template Note
This sample note demonstrates the writing features configured in this site: **LaTeX math equations**, **Mermaid architecture diagrams**, syntax-highlighted **code blocks**, structured **tables**, and VitePress **callouts**.
:::

## 1. Motivation

Deploying a frontier cloud LLM for every incoming query incurs unnecessary compute cost and network latency, while relying exclusively on a small language model (SLM) on the edge risks unacceptable quality degradation on complex reasoning tasks.

A **model router** dynamically assigns each query $x$ to the most appropriate model $m \in \mathcal{M} = \{m_{\text{edge}}, m_{\text{cloud}, 1}, \dots, m_{\text{cloud}, K}\}$.

## 2. System Architecture

```mermaid
flowchart LR
    Q["Client Query x"] --> R["Lightweight Edge Router"]
    R -->|"Simple / Latency-Sensitive"| E["On-Device SLM"]
    R -->|"Complex / High-Risk"| C["Cloud Frontier LLM"]
    E -->|"Optional Confidence Check"| V{"Pass Threshold?"}
    V -->|"Yes"| Out["Return Response"]
    V -->|"No (Fallback)"| C
    C --> Out
```

## 3. Cost-Quality Routing Formulation

Given a query distribution $\mathcal{D}$, a routing policy $\pi(x) \in \mathcal{M}$ minimizes a weighted sum of inference cost (monetary cost, FLOPs, or end-to-end latency) and expected task loss:

$$
\min_{\pi} \; \mathbb{E}_{x \sim \mathcal{D}} \left[ c(\pi(x), x) + \lambda \cdot \mathcal{L}(\pi(x), x) \right]
$$

In edge-cloud deployments, the cost term $c(m, x)$ decomposes naturally into local execution cost versus uplink/cloud serving cost:

$$
c(m, x) =
\begin{cases}
c_{\text{edge}}(x), & m = m_{\text{edge}} \\
c_{\text{net}}(x) + c_{\text{cloud}}(m, x), & m \in \mathcal{M}_{\text{cloud}}
\end{cases}
$$

## 4. Comparison of Routing Paradigms

| Paradigm | Decision Timing | Strength | Main Limitation |
| :--- | :--- | :--- | :--- |
| **Static Classifier / Router** | Before decoding | Zero wasted edge tokens on hard queries | Sensitive to domain shift without calibration |
| **Confidence Cascading** | After edge draft | Uses actual model uncertainty signals | Pays edge latency first when falling back |
| **Hybrid Risk-Calibrated** | Pre- + mid-decoding | Balances latency SLOs and worst-case error | Requires lightweight calibration set |

## 5. Minimal Router Prototype (Python)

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
    """Choose the tier minimizing expected cost + lambda * error."""
    score_edge = edge_cost + lam * p_err_edge
    score_cloud = cloud_cost + lam * p_err_cloud
    if score_edge <= score_cloud:
        return RouteDecision("edge_slm", edge_cost, p_err_edge)
    return RouteDecision("cloud_llm", cloud_cost, p_err_cloud)
```

::: tip Extending This Note
When adding real experiments, place figures under a local `assets/` directory (e.g., `./assets/latency-pareto.png`) and reference them with standard Markdown relative links.
:::
