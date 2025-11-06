import { configureStore } from "@reduxjs/toolkit";
import listMovieReducer from "@/pages/Home/ListMoviePage/slice"
import detailMovieReducer from "./../pages/Home/DetailPage/slice"
import addUserReducer from "./../pages/Admin/AddUserPage/slice"
import authReducer from "./../pages/Admin/AuthPage/slice"




export const store = configureStore({
    reducer: {
        listMovieReducer, detailMovieReducer, authReducer, addUserReducer,
    }
})