import { createAsyncThunk } from "@reduxjs/toolkit";

import { errorGlobal, successGlobal } from "../reducers/notifications";

import { getAuthHeader } from "../../utils/tools";

import axios from "axios";

export const addArticle = createAsyncThunk(
    "articles/addArticle",
    async (article, { dispatch }) => {
        try {
            const response = await axios.post("/api/articles", article, getAuthHeader());
            dispatch(successGlobal(response.data.message));
            return response.data;
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    })
export const getAdminArticle = createAsyncThunk(
    "articles/getAdminArticle",
    async (id, { dispatch }) => {
        try {
            const response = await axios.get(`/api/articles/admin/${id}`, getAuthHeader());
            return response.data;
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    })
export const editArticle = createAsyncThunk(
    "articles/editArticle",
    async (article, { dispatch }) => {
        try {
            const response = await axios.patch(`/api/articles/${article._id}`, article, getAuthHeader());
            dispatch(successGlobal(response.data.message));
            return response.data;
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    })


export const getCategories = createAsyncThunk(
    "articles/getCategories",
    async (obj, { dispatch }) => {
        try {
            const response = await axios.get("/api/articles/categories", getAuthHeader());
            return response.data;
        } catch (error) {
            dispatch(errorGlobal(error.response.data.message));
            throw error;
        }
    })
