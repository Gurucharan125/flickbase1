import { Navigate, useLocation } from "react-router";
import { useSelector } from "react-redux";

const PreventSignIn = (props) => {
    let location = useLocation();
    const users = useSelector((state) => state.users);

    return (
        <>
            {users.auth ?
                <Navigate to="/dashboard" state={{ from: location }} replace />
                : props.children}
        </>
    );
};
export default PreventSignIn;
