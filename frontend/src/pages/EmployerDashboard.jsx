import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8000/api'

export default function EmployerDashboard({ user, onLogout }) {
    const [tasks, setTasks] = useState([])
    const [activities, setActivities] = useState([])
    const [summary, setSummary] = useState({ total: 0, pending: 0, in_progress: 0, completed: 0 })
    const [vhrUsers, setVhrUsers] = useState([])
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        priority: 'medium',
        assigned_to: ''
    })
    const [filterStatus, setFilterStatus] = useState('all') // 'all', 'pending', 'in_progress', 'completed'
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchData()
        const interval = setInterval(fetchData, 3000) // Poll every 3 seconds
        return () => clearInterval(interval)
    }, [])

    const fetchData = async () => {
        try {
            const [tasksRes, activitiesRes, summaryRes, vhrRes] = await Promise.all([
                fetch(`${API_URL}/tasks`),
                fetch(`${API_URL}/activities?limit=10`),
                fetch(`${API_URL}/tasks/summary`),
                fetch(`${API_URL}/users/virtual-hr`)
            ])

            const tasksData = await tasksRes.json()
            const activitiesData = await activitiesRes.json()
            const summaryData = await summaryRes.json()
            const vhrData = await vhrRes.json()

            setTasks(tasksData)
            setActivities(activitiesData)
            setSummary(summaryData)
            setVhrUsers(vhrData)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching data:', error)
            setLoading(false)
        }
    }

    const handleCreateTask = async (e) => {
        e.preventDefault()

        try {
            const response = await fetch(`${API_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...newTask,
                    assigned_to: parseInt(newTask.assigned_to)
                }),
            })

            if (response.ok) {
                setNewTask({ title: '', description: '', priority: 'medium', assigned_to: '' })
                setShowCreateForm(false)
                fetchData()
            }
        } catch (error) {
            console.error('Error creating task:', error)
        }
    }

    const formatDateTime = (dateString) => {
        const date = new Date(dateString)
        return date.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            month: 'short',
            day: 'numeric',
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
                    <h1 className="fade-in">Employer Dashboard</h1>
                    <p className="text-muted">Welcome back, {user.name}</p>
                </div>
                <button onClick={onLogout} className="btn btn-secondary">
                    Logout
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-4 mb-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                <div
                    onClick={() => setFilterStatus('all')}
                    className="glass-card fade-in"
                    style={{
                        textAlign: 'center',
                        cursor: 'pointer',
                        transform: filterStatus === 'all' ? 'translateY(-4px)' : 'none',
                        border: filterStatus === 'all' ? '1px solid var(--primary)' : '1px solid var(--border)',
                        boxShadow: filterStatus === 'all' ? '0 0 15px rgba(99, 102, 241, 0.3)' : 'none'
                    }}
                >
                    <div className="text-muted text-sm" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Total Tasks</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{summary.total}</div>
                </div>
                <div
                    onClick={() => setFilterStatus('pending')}
                    className="glass-card fade-in"
                    style={{
                        textAlign: 'center',
                        animationDelay: '0.1s',
                        cursor: 'pointer',
                        transform: filterStatus === 'pending' ? 'translateY(-4px)' : 'none',
                        border: filterStatus === 'pending' ? '1px solid #cbd5e1' : '1px solid var(--border)',
                        boxShadow: filterStatus === 'pending' ? '0 0 15px rgba(203, 213, 225, 0.3)' : 'none'
                    }}
                >
                    <div className="text-muted text-sm" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Pending</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#cbd5e1' }}>{summary.pending}</div>
                </div>
                <div
                    onClick={() => setFilterStatus('in_progress')}
                    className="glass-card fade-in"
                    style={{
                        textAlign: 'center',
                        animationDelay: '0.2s',
                        cursor: 'pointer',
                        transform: filterStatus === 'in_progress' ? 'translateY(-4px)' : 'none',
                        border: filterStatus === 'in_progress' ? '1px solid #93c5fd' : '1px solid var(--border)',
                        boxShadow: filterStatus === 'in_progress' ? '0 0 15px rgba(147, 197, 253, 0.3)' : 'none'
                    }}
                >
                    <div className="text-muted text-sm" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>In Progress</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#93c5fd' }}>{summary.in_progress}</div>
                </div>
                <div
                    onClick={() => setFilterStatus('completed')}
                    className="glass-card fade-in"
                    style={{
                        textAlign: 'center',
                        animationDelay: '0.3s',
                        cursor: 'pointer',
                        transform: filterStatus === 'completed' ? 'translateY(-4px)' : 'none',
                        border: filterStatus === 'completed' ? '1px solid #6ee7b7' : '1px solid var(--border)',
                        boxShadow: filterStatus === 'completed' ? '0 0 15px rgba(110, 231, 183, 0.3)' : 'none'
                    }}
                >
                    <div className="text-muted text-sm" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>Completed</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#6ee7b7' }}>{summary.completed}</div>
                </div>
            </div>

            <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-xl)' }}>
                {/* Tasks Section */}
                <div className="glass-card slide-in">
                    <div className="flex justify-between items-center mb-3" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
                        <h3>Tasks {filterStatus !== 'all' && <span className="text-sm text-muted">({filterStatus.replace('_', ' ')})</span>}</h3>
                        <button
                            onClick={() => setShowCreateForm(!showCreateForm)}
                            className="btn btn-primary btn-sm"
                        >
                            {showCreateForm ? 'Cancel' : '+ New Task'}
                        </button>
                    </div>

                    {/* Create Task Form */}
                    {showCreateForm && (
                        <form onSubmit={handleCreateTask} className="mb-4" style={{ marginBottom: 'var(--spacing-lg)', padding: 'var(--spacing-lg)', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-lg)' }}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={newTask.title}
                                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={newTask.description}
                                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Priority</label>
                                <select
                                    className="form-select"
                                    value={newTask.priority}
                                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Assign to Virtual HR</label>
                                <select
                                    className="form-select"
                                    value={newTask.assigned_to}
                                    onChange={(e) => setNewTask({ ...newTask, assigned_to: e.target.value })}
                                    required
                                >
                                    <option value="">Select...</option>
                                    {vhrUsers.map(vhr => (
                                        <option key={vhr.id} value={vhr.id}>{vhr.name}</option>
                                    ))}
                                </select>
                            </div>
                            <button type="submit" className="btn btn-success w-full" style={{ width: '100%' }}>
                                Create Task
                            </button>
                        </form>
                    )}

                    {/* Tasks List */}
                    <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                        {tasks.filter(task => filterStatus === 'all' || task.status === filterStatus).map((task, index) => (
                            <div
                                key={task.id}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-sm)',
                                    border: '1px solid var(--border)',
                                    transition: 'var(--transition)',
                                    animationDelay: `${index * 0.05}s`
                                }}
                                className="fade-in"
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                                    e.currentTarget.style.borderColor = 'var(--border)'
                                }}
                            >
                                <div className="flex justify-between items-start mb-2" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-xs)' }}>
                                    <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{task.title}</h4>
                                    <div style={{ display: 'flex', gap: 'var(--spacing-xs)' }}>
                                        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                                        <span className={`badge badge-${task.status}`}>{task.status.replace('_', ' ')}</span>
                                    </div>
                                </div>
                                <p className="text-sm text-muted mb-2" style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>{task.description}</p>
                                <div className="text-xs text-muted" style={{ fontSize: '0.75rem' }}>
                                    Created: {formatDateTime(task.created_at)}
                                    {task.completed_at && ` • Completed: ${formatDateTime(task.completed_at)}`}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Activity Feed */}
                <div className="glass-card slide-in" style={{ animationDelay: '0.2s' }}>
                    <h3 className="mb-3" style={{ marginBottom: 'var(--spacing-lg)' }}>Live Activity Feed</h3>
                    <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                        {activities.map((activity, index) => (
                            <div
                                key={activity.id}
                                style={{
                                    padding: 'var(--spacing-md)',
                                    background: 'rgba(255,255,255,0.03)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-sm)',
                                    borderLeft: activity.action.includes('completed') ? '3px solid var(--success)' : activity.action.includes('scheduled') ? '3px solid var(--secondary)' : '3px solid var(--primary)',
                                    animationDelay: `${index * 0.05}s`
                                }}
                                className="fade-in"
                            >
                                <div className="flex justify-between items-start">
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontSize: '0.875rem', marginBottom: 'var(--spacing-xs)' }}>{activity.description}</p>
                                        <p className="text-xs text-muted">{formatDateTime(activity.timestamp)}</p>
                                    </div>
                                    <div>
                                        {activity.action.includes('completed') && <span style={{ fontSize: '1.25rem' }}>✅</span>}
                                        {activity.action.includes('started') && <span style={{ fontSize: '1.25rem' }}>🚀</span>}
                                        {activity.action.includes('scheduled') && <span style={{ fontSize: '1.25rem' }}>📅</span>}
                                        {activity.action.includes('created') && <span style={{ fontSize: '1.25rem' }}>➕</span>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
