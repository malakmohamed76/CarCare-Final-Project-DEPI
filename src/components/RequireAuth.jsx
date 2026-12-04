import { Navigate, useLocation } from "react-router-dom"
import { clearDemoUser, getDemoUser, getWorkspaceRouteForRole, hasAuthToken } from "../data/bookingStore"

function RequireAuth({ allowedRoles, children }) {
    const location = useLocation()
    const user = getDemoUser()
    const isAuthenticated = Boolean(user && hasAuthToken())

    if (!isAuthenticated) {
        if (user) {
            clearDemoUser()
        }
        return <Navigate to="/login" replace state={{ from: location }} />
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={getWorkspaceRouteForRole(user.role)} replace />
    }

    return children
}

export default RequireAuth
