import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Timer {
  id: string;
  name: string;
  duration: number;
  remainingTime: number;
  isRunning: boolean;
  status: "running" | "completed";
}

const initialState: Timer[] = [];

const timerSlice = createSlice({
  name: "timers",
  initialState,
  reducers: {
    addTimer: (state, action: PayloadAction<{ id: string; name: string; duration: number }>) => {
      state.unshift({
        ...action.payload,
        remainingTime: action.payload.duration,
        isRunning: false,  
        status: "running",
      });
      state.sort((a, b) => (a.status === "completed" && b.status !== "completed" ? 1 : -1));
    },

    deleteTimer: (state, action: PayloadAction<{ id: string }>) => {
      const index = state.findIndex(t => t.id === action.payload.id);
      if (index !== -1) state.splice(index, 1);
    },

    completeTimer: (state, action: PayloadAction<{ id: string }>) => {
      const timer = state.find(t => t.id === action.payload.id);
      if (timer) {
        timer.status = "completed";
        timer.isRunning = false;
        timer.remainingTime = 0;
      }
      state.sort((a, b) => (a.status === "completed" && b.status !== "completed" ? 1 : -1));
    },

    pauseTimer: (state, action: PayloadAction<{ id: string }>) => {
      const timer = state.find(t => t.id === action.payload.id);
      if (timer && timer.status !== "completed") timer.isRunning = false;
    },

    resumeTimer: (state, action: PayloadAction<{ id: string }>) => {
      const timer = state.find(t => t.id === action.payload.id);
      if (timer && timer.status !== "completed") timer.isRunning = true;
    },

    updateTimer: (state, action: PayloadAction<{ id: string; remainingTime: number }>) => {
      const timer = state.find(t => t.id === action.payload.id);
      if (timer && timer.status !== "completed") timer.remainingTime = action.payload.remainingTime;
    },
  },
});

export const { addTimer, deleteTimer, completeTimer, pauseTimer, resumeTimer, updateTimer } =
  timerSlice.actions;
export default timerSlice.reducer;
