from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List
from enum import Enum


# Enums for API
class UserRole(str, Enum):
    EMPLOYER = "employer"
    VIRTUAL_HR = "virtual_hr"


class TaskPriority(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class TaskStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"


class InterviewMode(str, Enum):
    VOICE = "voice"
    VIDEO = "video"
    CHAT = "chat"


# Request/Response Models
class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    email: str
    name: str
    role: UserRole
    
    class Config:
        from_attributes = True


class TaskCreate(BaseModel):
    title: str
    description: str
    priority: TaskPriority
    assigned_to: int


class TaskUpdate(BaseModel):
    status: TaskStatus


class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    priority: TaskPriority
    status: TaskStatus
    created_by: int
    assigned_to: int
    created_at: datetime
    started_at: Optional[datetime]
    completed_at: Optional[datetime]
    
    class Config:
        from_attributes = True


class InterviewCreate(BaseModel):
    task_id: int
    candidate_name: str
    scheduled_datetime: datetime
    mode: InterviewMode


class InterviewResponse(BaseModel):
    id: int
    task_id: int
    candidate_name: str
    scheduled_datetime: datetime
    mode: InterviewMode
    created_at: datetime
    
    class Config:
        from_attributes = True


class ActivityResponse(BaseModel):
    id: int
    user_id: int
    action: str
    description: str
    timestamp: datetime
    
    class Config:
        from_attributes = True


class TaskSummary(BaseModel):
    total: int
    pending: int
    in_progress: int
    completed: int
