import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import axios from "axios";
import api from "../../../services/apiService";

const initialState = {
    loading: false,
    data: null,
    error: null,
}
export const detailMovie = createAsyncThunk("detailMovie",
    async (id, { rejectWithValue }) => {
        try {
            const response = await api.get(`QuanLyPhim/LayThongTinPhim?MaPhim=${id}`);
            return response.data.content;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
)

const detailMovieReducer = createSlice({
    name: "detailMovieReducer",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(detailMovie.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(detailMovie.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
        })
        builder.addCase(detailMovie.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
});
export default detailMovieReducer.reducer;