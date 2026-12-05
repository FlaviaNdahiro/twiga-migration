
import { useSelector } from "react-redux";

import {
  selectMinutesPerSubjectThisWeek,
} from "../features/sessions/sessionsSelectors";

export default function SessionHistory() {
  const sessions = useSelector((state) => state.sessions);
  const subjects = useSelector((state) => state.subjects);

  const weeklyMinutes = useSelector(
    selectMinutesPerSubjectThisWeek
  );

  const totalMinutes = Math.floor(
    sessions.reduce(
      (total, session) => total + session.duration,
      0
    ) / 60
  );

  const recentSessions = [...sessions]
    .reverse()
    .slice(0, 5);

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h3>Study History</h3>
          <p>Your recent focus sessions</p>
        </div>
        <span>📚</span>
      </div>

      <div className="study-total">
        <strong>{totalMinutes}</strong>
        <span>Total study minutes</span>
      </div>

      <h4>This Week by Subject</h4>

      <div className="session-list">
        {weeklyMinutes.map((item) => (
          <div className="session-item" key={item.subjectId}>
            <strong>{item.subjectName}</strong>
            <span>{item.minutes} min</span>
          </div>
        ))}
      </div>

      <h4>Recent Sessions</h4>

      {recentSessions.length === 0 ? (
        <p className="empty-state">
          No study sessions yet. Start your first session!
        </p>
      ) : (
        <div className="session-list">
          {recentSessions.map((session) => {
            const subject = subjects.find(
              (item) => item.id === session.subjectId
            );

            return (
              <div className="session-item" key={session.id}>
                <div>
                  <strong>
                    {subject?.name || "Study session"}
                  </strong>

                  <small>
                    {new Date(session.date).toLocaleDateString()}
                  </small>
                </div>

                <span>
                  {Math.floor(session.duration / 60)} min
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
