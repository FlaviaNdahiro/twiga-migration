
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../../data/initialState";

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: initialState.subjects,
  reducers: {
    addSubject: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addSubject } = subjectsSlice.actions;

export default subjectsSlice.reducer;
