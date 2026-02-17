import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import EmployerDashboard from './pages/EmployerDashboard'
import VirtualHRDashboard from './pages/VirtualHRDashboard'
import CallRoom from './pages/CallRoom'

function App() {
    const [user, setUser] = useState(null)

    useEffect(() => {
        // Check if user is logged in
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    const handleLogin = (userData) => {
        setUser(userData)
        localStorage.setItem('user', JSON.stringify(userData))
    }

    const handleLogout = () => {
        setUser(null)
        localStorage.removeItem('user')
    }

    return (
        <Router>
            <Routes>
                <Route
                    path="/login"
                    element={!user ? <Login onLogin={handleLogin} /> : <Navigate to={user.role === 'employer' ? '/employer' : '/virtual-hr'} />}
                />
                <Route
                    path="/employer"
                    element={user && user.role === 'employer' ? <EmployerDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
                />
                <Route
                    path="/virtual-hr"
                    element={user && user.role === 'virtual_hr' ? <VirtualHRDashboard user={user} onLogout={handleLogout} /> : <Navigate to="/login" />}
                />
                <Route
                    path="/call-room/:id"
                    element={user ? <CallRoom user={user} /> : <Navigate to="/login" />}
                />
                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />
            </Routes>
        </Router>
    )
}

export default App
