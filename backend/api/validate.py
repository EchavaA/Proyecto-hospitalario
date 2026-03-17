from fastapi import APIRouter

router = APIRouter()

@router.get("/summary")
def summary():
    # Resumen automático tras carga
    return {"records": 100, "variables": 12}

@router.get("/error-callout")
def error_callout():
    # Manejo elegante de errores
    return {"error": "Faltan columnas críticas"}
