from datetime import datetime, timedelta

from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from jose import jwt, JWTError

from .config import settings

JWT_ALGORITHM = "HS256"
JWT_EXPIRES_MINUTES = 60 * 24 * 7  # 7 days


def verify_google_id_token(token: str) -> dict:
    """Verifies a Google Identity Services credential and returns the claims.
    Raises ValueError if the token is invalid or issued for a different client."""
    info = id_token.verify_oauth2_token(token, google_requests.Request(), settings.google_client_id)
    return {
        "sub": info["sub"],
        "email": info["email"],
        "name": info.get("name", info["email"].split("@")[0]),
        "picture": info.get("picture"),
    }


def create_session_token(user_id: str) -> str:
    payload = {
        "sub": str(user_id),
        "exp": datetime.utcnow() + timedelta(minutes=JWT_EXPIRES_MINUTES),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm=JWT_ALGORITHM)


def decode_session_token(token: str) -> str:
    """Returns the user id encoded in the token, or raises JWTError."""
    payload = jwt.decode(token, settings.jwt_secret, algorithms=[JWT_ALGORITHM])
    return payload["sub"]
