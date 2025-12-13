import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBooks = createAsyncThunk(
  "bookSearch/fetchBooks",
  async ({ query, page, limit }) => {
    const res = await axios.get("http://localhost:5000/api/search/books", {
      params: { q: query, page, limit },
    });
    return res.data;
  }
);

export const fetchBookById = createAsyncThunk(
  "bookSearch/fetchBookById",
  async ({ id }) => {
    const res = await axios.get("http://localhost:5000/api/search/book", {
      params: { q: id },
    });
    return res.data;
  }
);

export const fetchTrendingBooks = createAsyncThunk(
  "bookSearch/fetchTrendingBooks",
  async ({ query, page, limit }) => {
    const res = await axios.get(
      "http://localhost:5000/api/search/trendingBooks",
      {
        params: { q: query, page, limit },
      }
    );
    return res.data.works || [];
  }
);

const initialState = {
  query: "",
  books: [],
  selectedBook: null,
  page: 1,  
  limit: 16,
  totalPages: 1,
  totalCount: 0,
  loading: false,
  loadingBookDetails: false,
  error: null,
  errorBookDetails: null,
};

const bookSearchSlice = createSlice({
  name: "bookSearch",
  initialState,
  reducers: {
    setBookQuery: (state, action) => {
      state.query = action.payload;
      state.page = 1;
    },
    setBookPage: (state, action) => {
      state.page = action.payload;
    },
    clearSelectedBook: (state) => {
      state.selectedBook = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload.books;
        state.totalCount = action.payload.totalCount;
        state.totalPages = action.payload.totalPages;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.books = [];
      })
      .addCase(fetchTrendingBooks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrendingBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.books = action.payload;
        state.totalCount = action.payload.totalCount;
        state.totalPages = action.payload.totalPages;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchTrendingBooks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.books = [];
      })
            .addCase(fetchBookById.pending, (state) => {
        state.loadingBookDetails = true;
        state.errorBookDetails = null;
      })
      .addCase(fetchBookById.fulfilled, (state, action) => {
        state.loadingBookDetails = false;
        state.selectedBook = action.payload;
      })
      .addCase(fetchBookById.rejected, (state, action) => {
        state.loadingBookDetails = false;
        state.errorBookDetails = action.error.message;
      });
  },
});

export const { setBookQuery, setBookPage, clearSelectedBook } = bookSearchSlice.actions;
export default bookSearchSlice.reducer;
