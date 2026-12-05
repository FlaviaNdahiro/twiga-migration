
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function Timer() {
  const { state, dispatch } = useApp();

  const [subjectId, setSubjectId] = useState(
    state.subjects[0]?.id || ""
  );

  const seconds = state.timer.elapsedSeconds || 0;

  useEffect(() => {
    if (!state.timer.running) return;

    const interval = setInterval(() => {
      dispatch({ type: "TICK_TIMER" });
    }, 1000);

    return () => clearInterval(interval);
  }, [state.timer.running, dispatch]);

  function startTimer() {
    dispatch({
      type: "START_TIMER",
      subjectId: Number(subjectId),
    });
  }

  function stopTimer() {
    dispatch({
      type: "STOP_TIMER",
      session: {
        id: Date.now(),
        subjectId: state.timer.subjectId,
        duration: seconds,
        date: new Date().toISOString(),
      },
    });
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

      {!state.timer.running ? (
        <>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
          >
            {state.subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </select>

          <button className="primary-button" onClick={startTimer}>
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
