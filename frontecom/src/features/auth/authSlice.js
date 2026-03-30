import { createSlice } from '@reduxjs/toolkit'
import {
    loginUser, registerUser,
    logoutUser, fetchCurrentUser
} from './authThunks'

const initialState = {
    user:      null,
    token:     localStorage.getItem('token') || null,
    isLoading: false,
    error:     null,
    isInitialized: false,   // ← هل راجعنا /api/me عند التحميل؟
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // Reset الـ error
        clearError: (state) => {
            state.error = null
        },
    },
    extraReducers: (builder) => {

        // ─── Login ───────────────────────────
        builder
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true
                state.error     = null
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false
                state.user      = action.payload.user
                state.token     = action.payload.token
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false
                state.error     = action.payload
            })

        // ─── Register ────────────────────────
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true
                state.error     = null
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false
                state.user      = action.payload.user
                state.token     = action.payload.token
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false
                state.error     = action.payload
            })

        // ─── Logout ──────────────────────────
        builder
            .addCase(logoutUser.fulfilled, (state) => {
                state.user  = null
                state.token = null
            })

        // ─── Me ──────────────────────────────
        builder
            .addCase(fetchCurrentUser.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchCurrentUser.fulfilled, (state, action) => {
                state.isLoading    = false
                state.user         = action.payload.user
                state.isInitialized = true
            })
            .addCase(fetchCurrentUser.rejected, (state) => {
                state.isLoading    = false
                state.user         = null
                state.token        = null
                state.isInitialized = true
            })
    },
})

export const { clearError } = authSlice.actions
export default authSlice.reducer