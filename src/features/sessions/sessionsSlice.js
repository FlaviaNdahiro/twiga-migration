
import { createSlice } from "@reduxjs/toolkit";
import { timerStopped } from "../timer/timerSlice";
import { loggedOut } from "../auth/authSlice";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: [],

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(timerStopped, (state, action) => {
        const { startedAt, subjectId, stoppedAt } = action.payload;

        state.push({
          id: stoppedAt,
          subjectId,
          duration: Math.floor((stoppedAt - startedAt) / 1000),
          date: new Date(stoppedAt).toISOString(),
        });
      })

      .addCase(loggedOut, () => []);
  },
});

export default sessionsSlice.reducer;
