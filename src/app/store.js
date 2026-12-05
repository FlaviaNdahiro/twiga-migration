
import { configureStore } from "@reduxjs/toolkit";

import uiReducer from "../features/ui/uiSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
  },
});
