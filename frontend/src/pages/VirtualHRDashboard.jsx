import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const API_URL = 'http://localhost:8000/api'

export default function VirtualHRDashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([])
    const [interviews, setInterviews] = useState([])
    const [showScheduleModal, setShowScheduleModal] = useState(false)
    const [selectedTask, setSelectedTask] = useState(null)
    const [newInterview, setNewInterview] = useState({
        candidate_name: '',
        scheduled_datetime: '',
        mode: 'video'
    })
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        fetchData()
        const interval = setInterval(fetchData, 3000)
        return () => clearInterval(interval)
    }, [])

    const fetchData = async () => {
        try {
            const [tasksRes, interviewsRes] = await Promise.all([
                fetch(`${API_URL}/tasks`),
                fetch(`${API_URL}/interviews`)
            ])

            const tasksData = await tasksRes.json()
            const interviewsData = await interviewsRes.json()

            // Filter tasks assigned to this user
            const myTasks = tasksData.filter(task => task.assigned_to === user.id)
            setTasks(myTasks)
            setInterviews(interviewsData)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error)
            setLoading(false)
        }
    }

    const updateTaskStatus = async (taskId, status) => {
        try {
            await fetch(`${API_URL}/tasks/${taskId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status }),
            })
            fetchData()
        } catch (error) {
            console.error('Error updating task:', error)
        }
    }

    const handleScheduleInterview = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch(`${API_URL}/interviews`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    task_id: selectedTask.id,
                    candidate_name: newInterview.candidate_name,
                    scheduled_datetime: newInterview.scheduled_datetime,
                    mode: newInterview.mode
                }),
            })

            if (response.ok) {
                setNewInterview({ candidate_name: '', scheduled_datetime: '', mode: 'video' })
                setShowScheduleModal(false)
                setSelectedTask(null)
                fetchData()
            }
        } catch (error) {
            console.error('Error scheduling interview:', error)
        }
    }

    const openScheduleModal = (task) => {
        setSelectedTask(task)
        setShowScheduleModal(true)
    }

    const formatDateTime = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            timeZoneName: 'short'
        })
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        )
    }

    return (
        <div style={{ minHeight: '100vh', padding: 'var(--spacing-xl)' }}>
            {/* Header */}
            <div className="flex justify-between items-center mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                <div>
                    <h1 className="fade-in">Virtual HR Dashboard</h1>
                    <p className="text-muted">Welcome, {user.name}</p>
                </div>
                <button onClick={onLogout} className="btn btn-secondary">
                    Logout
                </button>
            </div>

            <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-xl)' }}>
                {/* My Tasks */}
                <div className="glass-card slide-in">
                    <h3 className="mb-3" style={{ marginBottom: 'var(--spacing-lg)' }}>My Assigned Tasks</h3>

                    {tasks.length === 0 ? (
                        <p className="text-muted text-center" style={{ padding: 'var(--spacing-xl)', textAlign: 'center' }}>
                            No tasks assigned yet
                        </p>
                    ) : (
                        <div style={{ maxHeight: '700px', overflowY: 'auto' }}>
                            {tasks.map((task, index) => (
                                <div
                                    key={task.id}
                                    style={{
                                        padding: 'var(--spacing-lg)',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-lg)',
                                        marginBottom: 'var(--spacing-md)',
                                        border: '1px solid var(--border)',
                                        animationDelay: `${index * 0.05}s`
                                    }}
                                    className="fade-in"
                                >
                                    <div className="flex justify-between items-start mb-2" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-sm)' }}>
                                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{task.title}</h4>
                                        <div style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
                                            <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                                            <span className={`badge badge-${task.status}`}>{task.status.replace('_', ' ')}</span>
                                        </div>
                                    </div>

                                    <p className="text-sm mb-3" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
                                        {task.description}
                                    </p>

                                    {task.started_at && (
                                        <p className="text-xs text-muted mb-2" style={{ fontSize: '0.75rem', marginBottom: 'var(--spacing-sm)' }}>
                                            Started: {formatDateTime(task.started_at)}
                                        </p>
                                    )}

                                    {task.completed_at && (
                                        <p className="text-xs mb-2" style={{ fontSize: '0.75rem', marginBottom: 'var(--spacing-sm)', color: 'var(--success)' }}>
                                            ✅ Completed: {formatDateTime(task.completed_at)}
                                        </p>
                                    )}

                                    <div className="flex gap-2 mt-3" style={{ display: 'flex', gap: 'var(--spacing-sm)', marginTop: 'var(--spacing-md)' }}>
                                        {task.status === 'pending' && (
                                            <button
                                                onClick={() => updateTaskStatus(task.id, 'in_progress')}
                                                className="btn btn-primary btn-sm"
                                            >
                                                🚀 Start Task
                                            </button>
                                        )}

                                        {task.status === 'in_progress' && (
                                            <>
                                                <button
                                                    onClick={() => updateTaskStatus(task.id, 'completed')}
                                                    className="btn btn-success btn-sm"
                                                >
                                                    ✅ Mark Complete
                                                </button>
                                                <button
                                                    onClick={() => openScheduleModal(task)}
                                                    className="btn btn-secondary btn-sm"
                                                >
                                                    📅 Schedule Interview
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Scheduled Interviews */}
                <div className="glass-card slide-in" style={{ animationDelay: '0.2s' }}>
                    <h3 className="mb-3" style={{ marginBottom: 'var(--spacing-lg)' }}>Scheduled Interviews</h3>

                    {interviews.length === 0 ? (
                        <p className="text-muted text-center" style={{ padding: 'var(--spacing-xl)', textAlign: 'center' }}>
                            No interviews scheduled
                        </p>
                    ) : (
                        <div style={{ maxHeight: '700px', overflowY: 'auto' }}>
                            {interviews.map((interview, index) => (
                                <div
                                    key={interview.id}
                                    style={{
                                        padding: 'var(--spacing-lg)',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-lg)',
                                        marginBottom: 'var(--spacing-md)',
                                        border: '1px solid var(--border)',
                                        animationDelay: `${index * 0.05}s`
                                    }}
                                    className="fade-in"
                                >
                                    <div className="flex justify-between items-start mb-2" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-sm)' }}>
                                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{interview.candidate_name}</h4>
                                        <span className={`badge badge-${interview.mode}`}>{interview.mode}</span>
                                    </div>

                                    <p className="text-sm mb-3" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-md)' }}>
                                        📅 {formatDateTime(interview.scheduled_datetime)}
                                    </p>

                                    <button
                                        onClick={() => navigate(`/call-room/${interview.id}`)}
                                        className="btn btn-primary btn-sm w-full"
                                        style={{ width: '100%' }}
                                    >
                                        {interview.mode === 'video' && '🎥'}
                                        {interview.mode === 'voice' && '📞'}
                                        {interview.mode === 'chat' && '💬'}
                                        {' '}Join {interview.mode.charAt(0).toUpperCase() + interview.mode.slice(1)} Call
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Schedule Interview Modal */}
            {showScheduleModal && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        backdropFilter: 'blur(5px)'
                    }}
                    onClick={() => setShowScheduleModal(false)}
                >
                    <div
                        className="glass-card fade-in"
                        style={{ maxWidth: '500px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h3 className="mb-3" style={{ marginBottom: 'var(--spacing-lg)' }}>Schedule Interview</h3>
                        <p className="text-sm text-muted mb-4" style={{ marginBottom: 'var(--spacing-lg)' }}>
                            Task: <strong>{selectedTask?.title}</strong>
                        </p>

                        <form onSubmit={handleScheduleInterview}>
                            <div className="form-group">
                                <label className="form-label">Candidate Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={newInterview.candidate_name}
                                    onChange={(e) => setNewInterview({ ...newInterview, candidate_name: e.target.value })}
                                    placeholder="Enter candidate name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Date & Time</label>
                                <input
                                    type="datetime-local"
                                    className="form-input"
                                    value={newInterview.scheduled_datetime}
                                    onChange={(e) => setNewInterview({ ...newInterview, scheduled_datetime: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Interview Mode</label>
                                <select
                                    className="form-select"
                                    value={newInterview.mode}
                                    onChange={(e) => setNewInterview({ ...newInterview, mode: e.target.value })}
                                >
                                    <option value="video">🎥 Video Call</option>
                                    <option value="voice">📞 Voice Call</option>
                                    <option value="chat">💬 Chat Interview</option>
                                </select>
                            </div>

                            <div className="flex gap-2" style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                                <button type="submit" className="btn btn-success" style={{ flex: 1 }}>
                                    Schedule Interview
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowScheduleModal(false)}
                                    className="btn btn-secondary"
                                    style={{ flex: 1 }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
