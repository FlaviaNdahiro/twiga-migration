
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSubject } from "../features/subjects/subjectsSlice";

export default function SubjectList() {
  const dispatch = useDispatch();
  const subjects = useSelector((state) => state.subjects);

  const [subjectName, setSubjectName] = useState("");

  function handleAddSubject(e) {
    e.preventDefault();

    if (!subjectName.trim()) return;

    dispatch(
      addSubject({
        id: Date.now(),
        name: subjectName.trim(),
        color: "#6366f1",
      })
    );

    setSubjectName("");
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h3>My Subjects</h3>
          <p>Organise your learning</p>
        </div>
        <span className="count">{subjects.length}</span>
      </div>

      <div className="subject-list">
        {subjects.map((subject) => (
          <div className="subject-item" key={subject.id}>
            <span
              className="subject-dot"
              style={{ backgroundColor: subject.color }}
            />
            <span>{subject.name}</span>
          </div>
        ))}
      </div>

      <form className="inline-form" onSubmit={handleAddSubject}>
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
