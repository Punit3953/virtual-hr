# Quick Start Guide - Salarite Virtual HR

## 🚀 Run the Application (2 Steps)

### Step 1: Start Backend
```bash
cd backend
pip install -r requirements.txt
python seed.py
uvicorn main:app --reload
```
✅ Backend running at http://localhost:8000

### Step 2: Start Frontend
```bash
# In a new terminal
cd frontend
npm install
npm run dev
```
✅ Frontend running at http://localhost:5173

## 🔑 Login Credentials

**Employer Dashboard:**
- Email: `employer@salarite.com`
- Password: `employer123`

**Virtual HR Dashboard:**
- Email: `vhr@salarite.com`
- Password: `vhr123`

## ✅ Quick Feature Test

### Test Real-time Updates (2 browsers):
1. Browser 1: Login as Employer
2. Browser 2: Login as Virtual HR
3. In Browser 2: Click "Start Task" on any pending task
4. In Browser 1: Watch activity feed update in ~3 seconds ✨

### Test Interview Scheduling:
1. Login as Virtual HR
2. Start a task (status → In Progress)
3. Click "Schedule Interview"
4. Fill form and submit
5. Click "Join Call" to see call room 🎥

## 📦 Project Structure
```
New folder/
├── backend/          # FastAPI + SQLite
│   ├── main.py      # API routes
│   ├── database.py  # SQLAlchemy models
│   ├── models.py    # Pydantic schemas
│   └── seed.py      # Demo data
└── frontend/         # React + Vite
    └── src/
        ├── pages/   # 4 page components
        └── App.jsx  # Routing
```

## 🎯 Key Features to Demo

✅ Dual dashboards (Employer & Virtual HR)
✅ Real-time task monitoring (auto-refresh)
✅ Task creation with priorities
✅ Task status updates (Start/Complete)
✅ Activity feed (live updates)
✅ Interview scheduling (Voice/Video/Chat)
✅ Internal call room (`/call-room/{id}`)
✅ Premium glassmorphism UI

## 🐛 Troubleshooting

**Backend won't start?**
- Make sure Python 3.8+ is installed: `python --version`
- Try: `python -m pip install -r requirements.txt`

**Frontend won't start?**
- Make sure Node.js 18+ is installed: `node --version`
- Delete `node_modules` and run `npm install` again

**Database issues?**
- Delete `salarite.db` file
- Run `python seed.py` again

## 📖 Full Documentation

See [README.md](README.md) for complete setup, deployment, and API docs.
