from .state import AgentState
from .llm import Groq, Mistral, invoke_resilient, invoke_with_tools, parse_llm_json
from langgraph.types import interrupt
import re
import json

# LLM providers are assigned per node with a primary + a fallback (see
# invoke_resilient in llm.py): every node's real workhorse is its primary
# provider, but if that provider can't deliver (rate limit exhausted, or a
# request that structurally doesn't fit its per-minute token budget), the
# call automatically retries against the other provider instead of failing
# the whole node.
#
# Assignment isn't just round-robin - it's weighted by how big each node's
# prompt tends to get. code_writer receives the full accumulated project
# context (and, on revision, complete file contents), making it by far the
# heaviest prompt in the pipeline - so it's pinned to Mistral as primary
# (Mistral's free tier allows far more tokens per minute than Groq's free
# tier does for this model). The lighter, earlier-stage nodes alternate
# Mistral/Groq to spread load. There is deliberately no AI code-review node
# any more (see the note above compilation_checker below) - that was the
# single heaviest, most rate-limit-prone call in the whole pipeline.

TOOLS_NOTE = """
     You have access to a web_search tool. Only call it when you genuinely
     need up-to-date, real-world information (e.g. verifying that a specific
     library/technology mentioned in the requirement still exists, or how it
     is currently used). Do not call it for well-known general knowledge,
     and never call it more than necessary.
     """

def _parse_json(content: str) -> dict:
     """Thin wrapper kept for readability at call sites - see llm.parse_llm_json
     for the actual (json_repair-backed) parsing logic."""
     return parse_llm_json(content)

#To map code files into the dictionary.
def parse_files(content: str) -> dict[str, str]:
     pattern = r"<FILE>\s*(.*?)\s*<CONTENT>\s*(.*?)\s*</CONTENT>\s*</FILE>"

     matches = re.findall(
          pattern,
          content,
          re.DOTALL
     )

     files = {}

     for path, code in matches:
          files[path.strip()] = code

     return files

#NODES:

def requirement_analysis(state:AgentState) -> dict:
     """perform analysis and diversify user requirements"""
     requirement=state["requirement"]
     system_prompt="""
     You are a software requirements analyst.

     Your task is to analyze the user's software project requirement and transform it
     into a clear, structured specification for downstream AI agents.

     Identify:

     1. The main goal of the project.
     2. The core features that need to be implemented.
     3. The technologies explicitly requested by the user.
     4. Important constraints or requirements that the implementation must follow.

     Do not design the architecture, write code, or invent requirements that were not
     provided by the user.

     If some information is not specified, make a reasonable assumption only when
     necessary and clearly identify it as an assumption.
     """ + TOOLS_NOTE + """
     Return the result in the following structure:

     {
     "goal": "...",
     "features": ["...", "..."],
     "technologies": ["...", "..."],
     "constraints": ["...", "..."]
     }
     Do not wrap the response in Markdown code fences.
     """
     user_prompt=f"requirement: {requirement}"

     response=invoke_with_tools(
          Mistral(use_tools=True), [("system",system_prompt),("human",user_prompt)],
          fallback=Groq(use_tools=True),
     )
     result=_parse_json(response.content)
     return {"analysis":result}

def project_planner(state:AgentState) -> dict:
     """plans the project according to the requirements defined"""
     requirement=state["requirement"]
     analysis=state["analysis"]
     system_prompt="""
     You are an expert software project planner.

     Your task is to create a clear and practical implementation plan for a software
     project based on the user's original requirement and the requirement analysis.

     The plan will be passed to downstream agents responsible for architecture,
     API design, and code generation.

     Determine:

     1. The type of software project.
     2. The major components/modules required.
     3. The files that should be created.
     4. The dependencies/libraries required.

     Rules:
     - Follow the user's stated requirements and technologies.
     - Use the requirement analysis as the primary guide.
     - Do not write implementation code.
     - Do not design detailed architecture.
     - Do not invent unnecessary features.
     - Do not define files give only their names/paths.
     - Keep the project structure practical and maintainable.
     - Only include dependencies that are actually needed.
     """ + TOOLS_NOTE + """
     Return the result in this structure:

     {
     "project_type": "...",
     "components": [
          "...",
          "..."
     ],
     "files": [
          "...",
          "..."
     ],
     "dependencies": [
          "...",
          "..."
     ]
     }
     Do not wrap the response in Markdown code fences.
     """
     user_prompt =f"""
     Original requirement:

     {requirement}

     Requirement analysis:

     {analysis}

     Create an implementation plan based on the information above.
     """
     response=invoke_with_tools(
          Groq(use_tools=True), [("system",system_prompt),("human",user_prompt)],
          fallback=Mistral(use_tools=True),
     )
     result=_parse_json(response.content)
     return {"project_plan":result}
