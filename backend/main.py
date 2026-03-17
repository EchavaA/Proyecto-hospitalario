from fastapi import FastAPI
from backend.api import router as api_router

app = FastAPI(title="Hospital Demand Forecast V3", version="3.0.0")
app.include_router(api_router)

@app.get("/health")
def health():
    return {"status": "ok", "version": "3.0.0"}
