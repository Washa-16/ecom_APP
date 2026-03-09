import { createSlice } from "@reduxjs/toolkit";
import { Value } from "sass";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      state.value = state.value + 1;
    },
    dicrement: (state) => {
      state.value = state.value - 1;
    },
  },
});

export const { increment, dicrement } = counterSlice.actions;
export default counterSlice.reducer;
