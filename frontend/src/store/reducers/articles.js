import { createSlice } from "@reduxjs/toolkit";
import { getCategories, addArticle, getAdminArticle, editArticle } from "../actions/articles";


const articlesSlice = createSlice({
    name: "articles",
    initialState: {
        homesort: {
            sortby: "_id",
            order: "desc",
            limit: 8,
            skip: 0
        },
        loading: false,
        articles: [],
        current: null,
        categories: []
    },
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(getCategories.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(getCategories.fulfilled, (state, action) => {
            state.loading = false;
            state.categories = action.payload.categories;
        })
        builder.addCase(getCategories.rejected, (state) => {
            state.loading = false;
        })
        builder.addCase(addArticle.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(addArticle.fulfilled, (state, action) => {
            state.loading = false;
            state.articles = [...state.articles, action.payload.article];
        })
        builder.addCase(addArticle.rejected, (state) => {
            state.loading = false;
        })
        builder.addCase(getAdminArticle.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(getAdminArticle.fulfilled, (state, action) => {
            state.loading = false;
            state.current = action.payload;
        })
        builder.addCase(getAdminArticle.rejected, (state) => {
            state.loading = false;
        })
        builder.addCase(editArticle.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(editArticle.fulfilled, (state, action) => {
            state.loading = false;
            state.current = action.payload;
        })
        builder.addCase(editArticle.rejected, (state) => {
            state.loading = false;
        })
    }
})




export default articlesSlice.reducer;