import { useState } from 'react'

const API_URL = 'http://localhost:8000/api'

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            })

            if (!response.ok) {
                throw new Error('Invalid credentials')
            }

            const userData = await response.json()
            onLogin(userData)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const fillDemo = (role) => {
        if (role === 'employer') {
            setEmail('employer@salarite.com')
            setPassword('employer123')
        } else {
            setEmail('vhr@salarite.com')
            setPassword('vhr123')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
            <div className="glass-card fade-in" style={{ maxWidth: '450px', width: '100%' }}>
                <div className="text-center mb-4">
                    <h1 style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: '0.5rem'
                    }}>
                        Salarite
                    </h1>
                    <p className="text-muted">Virtual HR + ATS Platform</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    {error && (
                        <div style={{
                            padding: '0.75rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            borderRadius: 'var(--radius-md)',
                            color: '#fca5a5',
                            fontSize: '0.875rem',
                            marginBottom: 'var(--spacing-lg)'
                        }}>
                            {error}
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ width: '100%', marginBottom: 'var(--spacing-lg)' }}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div style={{
                    borderTop: '1px solid var(--border)',
                    paddingTop: 'var(--spacing-lg)',
                    marginTop: 'var(--spacing-lg)'
                }}>
                    <p className="text-sm text-muted mb-2" style={{ marginBottom: 'var(--spacing-sm)', textAlign: 'center' }}>Demo Credentials</p>
                    <div className="flex gap-2" style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => fillDemo('employer')}
                            style={{ flex: 1 }}
                        >
                            Employer
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => fillDemo('vhr')}
                            style={{ flex: 1 }}
                        >
                            Virtual HR
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
