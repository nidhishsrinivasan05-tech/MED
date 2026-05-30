"""
Multi-role authentication — Admin, Driver, Customer (Hospital).
JWT-based with role-specific access control.
"""

from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
import bcrypt
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .config import settings

security = HTTPBearer()


def _hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')


# Multi-role user database
USERS_DB = {
    # Admins
    "admin": {
        "username": "admin",
        "hashed_password": _hash_password("mediroute2024"),
        "role": "admin",
        "display_name": "System Admin"
    },
    # Drivers
    "anirudh": {
        "username": "anirudh",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV01",
        "display_name": "Anirudh"
    },
    "homelander": {
        "username": "homelander",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV02",
        "display_name": "Homelander"
    },
    "superman": {
        "username": "superman",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV03",
        "display_name": "Superman"
    },
    "songoku": {
        "username": "songoku",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV04",
        "display_name": "Son Goku"
    },
    "epstein": {
        "username": "epstein",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV05",
        "display_name": "Epstein"
    },
    "diddy": {
        "username": "diddy",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV06",
        "display_name": "Diddy"
    },
    "vegeta": {
        "username": "vegeta",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV07",
        "display_name": "Vegeta"
    },
    "tomcruise": {
        "username": "tomcruise",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV08",
        "display_name": "Tom Cruise"
    },
    "vindiesel": {
        "username": "vindiesel",
        "hashed_password": _hash_password("driver123"),
        "role": "driver",
        "driver_id": "DRV09",
        "display_name": "Vin Diesel"
    },
    # Customers (Hospitals)
    "chmeaux": {
        "username": "chmeaux",
        "hashed_password": _hash_password("hospital123"),
        "role": "customer",
        "hospital_id": "DP01",
        "display_name": "CH Meaux"
    },
    "cliniquebois": {
        "username": "cliniquebois",
        "hashed_password": _hash_password("hospital123"),
        "role": "customer",
        "hospital_id": "DP03",
        "display_name": "Clinique du Bois"
    },
    "chcoulommiers": {
        "username": "chcoulommiers",
        "hashed_password": _hash_password("hospital123"),
        "role": "customer",
        "hospital_id": "DP05",
        "display_name": "CH Coulommiers"
    },
}


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=settings.access_token_expire_minutes))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.secret_key, algorithm=settings.algorithm)


def authenticate_user(username: str, password: str) -> Optional[dict]:
    user = USERS_DB.get(username.lower())
    if not user:
        return None
    if not verify_password(password, user["hashed_password"]):
        return None
    return user


async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> dict:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid authentication credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, settings.secret_key, algorithms=[settings.algorithm])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = USERS_DB.get(username)
    if user is None:
        raise credentials_exception
    return user
