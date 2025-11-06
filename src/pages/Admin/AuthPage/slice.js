import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios"
import api from "../../../services/apiService";


const adminInfo = localStorage.getItem("ADMIN_INFO") ? JSON.parse(localStorage.getItem("ADMIN_INFO")) : null;
const initialState = {
    loading: false,
    data: adminInfo,
    error: null,
}

export const authAdmin = createAsyncThunk("authAdmin",
    async (user, { rejectWithValue }) => {
        try {
            const response = await api.post("QuanLyNguoiDung/DangNhap", user)
            const authInfo = response.data.content;
            // Check Permission user
            if (authInfo.maLoaiNguoiDung === "KhachHang" || authInfo.maLoaiNguoiDung === "khachHang") {
                return rejectWithValue({
                    response: {
                        data: {
                            content: "Ban khong co quyen truy cap"
                        }
                    }
                })
            }
            //Local Storage
            localStorage.setItem("ADMIN_INFO", JSON.stringify(authInfo));
            return authInfo;
        } catch (error) {
            return rejectWithValue(error);
        }
    })
const authReducer = createSlice({
    name: "authReducer",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(authAdmin.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(authAdmin.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        })
        builder.addCase(authAdmin.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})

export default authReducer.reducer;