# 情感陪护数字人系统 - 实施工作计划

## TL;DR

> **Summary**: 为中老年群体构建情感陪护虚拟数字人系统，采用2D立绘风格，无需唇形驱动，Python后端+Web前端分离架构，4个Agent并行开发。
> 
> **Deliverables**: 
> - 2-3个2D立绘数字人形象（前端展示）
> - 本地LLM对话系统（Ollama）
> - 流式TTS语音合成
> - 语音识别（Whisper）
> - 心理学知识库+RAG
> - 主动干预闭环
> 
> **Effort**: Large
> **Parallel**: YES - 4 waves
> **Critical Path**: 立项 → 前端2D渲染基础 → 后端API → LLM/TTS集成 → 多模态融合 → 干预闭环

---

## Context

### 项目定位
面向中老年群体的智能情感陪护虚拟数字人系统，通过大语言模型、2D数字人驱动、多模态感知分析，提供7×24小时情感交互支持。

### 用户明确要求（已确认）
- 数字人形象：**2D立绘风格**
- 唇形驱动：**不需要**
- 目标平台：**Python原生 + Web前端**
- 立绘数量：**2-3个形象**
- TTS策略：**流式实时**
- 开发顺序：**先形象后对话**

### 技术选型（已决策）
| 组件 | 方案 | 说明 |
|-----|------|-----|
| 2D动画 | Live2D Cubism / DragonBones | 骨骼动画驱动表情/动作 |
| LLM | Ollama REST API | 本地部署，隐私安全 |
| TTS | CosyVoice / LightTTS | 流式输出，低延迟 |
| ASR | Whisper | 高精度，可本地部署 |
| 后端框架 | FastAPI | Python原生，异步高性能 |
| 前端框架 | React + WebGL/Canvas | 跨平台，渲染2D立绘 |

---

## Work Objectives

### Core Objective
构建完整的情感陪护数字人系统，实现"感知-认知-干预"闭环。

### Deliverables
1. 2-3个可交互的2D立绘数字人形象
2. 本地LLM对话服务（支持上下文≥8轮）
3. 流式TTS语音合成
4. Whisper语音识别
5. 心理学知识库+RAG检索
6. 心理状态评估与主动干预
7. 完整Web前端交互界面

### Definition of Done

| 功能 | 验收条件 | 验证命令 |
|-----|---------|---------|
| 2D立绘渲染 | 角色正常显示，表情/动作切换无卡顿 | Playwright截图验证 |
| LLM对话 | 响应时间≤60秒，上下文≥8轮 | API测试 + 对话轮次验证 |
| 流式TTS | 首字节延迟<800ms，语音连贯 | 计时脚本验证 |
| ASR识别 | WER≤10%（理想环境） | 测试集评估 |
| 知识库问答 | RAG检索准确，相关度≥70% | 查询测试 |
| 干预闭环 | 风险检测响应<5秒 | 集成测试 |

### Must Have
- 2D立绘数字人形象（2-3个）
- 基础表情切换（开心/悲伤/中性等）
- 语音输入输出
- 本地LLM对话生成
- 心理学知识增强
- 简单心理状态评估

### Must NOT Have（明确排除）
- ~~3D数字人建模~~
- ~~唇形同步驱动~~
- ~~实时视频分析~~
- ~~专业心理诊断~~
- ~~云端API依赖~~
- ~~多用户并发支持（首版）~~

---

## Verification Strategy

- **Test decision**: tests-after + 关键路径CI
- **Framework**: pytest (API), Playwright (E2E UI), curl (服务验证)
- **QA Policy**: 每个任务包含happy-path + failure场景
- **Evidence**: `.sisyphus/evidence/task-{N}-{slug}.{ext}`

---

## Execution Strategy

### Parallel Execution Waves

**Wave 1 (立项与基础设施)** - 3个Agent并行
- Agent-1: 项目初始化 + 前端脚手架
- Agent-2: 后端服务初始化 + FastAPI基础
- Agent-3: Ollama部署验证

