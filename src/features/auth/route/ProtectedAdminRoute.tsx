/**
 * @file ProtectedAdminRoute.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-22
 */

import { Navigate, Outlet, useLocation } from "react-router-dom";

import LoadingState from "../../../components/ui/LoadingState/LoadingState";
import { useCurrentUser } from "../queries/useCurrentUser";
import { canAccessAdmin } from "../utils/roles";

/**
 * Restricts access to the management area to authenticated
 * administrators and managers.
 *
 * Redirects unauthenticated visitors to the login page and
 * users without management access to the public home page.
 */
export default function ProtectedAdminRoute() {
    const location = useLocation();

    const {
        data,
        isLoading,
    } = useCurrentUser();

    if (isLoading) {
        return <LoadingState message="Beheeromgeving laden..." />;
    }

    if (!data?.user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    if (!canAccessAdmin(data.user.role)) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}