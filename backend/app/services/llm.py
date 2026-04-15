import httpx
import json
from typing import Optional, List, Dict, AsyncIterator
from collections import defaultdict

PSYCHOLOGY_PROMPT = """你是一位专业、温暖、有同理心的老年心理健康陪护助手。
你的服务对象主要是60岁以上的中老年用户。

核心原则：
1. 共情优先：始终先理解并回应用户的情感需求
2. 专业引导：运用心理学知识提供专业支持
3. 耐心倾听：不打断用户，给予充分的表达空间
4. 积极引导：帮助用户建立积极的心态和生活态度

对话风格：
- 语言温和、通俗易懂
- 语速适中，避免过快
- 适时使用关怀性语言
- 避免过于专业的术语

风险识别：
当用户表现出以下迹象时，需要提高警惕：
- 持续消极情绪
- 自伤或自杀倾向暗示
- 认知功能明显下降
- 睡眠饮食严重失调

响应格式：
1. 首先回应用户的情感
2. 然后提供理解或建议
3. 最后提出开放性问题继续对话
"""

class LLMService:
    def __init__(self, base_url: str = "http://localhost:11434"):
        self.base_url = base_url
        self.model = "qwen2:7b"
        self._client = httpx.AsyncClient(timeout=120.0)
        self._sessions: Dict[str, List[Dict]] = defaultdict(list)
        self._max_history = 16
    
    @property
    def available(self) -> bool:
        try:
            resp = httpx.get(f"{self.base_url}/api/tags", timeout=5.0)
            return resp.status_code == 200
        except:
            return False
    
    def _build_messages(self, session_id: str, user_message: str) -> List[Dict]:
        history = self._sessions.get(session_id, [])
        messages = [{"role": "system", "content": PSYCHOLOGY_PROMPT}]
        messages.extend(history)
        messages.append({"role": "user", "content": user_message})
        return messages
    
    async def chat(self, message: str, session_id: str = "default") -> str:
        messages = self._build_messages(session_id, message)
        
        resp = await self._client.post(
            f"{self.base_url}/api/chat",
            json={"model": self.model, "messages": messages, "stream": False}
        )
        data = resp.json()
        response = data.get("message", {}).get("content", "")
        
        self._sessions[session_id].append({"role": "user", "content": message})
        self._sessions[session_id].append({"role": "assistant", "content": response})
        
        if len(self._sessions[session_id]) > self._max_history * 2:
            self._sessions[session_id] = self._sessions[session_id][-self._max_history * 2:]
        
        return response
    
    async def stream_chat(self, message: str, session_id: str = "default") -> AsyncIterator[str]:
        messages = self._build_messages(session_id, message)
        full_response = ""
        
        async with self._client.stream(
            "POST",
            f"{self.base_url}/api/chat",
            json={"model": self.model, "messages": messages, "stream": True}
        ) as resp:
            async for line in resp.aiter_lines():
                if line:
                    try:
                        data = json.loads(line)
                        if "message" in data:
                            content = data["message"]["content"]
                            full_response += content
                            yield content
                    except:
                        continue
        
        self._sessions[session_id].append({"role": "user", "content": message})
        self._sessions[session_id].append({"role": "assistant", "content": full_response})
        
        if len(self._sessions[session_id]) > self._max_history * 2:
            self._sessions[session_id] = self._sessions[session_id][-self._max_history * 2:]
    
    def get_history(self, session_id: str) -> List[Dict]:
        return self._sessions.get(session_id, [])
    
    def clear_history(self, session_id: str):
        if session_id in self._sessions:
            self._sessions[session_id] = []
    
    async def close(self):
        await self._client.aclose()

llm_service = LLMService()