**Wave 2 (核心服务)** - 2个Agent并行
- Agent-1: 2D立绘资源准备 + 渲染基础
- Agent-2: LLM对话服务 + TTS集成

**Wave 3 (感知与融合)** - 2个Agent并行
- Agent-1: ASR服务 + 前端界面
- Agent-3: 多模态融合 + 知识库

**Wave 4 (闭环与集成)** - 2个Agent并行
- Agent-2: 干预闭环 + API完善
- Agent-3: 前端对接 + 系统测试

**Wave 5 (验证与收尾)** - 4个Agent验证
- 全量E2E测试
- 性能基准测试
- 文档完善

### Agent Dispatch Summary

| Wave | Agent | Tasks | Categories |
|------|-------|-------|------------|
| 1 | Agent-1 (前端) | 项目初始化、前端脚手架 | frontend |
| 1 | Agent-2 (后端) | FastAPI服务、目录结构 | backend |
| 1 | Agent-3 (LLM) | Ollama部署、模型配置 | infra |
| 2 | Agent-1 (前端) | 2D立绘资源、渲染引擎 | frontend |
| 2 | Agent-2 (后端) | LLM服务、TTS服务 | backend |
| 3 | Agent-1 (前端) | ASR集成、Web界面 | frontend |
| 3 | Agent-3 (知识) | 知识库、RAG、多模态融合 | ai |
| 4 | Agent-2 (后端) | 干预闭环、API完善 | backend |
| 4 | Agent-1 (前端) | 前端对接、界面优化 | frontend |
| 5 | ALL | E2E测试、性能验证 | verification |

### Dependency Matrix

```
[Agent-1 前端] ──┬── Wave1: 项目初始化
[Agent-2 后端] ──┤    Wave1: FastAPI基础
[Agent-3 LLM]  ──┘    Wave1: Ollama部署

[Agent-1 前端] ──┬── Wave2: 2D立绘 ← (依赖Wave1完成)
[Agent-2 后端] ──┘    Wave2: LLM+TTS ← (依赖Wave1+Agent-3)

[Agent-1 前端] ──┬── Wave3: ASR+界面 ← (依赖Wave2)
[Agent-3 知识] ──┘    Wave3: 知识库 ← (依赖Wave1)

[Agent-2 后端] ──┬── Wave4: 干预闭环 ← (依赖Wave2+Wave3)
[Agent-1 前端] ──┘    Wave4: 前端对接 ← (依赖Wave2+Wave3)

                 Wave5: 全部验证 ← (依赖Wave4)
```

---

## TODOs

- [ ] 1. 项目初始化与环境搭建

  **What to do**: 创建项目目录结构，初始化Git仓库，配置Python虚拟环境，安装基础依赖（FastAPI/uvicorn/react/antd等），创建docker-compose基础配置。

  **Must NOT do**: 不安装具体模型权重，不配置生产级数据库。

  **Recommended Agent Profile**:
  - Category: `frontend` - Reason: 需要同时协调前后端结构
  - Skills: [`git`, `docker`] - 初始化仓库和容器配置
  - Omitted: [`playwright`] - 初始阶段不需要UI测试

  **Parallelization**: Can Parallel: NO | Wave 1 | Blocks: 2,3,4,5,6,7,8,9,10,11,12 | Blocked By: -

  **References**:
  - Pattern: 项目结构参考`/项目策划文档.md`章节3.2系统架构
  - Config: `pyproject.toml` / `package.json` - 依赖配置

  **Acceptance Criteria**:
  - [ ] Git仓库已初始化，有初始commit
  - [ ] Python虚拟环境可激活，`python --version`输出3.10+
  - [ ] `docker-compose.yml`存在且包含基础服务定义
  - [ ] 前端项目(`frontend/`)可运行`npm install && npm run dev`

  **QA Scenarios**:
  ```
  Scenario: 项目初始化验证
    Tool: Bash
    Steps:
      - cd /项目根目录 && git status
      - python -m venv venv && source venv/bin/activate && python --version
      - docker-compose config
      - cd frontend && npm install && npm run build (验证不报错)
    Expected: 所有命令成功执行，无error输出
    Evidence: .sisyphus/evidence/task-01-init.log

  Scenario: 依赖安装失败处理
    Tool: Bash
    Steps:
      - 模拟npm registry不可达
      - 检查是否有离线包缓存机制
    Expected: 明确的错误提示，不是沉默失败
    Evidence: .sisyphus/evidence/task-01-init-fail.log
  ```

  **Commit**: YES | Message: `feat(project): initial project structure`

