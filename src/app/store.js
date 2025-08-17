import { configureStore } from "@reduxjs/toolkit";
import statsReducer from "../features/stats/statsSlice.js";

const store = configureStore({
  reducer: {
    stats: statsReducer,
  },
});

export default store;
