# Salarite Virtual HR + ATS Platform

A comprehensive web dashboard for managing Virtual HR tasks, real-time monitoring, and integrated interview scheduling.

## 🚀 Live Demo

**Demo Credentials:**
- **Employer**: `employer@salarite.com` / `employer123`
- **Virtual HR**: `vhr@salarite.com` / `vhr123`

## ✨ Features

### Employer Dashboard
- ✅ Create and assign tasks to Virtual HR
- ✅ Set task priorities (Low, Medium, High)
- ✅ Real-time task status monitoring
- ✅ Live activity feed showing VHR actions
- ✅ Task summary cards with metrics
- ✅ Auto-refresh every 3 seconds

### Virtual HR Dashboard
- ✅ View all assigned tasks
- ✅ Start and complete tasks with automatic timestamping
- ✅ Schedule interviews (Voice/Video/Chat)
- ✅ View scheduled interviews
- ✅ Launch internal call rooms

### Interview Scheduling
- ✅ Integrated scheduling within the ATS
- ✅ Multiple interview modes: Voice Call, Video Call, Chat Interview
- ✅ Date/time picker for flexible scheduling
- ✅ Internal call room system (`/call-room/{id}`)

### Real-time Updates
- ✅ Automatic polling every 3 seconds
- ✅ Live activity feed updates
- ✅ Instant task status synchronization

## 🛠️ Tech Stack

- **Backend**: Python FastAPI
- **Frontend**: React with Vite
- **Database**: SQLite with SQLAlchemy ORM
- **Styling**: Modern CSS with glassmorphism design
- **Real-time**: Auto-refresh polling (easily upgradeable to WebSockets)

## 📦 Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js 18+ and npm
- Git

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv env
env\Scripts\activate  # On Windows
# source venv/bin/activate  # On Linux/Mac

# Install dependencies
pip install -r requirements.txt

# Initialize database with demo data
python seed.py

# Start the FastAPI server
uvicorn main:app --reload
```

Backend will run on `http://localhost:8000`
API documentation available at `http://localhost:8000/docs`

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### Access the Application

1. Open your browser to `http://localhost:5173`
2. Login with demo credentials (see above)
3. Explore the dual dashboards!

## 🏗️ Project Structure

```
Salarite/
├── backend/
│   ├── main.py              # FastAPI application & routes
│   ├── database.py          # SQLAlchemy models & DB setup
│   ├── models.py            # Pydantic request/response models
│   ├── seed.py              # Database seeding script
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx              # Login page
│   │   │   ├── EmployerDashboard.jsx  # Employer interface
│   │   │   ├── VirtualHRDashboard.jsx # VHR interface
│   │   │   └── CallRoom.jsx           # Call room placeholder
│   │   ├── App.jsx          # Main app with routing
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Global styles & design system
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🎨 Design Features

- **Glassmorphism UI**: Modern frosted glass effect
- **Vibrant Gradients**: Eye-catching color schemes
- **Dark Theme**: Premium dark mode aesthetic
- **Smooth Animations**: Fade-in and slide-in effects
- **Responsive Design**: Works on all screen sizes
- **Google Fonts**: Inter font family for clean typography

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get single task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/{id}` - Update task status
- `GET /api/tasks/summary` - Get task statistics

### Interviews
- `GET /api/interviews` - Get all interviews
- `GET /api/interviews/{id}` - Get single interview
- `POST /api/interviews` - Schedule new interview

### Activity Feed
- `GET /api/activities?limit=20` - Get recent activities

### Users
- `GET /api/users/virtual-hr` - Get all Virtual HR users

## 🚀 Deployment

### Option 1: Render

1. Create `render.yaml`:
```yaml
services:
  - type: web
    name: salarite-backend
    env: python
    buildCommand: "pip install -r requirements.txt"
    startCommand: "uvicorn main:app --host 0.0.0.0 --port $PORT"
    
  - type: web
    name: salarite-frontend
    env: node
    buildCommand: "npm install && npm run build"
    startCommand: "npm run preview"
```

2. Push to GitHub
3. Connect repository to Render
4. Deploy both services

### Option 2: Railway

1. Install Railway CLI: `npm install -g @railway/cli`
2. Login: `railway login`
3. Initialize project: `railway init`
4. Deploy backend: 
   ```bash
   cd backend
   railway up
   ```
5. Deploy frontend:
   ```bash
   cd frontend
   railway up
   ```

### Environment Variables (Production)

**Backend:**
- `DATABASE_URL` - SQLite or PostgreSQL connection string
- `CORS_ORIGINS` - Frontend URL

**Frontend:**
- `VITE_API_URL` - Backend API URL

## 📝 Assignment Compliance Checklist

✅ **Mandatory Screens**
- [x] Employer Dashboard - Assign Tasks
- [x] Virtual HR Dashboard - Work on Tasks
- [x] Interview Scheduling Module
- [x] Employer Live Monitoring + Activity Feed

✅ **Core Features**
- [x] Task creation with priority
- [x] Task assignment to Virtual HR
- [x] Live task status updates
- [x] In Progress/Completed status tracking
- [x] Automatic completion timestamp
- [x] Interview scheduling (Voice/Video/Chat)
- [x] Inbuilt call room placeholder (`/call-room/{id}`)
- [x] Real-time activity feed

✅ **Tech Requirements**
- [x] Backend: Python (FastAPI)
- [x] Frontend: React
- [x] Database: SQLite
- [x] Real-time updates: Auto-refresh
- [x] Deployment ready

✅ **Deliverables**
- [x] Working application
- [x] GitHub repository
- [x] README with setup instructions
- [x] Demo credentials
- [x] Deployment configuration

## 🎯 Key Highlights

1. **Premium UI/UX**: Stunning glassmorphism design that wows on first glance
2. **Real-time Monitoring**: Employer sees all VHR activities instantly
3. **Complete ATS Workflow**: Full task lifecycle from creation to completion
4. **Internal Calling System**: No external Zoom/Meet links, everything integrated
5. **Clean Code**: Well-organized, maintainable, production-ready structure
6. **Deployment Ready**: Configured for both Render and Railway

## 🤝 Developer

Built as part of the Salarite Developer Assignment.

## 📄 License

MIT License