---

- [ ] 2. FastAPI后端服务搭建

  **What to do**: 创建`backend/`目录，编写FastAPI主应用，配置CORS/日志/健康检查 endpoint，定义基础API路由结构（/api/v1/chat, /api/v1/tts, /api/v1/asr），创建LLM/TTS/ASR服务封装类占位。

  **Must NOT do**: 不实现具体业务逻辑，不连接真实模型服务。

  **Recommended Agent Profile**:
  - Category: `backend` - Reason: Python FastAPI实现
  - Skills: [`fastapi`, `python`] - 框架使用
  - Omitted: [`llm-finetuning`] - 不涉及模型训练

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: 5,7,9 | Blocked By: 1

  **References**:
  - Pattern: `backend/app/main.py` - FastAPI应用入口
  - Pattern: `backend/app/api/v1/` - API路由结构
  - External: https://fastapi.tiangolo.com/tutorial/

  **Acceptance Criteria**:
  - [ ] `uvicorn backend.app.main:app` 启动无报错
  - [ ] GET `/health` 返回 `{"status": "ok"}`
  - [ ] GET `/api/v1/llm/status` 返回 `{"available": false, "model": null}`
  - [ ] POST `/api/v1/chat` 接受body并返回 `{"response": "", "session_id": ""}`

  **QA Scenarios**:
  ```
  Scenario: FastAPI服务启动
    Tool: Bash
    Steps:
      - cd backend && uvicorn app.main:app --host 0.0.0.0 --port 8000 &
      - sleep 3 && curl http://localhost:8000/health
      - curl -X POST http://localhost:8000/api/v1/chat \
          -H "Content-Type: application/json" \
          -d '{"message": "你好", "session_id": "test-001"}'
      - kill %1
    Expected: 健康检查返回200，chat接口返回正确JSON结构
    Evidence: .sisyphus/evidence/task-02-backend-start.log

  Scenario: CORS配置验证
    Tool: Bash
    Steps:
      - 检查`Access-Control-Allow-Origin`头
      - 验证跨域请求不返回403
    Expected: CORS头正确配置，前端可调用API
    Evidence: .sisyphus/evidence/task-02-cors.log
  ```

  **Commit**: YES | Message: `feat(backend): FastAPI application skeleton`

---

- [ ] 3. Ollama本地LLM部署与验证

  **What to do**: 安装Ollama，下载推荐模型（qwen2:7b或gemma:7b），启动Ollama服务，验证REST API响应，创建`backend/app/services/llm.py`封装类，测试对话生成。

  **Must NOT do**: 不下载过大的模型（>10B参数），不修改Ollama默认端口(11434)。

  **Recommended Agent Profile**:
  - Category: `ai` - Reason: LLM部署与集成
  - Skills: [`ollama`, `python`] - 模型服务
  - Omitted: [`model-finetuning`] - 使用预训练模型

  **Parallelization**: Can Parallel: YES | Wave 1 | Blocks: 5,7 | Blocked By: 1

  **References**:
  - API: http://localhost:11434/api/chat - Ollama REST API
  - Model: ollama pull qwen2:7b 或 ollama pull gemma:7b
  - External: https://github.com/ollama/ollama

  **Acceptance Criteria**:
  - [ ] `ollama serve` 启动成功，监听11434端口
  - [ ] `curl http://localhost:11434/api/tags` 返回模型列表
  - [ ] POST `/api/chat` 请求在60秒内返回completion
  - [ ] 上下文≥8轮对话保持连贯

  **QA Scenarios**:
  ```
  Scenario: Ollama服务健康检查
    Tool: Bash
    Steps:
      - ollama serve &
      - sleep 5 && curl http://localhost:11434/api/tags
      - pkill -f ollama
    Expected: 返回JSON包含models数组
    Evidence: .sisyphus/evidence/task-03-ollama-health.log

  Scenario: LLM对话响应时间
    Tool: Bash
    Steps:
      - 记录开始时间
      - curl -X POST http://localhost:11434/api/chat \
          -d '{"model":"qwen2:7b","messages":[{"role":"user","content":"你好"}]}'
      - 记录结束时间，计算延迟
    Expected: 响应时间≤60秒
    Evidence: .sisyphus/evidence/task-03-llm-latency.log
  ```

  **Commit**: YES | Message: `feat(llm): Ollama deployment and integration`

