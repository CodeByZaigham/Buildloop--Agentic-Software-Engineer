from typing import Any, Optional

from pydantic import BaseModel, Field


class ProjectCreateRequest(BaseModel):
    """Body for POST /projects - kicks off a new generation run."""
    requirement: str = Field(
        ...,
        min_length=3,
        description="Natural-language description of the software project to build.",
    )


class ReviewDecisionRequest(BaseModel):
    """Body for POST /projects/{project_id}/review - resumes a paused run."""
    feedback: str = Field(
        ...,
        min_length=1,
        description="'approve' (or similar) to accept the project, or free-text feedback to request another revision.",
    )
