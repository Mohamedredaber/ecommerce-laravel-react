import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute    from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage      from './pages/RegisterPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import VendeurDashboard from './pages/vendeur/VendeurDashboard'
import ClientDashboard from './pages/client/ClientDashboard'

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/"      element={<Navigate to="/login" replace />} />
                <Route path="/login"    element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                <Route path="/admin/dashboard" element={
                    <ProtectedRoute allowedRoles={['admin']}>
                        <AdminDashboard />
                    </ProtectedRoute>
                }/>

                <Route path="/vendeur/dashboard" element={
                    <ProtectedRoute allowedRoles={['vendeur', 'admin']}>
                        <VendeurDashboard />
                    </ProtectedRoute>
                }/>

                <Route path="/client/dashboard" element={
                    <ProtectedRoute allowedRoles={['client', 'vendeur', 'admin']}>
                        <ClientDashboard />
                    </ProtectedRoute>
                }/>

                <Route path="/403" element={
                    <div style={{ padding: 32, textAlign: 'center' }}>
                        <h1>403 — Accès refusé</h1>
                        <a href="/login">Retour au login</a>
                    </div>
                }/>
            </Routes>
        </BrowserRouter>
    )
}