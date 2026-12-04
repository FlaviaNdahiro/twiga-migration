
import { useApp } from "../context/AppContext";
import { useState } from "react";

export default function SubjectList() {
  const { state, dispatch } = useApp();
  const [subjectName, setSubjectName] = useState("");

  function addSubject(e) {
    e.preventDefault();

    if (!subjectName.trim()) return;

    dispatch({
      type: "ADD_SUBJECT",
      subject: {
        id: Date.now(),
        name: subjectName.trim(),
        color: "#6366f1",
      },
    });

    setSubjectName("");
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h3>My Subjects</h3>
          <p>Organise your learning</p>
        </div>
        <span className="count">{state.subjects.length}</span>
      </div>

      <div className="subject-list">
        {state.subjects.map((subject) => (
          <div className="subject-item" key={subject.id}>
            <span
              className="subject-dot"
              style={{ backgroundColor: subject.color }}
            />
            <span>{subject.name}</span>
          </div>
        ))}
      </div>

      <form className="inline-form" onSubmit={addSubject}>
        <input
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
          placeholder="New subject..."
        />
        <button type="submit">Add</button>
      </form>
    </section>
  );
}
