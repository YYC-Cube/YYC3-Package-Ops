# 依赖引用检查 20261122

> 工具：scripts/deps-check.mjs ｜ npm 状态复用 snapshot-20261123.json ｜ 明细：[yyc3-deps-check-20261122.csv](./yyc3-deps-check-20261122.csv)

## 分类统计

| 分类 | 数量 |
|---|---|
| 内部接线保留 | 524 |
| 其他需处理 | 76 |
| P0断链 | 57 |
| 版本一致 | 52 |
| 防降级跳过 | 24 |
| 跨主版本待评估 | 13 |

## P0 断链分布（57 条）

| 仓 | P0 数 |
|---|---|
| ?/projects/YYC3-Mobile-Intelligent-AI-System | 39 |
| personal/YYC3-DeepStack-Matrix | 11 |
| ?/projects/YYC3-Cube-AI-Family-API-Console | 3 |
| personal/YYC3-AI-Agent-Archive | 2 |
| personal/YYC3-AI-FAmily-Agent | 2 |

---
生成：`node scripts/deps-check.mjs`
