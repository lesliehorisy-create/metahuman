class ASRService:
    def __init__(self):
        self.available = True
    
    async def recognize(self, audio_data: bytes) -> str:
        return ""

asr_service = ASRService()