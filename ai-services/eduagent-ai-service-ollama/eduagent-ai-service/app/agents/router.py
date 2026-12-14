from typing import TypedDict, Any
from langgraph.graph import StateGraph, START, END
from app.agents.tutor import tutor_reply
from app.agents.code_evaluator import evaluate_code
from app.agents.assessment import assess_performance
from app.agents.planner import create_learning_plan

class AgentState(TypedDict, total=False):
    mode: str
    payload: dict[str, Any]
    result: dict[str, Any]

def select_agent(state: AgentState) -> str:
    mode = str(state.get("mode", "auto")).lower().strip()
    if mode in {"tutor", "chat", "learning", "doubt"}:
        return "tutor"
    if mode in {"code", "code_evaluator", "code_review", "review", "debug"}:
        return "code"
    if mode in {"assessment", "assess", "performance"}:
        return "assessment"
    if mode in {"planner", "plan", "learning_plan"}:
        return "planner"
    payload = state.get("payload", {})
    message = str(payload.get("message") or payload.get("query") or "").lower()
    if any(x in message for x in ["review my code", "debug", "error in this code", "code review"]):
        return "code"
    if any(x in message for x in ["study plan", "learning plan", "roadmap", "timetable"]):
        return "planner"
    if any(x in message for x in ["assess my", "my scores", "performance analysis"]):
        return "assessment"
    return "tutor"

async def tutor_node(state: AgentState):
    p = state.get("payload", {})
    result = await tutor_reply(
        str(p.get("message") or p.get("query") or ""),
        p.get("conversation_history"),
    )
    return {"result": result}

async def code_node(state: AgentState):
    p = state.get("payload", {})
    result = await evaluate_code(
        code=str(p.get("code", "")),
        language=str(p.get("language", "python")),
        problem=str(p.get("problem", "")),
        expected_output=str(p.get("expected_output", "")),
        actual_output=str(p.get("actual_output", "")),
    )
    return {"result": result}

async def assessment_node(state: AgentState):
    p = state.get("payload", {})
    result = await assess_performance(
        scores=p.get("scores", {}),
        total_questions=p.get("total_questions"),
        student_goal=str(p.get("goal", "")),
    )
    return {"result": result}

async def planner_node(state: AgentState):
    p = state.get("payload", {})
    result = await create_learning_plan(
        topic=str(p.get("topic") or p.get("message") or "Computer Science"),
        level=str(p.get("level", "beginner")),
        days=int(p.get("days", 7)),
        hours_per_day=float(p.get("hours_per_day", 1.5)),
        weak_topics=p.get("weak_topics"),
        goal=str(p.get("goal", "")),
    )
    return {"result": result}

def build_graph():
    graph = StateGraph(AgentState)
    graph.add_node("tutor", tutor_node)
    graph.add_node("code", code_node)
    graph.add_node("assessment", assessment_node)
    graph.add_node("planner", planner_node)
    graph.add_conditional_edges(START, select_agent, {
        "tutor": "tutor", "code": "code",
        "assessment": "assessment", "planner": "planner"
    })
    for node in ("tutor", "code", "assessment", "planner"):
        graph.add_edge(node, END)
    return graph.compile()

agent_graph = build_graph()

async def run_agent(mode: str = "auto", payload: dict | None = None) -> dict:
    state = await agent_graph.ainvoke({"mode": mode, "payload": payload or {}})
    return state.get("result", {})
