from typing import Literal

from pydantic import BaseModel, Field
class WorkspaceCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    buyer: str = Field(default="", max_length=120)
    closingDate: str = Field(default="", max_length=20)


class RequirementWorkflowUpdate(BaseModel):
    workStatus: Literal["not_assigned", "not_started", "in_progress", "done"] = "not_assigned"
    division: str = Field(default="", max_length=120)
    assignee: str = Field(default="", max_length=120)
    deadline: str = Field(default="", max_length=10)
    note: str = Field(default="", max_length=2000)


class RequirementWorkflowNoteCreate(BaseModel):
    note: str = Field(min_length=1, max_length=2000)
