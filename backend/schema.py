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


class ReviewPayload(BaseModel):
    """What the human_approval node is asking the reviewer to look at.
    No AI review anymore - just which files were generated and what the
    deterministic compile/lint check (see validator/validate.py) found."""
    files: list[str]
    compilation_check: dict[str, Any]
    instructions: str


class ProjectStatusResponse(BaseModel):
    """Returned by every project-related endpoint."""
    project_id: str
    status: str
    review: Optional[ReviewPayload] = None
    download_url: Optional[str] = None
    error: Optional[str] = None