---

- [ ] 4. 前端React项目与2D渲染基础

  **What to do**: 创建`frontend/`目录，初始化React+TS项目（Vite），配置Ant Design组件库，搭建基础页面结构（聊天界面、数字人展示区），集成Live2D Cubism SDK或DragonBonesJS，创建Canvas/WebGL渲染层占位。

  **Must NOT do**: 不硬编码具体角色立绘资源，不实现复杂动画。

  **Recommended Agent Profile**:
  - Category: `frontend` - Reason: Web前端开发
  - Skills: [`react`, `typescript`, `webgl`] - 前端技术栈
  - Omitted: [`ui-design`] - 基础UI不涉及设计

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 6,8 | Blocked By: 1

  **References**:
  - SDK: Live2D Cubism Web SDK - https://github.com/Live2D/CubismWebSamples
  - Framework: React 18 + Vite + TypeScript
  - UI: Ant Design Mobile - https://antm.mobile.com/

  **Acceptance Criteria**:
  - [ ] `cd frontend && npm run dev` 启动成功，端口5173
  - [ ] 访问 http://localhost:5173 显示基础界面
  - [ ] 数字人展示区域存在（Canvas元素）
  - [ ] 聊天输入框可输入文本

  **QA Scenarios**:
  ```
  Scenario: 前端服务启动
    Tool: Bash
    Steps:
      - cd frontend && npm install && npm run dev &
      - sleep 10 && curl http://localhost:5173
      - kill %1
    Expected: HTTP 200响应，包含React应用根元素
    Evidence: .sisyphus/evidence/task-04-frontend-start.log

  Scenario: Canvas渲染区域存在
    Tool: Playwright
    Steps:
      - page.goto('http://localhost:5173')
      - page.waitForSelector('#digital-human-canvas', timeout=5000)
    Expected: Canvas元素存在且可见
    Evidence: .sisyphus/evidence/task-04-canvas.png
  ```

  **Commit**: YES | Message: `feat(frontend): React project with 2D rendering base`

---

- [ ] 5. LLM对话服务集成

  **What to do**: 在`backend/app/services/llm.py`实现Ollama API调用封装，对接FastAPI `/api/v1/chat` endpoint，实现对话历史管理（Redis session或内存），实现流式输出支持（Server-Sent Events），集成心理学Prompt模板。

  **Must NOT do**: 不实现复杂记忆系统，不实现RAG（属于其他任务）。

  **Recommended Agent Profile**:
  - Category: `backend` - Reason: LLM API集成
  - Skills: [`fastapi`, `python`, `redis`] - 后端服务
  - Omitted: [`model-finetuning`] - 不训练模型

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 7,9 | Blocked By: 2,3

  **References**:
  - API: `backend/app/services/llm.py` - LLM服务封装
  - API: http://localhost:11434/api/chat - Ollama聊天API
  - Prompt: 参考`项目策划文档.md`章节5.2.3

  **Acceptance Criteria**:
  - [ ] POST `/api/v1/chat` 正确转发到Ollama并返回响应
  - [ ] 支持stream模式，响应分块传输
  - [ ] 多轮对话上下文保持一致（≥8轮）
  - [ ] 响应时间≤60秒

  **QA Scenarios**:
  ```
  Scenario: 正常对话流程
    Tool: Bash
    Steps:
      - curl -X POST http://localhost:8000/api/v1/chat \
          -H "Content-Type: application/json" \
          -d '{"message": "今天心情不好", "session_id": "test-001"}'
    Expected: 返回包含LLM生成的对话响应

  Scenario: 多轮上下文保持
    Tool: Bash
    Steps:
      - 发送多条消息到同一session_id
      - 验证后续回复与前文相关
    Expected: 上下文≥8轮保持连贯
    Evidence: .sisyphus/evidence/task-05-multiturn.log
  ```

  **Commit**: YES | Message: `feat(llm): LLM conversation service with context`

