"""
Centralized application configuration.

Every value here can be overridden with an environment variable (or an
entry in .env) of the same name. See .env.example for the full list.
"""
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # ------------------------------------------------------------------
    # Project delivery
    # ------------------------------------------------------------------
    # Every generated project is written to its own sub-folder under
    # BASE_DIR: "<BASE_DIR>/<project_id>/...". Once that folder has been
    # zipped, the raw folder is deleted, leaving only
    # "<BASE_DIR>/<project_id>.zip" behind.
    BASE_DIR: Path = Path("generated_projects")

    # ------------------------------------------------------------------
    # LLM rate-limit retry behaviour
    # ------------------------------------------------------------------
    # These only kick in for genuine 429 / rate-limit responses from
    # Mistral or Groq. Any other error is raised immediately - this is a
    # rate-limit safety net, not a general-purpose retry-everything policy.
    LLM_MAX_RETRIES: int = 2
    LLM_RETRY_BASE_DELAY: float = 5.0  # seconds; used when the API gives no Retry-After hint


settings = Settings()
settings.BASE_DIR.mkdir(parents=True, exist_ok=True)


def get_project_dir(project_id: str) -> Path:
    """Return (creating if needed) the working folder for a single project."""
    project_dir = settings.BASE_DIR / project_id
    project_dir.mkdir(parents=True, exist_ok=True)
    return project_dir


def get_deliverable_path(project_id: str) -> Path:
    """Where a finished project's zip archive lives once it has been delivered."""
    return settings.BASE_DIR / f"{project_id}.zip"
