// ============================================
// 蓝鹰AI网关 - Node.js 调用示例
// BlueEagle AI Gateway - Node.js Examples
// ============================================

import OpenAI from 'openai';

// ============================================
// 配置
// ============================================
const API_KEY = 'YOUR_API_KEY';       // 替换为你的 API Key
const BASE_URL = 'https://ahg.codes/v1'; // 蓝鹰AI网关地址

const client = new OpenAI({
  apiKey: API_KEY,
  baseURL: BASE_URL,
});

// ============================================
// 示例1: 基础 Chat Completion (GPT-4o)
// ============================================
async function exampleBasicChat() {
  console.log('='.repeat(50));
  console.log('📝 示例1: GPT-4o 基础对话');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'What are the top 3 programming languages in 2026?' },
    ],
    temperature: 0.7,
    max_tokens: 300,
  });

  console.log(`模型: ${response.model}`);
  console.log(`回复: ${response.choices[0].message.content}`);
  console.log(`Token用量: ${response.usage?.total_tokens}`);
  console.log();
}

// ============================================
// 示例2: 流式输出 (Streaming)
// ============================================
async function exampleStreaming() {
  console.log('='.repeat(50));
  console.log('📝 示例2: 流式输出');
  console.log('='.repeat(50));

  const stream = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'user', content: 'Write a haiku about programming.' },
    ],
    stream: true,
  });

  process.stdout.write('回复: ');
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content || '';
    process.stdout.write(content);
  }
  console.log('\n');
}

// ============================================
// 示例3: 使用 Claude 模型
// ============================================
async function exampleClaude() {
  console.log('='.repeat(50));
  console.log('📝 示例3: Claude 3.5 Sonnet 调用');
  console.log('='.repeat(50));

  const response = await client.chat.completions.create({
    model: 'claude-3.5-sonnet',
    messages: [
      { role: 'user', content: 'Explain containerization vs virtualization.' },
    ],
    max_tokens: 400,
  });

  console.log(`模型: ${response.model}`);
  console.log(`回复: ${response.choices[0].message.content}`);
  console.log();
}

// ============================================
// 运行所有示例
// ============================================
async function main() {
  console.log('🦅 蓝鹰AI网关 Node.js 调用示例\n');

  await exampleBasicChat();
  await exampleStreaming();
  await exampleClaude();

  console.log('='.repeat(50));
  console.log('✅ 所有示例执行完毕');
  console.log('='.repeat(50));
}

main().catch(console.error);