---

- [ ] 6. 2D立绘资源集成与表情渲染

  **What to do**: 准备2-3个2D立绘角色资源（可使用公开Live2D示例或占位图），集成Live2D Cubism Expression系统到前端，实现表情切换API（开心/悲伤/惊讶/中性等5种以上），实现基础动作动画（站立/挥手/点头），创建角色切换组件。

  **Must NOT do**: 不实现复杂骨骼动画，不实现唇形同步。

  **Recommended Agent Profile**:
  - Category: `frontend` - Reason: 2D角色渲染
  - Skills: [`webgl`, `canvas`, `live2d`] - 2D渲染技术
  - Omitted: [`3d-modeling`] - 不做3D

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 8 | Blocked By: 4

  **References**:
  - SDK: Live2D Cubism Web Samples - https://github.com/Live2D/CubismWebSamples
  - Expression: https://docs.live2d.com/4.2/en/cubism-editor-manual/facial-expression-system/
  - Assets: 使用公开示例资源或placeholder图片

  **Acceptance Criteria**:
  - [ ] 2-3个角色可切换显示
  - [ ] 表情切换<500ms响应
  - [ ] 动作动画流畅播放
  - [ ] 角色在Canvas中居中显示

  **QA Scenarios**:
  ```
  Scenario: 角色显示与切换
    Tool: Playwright
    Steps:
      - page.goto('http://localhost:5173')
      - 等待Canvas加载完成
      - 点击角色切换按钮
      - 验证Canvas内容更新
    Expected: 角色正确切换，无黑屏/闪烁
    Evidence: .sisyphus/evidence/task-06-character-switch.png

  Scenario: 表情切换
    Tool: Playwright
    Steps:
      - 调用页面evaluate切换表情
      - 截图验证表情变化
    Expected: 5种以上表情可区分
    Evidence: .sisyphus/evidence/task-06-expressions/
  ```

  **Commit**: YES | Message: `feat(character): 2D illustration characters with expressions`

---

- [ ] 7. 流式TTS语音合成服务

  **What to do**: 集成CosyVoice或Coqui TTS，实现流式音频输出，创建`backend/app/services/tts.py`封装，创建SSE endpoint `/api/v1/tts/stream`，前端Audio元素播放流式音频，对接LLM输出自动朗读。

  **Must NOT do**: 不实现高质量离线TTS训练，不实现多语言混合。

  **Recommended Agent Profile**:
  - Category: `ai` - Reason: TTS服务集成
  - Skills: [`python`, `audio`] - 音频处理
  - Omitted: [`model-training`] - 使用预训练模型

  **Parallelization**: Can Parallel: YES | Wave 2 | Blocks: 9,10 | Blocked By: 2

  **References**:
  - TTS: CosyVoice - https://github.com/FunAudioLLM/CosyVoice
  - TTS: Coqui TTS - https://github.com/coqui-ai/TTS
  - API: `/api/v1/tts/stream` - SSE流式endpoint

  **Acceptance Criteria**:
  - [ ] TTS服务启动成功
  - [ ] 文本输入后<2秒开始音频输出
  - [ ] 音频播放流畅，无明显截断
  - [ ] 首字节延迟<800ms

  **QA Scenarios**:
  ```
  Scenario: TTS流式输出
    Tool: Bash
    Steps:
      - curl -X POST http://localhost:8000/api/v1/tts/stream \
          -d '{"text": "今天天气真好", "voice": "default"}' \
          --output /tmp/tts_test.wav
      - timeout 10 aplay /tmp/tts_test.wav 2>/dev/null || echo "Audio generated"
    Expected: 音频文件生成且可播放

  Scenario: TTS延迟测试
    Tool: Bash
    Steps:
      - 记录开始时间
      - 发送TTS请求
      - 记录收到首字节时间
      - 计算延迟
    Expected: 首字节延迟<800ms
    Evidence: .sisyphus/evidence/task-07-tts-latency.log
  ```

  **Commit**: YES | Message: `feat(tts): streaming TTS service integration`

