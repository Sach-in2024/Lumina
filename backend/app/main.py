from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database import Base, engine
from .routers import auth_router, projects_router, ai_router

# For quick local dev only. In production, use Alembic migrations instead
# of create_all (see alembic/ folder).
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Lumina API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router.router)
app.include_router(projects_router.router)
app.include_router(ai_router.router)


@app.get("/health")
def health():
    return {"status": "ok"}
