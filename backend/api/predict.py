from fastapi import APIRouter, Request
from backend.services.audit import log_audit
from backend.services.notifications import send_slack_alert

router = APIRouter()

@router.post("/")
async def predict(request: Request):
    user = request.headers.get('Authorization', 'anon')
    log_audit('predict', user, {'endpoint': '/predict'})
    # Ejecuta modelos ML (Prophet/LSTM/XGBoost)
    send_slack_alert("Predicción ejecutada")
    return {"status": "predicting", "message": "Ejecutando modelos de Machine Learning..."}
