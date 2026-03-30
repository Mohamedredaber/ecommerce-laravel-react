import { createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/axios'

// ─── Login ───────────────────────────────────
export const loginUser = createAsyncThunk(
    'auth/login',
    async ({ email, password }, { rejectWithValue }) => {
        await api.get("/sanctum/csrf-cookie");
        try {
            const res = await api.post('/api/login', { email, password })
            // حفظ الـ token في localStorage
            localStorage.setItem('token', res.data.token)
            return res.data
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.errors?.email?.[0] ||
                err.response?.data?.message ||
                'Erreur de connexion'
            )
        }
    }
)

// ─── Register ────────────────────────────────
export const registerUser = createAsyncThunk(
    'auth/register',
    async ({ name, email, password, password_confirmation }, { rejectWithValue }) => {
        try {
            const res = await api.post('/api/register', {
                name, email, password, password_confirmation
            })
            localStorage.setItem('token', res.data.token)
            return res.data
        } catch (err) {
            return rejectWithValue(
                err.response?.data?.message || 'Erreur inscription'
            )
        }
    }
)

// ─── Logout ──────────────────────────────────
export const logoutUser = createAsyncThunk(
    'auth/logout',
    async (_, { rejectWithValue }) => {
        try {
            await api.post('/api/logout')
            localStorage.removeItem('token')
        } catch (err) {
            localStorage.removeItem('token')
            return rejectWithValue(err.response?.data?.message)
        }
    }
)

// ─── Me (تحقق عند تحميل الصفحة) ─────────────
export const fetchCurrentUser = createAsyncThunk(
    'auth/me',
    async (_, { rejectWithValue }) => {
        try {
            const res = await api.get('/api/me')
            return res.data
        } catch (err) {
            localStorage.removeItem('token')
            return rejectWithValue('Non authentifié')
        }
    }
)