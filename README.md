<div align="center">

# 🦅 蓝鹰AI网关 · BlueEagle AI Gateway

### 全球顶尖大模型统一API网关 — 一站式接入所有主流AI模型

[![GitHub Stars](https://img.shields.io/badge/Stars-蓝鹰AI网关-blue?style=flat-square&logo=github)]()
[![Price: 0.09x](https://img.shields.io/badge/价格-仅官方9%25-success?style=flat-square&logo=coinbase)]()
[![1:1 Ratio](https://img.shields.io/badge/充值-1:1比例-orange?style=flat-square)]()
[![Official Pool](https://img.shields.io/badge/号池-100%25原生官方-brightgreen?style=flat-square)]()
[![API Compatible](https://img.shields.io/badge/兼容-OpenAI规范-8A2BE2?style=flat-square)]()
[![Website](https://img.shields.io/badge/官网-ahg.codes-FF6B6B?style=flat-square&logo=google-chrome)](https://ahg.codes)

**[🌐 官网](https://ahg.codes)** · **[🚀 快速开始](#-快速开始)** · **[💰 计费说明](#-充值与计费说明)** · **[📋 支持模型](#-支持模型列表)**

</div>

---

## 📖 项目简介

**蓝鹰AI网关 (BlueEagle AI Gateway)** 是一个高性能、高可用的 **AI大模型统一API网关平台**。我们聚合全球顶级AI模型供应商的官方API，通过智能路由、负载均衡和故障切换机制，为开发者和企业提供**稳定、高效、极致性价比**的AI模型调用服务。

> 💡 **一句话总结**：以官方 **9% 的价格**，享受 **100% 原生官方号池** 的顶级AI模型服务，且充值 **1元 = 1美元额度**。

---

## ✨ 核心优势

| 优势 | 说明 |
|------|------|
| 🔥 **极致性价比** | **消耗倍率仅 0.09x** — 仅为官方定价的 **9%**，行业最低水平 |
| 💎 **1:1 充值比例** | 充 **1元人民币 = 1美元官方额度**，无任何隐形损耗 |
| 🏆 **100% 原生号池** | 全部使用官方直连账号池，**无掺假、无共享、无二次中转**，质量有保障 |
| ⚡ **毫秒级故障切换** | 多账号智能负载均衡 + 自动故障转移，保障服务持续可用 |
| 🔌 **零代码迁移** | **完全兼容 OpenAI API 接口规范**，只需修改 `base_url` 一键切换 |
| 🆓 **免费测试** | 注册即送测试额度，**零成本体验**我们的服务质量 |

---

## 📋 支持模型列表

| 模型系列 | 提供商 | 状态 |
|---------|--------|:----:|
| GPT-4o / GPT-4o-mini / GPT-4-turbo | OpenAI | ✅ 已支持 |
| GPT-3.5-turbo 全系列 | OpenAI | ✅ 已支持 |
| Claude 3.5 Sonnet / Opus / Haiku | Anthropic | ✅ 已支持 |
| Claude 4 全系列 | Anthropic | ✅ 已支持 |
| Gemini 1.5 Pro / Flash / Ultra | Google | ✅ 已支持 |
| Gemini 2.0 全系列 | Google | ✅ 已支持 |
| Antigravity 全系列 | Antigravity | ✅ 已支持 |
| DeepSeek-V3 / DeepSeek-R1 | DeepSeek | 🔜 即将支持 |
| 通义千问 2.5 / Max | 阿里云 | 🔜 即将支持 |
| Llama 3 / 3.1 (70B, 405B) | Meta | 🔜 即将支持 |

---

## 🚀 快速开始

### 1. 获取 API Key

访问 **[https://ahg.codes](https://ahg.codes)** 注册账号并获取您的专属 API Key。

### 2. 修改 API 地址

所有请求的 `base_url` 统一设置为：

```
https://ahg.codes/v1
```

### 3. 调用示例

#### ⚡ cURL

```bash
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Hello! What can you do?"}
    ],
    "temperature": 0.7
  }'
```

#### 🐍 Python

```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_API_KEY",
    base_url="https://ahg.codes/v1"
)

response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello! What can you do?"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

#### 🟢 Node.js

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'YOUR_API_KEY',
  baseURL: 'https://ahg.codes/v1'
});

async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello! What can you do?' }
    ],
    temperature: 0.7
  });

  console.log(response.choices[0].message.content);
}

main();
```

---

## 💰 充值与计费说明

### 充值比例

| 项目 | 说明 |
|------|------|
| 💵 充值比例 | **1:1** — 充值 **1 元人民币 = 1 美元官方额度** |
| 🔄 额度有效期 | **永久有效，用不完不清零** |
| 📊 计费方式 | **按量计费**，用多少付多少 |

### 费用对比示例

| 模型 | OpenAI 官方价格 | 蓝鹰网关价格 | 节省 |
|-----|:-------------:|:-----------:|:---:|
| GPT-4o (per 1M input tokens) | $5.00 | **$0.45** | 91% |
| GPT-4o (per 1M output tokens) | $15.00 | **$1.35** | 91% |
| Claude 3.5 Sonnet (per 1M input) | $3.00 | **$0.27** | 91% |
| Claude 3.5 Sonnet (per 1M output) | $15.00 | **$1.35** | 91% |

> ✅ **计算公式**：蓝鹰价格 = 官方价格 × 0.09
> 
> ✅ **实际人民币成本**：蓝鹰价格 × 汇率（因 1:1 充值，无需额外换算）

---

## ⚔️ 竞品对比

| 对比维度 | 🦅 蓝鹰AI网关 | 其他中转站 | 官方直连 |
|---------|:-----------:|:---------:|:-------:|
| **价格倍率** | **0.09x** | 0.3x ~ 1.0x | 1.0x |
| **充值比例** | **1:1 (1元=1美元)** | 浮动比例 | 美元直充 |
| **号池质量** | **100% 原生官方** | 共享/掺假 | 官方 |
| **故障切换** | **毫秒级自动切换** | 手动/无 | 无 |
| **兼容性** | **完全兼容 OpenAI** | 部分兼容 | 原生 |
| **免费测试** | ✅ 注册即送 | ❌ 通常不提供 | ❌ 需付费 |
| **额度有效期** | **永久有效** | 有时限 | 有时限 |

---

## 📞 联系与支持

| 方式 | 详情 |
|------|------|
| 🌐 **官方网站** | [https://ahg.codes](https://ahg.codes) |
| 📧 **商务合作** | 访问官网联系客服 |
| 💬 **技术支持** | 官网在线客服 / 工单系统 |
| 📚 **API 文档** | 官网提供完整 API 参考文档 |

---

## ⚠️ 免责声明

- 蓝鹰AI网关是一个 **API 聚合与路由平台**，旨在为开发者提供便捷的模型访问服务。
- 本仓库仅用于**项目展示和技术交流**，不包含任何破解、逆向工程或侵权内容。
- 用户在使用本服务时，应遵守各模型供应商的**使用条款和政策**。
- 所有模型服务的最终所有权和解释权归各模型提供商所有。

---

<div align="center">

**🦅 蓝鹰AI网关 — 让AI触手可及**

[![GitHub](https://img.shields.io/badge/GitHub-BlueEagle--AI--Hub-181717?style=flat-square&logo=github)](https://github.com/gitstq/BlueEagle-AI-Hub)
[![Website](https://img.shields.io/badge/官网-ahg.codes-FF6B6B?style=flat-square)](https://ahg.codes)

**⭐ 如果这个项目对您有帮助，请给我们一个 Star！**

</div>