
import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../../data/initialState";
import { loggedOut } from "../auth/authSlice";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialState.tasks,
  reducers: {
    addTask: (state, action) => {
      state.push(action.payload);
    },

    toggleTask: (state, action) => {
      const task = state.find(
        (item) => item.id === action.payload
      );

      if (task) {
        task.done = !task.done;
      }
    },

    deleteTask: (state, action) => {
      return state.filter(
        (task) => task.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState.tasks);
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
} = tasksSlice.actions;

export default tasksSlice.reducer;
