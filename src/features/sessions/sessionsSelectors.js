
import { createSelector } from "@reduxjs/toolkit";

const selectSessions = (state) => state.sessions;
const selectSubjects = (state) => state.subjects;

export const selectMinutesPerSubjectThisWeek = createSelector(
  [selectSessions, selectSubjects],
  (sessions, subjects) => {
    const now = new Date();

    // Calculate Monday at midnight (start of this week).
    const startOfWeek = new Date(now);
    const day = startOfWeek.getDay();

    const daysFromMonday = (day + 6) % 7;

    startOfWeek.setDate(
      startOfWeek.getDate() - daysFromMonday
    );
    startOfWeek.setHours(0, 0, 0, 0);

    // Calculate the start of next week.
    const startOfNextWeek = new Date(startOfWeek);
    startOfNextWeek.setDate(
      startOfNextWeek.getDate() + 7
    );

    const weeklyTotals = {};

    sessions.forEach((session) => {
      const sessionDate = new Date(session.date);

      if (
        sessionDate >= startOfWeek &&
        sessionDate < startOfNextWeek
      ) {
        weeklyTotals[session.subjectId] =
          (weeklyTotals[session.subjectId] || 0) +
          session.duration;
      }
    });

    return subjects.map((subject) => ({
      subjectId: subject.id,
      subjectName: subject.name,
      minutes: Math.floor(
        (weeklyTotals[subject.id] || 0) / 60
      ),
    }));
  }
);
