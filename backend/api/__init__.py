from fastapi import APIRouter
from backend.api.ingest import router as ingest_router
from backend.api.validate import router as validate_router
from backend.api.predict import router as predict_router
from backend.api.dashboard import router as dashboard_router
from backend.api.report import router as report_router

router = APIRouter()
router.include_router(ingest_router, prefix="/ingest", tags=["Ingesta"])
router.include_router(validate_router, prefix="/validate", tags=["Validación"])
router.include_router(predict_router, prefix="/predict", tags=["Predicción"])
router.include_router(dashboard_router, prefix="/dashboard", tags=["Dashboard"])
router.include_router(report_router, prefix="/report", tags=["Reportes"])