---

- [ ] 8. ASR语音识别服务

  **What to do**: 集成Whisper（openai-whisper或faster-whisper），创建`backend/app/services/asr.py`封装，创建`/api/v1/asr` endpoint实现录音上传识别，前端WebRTC录音采集，对接语音输入到对话流程。

  **Must NOT do**: 不实现实时流式ASR（Wave2版本），不实现噪声抑制高级算法。

  **Recommended Agent Profile**:
  - Category: `ai` - Reason: ASR服务
  - Skills: [`python`, `audio`, `whisper`] - 语音识别
  - Omitted: [`model-training`] - 使用预训练模型

  **Parallelization**: Can Parallel: YES | Wave 3 | Blocks: 10 | Blocked By: 1,2

  **References**:
  - ASR: faster-whisper - https://github.com/guillaumekln/faster-whisper
  - API: `/api/v1/asr` - 语音识别endpoint
  - Frontend: WebRTC录音

  **Acceptance Criteria**:
  - [ ] Whisper模型加载成功
  - [ ] 音频文件上传后<10秒返回文本
  - [ ] 中文识别准确率满足基本可用
  - [ ] 支持wav/mp3格式

  **QA Scenarios**:
  ```
  Scenario: ASR识别测试
    Tool: Bash
    Steps:
      - 准备测试音频文件（中文5秒）
      - curl -X POST http://localhost:8000/api/v1/asr \
          -F "audio=@/path/to/test.wav"
      - 验证返回文本非空
    Expected: 返回识别的中文文本

  Scenario: ASR错误处理
    Tool: Bash
    Steps:
      - 发送空音频
      - 发送损坏的音频文件
    Expected: 返回4xx错误码，错误信息明确
    Evidence: .sisyphus/evidence/task-08-asr-error.log
  ```

  **Commit**: YES | Message: `feat(asr): Whisper ASR service integration`

---

- [ ] 9. 前端对话界面与交互流程

  **What to do**: 实现完整聊天界面（消息列表、输入框、发送按钮），实现语音输入按钮（WebRTC录音），实现流式响应展示（打字机效果），实现数字人表情/动作联动（对话触发表情变化），实现对话历史显示。

  **Must NOT do**: 不实现复杂富文本消息，不实现消息撤回/编辑。

  **Recommended Agent Profile**:
  - Category: `frontend` - Reason: 界面交互开发
  - Skills: [`react`, `typescript`, `webrtc`] - 前端交互
  - Omitted: [`ui-design`] - 基础交互

  **Parallelization**: Can Parallel: YES | Wave 3 | Blocks: 10 | Blocked By: 4,5,6

  **References**:
  - UI组件: Ant Design List + Input
  - WebRTC: navigator.mediaDevices.getUserMedia
  - SSE: EventSource for streaming

  **Acceptance Criteria**:
  - [ ] 消息发送后显示在列表中
  - [ ] LLM回复以流式方式显示（逐字出现）
  - [ ] 语音输入按钮可录音
  - [ ] 对话触发数字人表情变化

  **QA Scenarios**:
  ```
  Scenario: 文本对话流程
    Tool: Playwright
    Steps:
      - page.goto('http://localhost:5173')
      - 等待页面加载
      - 在输入框输入"你好"
      - 点击发送按钮
      - 等待回复出现
    Expected: 对话正常完成，消息显示在列表中

  Scenario: 流式响应显示
    Tool: Playwright
    Steps:
      - 发送长消息触发LLM生成
      - 观察回复是否逐字/逐句显示
    Expected: 流式效果可见，非一次性全部显示
    Evidence: .sisyphus/evidence/task-09-streaming.gif
  ```

  **Commit**: YES | Message: `feat(ui): chat interface with streaming responses`

