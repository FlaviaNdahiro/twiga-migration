
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";

export default function Timer() {
  const { state, dispatch } = useApp();
  const [subjectId, setSubjectId] = useState(
    state.subjects[0]?.id || ""
  );
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!state.timer.running) return;

    const interval = setInterval(() => {
      setSeconds(
        Math.floor((Date.now() - state.timer.startedAt) / 1000)
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [state.timer.running, state.timer.startedAt]);

  function startTimer() {
    dispatch({
      type: "START_TIMER",
      subjectId: Number(subjectId),
    });
  }

  function stopTimer() {
    const elapsedSeconds = Math.floor(
      (Date.now() - state.timer.startedAt) / 1000
    );

    dispatch({
      type: "STOP_TIMER",
      session: {
        id: Date.now(),
        subjectId: state.timer.subjectId,
        duration: elapsedSeconds,
        date: new Date().toISOString(),
      },
    });

    setSeconds(0);
  }

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <section className="panel timer-panel">
      <div className="section-heading">
        <div>
          <h3>Focus Timer</h3>
          <p>Make every study minute count</p>
        </div>
        <span>🍅</span>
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
