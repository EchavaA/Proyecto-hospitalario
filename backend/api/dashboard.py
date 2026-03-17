from fastapi import APIRouter

router = APIRouter()

@router.get("/kpi")
def kpi():
    # KPIs: Ocupación, Alertas, LoS, Reingreso
    return {"ocupacion": 0.85, "alertas": 2, "los": 4.2, "reingreso": 0.12}

@router.get("/timeseries")
def timeseries():
    # Gráfico de series temporales
    return {"data": [], "prediction": []}

@router.get("/heatmap")
def heatmap():
    # Heatmap urgencias
    return {"heatmap": []}

@router.post("/what-if")
def what_if(params: dict):
    # Simulador What-if
    return {"status": "simulated", "params": params}
