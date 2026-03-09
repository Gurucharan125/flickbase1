import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
    name: "notifications",
    initialState: {
        global: {
            error: false,
            success: false,
            message: ""
        }
    },
    reducers: {
        errorGlobal: (state, action) => {
            state.global.error = true;
            state.global.message = action.payload;
        },
        successGlobal: (state, action) => {
            state.global.success = true;
            state.global.message = action.payload;
        },
        clearGlobal: (state) => {
            state.global = {}
        }

    }
})
export const { errorGlobal, successGlobal, clearGlobal } = notificationsSlice.actions;
export default notificationsSlice.reducer;
