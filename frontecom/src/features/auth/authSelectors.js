// Selectors — باش تقرأ الـ state من أي component
export const selectUser        = (state) => state.auth.user
export const selectToken       = (state) => state.auth.token
export const selectIsLoading   = (state) => state.auth.isLoading
export const selectError       = (state) => state.auth.error
export const selectIsInitialized = (state) => state.auth.isInitialized

// Selectors مشتقة
export const selectIsAuthenticated = (state) => !!state.auth.token
export const selectUserRole        = (state) => state.auth.user?.role?.name
export const selectIsAdmin         = (state) => state.auth.user?.role?.name === 'admin'
export const selectIsVendeur       = (state) => state.auth.user?.role?.name === 'vendeur'
export const selectIsClient        = (state) => state.auth.user?.role?.name === 'client'    