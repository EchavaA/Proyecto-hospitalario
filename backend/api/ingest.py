
from fastapi import APIRouter, UploadFile, File, HTTPException
import pandas as pd
import tempfile
from backend.database.s3 import upload_file_to_s3
from backend.database.postgres import get_connection

router = APIRouter()

@router.post("/upload")
async def upload_data(file: UploadFile = File(...)):
    try:
        suffix = ".csv" if file.filename.endswith(".csv") else ".xlsx"
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
            content = await file.read()
            tmp.write(content)
            tmp.flush()
            local_path = tmp.name
        # Subir a S3
        upload_file_to_s3(local_path, "hospital-bucket", f"uploads/{file.filename}")
        # Leer y guardar en PostgreSQL
        if suffix == ".csv":
            df = pd.read_csv(local_path)
        else:
            df = pd.read_excel(local_path)
        with get_connection() as conn:
            df.to_sql("hospital_data", conn, if_exists="replace", index=False)
        return {"filename": file.filename, "status": "uploaded", "rows": len(df)}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/example")
def use_example_data():
    # Carga datos de ejemplo desde S3
    from backend.database.s3 import download_file_from_s3
    local_path = tempfile.mktemp(suffix=".csv")
    download_file_from_s3("hospital-bucket", "examples/sample.csv", local_path)
    df = pd.read_csv(local_path)
    with get_connection() as conn:
        df.to_sql("hospital_data", conn, if_exists="replace", index=False)
    return {"status": "example_loaded", "rows": len(df)}

@router.post("/map-columns")
def map_columns(mapping: dict):
    # Guardar mapeo de columnas en PostgreSQL
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute("CREATE TABLE IF NOT EXISTS column_mapping (source_col TEXT, target_col TEXT)")
        cur.execute("DELETE FROM column_mapping")
        for src, tgt in mapping.items():
            cur.execute("INSERT INTO column_mapping (source_col, target_col) VALUES (%s, %s)", (src, tgt))
        conn.commit()
    return {"status": "columns_mapped", "mapping": mapping}
