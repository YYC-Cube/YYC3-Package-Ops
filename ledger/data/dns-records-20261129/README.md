# DNS 解析记录备份（2026-11-29）

导出工具：aliyun alidns DescribeDomainRecords（default profile / cn-beijing AK）

| 文件 | 内容 |
|---|---|
| dns-records-20261129.csv | 双域全量 212 条（yyc3.top 119 + yyc3.vip 93）人类可读 |
| yyc3.top-records-full.json | yyc3.top 全量机读（合并分页） |
| yyc3.vip-records.json | yyc3.vip 全量机读 |
| yyc3.top-records.json / -p2.json | 原始分页响应（留存） |

## 概览

- 类型分布：CNAME 104 / TXT 107 / A 1
- 主模式：CNAME → yyc-cube.github.io（GitHub Pages 项目页，~94 条）+ 配套 _github-pages-challenge TXT 验证对
- yyc3.vip 内含 → **yanyucloudcube.github.io** 的 8 条 CNAME（另一 GitHub 账号 Pages 血统）
- 特殊：tail.yyc3.vip → A 100.87.159.21（Tailscale IP）；verification TXT（域名验证）；h-agent → queniuaa.com 中转

用途：DNS 灾备重建依据 / 域名迁移对照 / GitHub Pages 项目页清单盘点
