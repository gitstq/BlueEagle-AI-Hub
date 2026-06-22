#!/bin/bash
# ============================================
# 蓝鹰AI网关 - cURL 调用示例
# BlueEagle AI Gateway - cURL Examples
# ============================================

# 设置你的 API Key
API_KEY="YOUR_API_KEY"
BASE_URL="https://ahg.codes/v1"

echo "=========================================="
echo "  蓝鹰AI网关 - cURL 调用示例"
echo "=========================================="
echo ""

# ---- Chat Completions (GPT-4o) ----
echo "📝 示例1: GPT-4o Chat Completion"
curl -s $BASE_URL/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "You are a helpful assistant."},
      {"role": "user", "content": "Write a short poem about AI."}
    ],
    "temperature": 0.7
  }' | python3 -m json.tool

echo ""
echo "=========================================="

# ---- Chat Completions (Claude 3.5 Sonnet) ----
echo "📝 示例2: Claude 3.5 Sonnet Chat Completion"
curl -s $BASE_URL/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "claude-3.5-sonnet",
    "messages": [
      {"role": "user", "content": "Explain quantum computing in simple terms."}
    ],
    "max_tokens": 500
  }' | python3 -m json.tool

echo ""
echo "=========================================="

# ---- Streaming Chat ----
echo "📝 示例3: 流式输出 (Streaming)"
curl -s $BASE_URL/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Count from 1 to 5."}
    ],
    "stream": true
  }'

echo ""
echo "=========================================="
echo "✅ 所有示例执行完毕"
echo "=========================================="