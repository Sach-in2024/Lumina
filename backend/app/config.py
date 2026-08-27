from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = "postgresql://lumina:lumina@localhost:5432/lumina"
    google_client_id: str = ""
    jwt_secret: str = "change-me-in-production"
    gemini_api_key: str = ""
    cors_origins: str = "http://localhost:5173"

    class Config:
        env_file = ".env"

    @property
    def cors_origin_list(self) -> list[str]:
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


settings = Settings()
