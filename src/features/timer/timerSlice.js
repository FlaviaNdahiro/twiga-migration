
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  running: false,
  startedAt: null,
  subjectId: null,
};

const timerSlice = createSlice({
  name: "timer",
  initialState,
  reducers: {
    timerStarted: {
      reducer: (state, action) => {
        state.running = true;
        state.startedAt = action.payload.startedAt;
        state.subjectId = action.payload.subjectId;
      },
      prepare: (subjectId) => ({
        payload: {
          subjectId,
          startedAt: Date.now(),
        },
      }),
    },

    timerStopped: {
      reducer: (state) => {
        state.running = false;
        state.startedAt = null;
        state.subjectId = null;
      },
      prepare: ({ startedAt, subjectId }) => ({
        payload: {
          startedAt,
          subjectId,
          stoppedAt: Date.now(),
        },
      }),
    },
  },
});

export const { timerStarted, timerStopped } = timerSlice.actions;

export default timerSlice.reducer;
