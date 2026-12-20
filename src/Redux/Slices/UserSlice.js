import { createSlice } from "@reduxjs/toolkit";

const initialState = {};

const UserSlice = createSlice({
  name: "UserSlice",

  initialState,

  reducers: {
    AddUser(state, action) {
      return {
        ...state,
        ...action.payload,
      };
    },
  },
});

export const { AddUser } = UserSlice.actions;

export default UserSlice.reducer;