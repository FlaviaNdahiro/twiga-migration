
import { configureStore } from "@reduxjs/toolkit";

// Temporary reducer while we migrate the application gradually.
const migrationReducer = (state = {}) => state;

export const store = configureStore({
  reducer: migrationReducer,
});
