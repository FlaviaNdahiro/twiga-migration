
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  timerStarted,
  timerStopped,
} from "../features/timer/timerSlice";

export default function Timer() {
  const dispatch = useDispatch();

  const subjects = useSelector((state) => state.subjects);
  const timer = useSelector((state) => state.timer);

  const [subjectId, setSubjectId] = useState(
    subjects[0]?.id || ""
  );

  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (!timer.running) return;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [timer.running]);

  const seconds = timer.running && timer.startedAt
    ? Math.floor((now - timer.startedAt) / 1000)
    : 0;

  function startTimer() {
    if (!subjectId) return;

    dispatch(timerStarted(Number(subjectId)));
    setNow(Date.now());
  }

  function stopTimer() {
    dispatch(
      timerStopped({
        startedAt: timer.startedAt,
        subjectId: timer.subjectId,
      })
    );
  }

  const minutes = String(
    Math.floor(seconds / 60)
  ).padStart(2, "0");

  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <section className="panel timer-panel">
      <div className="section-heading">
        <div>
          <h3>Focus Timer</h3>
          <p>Make every study minute count</p>
        </div>
        <span>⏱️</span>
      </div>

      <div className="timer-display">
        {minutes}:{remainingSeconds}
      </div>

      {!timer.running ? (
        <>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            disabled={subjects.length === 0}
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <button
            className="primary-button"
            onClick={startTimer}
            disabled={subjects.length === 0}
          >
            Start studying
          </button>
        </>
      ) : (
        <button className="stop-button" onClick={stopTimer}>
          Stop session
        </button>
      )}

      <small className="timer-note">
        Study at your own pace. Your sessions are recorded.
      </small>
    </section>
  );
}
