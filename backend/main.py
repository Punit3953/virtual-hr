from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List
import pytz

from database import get_db, init_db, User, Task, Interview, Activity
from database import TaskStatus as DBTaskStatus, UserRole as DBUserRole
from models import (
    LoginRequest, UserResponse, TaskCreate, TaskUpdate, TaskResponse,
    InterviewCreate, InterviewResponse, ActivityResponse, TaskSummary,
    TaskStatus, TaskPriority, InterviewMode
)

app = FastAPI(title="Salarite Virtual HR API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize database on startup
@app.on_event("startup")
def startup_event():
    init_db()


# Authentication endpoint
@app.post("/api/auth/login", response_model=UserResponse)
def login(credentials: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(
        User.email == credentials.email,
        User.password == credentials.password
    ).first()
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )
    
    return user


# Task endpoints
@app.post("/api/tasks", response_model=TaskResponse)
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    # Get employer (creator) - in real app, get from auth token
    employer = db.query(User).filter(User.role == DBUserRole.EMPLOYER).first()
    
    new_task = Task(
        title=task.title,
        description=task.description,
        priority=task.priority,
        created_by=employer.id,
        assigned_to=task.assigned_to,
        status=DBTaskStatus.PENDING
    )
    
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    
    # Log activity
    activity = Activity(
        user_id=employer.id,
        action="created_task",
        description=f"Created task: {task.title}"
    )
    db.add(activity)
    db.commit()
    
    return new_task


@app.get("/api/tasks", response_model=List[TaskResponse])
def get_tasks(db: Session = Depends(get_db)):
    tasks = db.query(Task).order_by(Task.created_at.desc()).all()
    return tasks


@app.get("/api/tasks/{task_id}", response_model=TaskResponse)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@app.patch("/api/tasks/{task_id}", response_model=TaskResponse)
def update_task_status(task_id: int, task_update: TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # Get Virtual HR user for activity logging
    vhr = db.query(User).filter(User.id == task.assigned_to).first()
    
    # Update task status
    old_status = task.status
    task.status = task_update.status
    
    # Update timestamps
    if task_update.status == TaskStatus.IN_PROGRESS and not task.started_at:
        task.started_at = datetime.utcnow()
        action = "started_task"
        description = f"Started working on: {task.title}"
    elif task_update.status == TaskStatus.COMPLETED and not task.completed_at:
        task.completed_at = datetime.utcnow()
        action = "completed_task"
        description = f"Completed task: {task.title}"
    else:
        action = "updated_task"
        description = f"Updated task: {task.title} from {old_status.value} to {task_update.status.value}"
    
    db.commit()
    db.refresh(task)
    
    # Log activity
    activity = Activity(
        user_id=vhr.id,
        action=action,
        description=description
    )
    db.add(activity)
    db.commit()
    
    return task


@app.get("/api/tasks/summary", response_model=TaskSummary)
def get_task_summary(db: Session = Depends(get_db)):
    total = db.query(Task).count()
    pending = db.query(Task).filter(Task.status == DBTaskStatus.PENDING).count()
    in_progress = db.query(Task).filter(Task.status == DBTaskStatus.IN_PROGRESS).count()
    completed = db.query(Task).filter(Task.status == DBTaskStatus.COMPLETED).count()
    
    return TaskSummary(
        total=total,
        pending=pending,
        in_progress=in_progress,
        completed=completed
    )


# Interview endpoints
@app.post("/api/interviews", response_model=InterviewResponse)
def schedule_interview(interview: InterviewCreate, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == interview.task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # utc = pytz.UTC
    # dt = utc.localize(interview.scheduled_datetime)
    new_interview = Interview(
        task_id=interview.task_id,
        candidate_name=interview.candidate_name,
        scheduled_datetime=interview.scheduled_datetime,
        mode=interview.mode
    )
    
    db.add(new_interview)
    db.commit()
    db.refresh(new_interview)
    
    # Log activity
    vhr = db.query(User).filter(User.id == task.assigned_to).first()
    activity = Activity(
        user_id=vhr.id,
        action="scheduled_interview",
        description=f"Scheduled {interview.mode.value} interview with {interview.candidate_name}"
    )
    db.add(activity)
    db.commit()
    
    return new_interview


@app.get("/api/interviews", response_model=List[InterviewResponse])
def get_interviews(db: Session = Depends(get_db)):
    interviews = db.query(Interview).order_by(Interview.scheduled_datetime.desc()).all()
    return interviews


@app.get("/api/interviews/{interview_id}", response_model=InterviewResponse)
def get_interview(interview_id: int, db: Session = Depends(get_db)):
    interview = db.query(Interview).filter(Interview.id == interview_id).first()
    if not interview:
        raise HTTPException(status_code=404, detail="Interview not found")
    return interview


# Activity feed endpoint
@app.get("/api/activities", response_model=List[ActivityResponse])
def get_activities(limit: int = 20, db: Session = Depends(get_db)):
    activities = db.query(Activity).order_by(Activity.timestamp.desc()).limit(limit).all()
    return activities


# Get Virtual HR users
@app.get("/api/users/virtual-hr", response_model=List[UserResponse])
def get_virtual_hr_users(db: Session = Depends(get_db)):
    vhr_users = db.query(User).filter(User.role == DBUserRole.VIRTUAL_HR).all()
    return vhr_users


@app.get("/")
def read_root():
    return {"message": "Salarite Virtual HR API", "version": "1.0.0"}
