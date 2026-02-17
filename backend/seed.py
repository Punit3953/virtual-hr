from database import SessionLocal, init_db, User, Task, Interview, Activity
from database import UserRole, TaskPriority, TaskStatus, InterviewMode
from datetime import datetime, timedelta
import pytz

# Indian Standard Time timezone
IST = pytz.timezone('Asia/Kolkata')

def seed_database():
    """Seed the database with demo data"""
    
    # Initialize database
    init_db()
    
    db = SessionLocal()
    
    # Clear existing data
    db.query(Activity).delete()
    db.query(Interview).delete()
    db.query(Task).delete()
    db.query(User).delete()
    db.commit()
    
    # Create users
    employer = User(
        email="employer@salarite.com",
        password="employer123",
        name="John Employer",
        role=UserRole.EMPLOYER
    )
    
    vhr = User(
        email="vhr@salarite.com",
        password="vhr123",
        name="Alice Virtual HR",
        role=UserRole.VIRTUAL_HR
    )
    
    db.add(employer)
    db.add(vhr)
    db.commit()
    db.refresh(employer)
    db.refresh(vhr)
    
    print(f"✓ Created users: {employer.email}, {vhr.email}")
    
    # Create sample tasks
    tasks_data = [
        {
            "title": "Screen 5 Backend Developer Candidates",
            "description": "Review resumes and conduct initial screening for backend developer position. Focus on Python and FastAPI experience.",
            "priority": TaskPriority.HIGH,
            "status": TaskStatus.COMPLETED,
            "completed": True
        },
        {
            "title": "Schedule Interviews for Frontend Role",
            "description": "Coordinate interviews with shortlisted candidates for the Frontend Developer position. Prefer video calls.",
            "priority": TaskPriority.HIGH,
            "status": TaskStatus.IN_PROGRESS,
            "completed": False
        },
        {
            "title": "Update Job Postings on LinkedIn",
            "description": "Refresh all active job postings and update the company description to reflect new benefits.",
            "priority": TaskPriority.MEDIUM,
            "status": TaskStatus.PENDING,
            "completed": False
        },
        {
            "title": "Prepare Onboarding Materials",
            "description": "Create welcome package for new hires joining next month. Include company handbook and setup guides.",
            "priority": TaskPriority.LOW,
            "status": TaskStatus.PENDING,
            "completed": False
        },
        {
            "title": "Review Employee Feedback Forms",
            "description": "Analyze Q1 employee satisfaction survey responses and prepare summary report.",
            "priority": TaskPriority.MEDIUM,
            "status": TaskStatus.IN_PROGRESS,
            "completed": False
        }
    ]
    
    created_tasks = []
    for i, task_data in enumerate(tasks_data):
        completed = task_data.pop("completed")
        task = Task(
            **task_data,
            created_by=employer.id,
            assigned_to=vhr.id,
            created_at=datetime.utcnow() - timedelta(days=5-i)
        )
        
        if task.status == TaskStatus.IN_PROGRESS:
            task.started_at = datetime.utcnow() - timedelta(hours=3)
        elif task.status == TaskStatus.COMPLETED:
            task.started_at = datetime.utcnow() - timedelta(days=2)
            task.completed_at = datetime.utcnow() - timedelta(days=1)
        
        db.add(task)
        created_tasks.append(task)
    
    db.commit()
    print(f"✓ Created {len(created_tasks)} sample tasks")
    
    # Create sample interviews
    for task in created_tasks:
        db.refresh(task)
    
    interviews_data = [
        {
            "task_id": created_tasks[1].id,
            "candidate_name": "Sarah Johnson",
            "scheduled_datetime": IST.localize(datetime.now() + timedelta(days=2, hours=10)),
            "mode": InterviewMode.VIDEO
        },
        {
            "task_id": created_tasks[1].id,
            "candidate_name": "Mike Chen",
            "scheduled_datetime": IST.localize(datetime.now() + timedelta(days=2, hours=14)),
            "mode": InterviewMode.VIDEO
        },
        {
            "task_id": created_tasks[0].id,
            "candidate_name": "David Williams",
            "scheduled_datetime": IST.localize(datetime.now() - timedelta(days=1, hours=11)),
            "mode": InterviewMode.VOICE
        }
    ]
    
    for interview_data in interviews_data:
        interview = Interview(**interview_data)
        db.add(interview)
    
    db.commit()
    print(f"✓ Created {len(interviews_data)} sample interviews")
    
    # Create sample activities
    activities_data = [
        {
            "user_id": vhr.id,
            "action": "completed_task",
            "description": f"Completed task: {created_tasks[0].title}",
            "timestamp": datetime.utcnow() - timedelta(days=1)
        },
        {
            "user_id": vhr.id,
            "action": "scheduled_interview",
            "description": "Scheduled video interview with Sarah Johnson",
            "timestamp": datetime.utcnow() - timedelta(hours=5)
        },
        {
            "user_id": vhr.id,
            "action": "started_task",
            "description": f"Started working on: {created_tasks[1].title}",
            "timestamp": datetime.utcnow() - timedelta(hours=3)
        },
        {
            "user_id": employer.id,
            "action": "created_task",
            "description": f"Created task: {created_tasks[2].title}",
            "timestamp": datetime.utcnow() - timedelta(hours=2)
        },
        {
            "user_id": vhr.id,
            "action": "scheduled_interview",
            "description": "Scheduled video interview with Mike Chen",
            "timestamp": datetime.utcnow() - timedelta(hours=1)
        }
    ]
    
    for activity_data in activities_data:
        activity = Activity(**activity_data)
        db.add(activity)
    
    db.commit()
    print(f"✓ Created {len(activities_data)} sample activities")
    
    db.close()
    
    print("\n" + "="*50)
    print("Database seeded successfully!")
    print("="*50)
    print("\nDemo Credentials:")
    print("  Employer: employer@salarite.com / employer123")
    print("  Virtual HR: vhr@salarite.com / vhr123")
    print("="*50)


if __name__ == "__main__":
    seed_database()
