// src/pages/admin/AdminDashboard.jsx
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logoutUser } from '../../features/auth/authThunks'
import { selectUser, selectIsLoading } from '../../features/auth/authSelectors'

export default function AdminDashboard() {
    const dispatch  = useDispatch()
    const navigate  = useNavigate()
    const user      = useSelector(selectUser)
    const isLoading = useSelector(selectIsLoading)

    const handleLogout = async () => {
        await dispatch(logoutUser())
        navigate('/login')
    }

    return (
        <div style={{ padding: 32 }}>
            <div style={{
                background: '#f0fdf4', border: '1px solid #86efac',
                padding: 24, borderRadius: 12, marginBottom: 24
            }}>
                <h1>Dashboard Admin</h1>
                <p>Bienvenue, <strong>{user?.name}</strong></p>
                <p>Rôle : <strong>{user?.role?.label}</strong></p>
                <p>Email : {user?.email}</p>
            </div>

            <button
                onClick={handleLogout}
                disabled={isLoading}
                style={{
                    padding: '10px 24px', background: '#ef4444',
                    color: '#fff', border: 'none',
                    borderRadius: 8, cursor: 'pointer'
                }}
            >
                {isLoading ? 'Déconnexion...' : 'Se déconnecter'}
            </button>
        </div>
    )
}