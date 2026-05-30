"""Application configuration and environment settings."""

from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "MediRoute77"
    version: str = "2.0.0"
    debug: bool = False
    secret_key: str = "mediroute77-secret-key-change-in-production"
    algorithm: str = "HS256"
    access_token_expire_minutes: int = 480
    cors_origins: list = ["http://localhost:5173", "http://localhost:3000"]


settings = Settings()
