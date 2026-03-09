import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { errorGlobal, successGlobal } from "../reducers/notifications";
import { getAuthHeader } from "../../utils/tools";
import { removeToken } from "../../utils/tools";
export const registerUser = createAsyncThunk(
    "users/registerUser",
    async ({ email, password }, { dispatch }) => {
        try {
            const request = await axios.post("/api/auth/register", { email: email, password: password }, { withCredentials: true });
            dispatch(successGlobal("welcome user ,to continue please verify your email"));
            return { data: request.data.user, auth: true }
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    }
);

export const loginUser = createAsyncThunk(
    "users/loginUser",
    async ({ email, password }, { dispatch }) => {
        try {
            const request = await axios.post("/api/auth/login", { email: email, password: password }, { withCredentials: true });
            dispatch(successGlobal("welcome user "));
            return { data: request.data.user, auth: true }
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    }
);


export const isAuth = createAsyncThunk(
    "users/isAuth",
    async () => {
        try {
            const request = await axios.get("/api/auth/isAuth", getAuthHeader());
            return { data: request.data, auth: true }
        } catch (error) {
            return { data: {}, auth: false }
        }
    }
);

export const signOut = createAsyncThunk(
    "users/signOut",
    async () => {
        try {
            await axios.get("/api/auth/logout");
            removeToken();
            return { data: {}, auth: false }
        } catch (error) {
            removeToken();
            return { data: {}, auth: false }
        }
    }
);
