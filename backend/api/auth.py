
from fastapi import APIRouter, HTTPException, Depends
from backend.auth.jwt import create_access_token, require_roles
from backend.database.postgres import get_connection

router = APIRouter()

@router.post("/login")
def login(username: str, password: str):
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute("SELECT username, password, role FROM users WHERE username=%s", (username,))
        user = cur.fetchone()
    if not user:
        raise HTTPException(status_code=401, detail="Usuario no encontrado")
    db_username, db_password, db_role = user
    if password != db_password:
        raise HTTPException(status_code=401, detail="Contraseña incorrecta")
    token = create_access_token(db_username, db_role)
    return {"access_token": token, "token_type": "bearer"}

@router.post("/register")
def register(username: str, password: str, role: str, payload=Depends(require_roles(["admin"]))):
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute("SELECT username FROM users WHERE username=%s", (username,))
        if cur.fetchone():
            raise HTTPException(status_code=400, detail="Usuario ya existe")
        cur.execute("INSERT INTO users (username, password, role) VALUES (%s, %s, %s)", (username, password, role))
        conn.commit()
    return {"status": "Usuario registrado", "username": username, "role": role}
