import { createSlice } from "@reduxjs/toolkit";
import { registerUser, loginUser, isAuth, signOut } from "../actions/users";

const DEFAULT_STATE = {
    loading: false,
    data: {
        _id: null,
        email: null,
        firstName: null,
        lastName: null,
        age: null,
        role: null,
        verified: null
    },
    auth: null
}


const usersSlice = createSlice({
    name: "users",
    initialState: DEFAULT_STATE,
    reducers: {
    },
    extraReducers: (builder) => {
        builder
            // Register
            .addCase(registerUser.pending, (state) => { state.loading = true })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.data = { ...state.data, ...action.payload.data }
                state.auth = action.payload.auth;
            })
            .addCase(registerUser.rejected, (state) => { state.loading = false })
            // Login
            .addCase(loginUser.pending, (state) => { state.loading = true })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.data = { ...state.data, ...action.payload.data }
                state.auth = action.payload.auth;
            })
            .addCase(loginUser.rejected, (state) => { state.loading = false })
            // Is Auth
            .addCase(isAuth.pending, (state) => { state.loading = true })
            .addCase(isAuth.fulfilled, (state, action) => {
                state.loading = false;
                state.data = { ...state.data, ...action.payload.data }
                state.auth = action.payload.auth;
            })
            .addCase(isAuth.rejected, (state) => { state.loading = false })
            // Sign Out
            .addCase(signOut.fulfilled, (state, action) => {
                state.data = DEFAULT_STATE.data;
                state.auth = false;
            })

    }
})

export default usersSlice.reducer;
