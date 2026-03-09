import { useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import SideNavigation from "./sidenavigation";
import { clearGlobal } from "../../store/reducers/notifications";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { signOut } from "../../store/actions/users";

import { setLayout } from "../../store/reducers/site";
const Header = () => {
    const users = useSelector((state) => state.users);
    const notification = useSelector((state) => state.notifications);
    const dispatch = useDispatch();
    const site = useSelector((state) => state.site);
    let navigate = useNavigate();

    useEffect(() => {

        let pathname = location.pathname.split('/');
        if (pathname[1] === 'dashboard') {
            dispatch(setLayout('dash_layout'))
        } else {
            dispatch(setLayout("main"));
        }
    }, [location.pathname, dispatch]);

    useEffect(() => {
        if (notification && notification.global) {
            const { global } = notification;
            if (global.error) {
                const msg = global.message ? global.message : "Error";
                toast.error(msg, {
                    position: "top-right"
                });
                dispatch(clearGlobal());
            }
            if (global.success) {
                const msg = global.message ? global.message : "Success";
                toast.success(msg, {
                    position: "top-right"
                });
                dispatch(clearGlobal());
            }
        }
    }, [notification, dispatch]);

    const signOutUser = () => {
        dispatch(signOut());
        navigate("/");
    }
    return (
        <>
            <nav className={`${site.layout} navbar fixed-top d-flex justify-content-between align-items-center px-3`}>
                <Link
                    to="/"
                    className="navbar-brand fredoka_ff mb-0"
                >
                    Flickbase
                </Link>

                <SideNavigation users={users} signOutUser={signOutUser} />
            </nav>
        </>
    );
};

export default Header;