
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../../data/initialState";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: initialState.user,
  },
  reducers: {
    loggedIn: (state, action) => {
      state.user = action.payload;
    },

    loggedOut: (state) => {
      state.user = null;
    },
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;

export default authSlice.reducer;
