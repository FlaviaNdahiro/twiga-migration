
import { createSelector } from "@reduxjs/toolkit";

// Get all tasks
const selectTasks = (state) => state.tasks;

// Get tasks belonging to a particular subject
export const selectTasksBySubject = (subjectId) =>
  createSelector(
    [selectTasks],
    (tasks) =>
      tasks.filter((task) => task.subjectId === subjectId)
  );

// Count completed tasks
export const selectCompletedCount = createSelector(
  [selectTasks],
  (tasks) => tasks.filter((task) => task.done).length
);

// Get overdue tasks that are not completed
export const selectOverdueTasks = createSelector(
  [selectTasks],
  (tasks) => {
    const today = new Date().toISOString().slice(0, 10);

    return tasks.filter(
      (task) => !task.done && task.dueDate < today
    );
  }
);
