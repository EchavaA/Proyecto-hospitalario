from fastapi import Depends, HTTPException, Header
import jwt
from datetime import datetime, timedelta

SECRET = "your-secret-key"
ALGORITHM = "HS256"

# JWT token creation and validation
def create_access_token(username: str, role: str, expires_minutes: int = 120):
    expires = datetime.utcnow() + timedelta(minutes=expires_minutes)
    payload = {"sub": username, "role": role, "exp": expires}
    return jwt.encode(payload, SECRET, algorithm=ALGORITHM)

def decode_token(token: str):
    try:
        payload = jwt.decode(token, SECRET, algorithms=[ALGORITHM])
        return payload
    except Exception as exc:
        raise HTTPException(status_code=401, detail=f"Token inválido: {exc}")

def require_roles(allowed_roles: list[str]):
    def _dependency(authorization: str = Header(...)):
        if not authorization.startswith("Bearer "):
            raise HTTPException(status_code=401, detail="Falta header Authorization Bearer")
        token = authorization.replace("Bearer ", "")
        payload = decode_token(token)
        if payload["role"] not in allowed_roles:
            raise HTTPException(status_code=403, detail="Rol no autorizado")
        return payload
    return _dependency
