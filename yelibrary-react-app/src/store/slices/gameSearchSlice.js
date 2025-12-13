import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchGames = createAsyncThunk(
  "gameSearch/fetchGames",
  async ({ query, page, limit }) => {
    const res = await axios.get("http://localhost:5000/api/search/games", {
      params: { q: query, page, limit },
    });
    return res.data || [];
  }
);

export const fetchGameById = createAsyncThunk(
  "gameSearch/fetchGameById",
  async ({ id }) => {
    const res = await axios.get(`http://localhost:5000/api/search/game`, {
      params: {q: id},
    });
    return res.data;
  }
)

const initialState = {
  query: "",
  games: [],
  selectedGame: null,
  page: 1,
  limit: 15,
  totalPages: 1,
  totalCount: 0,
  loading: false,
  loadingDetails: false,
  error: null,
  errorDetails: null,
};

const gameSearchSlice = createSlice({
  name: "gameSearch",
  initialState,
  reducers: {
    setGameQuery: (state, action) => {
      state.query = action.payload;
      state.page = 1;
    },
    setGamePage: (state, action) => {
      state.page = action.payload;
    },
    clearSelectedGame: (state) => {
      state.selectedGame = null;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchGames.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGames.fulfilled, (state, action) => {
        state.loading = false;
        state.games = action.payload.games;
        state.totalCount = action.payload.totalCount;
        state.totalPages = action.payload.totalPages;
        state.page = action.payload.page;
        state.limit = action.payload.limit;
      })
      .addCase(fetchGames.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchGameById.pending, (state) => {
        state.loadingDetails = true;
        state.errorDetails = null;
      })
      .addCase(fetchGameById.fulfilled, (state, action) => {
        console.log("GAME DETAILS API RESPONSE:", action.payload);
        state.loadingDetails = false;
        state.selectedGame = action.payload;
      })
      .addCase(fetchGameById.rejected, (state, action) => {
        state.loadingDetails = false;
        state.errorDetails = action.error.message;
      });
  },
});

export const { setGameQuery, setGamePage, clearSelectedGame } = gameSearchSlice.actions;
export default gameSearchSlice.reducer;
