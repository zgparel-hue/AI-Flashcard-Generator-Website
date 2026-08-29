import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PublicRouteProps {
    children: React.ReactNode;
}

export default function PublicRoute({
    children
}: PublicRouteProps) {

    const { token } = useAuth();

    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}