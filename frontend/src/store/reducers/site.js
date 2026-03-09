import { createSlice } from "@reduxjs/toolkit";

const siteSlice = createSlice({
    name: "site",
    initialState: {
        layout: 'main'
    },
    reducers: {
        setLayout: (state, action) => {
            state.layout = action.payload;
        }
    }
})

export const { setLayout } = siteSlice.actions;
export default siteSlice.reducer;