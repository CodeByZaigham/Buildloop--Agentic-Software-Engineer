from .nodes import requirement_analysis,project_planner,architectural_node,API_designer,code_writer,compilation_checker,human_approval,deliver_project
from langgraph.graph.state import StateGraph,START,END
from langgraph.checkpoint.memory import MemorySaver
from .state import AgentState

graph=StateGraph(AgentState)

#routers
def compile_check(state:AgentState)->str:
     if(state["code_review"]["valid"]):
          return "human_approval"
     if(state["revision_count"] > 2):
          return "human_approval"
     return "code_writer"

def human_review_check(state:AgentState)->str:
     if state["human_approved"]:
          return "deliver_project"
     return "code_writer"

# def check_status(state:AgentState) -> str:
#      if state["status"]=="completed":
#           return END
#      return 
