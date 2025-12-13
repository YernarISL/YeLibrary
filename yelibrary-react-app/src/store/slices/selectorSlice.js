import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectorOption: "games",
};

const selectorSlice = createSlice({
  name: "selector",
  initialState,
  reducers: {
    setSelectorOption: (state, action) => {
      state.selectorOption = action.payload;
    },
  },
});

export const { setSelectorOption } = selectorSlice.actions;
export default selectorSlice.reducer;