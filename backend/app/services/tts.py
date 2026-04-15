import asyncio
import io
import wave

class TTSService:
    def __init__(self):
        self.available = True
        self.sample_rate = 16000
    
    async def synthesize(self, text: str) -> bytes:
        return self._generate_silence()
    
    async def stream_synthesize(self, text: str):
        audio = self._generate_silence()
        yield audio
    
    def _generate_silence(self) -> bytes:
        wav_io = io.BytesIO()
        with wave.open(wav_io, 'wb') as wav:
            wav.setnchannels(1)
            wav.setsampwidth(2)
            wav.setframerate(self.sample_rate)
            silence = b'\x00\x00' * self.sample_rate
            wav.writeframes(silence)
        return wav_io.getvalue()

tts_service = TTSService()