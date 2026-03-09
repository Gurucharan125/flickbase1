import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router";

const AuthGuard = (props) => {
    const users = useSelector((state) => state.users);
    const location = useLocation();

    if (!users.auth) {
        return <Navigate to="/auth" state={{ from: location }} replace />
    }

    return props.children;
}

export default AuthGuard;
