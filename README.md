# 情感陪护数字人系统

基于 AI 大语言模型的情感陪护虚拟数字人系统，面向中老年群体提供心理健康支持。

## 技术架构

- **后端**: FastAPI + Python 3.10+
- **前端**: React + TypeScript + Vite
- **LLM**: Ollama (gemma:2b)
- **部署**: Docker Compose

## 项目结构

```
metahuman/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI 应用入口
│   │   ├── api/v1/           # API 路由
│   │   └── services/         # 服务模块
│   │       ├── llm.py        # LLM 对话服务
│   │       ├── tts.py        # TTS 语音合成
│   │       ├── asr.py         # ASR 语音识别
│   │       ├── knowledge.py   # 心理学知识库
│   │       └── intervention.py # 干预服务
│   └── pyproject.toml
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # 主应用
│   │   ├── components/       # UI 组件
│   │   │   ├── CharacterDisplay.tsx
│   │   │   ├── Chat.tsx
│   │   │   └── index.ts
│   │   └── styles.css
│   └── package.json
├── docker-compose.yml
└── README.md
```

## 快速启动

### 1. 启动后端服务

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn httpx pydantic python-multipart
uvicorn app.main:app --host 0.0.0.0 --port 8080
```

### 2. 启动 Ollama (需要预先安装)

```bash
ollama serve
ollama pull gemma:2b
```

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

### 4. Docker Compose (可选)

```bash
docker-compose up
```

## API 接口

### 健康检查
```
GET /health
```

### LLM 对话
```
POST /api/v1/chat
{
  "message": "你好",
  "session_id": "default"
}
```

### 流式对话
```
POST /api/v1/chat/stream
```

### 干预状态
```
GET /api/v1/intervention/status/{session_id}
```

### 知识库检索
```
GET /api/v1/knowledge/search?q=焦虑
```

### TTS 状态
```
GET /api/v1/tts/status
```

### ASR 状态
```
GET /api/v1/asr/status
```

## 功能特性

- ✅ 2D 立绘数字人形象（3个角色切换）
- ✅ 6种表情切换（neutral/happy/sad/surprised/thinking/worried）
- ✅ LLM 对话（支持上下文 16 轮）
- ✅ 心理学知识库（10+ 知识条目）
- ✅ 风险检测与干预（三级：低/中/高）
- ✅ 流式响应（SSE）
- ✅ 心理学 Prompt 模板

## 干预等级

| 等级 | 描述 | 触发条件 |
|-----|------|---------|
| 低 | 日常陪伴 | 无风险关键词 |
| 中 | 心理支持 | 检测到 1 个风险词 |
| 高 | 风险预警 | 检测到 2+ 风险词 |

## 风险关键词

自杀、自伤、不想活、活着没意思、死了算了、绝望、无助等。

## 心理学知识库

包含以下类别：
- 评估工具（GAD-7、PHQ-9）
- 干预策略（CBT、正念冥想）
- 健康教育（睡眠、社交、运动、营养）
- 危机干预（自杀风险识别）
- 沟通技巧（共情沟通）

## 开发说明

### 添加新的服务

在 `backend/app/services/` 目录下创建新的服务模块：

```python
# backend/app/services/example.py
class ExampleService:
    def __init__(self):
        self.available = True
    
    async def process(self, data):
        return result

example_service = ExampleService()
```

### 更新 API 路由

在 `backend/app/main.py` 中添加新的路由和调用新服务。

## License

MIT