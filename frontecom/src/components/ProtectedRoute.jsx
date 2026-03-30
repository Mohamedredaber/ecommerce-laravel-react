import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCurrentUser } from '../features/auth/authThunks'
import {
    selectUser,
    selectToken,
    selectIsInitialized,
    selectIsLoading
} from '../features/auth/authSelectors'

export default function ProtectedRoute({ children, allowedRoles }) {
    const dispatch      = useDispatch()
    const user          = useSelector(selectUser)
    const token         = useSelector(selectToken)
    const isInitialized = useSelector(selectIsInitialized)
    const isLoading     = useSelector(selectIsLoading)

    useEffect(() => {
        if (token && !user && !isInitialized) {
            dispatch(fetchCurrentUser())
        }
    }, [token, user, isInitialized, dispatch])

    // زال كيحمل
    if (isLoading || (token && !isInitialized)) {
        return <div style={{ padding: 32, textAlign: 'center' }}>Chargement...</div>
    }

    // مش logged in
    if (!token || !user) {
        return <Navigate to="/login" replace />
    }

    // رول مش مسموح
    if (allowedRoles && !allowedRoles.includes(user.role?.name)) {
        return <Navigate to="/403" replace />
    }
    return children
}