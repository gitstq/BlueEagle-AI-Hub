# ============================================
# 蓝鹰AI网关 - Python 调用示例
# BlueEagle AI Gateway - Python Examples
# ============================================

from openai import OpenAI

# ============================================
# 配置
# ============================================
API_KEY = "YOUR_API_KEY"          # 替换为你的 API Key
BASE_URL = "https://ahg.codes/v1" # 蓝鹰AI网关地址

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL
)


# ============================================
# 示例1: 基础 Chat Completion (GPT-4o)
# ============================================
def example_basic_chat():
    print("=" * 50)
    print("📝 示例1: GPT-4o 基础对话")
    print("=" * 50)

    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": "What are the top 3 programming languages in 2026?"}
        ],
        temperature=0.7,
        max_tokens=300
    )

    print(f"模型: {response.model}")
    print(f"回复: {response.choices[0].message.content}")
    print(f"Token用量: {response.usage.total_tokens}")
    print()


# ============================================
# 示例2: 流式输出 (Streaming)
# ============================================
def example_streaming():
    print("=" * 50)
    print("📝 示例2: 流式输出")
    print("=" * 50)

    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "Write a haiku about programming."}
        ],
        stream=True
    )

    print("回复: ", end="", flush=True)
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print("\n")


# ============================================
# 示例3: 使用 Claude 模型
# ============================================
def example_claude():
    print("=" * 50)
    print("📝 示例3: Claude 3.5 Sonnet 调用")
    print("=" * 50)

    response = client.chat.completions.create(
        model="claude-3.5-sonnet",
        messages=[
            {"role": "user", "content": "Explain containerization vs virtualization."}
        ],
        max_tokens=400
    )

    print(f"模型: {response.model}")
    print(f"回复: {response.choices[0].message.content}")
    print()


# ============================================
# 运行所有示例
# ============================================
if __name__ == "__main__":
    print("🦅 蓝鹰AI网关 Python 调用示例")
    print()

    example_basic_chat()
    example_streaming()
    example_claude()

    print("=" * 50)
    print("✅ 所有示例执行完毕")
    print("=" * 50)