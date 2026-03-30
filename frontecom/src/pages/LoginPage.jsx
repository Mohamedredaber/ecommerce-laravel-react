import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { loginUser } from '../features/auth/authThunks'
import { clearError } from '../features/auth/authSlice'
import {
    selectIsLoading,
    selectError,
    selectUserRole
} from '../features/auth/authSelectors'

export default function LoginPage() {
    const dispatch  = useDispatch()
    const navigate  = useNavigate()
    const isLoading = useSelector(selectIsLoading)
    const error     = useSelector(selectError)
    const userRole  = useSelector(selectUserRole)

    const [form, setForm] = useState({ email: '', password: '' })

    // إلا كان user دخل — حولو للـ dashboard
    useEffect(() => {
        if (userRole) {
            const routes = {
                admin:   '/admin/dashboard',
                vendeur: '/vendeur/dashboard',
                client:  '/client/dashboard',
            }
            navigate(routes[userRole] || '/')
        }
    }, [userRole, navigate])

    // نظف الـ error عند الخروج من الصفحة
    useEffect(() => {
        return () => dispatch(clearError())
    }, [dispatch])

    const handleSubmit = async (e) => {
        e.preventDefault()
        dispatch(loginUser(form))
    }

    return (
        <div style={{
            maxWidth: 420, margin: '80px auto',
            padding: 32, border: '1px solid #e5e7eb',
            borderRadius: 12
        }}>
            <h2 style={{ marginBottom: 8 }}>Connexion</h2>
            <p style={{ color: '#6b7280', marginBottom: 24 }}>
                Accédez à votre espace ShopLara
            </p>

            {error && (
                <div style={{
                    background: '#fef2f2', color: '#dc2626',
                    padding: '12px 16px', borderRadius: 8,
                    marginBottom: 16, fontSize: 14
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 16 }}>
                    <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>
                        Email
                    </label>
                    <input
                        type="email"
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        style={{
                            width: '100%', padding: '10px 14px',
                            border: '1px solid #d1d5db', borderRadius: 8,
                            fontSize: 15, boxSizing: 'border-box'
                        }}
                        placeholder="votre@email.ma"
                    />
                </div>

                <div style={{ marginBottom: 24 }}>
                    <label style={{ display: 'block', marginBottom: 6, fontWeight: 500 }}>
                        Mot de passe
                    </label>
                    <input
                        type="password"
                        value={form.password}
                        onChange={e => setForm({ ...form, password: e.target.value })}
                        style={{
                            width: '100%', padding: '10px 14px',
                            border: '1px solid #d1d5db', borderRadius: 8,
                            fontSize: 15, boxSizing: 'border-box'
                        }}
                        placeholder="••••••••"
                    />
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    style={{
                        width: '100%', padding: 12,
                        background: isLoading ? '#a5b4fc' : '#4f46e5',
                        color: '#fff', border: 'none',
                        borderRadius: 8, fontSize: 15,
                        cursor: isLoading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {isLoading ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>

            <p style={{ marginTop: 20, textAlign: 'center', color: '#6b7280' }}>
                Pas de compte ?{' '}
                <Link to="/register" style={{ color: '#4f46e5' }}>
                    S'inscrire
                </Link>
            </p>
        </div>
    )
}