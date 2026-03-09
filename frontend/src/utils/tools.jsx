import CircularProgress from "@mui/material/CircularProgress";
import cookie from "react-cookies";
export const errorHelper = (formik, value) => ({
    error: formik.errors[value] && formik.touched[value] ? true : false,
    helperText: formik.touched[value] && formik.errors[value] ? formik.errors[value] : null
});

export const Loader = () => (
    <div className="root_loader">
        <CircularProgress />
    </div>
);

export const getToken = () => cookie.load("x-access-token");

export const removeToken = () => cookie.remove("x-access-token", { path: "/" });

export const getAuthHeader = () => {
    const token = getToken();
    const config = {
        withCredentials: true,
        headers: {}
    };
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}

export const AdminTitle = ({ title }) => (
    <div className="d-flex justify-content-between flex-warp flex-md-nowrap align-items-center pb-2 mb-3 border-bottom">
        <h2>{title}</h2>
    </div>
);
