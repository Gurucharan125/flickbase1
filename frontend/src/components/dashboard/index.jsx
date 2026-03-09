import { Outlet } from "react-router";
import AdminLayout from "../../hoc/adminlayout";
const Dashboard = () => {
    return (
        <div className="dashboard">
            <AdminLayout>
                <Outlet />
            </AdminLayout>
        </div>
    );
};

export default Dashboard;