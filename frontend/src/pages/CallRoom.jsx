import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:8000/api'

export default function CallRoom({ user }) {
    const { id } = useParams()
    const navigate = useNavigate()
    const [interview, setInterview] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchInterview()
    }, [id])

    const fetchInterview = async () => {
        try {
            const response = await fetch(`${API_URL}/interviews/${id}`)
            const data = await response.json()
            setInterview(data)
            setLoading(false)
        } catch (error) {
            console.error('Error fetching interview:', error)
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        )
    }

    if (!interview) {
        return (
            <div className="loading-container">
                <div className="glass-card text-center">
                    <h2>Interview not found</h2>
                    <button onClick={() => navigate(-1)} className="btn btn-primary mt-3">
                        Go Back
                    </button>
                </div>
            </div>
        )
    }

    const getModeIcon = () => {
        switch (interview.mode) {
            case 'video': return '🎥'
            case 'voice': return '📞'
            case 'chat': return '💬'
            default: return '📱'
        }
    }

    const getModeColor = () => {
        switch (interview.mode) {
            case 'video': return 'var(--secondary)'
            case 'voice': return 'var(--primary)'
            case 'chat': return 'var(--success)'
            default: return 'var(--primary)'
        }
    }

    return (
        <div style={{ minHeight: '100vh', padding: 'var(--spacing-xl)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="glass-card fade-in" style={{ maxWidth: '900px', width: '100%' }}>
                {/* Header */}
                <div className="flex justify-between items-center mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    <div>
                        <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>
                            {getModeIcon()} {interview.mode.charAt(0).toUpperCase() + interview.mode.slice(1)} Call Room
                        </h2>
                        <p className="text-muted">Interview with {interview.candidate_name}</p>
                    </div>
                    <span className={`badge badge-${interview.mode}`} style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                        {interview.mode.toUpperCase()}
                    </span>
                </div>

                {/* Call Interface Placeholder */}
                <div
                    style={{
                        background: 'rgba(0, 0, 0, 0.3)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--spacing-2xl)',
                        marginBottom: 'var(--spacing-xl)',
                        border: `2px solid ${getModeColor()}`,
                        minHeight: '400px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Animated Background */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '300px',
                            height: '300px',
                            background: `radial-gradient(circle, ${getModeColor()}40 0%, transparent 70%)`,
                            animation: 'pulse 2s ease-in-out infinite'
                        }}
                    />

                    <div style={{ textAlign: 'center', zIndex: 1 }}>
                        <div style={{ fontSize: '5rem', marginBottom: 'var(--spacing-lg)' }}>
                            {getModeIcon()}
                        </div>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Internal Call Room</h3>
                        <p className="text-muted mb-3" style={{ fontSize: '1rem', marginBottom: 'var(--spacing-lg)' }}>
                            Room ID: <code style={{
                                background: 'rgba(255,255,255,0.1)',
                                padding: '0.25rem 0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                fontFamily: 'monospace',
                                color: 'var(--primary-light)'
                            }}>call-room-{id}</code>
                        </p>
                        <p className="text-sm" style={{ maxWidth: '500px', margin: '0 auto' }}>
                            This is a placeholder for the integrated calling system. In production, this would connect to the voice/video/chat engine.
                        </p>
                    </div>
                </div>

                {/* Interview Details */}
                <div
                    style={{
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--spacing-lg)',
                        marginBottom: 'var(--spacing-xl)'
                    }}
                >
                    <h4 className="mb-3" style={{ marginBottom: 'var(--spacing-md)' }}>Interview Details</h4>
                    <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)' }}>
                        <div>
                            <p className="text-xs text-muted mb-1">Candidate</p>
                            <p className="font-semibold">{interview.candidate_name}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted mb-1">Scheduled Time</p>
                            <p className="font-semibold">
                                {new Date(interview.scheduled_datetime).toLocaleString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-muted mb-1">Mode</p>
                            <p className="font-semibold">{interview.mode.charAt(0).toUpperCase() + interview.mode.slice(1)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted mb-1">Task ID</p>
                            <p className="font-semibold">#{interview.task_id}</p>
                        </div>
                    </div>
                </div>

                {/* Call Controls */}
                <div className="flex gap-3 justify-center" style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem' }}
                    >
                        🎤 Mute
                    </button>
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem' }}
                    >
                        📹 Camera
                    </button>
                    <button
                        className="btn btn-danger"
                        style={{ padding: '1rem 2rem' }}
                        onClick={() => navigate(-1)}
                    >
                        📵 End Call
                    </button>
                    <button
                        className="btn btn-secondary"
                        style={{ padding: '1rem 2rem' }}
                    >
                        ⚙️ Settings
                    </button>
                </div>
            </div>
        </div>
    )
}
