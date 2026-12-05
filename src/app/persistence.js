
import { initialState } from "../data/initialState";

const STORAGE_KEY = "twiga-redux";

export function loadPersistedState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return undefined;

    const parsed = JSON.parse(saved);

    return {
      tasks: Array.isArray(parsed.tasks)
        ? parsed.tasks
        : initialState.tasks,

      subjects: Array.isArray(parsed.subjects)
        ? parsed.subjects
        : initialState.subjects,

      sessions: Array.isArray(parsed.sessions)
        ? parsed.sessions
        : [],

      ui: {
        theme:
          parsed.ui?.theme === "dark" ? "dark" : "light",
      },
    };
  } catch (error) {
    console.error("Could not load saved Twiga data:", error);
    return undefined;
  }
}

export function savePersistedState(state) {
  try {
    const dataToSave = {
      tasks: state.tasks,
      subjects: state.subjects,
      sessions: state.sessions,
      ui: state.ui,
    };

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(dataToSave)
    );
  } catch (error) {
    console.error("Could not save Twiga data:", error);
  }
}

export function throttle(callback, delay = 500) {
  let lastCall = 0;
  let timeoutId = null;

  return (...args) => {
    const now = Date.now();
    const remaining = delay - (now - lastCall);

    if (remaining <= 0) {
      clearTimeout(timeoutId);
      timeoutId = null;
      lastCall = now;
      callback(...args);
    } else if (!timeoutId) {
      timeoutId = setTimeout(() => {
        lastCall = Date.now();
        timeoutId = null;
        callback(...args);
      }, remaining);
    }
  };
}
