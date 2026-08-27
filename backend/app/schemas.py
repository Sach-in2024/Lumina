import uuid
from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class GoogleLoginIn(BaseModel):
    id_token: str


class UserOut(BaseModel):
    id: uuid.UUID
    email: str
    name: str
    avatar_url: Optional[str] = None

    class Config:
        from_attributes = True


class LoginOut(BaseModel):
    access_token: str
    user: UserOut


class ProjectCreate(BaseModel):
    name: str
    thumbnail_url: Optional[str] = None
    original_url: Optional[str] = None
    adjustments: dict = {}


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    thumbnail_url: Optional[str] = None
    adjustments: Optional[dict] = None


class ProjectOut(BaseModel):
    id: uuid.UUID
    name: str
    thumbnail_url: Optional[str] = None
    original_url: Optional[str] = None
    adjustments: dict
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


class AnalyzeIn(BaseModel):
    image_base64: str  # raw base64, no data: prefix


class NLEditIn(BaseModel):
    instruction: str
    current_adjustments: dict
