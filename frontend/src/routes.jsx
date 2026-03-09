import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import { useDispatch, useSelector } from "react-redux";
import { isAuth } from "./store/actions/users";
import { Loader } from "./utils/tools";
import { useEffect, useState } from "react";
import Header from "./components/navigation/header";
import EditArticle from "./components/dashboard/articles/edit_add/edit";
import MainLayout from "./hoc/mainlayout";
import Auth from "./components/auth";
import Dashboard from "./components/dashboard";
import DashboardMain from "./components/dashboard/main";
import AdminProfile from "./components/dashboard/profile";
import AdminArticles from "./components/dashboard/articles";
import AdminCategories from "./components/dashboard/categories";
import AddArticle from "./components/dashboard/articles/edit_add/add";

import AuthGuard from "./hoc/authguard";

const Router = () => {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dispatch(isAuth()).then(() => {
            setLoading(false);
        })
    }, [dispatch]);

    useEffect(() => {
        if (users.auth !== null) {
            setLoading(false);
        }
    }, [users]);
    return (
        <BrowserRouter>
            {
                loading ?
                    <Loader />
                    :
                    <>
                        <Header />
                        <MainLayout>
                            <Routes>
                                <Route path="/dashboard" element={
                                    <AuthGuard>
                                        <Dashboard />
                                    </AuthGuard>
                                }>
                                    <Route index element={<DashboardMain />} />
                                    <Route path="profile" element={<AdminProfile />} />
                                    <Route path="articles" element={<AdminArticles />} />
                                    <Route path="articles/add" element={<AddArticle />} />
                                    <Route path="articles/edit/:id" element={<EditArticle />} />
                                    <Route path="categories" element={<AdminCategories />} />


                                </Route>
                                <Route path="/" element={<Home />} />
                                <Route path="/auth" element={<Auth />} />

                            </Routes>
                        </MainLayout>
                    </>
            }
        </BrowserRouter>
        //////////<Route path="categories/add" element={<AddCategory />} />//////////


    );
};

export default Router;