---

- [ ] 10. 心理学知识库与RAG检索

  **What to do**: 收集心理学知识语料（GAD-7/PHQ-9量表、CBT技巧、正念冥想指导等），使用ChromaDB或FAISS构建向量数据库，实现RAG检索流程，在Prompt中注入相关知识，实现心理状态关键词检测。

  **Must NOT do**: 不实现专业心理诊断，不实现治疗方案推荐。

  **Recommended Agent Profile**:
  - Category: `ai` - Reason: 知识库构建
  - Skills: [`rag`, `chroma`, `python`] - 知识检索
  - Omitted: [`model-training`] - 不训练模型

  **Parallelization**: Can Parallel: YES | Wave 3 | Blocks: 11 | Blocked By: 2

  **References**:
  - RAG: ChromaDB - https://docs.trychroma.com/
  - Knowledge: `项目策划文档.md`章节5.6心理学知识库
  - Embedding: sentence-transformers

  **Acceptance Criteria**:
  - [ ] 知识库包含≥100条心理学知识
  - [ ] RAG检索返回相关知识（相关度≥70%）
  - [ ] LLM回复体现心理学知识
  - [ ] 关键词检测准确

  **QA Scenarios**:
  ```
  Scenario: RAG检索准确性
    Tool: Bash
    Steps:
      - 向RAG系统发送"焦虑怎么办"
      - 检查返回的知识是否相关
    Expected: 返回关于焦虑的心理学知识

  Scenario: 知识增强对话
    Tool: Bash
    Steps:
      - 发送涉及心理问题的对话
      - 检查LLM回复是否引用知识库
    Expected: 回复包含心理学知识，非泛泛而谈
    Evidence: .sisyphus/evidence/task-10-rag-chat.log
  ```

  **Commit**: YES | Message: `feat(rag): psychology knowledge base with RAG`

---

- [ ] 11. 主动干预闭环实现

  **What to do**: 实现心理状态评估模块（基于对话内容+ASR语调分析），实现风险关键词检测（自杀/自伤/绝望等），实现三级干预策略（日常陪伴→心理支持→风险预警），实现干预触发与记录，对接紧急联络功能（显示提示，非自动拨打）。

  **Must NOT do**: 不自动联系紧急服务，不实现专业心理治疗，不存储敏感隐私数据。

  **Recommended Agent Profile**:
  - Category: `ai` - Reason: 干预逻辑实现
  - Skills: [`python`, `nlp`] - 自然语言处理
  - Omitted: [`model-training`] - 不训练模型

  **Parallelization**: Can Parallel: YES | Wave 4 | Blocks: 12 | Blocked By: 5,7,8,10

  **References**:
  - Logic: `项目策划文档.md`章节5.7主动干预闭环
  - Assessment: GAD-7/PHQ-9量表
  - Keywords: 自杀/自伤/绝望等风险词表

  **Acceptance Criteria**:
  - [ ] 风险关键词检测响应<5秒
  - [ ] 检测到风险时显示预警提示
  - [ ] 干预策略正确匹配风险等级
  - [ ] 干预记录可查询

  **QA Scenarios**:
  ```
  Scenario: 风险关键词检测
    Tool: Bash
    Steps:
      - 发送包含风险词的对话
      - 检查是否触发预警
    Expected: 检测到"活着没意思"等表达时触发干预

  Scenario: 三级干预策略
    Tool: Bash
    Steps:
      - 发送不同风险级别的对话
      - 验证对应级别的干预策略
    Expected: 低风险→日常陪伴，中风险→心理支持，高风险→预警
    Evidence: .sisyphus/evidence/task-11-intervention.log
  ```

  **Commit**: YES | Message: `feat(intervention): active intervention loop system`

