
import { configureStore } from "@reduxjs/toolkit";

import uiReducer from "../features/ui/uiSlice";
import tasksReducer from "../features/tasks/tasksSlice";
import subjectsReducer from "../features/subjects/subjectsSlice";
import timerReducer from "../features/timer/timerSlice";
import sessionsReducer from "../features/sessions/sessionsSlice";
import authReducer from "../features/auth/authSlice";

import {
  loadPersistedState,
  savePersistedState,
  throttle,
} from "./persistence";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
    auth: authReducer,
  },

  preloadedState: loadPersistedState(),
});

// Save selected Redux state to localStorage.
// Timer and authentication are intentionally excluded.
const saveThrottled = throttle(() => {
  savePersistedState(store.getState());
}, 500);

store.subscribe(saveThrottled);
