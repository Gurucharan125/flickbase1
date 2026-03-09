import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./reducers/users";
import notificationsReducer from "./reducers/notifications";
import siteReducer from "./reducers/site";
import articlesReducer from "./reducers/articles";
import { apiSlice } from "./api";


export const store = configureStore({
    reducer: {
        users: usersReducer,
        articles: articlesReducer,
        site: siteReducer,
        notifications: notificationsReducer,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(apiSlice.middleware),
})