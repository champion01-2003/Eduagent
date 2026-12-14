
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../../shared/hooks/useAuth.jsx";

export default function ProtectedRoute({ allowedRoles }) {
    const { isAuthenticated, loading, role } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <main className="container" style={{ padding: "80px 0" }}>
                <p style={{ color: "var(--muted)" }}>
                    Preparing your learning space...
                </p>
            </main>
        );
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    if (
        allowedRoles?.length &&
        !allowedRoles.includes(role?.toLowerCase())
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <Outlet />;
}