---

- [ ] 12. 系统集成与E2E测试

  **What to do**: 前后端联调（API对接验证），完整对话流程测试（语音输入→ASR→LLM→TTS→表情），性能基准测试（延迟/并发），错误处理验证（服务宕机降级），文档完善（README/使用说明）。

  **Must NOT do**: 不进行大规模压力测试，不实现生产级监控。

  **Recommended Agent Profile**:
  - Category: `unspecified-high` - Reason: 需要全局视角
  - Skills: [`playwright`, `pytest`, `performance`] - 测试技能
  - Omitted: - 

  **Parallelization**: Can Parallel: NO | Wave 5 | Blocks: - | Blocked By: 4,5,6,7,8,9,10,11

  **References**:
  - Test: pytest + Playwright
  - Config: docker-compose.yml
  - Docs: README.md

  **Acceptance Criteria**:
  - [ ] 完整对话流程可运行
  - [ ] 端到端延迟<5秒（语音输入到语音输出）
  - [ ] 所有API endpoint正确响应
  - [ ] 服务宕机时优雅降级
  - [ ] README文档完整

  **QA Scenarios**:
  ```
  Scenario: 完整对话流程
    Tool: Playwright
    Steps:
      - 启动所有服务
      - 点击语音输入按钮
      - 说"今天心情不好"
      - 等待数字人回复并播放语音
      - 验证表情动作变化
    Expected: 完整流程正常运行

  Scenario: 服务降级
    Tool: Bash
    Steps:
      - 停止Ollama服务
      - 尝试发送消息
      - 验证系统提示LLM不可用
      - 重启Ollama
    Expected: 优雅降级，不是崩溃
    Evidence: .sisyphus/evidence/task-12-degradation.log
  ```

  **Commit**: YES | Message: `feat(integration): end-to-end system integration`

---

## Final Verification Wave (MANDATORY)

> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.

- [ ] F1. Plan Compliance Audit — oracle
  - 验证所有任务符合项目策划文档要求
  - 验证技术选型与文档一致
  - 验证排除项（唇形驱动/3D等）已排除

- [ ] F2. Code Quality Review — unspecified-high
  - 代码风格一致性
  - 无明显安全漏洞
  - 基础错误处理完整

- [ ] F3. Real Manual QA — unspecified-high
  - 手动执行关键路径
  - 验证用户体验

- [ ] F4. Scope Fidelity Check — deep
  - 验证Must Have全部实现
  - 验证Must NOT Have全部排除
  - 验证边界情况处理

---

## Commit Strategy

| 任务 | Commit Message |
|-----|---------------|
| 1 | `feat(project): initial project structure` |
| 2 | `feat(backend): FastAPI application skeleton` |
| 3 | `feat(llm): Ollama deployment and integration` |
| 4 | `feat(frontend): React project with 2D rendering base` |
| 5 | `feat(llm): LLM conversation service with context` |
| 6 | `feat(character): 2D illustration characters with expressions` |
| 7 | `feat(tts): streaming TTS service integration` |
| 8 | `feat(asr): Whisper ASR service integration` |
| 9 | `feat(ui): chat interface with streaming responses` |
| 10 | `feat(rag): psychology knowledge base with RAG` |
| 11 | `feat(intervention): active intervention loop system` |
| 12 | `feat(integration): end-to-end system integration` |

---

## Success Criteria

| 维度 | 指标 | 目标 | 验证 |
|-----|------|-----|------|
| 功能 | 2D立绘数量 | 2-3个 | 截图验证 |
| 功能 | 表情种类 | ≥5种 | UI测试 |
| 性能 | LLM响应时间 | ≤60秒 | API测试 |
| 性能 | TTS首字节延迟 | <800ms | 计时测试 |
| 性能 | 端到端延迟 | <5秒 | E2E测试 |
| 质量 | API测试通过率 | ≥90% | CI验证 |
| 质量 | E2E测试通过率 | ≥80% | Playwright |
