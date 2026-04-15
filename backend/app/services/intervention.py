from typing import Dict, List, Optional
from collections import defaultdict

class InterventionService:
    def __init__(self):
        self._risk_keywords = [
            "自杀", "自伤", "不想活", "活着没意思", "死了算了",
            "轻生", "跳楼", "割腕", "服药", "了结",
            "绝望", "无助", "没希望", "一切都没有意义",
            "痛不欲生", "生不如死"
        ]
        self._sessions: Dict[str, Dict] = defaultdict(lambda: {
            "risk_level": "low",
            "risk_score": 0.0,
            "intervention_count": 0,
            "last_intervention": None
        })
        self._intervention_history: List[Dict] = []
    
    def detect_risk(self, message: str) -> tuple[str, float]:
        message_lower = message.lower()
        risk_count = sum(1 for keyword in self._risk_keywords if keyword in message_lower)
        
        if risk_count >= 2:
            return "high", min(risk_count * 0.4, 1.0)
        elif risk_count == 1:
            return "medium", 0.5
        else:
            return "low", 0.1
    
    def update_session_risk(self, session_id: str, message: str):
        risk_level, risk_score = self.detect_risk(message)
        session = self._sessions[session_id]
        
        if risk_level == "high":
            session["risk_level"] = "high"
            session["risk_score"] = max(session["risk_score"], risk_score)
            session["intervention_count"] += 1
            session["last_intervention"] = "high"
        elif risk_level == "medium" and session["risk_level"] != "high":
            session["risk_level"] = "medium"
            session["risk_score"] = max(session["risk_score"], risk_score)
        
        return risk_level, session["risk_score"]
    
    def get_intervention_response(self, risk_level: str, user_message: str) -> Optional[str]:
        if risk_level == "high":
            return (
                "我注意到您提到了让您感到痛苦的事情。我想认真地询问您："
                "您是否有过伤害自己的想法？"
                "如果有任何痛苦或困难，请告诉我，我会一直在这里陪伴您。"
                "您也可以拨打心理援助热线：400-821-1212。"
            )
        elif risk_level == "medium":
            return (
                "我理解您现在可能感到很难过或焦虑。"
                "这些都是可以理解的感受。有时候当我们感到压力大的时候，"
                "尝试做一些放松的活动可能会有帮助，比如深呼吸、听一些舒缓的音乐，"
                "或者和信任的人聊聊。您愿意和我分享更多吗？"
            )
        return None
    
    def get_session_status(self, session_id: str) -> Dict:
        return dict(self._sessions.get(session_id, {
            "risk_level": "low",
            "risk_score": 0.0,
            "intervention_count": 0,
            "last_intervention": None
        }))
    
    def clear_session(self, session_id: str):
        if session_id in self._sessions:
            self._sessions[session_id] = {
                "risk_level": "low",
                "risk_score": 0.0,
                "intervention_count": 0,
                "last_intervention": None
            }

intervention_service = InterventionService()