"""
FastAPI layer around the LangGraph multi-agent pipeline defined in
graph/edges.py. Kept intentionally thin: this file's job is request/response
handling and translating LangGraph's interrupt/resume mechanics into plain
REST calls - all actual agent logic lives in graph/nodes.py.

Run from inside Backend/:
    uvicorn main:app --reload
"""
import sys
import uuid
import asyncio
from pathlib import Path

# Make sure Backend/ itself (not its parent) is on sys.path, regardless of
# the working directory uvicorn was launched from - this matches how every
# other module here imports its siblings (`dispatcher.x`, `tools.x`, ...).
sys.path.insert(0, str(Path(__file__).resolve().parent))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

from langgraph.types import Command

from config import settings
from graph.edges import app as workflow_app
from schema import (
    ProjectCreateRequest,
    ReviewDecisionRequest,
    ProjectStatusResponse,
    ReviewPayload,
)

app = FastAPI(
    title="AI Software Engineering Agent",
    description=(
        "Multi-agent LangGraph pipeline that turns a natural-language "
        "requirement into a reviewed, downloadable software project."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _initial_state(requirement: str, project_id: str) -> dict:
    return {
        "requirement": requirement,
        "project_id": project_id,
        "analysis": {"goal": "", "features": [], "technologies": [], "constraints": []},
        "project_plan": {"project_type": "", "components": [], "files": [], "dependencies": []},
        "architecture": {"pattern": "", "components": {}, "data_flow": []},
        "api_design": {"endpoints": [], "request_models": [], "response_models": []},
        "files": {},
        "code_review": {"valid": False, "syntax_errors": [], "unresolved_imports": [], "lint_issues": []},
        "revision_count": -1,
        "human_feedback": "",
        "human_approved": False,
        "status": "started",
    }


def _thread_config(project_id: str) -> dict:
    return {"configurable": {"thread_id": project_id}}


def _result_to_response(project_id: str, result: dict) -> ProjectStatusResponse:
    if "__interrupt__" in result:
        data = result["__interrupt__"][0].value
        return ProjectStatusResponse(
            project_id=project_id,
            status="pending_review",
            review=ReviewPayload(
                files=data.get("Files", []),
                compilation_check=data.get("Compiler_check", {}),
                instructions=data.get("instructions", ""),
            ),
        )

    status = result.get("status", "unknown")
    if status == "completed":
        return ProjectStatusResponse(
            project_id=project_id,
            status="completed",
            download_url=f"/projects/{project_id}/download",
        )
    return ProjectStatusResponse(
        project_id=project_id,
        status=status or "error",
        error=None if status == "completed" else "The project could not be generated. Check server logs for details.",
    )


def _run_workflow(state_or_command, cfg: dict) -> ProjectStatusResponse:
    project_id = cfg["configurable"]["thread_id"]
    try:
        result = workflow_app.invoke(state_or_command, cfg)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Workflow run failed: {exc}") from exc
    return _result_to_response(project_id, result)


# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/projects", response_model=ProjectStatusResponse)
async def create_project(payload: ProjectCreateRequest) -> ProjectStatusResponse:
    """Start a new project generation run. Blocks until either the pipeline
    pauses for human review or finishes/errors out."""
    project_id = uuid.uuid4().hex
    state = _initial_state(payload.requirement, project_id)
    cfg = _thread_config(project_id)
    return await asyncio.to_thread(_run_workflow, state, cfg)


@app.post("/projects/{project_id}/review", response_model=ProjectStatusResponse)
async def review_project(project_id: str, payload: ReviewDecisionRequest) -> ProjectStatusResponse:
    """Resume a run that's paused on human_approval, with either an
    approval ('approve') or free-text revision feedback."""
    cfg = _thread_config(project_id)
    snapshot = workflow_app.get_state(cfg)
    if not snapshot.values:
        raise HTTPException(status_code=404, detail="Project not found.")
    if not snapshot.next:
        raise HTTPException(status_code=409, detail="This project isn't waiting on a review right now.")

    return await asyncio.to_thread(_run_workflow, Command(resume=payload.feedback), cfg)


@app.get("/projects/{project_id}/status", response_model=ProjectStatusResponse)
def project_status(project_id: str) -> ProjectStatusResponse:
    """Lightweight poll: where is this project right now?"""
    cfg = _thread_config(project_id)
    snapshot = workflow_app.get_state(cfg)
    if not snapshot.values:
        raise HTTPException(status_code=404, detail="Project not found.")

    if snapshot.next:
        return ProjectStatusResponse(project_id=project_id, status="pending_review")

    status = snapshot.values.get("status", "in_progress")
    if status == "completed":
        return ProjectStatusResponse(
            project_id=project_id, status="completed", download_url=f"/projects/{project_id}/download"
        )
    return ProjectStatusResponse(project_id=project_id, status=status)


@app.get("/projects/{project_id}/download")
def download_project(project_id: str) -> FileResponse:
    zip_path = settings.BASE_DIR / f"{project_id}.zip"
    if not zip_path.exists():
        raise HTTPException(status_code=404, detail="Deliverable not found. Has the project finished generating?")
    return FileResponse(path=zip_path, filename=f"{project_id}.zip", media_type="application/zip")
