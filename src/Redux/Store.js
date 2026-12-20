// src/redux/store.js

import { configureStore } from "@reduxjs/toolkit";
import UserReducer from "./Slices/UserSlice";

const store = configureStore({
  reducer: {
    User: UserReducer,
  },
});

export default store;