import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchMovies = createAsyncThunk(
  "bookSearch/fetchBooks",
   async ({ query }) => {
     const res = await axios.get("http://localhost:5000/api/search/books", {
      params: { q: query, page, limit },
    });
    return res.data.results || [];
   }
)

const initialState = {
  query: "",
  movies: [],
  page: 1,
  limit: 10,
  loading: false,
  error: null,
}

const movieSearchSlice = createSlice({
  name: "movieSearch",
  initialState,
  reducers: {
    setMovieQuery: (state, action) => {
      state.query = action.payload;
      state.page = 1;
    }
  }
})

export const { setMovieQuery } = movieSearchSlice.actions;
export default movieSearchSlice.reducer;