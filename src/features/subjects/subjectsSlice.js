
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../../data/initialState";
import { loggedOut } from "../auth/authSlice";

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: initialState.subjects,
  reducers: {
    addSubject: (state, action) => {
      state.push(action.payload);
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState.subjects);
  },
});

export const { addSubject } = subjectsSlice.actions;

export default subjectsSlice.reducer;
