import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";
import api from "../../../services/apiService";

const initialState = {
    loading: false,
    data: null,
    error: null,
}

export const addUser = createAsyncThunk("addUser",
    async (user, { rejectWithValue }) => {
        try {
            const response = await api.post("QuanLyNguoiDung/ThemNguoiDung", user)
            return response.data.content;
        } catch (error) {
            return rejectWithValue(error);
        }
    })

const addUserReducer = createSlice({
    name: "addUserReducer",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(addUser.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(addUser.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        })
        builder.addCase(addUser.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }

});
export default addUserReducer.reducer;