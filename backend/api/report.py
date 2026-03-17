
from fastapi import APIRouter, Response
import pandas as pd
from backend.services.report import generate_pdf_report, generate_excel_report
from backend.database.postgres import get_connection

router = APIRouter()

@router.get("/pdf")
def generate_pdf():
    with get_connection() as conn:
        df = pd.read_sql("SELECT * FROM hospital_data", conn)
    filename = generate_pdf_report(df)
    with open(filename, "rb") as f:
        pdf_bytes = f.read()
    return Response(content=pdf_bytes, media_type="application/pdf", headers={"Content-Disposition": f"attachment; filename={filename}"})

@router.get("/excel")
def generate_excel():
    with get_connection() as conn:
        df = pd.read_sql("SELECT * FROM hospital_data", conn)
    filename = generate_excel_report(df)
    with open(filename, "rb") as f:
        excel_bytes = f.read()
    return Response(content=excel_bytes, media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": f"attachment; filename={filename}"})
