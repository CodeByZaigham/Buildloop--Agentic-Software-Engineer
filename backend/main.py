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
