from fastapi import FastAPI, UploadFile, File, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel
import logging
import sys
import os
import json

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

app = FastAPI(title="Metahuman Backend", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"

class ChatResponse(BaseModel):
    response: str
    session_id: str
    risk_level: str = "low"
    intervention_triggered: bool = False

llm_service = None
tts_service = None
asr_service = None
intervention_service = None

def get_llm_service():
    global llm_service
    if llm_service is None:
        from app.services.llm import LLMService
        llm_service = LLMService()
    return llm_service

def get_tts_service():
    global tts_service
    if tts_service is None:
        from app.services.tts import TTSService
        tts_service = TTSService()
    return tts_service

def get_asr_service():
    global asr_service
    if asr_service is None:
        from app.services.asr import ASRService
        asr_service = ASRService()
    return asr_service

def get_intervention_service():
    global intervention_service
    if intervention_service is None:
        from app.services.intervention import InterventionService
        intervention_service = InterventionService()
    return intervention_service

@app.get("/health")
async def health_check():
    return {"status": "ok"}

@app.get("/api/v1/llm/status")
async def llm_status():
    service = get_llm_service()
    return {"available": service.available, "model": service.model}

@app.post("/api/v1/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    intervention = get_intervention_service()
    risk_level, risk_score = intervention.update_session_risk(request.session_id, request.message)
    
    intervention_triggered = False
    intervention_response = intervention.get_intervention_response(risk_level, request.message)
    
    service = get_llm_service()
    response = await service.chat(request.message, request.session_id)
    
    if intervention_response:
        response = intervention_response + "\n\n" + response
        intervention_triggered = True
    
    return ChatResponse(
        response=response,
        session_id=request.session_id,
        risk_level=risk_level,
        intervention_triggered=intervention_triggered
    )

@app.post("/api/v1/chat/stream")
async def chat_stream(request: ChatRequest):
    service = get_llm_service()
    
    async def event_generator():
        async for chunk in service.stream_chat(request.message, request.session_id):
            yield f"data: {json.dumps({'content': chunk})}\n\n"
        yield f"data: {json.dumps({'done': True})}\n\n"
    
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "Connection": "keep-alive"}
    )

@app.get("/api/v1/chat/history/{session_id}")
async def get_history(session_id: str):
    service = get_llm_service()
    return {"history": service.get_history(session_id)}

@app.delete("/api/v1/chat/history/{session_id}")
async def clear_history(session_id: str):
    service = get_llm_service()
    service.clear_history(session_id)
    intervention = get_intervention_service()
    intervention.clear_session(session_id)
    return {"status": "cleared"}

@app.get("/api/v1/intervention/status/{session_id}")
async def intervention_status(session_id: str):
    service = get_intervention_service()
    return service.get_session_status(session_id)

@app.get("/api/v1/knowledge/search")
async def knowledge_search(q: str):
    from app.services.knowledge import search_knowledge
    results = search_knowledge(q)
    return {"results": results}

@app.get("/api/v1/tts/status")
async def tts_status():
    service = get_tts_service()
    return {"available": service.available}

@app.post("/api/v1/tts/synthesize")
async def tts_synthesize(request: ChatRequest):
    service = get_tts_service()
    audio = await service.synthesize(request.message)
    return JSONResponse(
        content={"audio": audio.decode('latin-1')},
        media_type="application/json"
    )

@app.get("/api/v1/asr/status")
async def asr_status():
    service = get_asr_service()
    return {"available": service.available}

@app.post("/api/v1/asr/recognize")
async def asr_recognize(audio: UploadFile = File(...)):
    if not audio.filename:
        raise HTTPException(status_code=400, detail="No audio file provided")
    
    service = get_asr_service()
    audio_data = await audio.read()
    text = await service.recognize(audio_data)
    
    return {"text": text, "filename": audio.filename}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)